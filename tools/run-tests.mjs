// Runs the tests in each proposal's tests/ folder in headless Chrome and prints the results.
//
// Usage:  node tools/run-tests.mjs [--polyfill] [path ...]
//
// --polyfill loads each proposal's polyfill before its tests, which checks the polyfills and the tests together.
// Without it, the tests run against the browser alone; set CHROME to a build that implements the proposals.
// Paths narrow the run, for example `relation-attribute` or `chart-element/tests/keyboard.html`.
//
// Needs Node 22 or later and Chrome; see chrome.mjs. The test harness loads from wpt.live, so it needs a network
// connection. The tests that use testdriver.js get real keyboard and mouse input from the DevTools protocol.
import { createServer } from 'node:http';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome, sleep } from './chrome.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const polyfill = args.includes('--polyfill');
const filters = args.filter((arg) => !arg.startsWith('--')).map((arg) => arg.replaceAll('\\', '/').replace(/^\.\//, ''));

const files = [];
for (const proposal of await readdir(root)) {
  const names = await readdir(join(root, proposal, 'tests')).catch(() => []);
  files.push(...names.filter((name) => name.endsWith('.html')).map((name) => `${proposal}/tests/${name}`));
}
const selected = files.filter((file) => !filters.length || filters.some((filter) => file.startsWith(filter)));
if (!selected.length) throw new Error(`No tests match ${filters.join(', ')}.`);

// A static file server for the repository, so the tests' root-relative /resources/ paths work.
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png' };
const server = createServer(async (request, response) => {
  const path = join(root, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
  const body = path.startsWith(root) ? await readFile(path).catch(() => null) : null;
  response.writeHead(body ? 200 : 404, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  response.end(body);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const chrome = await launchChrome(9335);
const { send, evaluate, on } = chrome;

// testdriver.js commands, sent by resources/testdriver-vendor.js. Keys use WebDriver's code points.
const KEYS = {
  '': ['Backspace', 8], '': ['Tab', 9], '': ['Enter', 13], '': ['Enter', 13],
  '': ['Shift', 16], '': ['Control', 17], '': ['Alt', 18], '': ['Escape', 27],
  '': [' ', 32], '': ['PageUp', 33], '': ['PageDown', 34], '': ['End', 35],
  '': ['Home', 36], '': ['ArrowLeft', 37], '': ['ArrowUp', 38], '': ['ArrowRight', 39],
  '': ['ArrowDown', 40], '': ['Delete', 46], '': ['Meta', 91],
};
const MODIFIER_BITS = { Alt: 1, Control: 2, Meta: 4, Shift: 8 };
let modifiers = 0;
let pointer = { x: 0, y: 0, buttons: 0 };

async function key(type, value) {
  const [name, keyCode] = KEYS[value] ?? [value, /^[a-z0-9]$/i.test(value) ? value.toUpperCase().charCodeAt(0) : 0];
  const bit = MODIFIER_BITS[name] ?? 0;
  if (type === 'keyUp') modifiers &= ~bit;
  // Text is inserted only without Control, Alt, or Meta, which turn a key into a shortcut such as Control+V.
  const text = name === 'Enter' ? '\r' : [...name].length === 1 && !(modifiers & 7) ? name : undefined;
  // Headless Chrome runs an editing shortcut only when the event names the command, so name the common ones.
  const command = type === 'keyDown' && modifiers & 6 && !(modifiers & 9) ? { b: 'bold', i: 'italic', u: 'underline', a: 'selectAll', z: 'undo', y: 'redo' }[name.toLowerCase()] : undefined;
  await send('Input.dispatchKeyEvent', {
    type: type === 'keyUp' ? 'keyUp' : text ? 'keyDown' : 'rawKeyDown',
    key: name, text, unmodifiedText: text, windowsVirtualKeyCode: keyCode, modifiers, ...(command && { commands: [command] }),
  });
  if (type === 'keyDown') modifiers |= bit;
}

const mouse = (type, extra = {}) =>
  send('Input.dispatchMouseEvent', { type, x: pointer.x, y: pointer.y, modifiers, button: 'left', buttons: pointer.buttons, ...extra });

const commands = {
  async click({ x, y }) {
    pointer = { x, y, buttons: 0 };
    await mouse('mouseMoved', { button: 'none' });
    pointer.buttons = 1;
    await mouse('mousePressed', { clickCount: 1 });
    pointer.buttons = 0;
    await mouse('mouseReleased', { clickCount: 1 });
  },
  async keys(keys) {
    const held = [];
    for (const value of keys) {
      if (value === '') {
        while (held.length) await key('keyUp', held.pop());
      } else if (MODIFIER_BITS[KEYS[value]?.[0]]) {
        await key('keyDown', value);
        held.push(value);
      } else {
        await key('keyDown', value);
        await key('keyUp', value);
      }
    }
    while (held.length) await key('keyUp', held.pop());
  },
  async actions(sources) {
    const ticks = Math.max(...sources.map((source) => source.actions.length));
    // Presses in one sequence without a move between them count up, so two make a double-click.
    let clickCount = 0;
    for (let tick = 0; tick < ticks; tick++) {
      for (const source of sources) {
        const action = source.actions[tick];
        if (!action) continue;
        if (action.type === 'pause') await sleep(action.duration ?? 0);
        else if (source.type === 'key') await key(action.type, action.value);
        else if (action.type === 'pointerMove') {
          const base = action.origin === 'pointer' ? pointer : { x: 0, y: 0 };
          pointer = { ...pointer, x: base.x + action.x, y: base.y + action.y };
          await mouse('mouseMoved', { button: pointer.buttons ? 'left' : 'none' });
          clickCount = 0;
        } else if (action.type === 'pointerDown' || action.type === 'pointerUp') {
          pointer.buttons = action.type === 'pointerDown' ? 1 : 0;
          if (action.type === 'pointerDown') clickCount++;
          await mouse(action.type === 'pointerDown' ? 'mousePressed' : 'mouseReleased', { clickCount });
        }
      }
    }
  },
  async permission({ descriptor, state }) {
    // Headless Chrome only lets writeText() through with this flag.
    const permission = descriptor.name === 'clipboard-write' ? { ...descriptor, allowWithoutSanitization: true } : descriptor;
    await send('Browser.setPermission', { permission, setting: state, origin });
  },
  role: async (id) => (await axNode(id)).role?.value ?? '',
  label: async (id) => (await axNode(id)).name?.value ?? '',
};

async function axNode(id) {
  const { result } = await send('Runtime.evaluate', { expression: `__testdriverTargets.get(${id})` });
  const { nodes } = await send('Accessibility.getPartialAXTree', { objectId: result.objectId, fetchRelatives: false });
  return nodes[0];
}

let onLoad = () => {};
on('Page.loadEventFired', () => onLoad());

on('Runtime.bindingCalled', async ({ name, payload }) => {
  if (name !== '__testdriver') return;
  const { id, command, args } = JSON.parse(payload);
  let error = null;
  let value = null;
  try {
    value = (await commands[command](...args)) ?? null;
  } catch (e) {
    error = e.message;
  }
  await evaluate(`__testdriverReply(${id}, ${JSON.stringify(error)}, ${JSON.stringify(value)})`);
});

const SUBTEST = ['PASS', 'FAIL', 'TIMEOUT', 'NOTRUN', 'PRECONDITION_FAILED'];
const HARNESS = ['OK', 'ERROR', 'TIMEOUT', 'PRECONDITION_FAILED'];
let passed = 0;
let total = 0;
let broken = 0;

try {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Runtime.addBinding', { name: '__testdriver' });
  await send('Emulation.setFocusEmulationEnabled', { enabled: true }); // Headless pages are otherwise never focused.
  await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 768, deviceScaleFactor: 1, mobile: false });

  for (const file of selected) {
    const loaded = new Promise((resolve) => { onLoad = resolve; });
    modifiers = 0;
    await send('Page.navigate', { url: `${origin}/${file}${polyfill ? '?polyfill' : ''}` });
    await loaded;
    const results = await Promise.race([
      evaluate('window.__testResults'),
      sleep(120_000).then(() => ({ status: 2, message: 'The runner timed out.', tests: [] })),
    ]) ?? { status: 1, message: 'The harness did not load.', tests: [] };

    const ok = results.tests.filter((test) => test.status === 0).length;
    passed += ok;
    total += results.tests.length;
    const harnessFailed = results.status !== 0;
    if (harnessFailed) broken++;
    console.log(`${ok === results.tests.length && !harnessFailed ? 'ok  ' : 'FAIL'}  ${file}  ${ok}/${results.tests.length}`);
    if (harnessFailed) console.log(`        harness ${HARNESS[results.status]}: ${results.message}`);
    for (const test of results.tests.filter((t) => t.status !== 0)) {
      console.log(`        ${SUBTEST[test.status]}  ${test.name}${test.message ? `\n          ${test.message}` : ''}`);
    }
  }
  console.log(`\n${passed}/${total} subtests passed in ${selected.length} files${broken ? `; ${broken} files had harness errors` : ''}.`);
  process.exitCode = passed === total && !broken ? 0 : 1;
} finally {
  await chrome.close();
  server.close();
}
