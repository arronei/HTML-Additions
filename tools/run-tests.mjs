// Runs the tests in each proposal's tests/ folder in headless Chrome and prints the results.
//
// Usage:  node tools/run-tests.mjs [--polyfill [--update-expectations] | --baseline] [path ...]
//
// --polyfill loads each proposal's polyfill before its tests, which checks the polyfills and the tests together.
// Without it, the tests run against the browser alone; set CHROME to a build that implements the proposals.
// --baseline runs the tests, with no polyfill, in a browser assumed NOT to implement the proposals (a stock build),
// to find tests that would pass without the feature and so prove nothing. A proposal's tests/baseline-passes.json
// lists the subtests that are meant to pass anyway, { "<test file>": { "<subtest name>": "why", … } }: no-regression
// guards for behavior the proposal must not change. The run fails when any other subtest passes (printed as "passes
// without the feature"), or a listed one fails. For a proposal with no baseline-passes.json, its passes are printed
// as warnings and don't fail the run, so proposals can adopt the list one at a time.
// With --polyfill, a subtest listed in the proposal's polyfill/expected-failures.json is expected to fail, because
// script can't do what the spec asks. The run fails only when a result differs from that list: a new failure, or a
// listed subtest that now passes. --update-expectations rewrites the lists from the run's results instead.
// A subtest listed in polyfill/varying-results.json may pass or fail: its result depends on timing in the browser.
// Paths narrow the run, for example `relation-attribute` or `chart-element/tests/keyboard.html`.
//
// Needs Node 22 or later and Chrome; see chrome.mjs. The test harness is the pinned copy in resources/, so no network
// connection is needed. The tests that use testdriver.js get real keyboard, mouse, and touch input from the DevTools protocol.
import { createServer } from 'node:http';
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome, sleep } from './chrome.mjs';
import { compareScreenshots } from './compare-screenshots.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const polyfill = args.includes('--polyfill');
const update = polyfill && args.includes('--update-expectations');
const baseline = args.includes('--baseline');
if (baseline && polyfill) throw new Error('--baseline runs without the polyfills, so it can\'t be combined with --polyfill.');
const filters = args.filter((arg) => !arg.startsWith('--')).map((arg) => arg.replaceAll('\\', '/').replace(/^\.\//, ''));

// Archived proposals aren't maintained, so their tests run only when they're named.
const archived = JSON.parse(await readFile(join(root, '_data/archived.json'), 'utf8')).map((proposal) => proposal.folder);
const files = [];
for (const proposal of await readdir(root)) {
  if (!filters.length && archived.includes(proposal)) continue;
  const names = await readdir(join(root, proposal, 'tests')).catch(() => []);
  files.push(...names.filter((name) => name.endsWith('.html')).map((name) => `${proposal}/tests/${name}`));
  // Reftests: every page in tests/reftests/ that isn't a reference, a file whose name ends with -ref.html.
  const reftests = await readdir(join(root, proposal, 'tests', 'reftests')).catch(() => []);
  files.push(...reftests.filter((name) => name.endsWith('.html') && !name.endsWith('-ref.html'))
    .map((name) => `${proposal}/tests/reftests/${name}`));
}
const selected = files.filter((file) => !filters.length || filters.some((filter) => file.startsWith(filter)));
if (!selected.length) throw new Error(`No tests match ${filters.join(', ')}.`);

// The polyfill's file name, as resources/testharnessreport.js works it out.
const polyfillFile = (proposal) => ({ 'linked-form-controls': 'link-attribute.js' })[proposal] ?? `${proposal}.js`;

// A static file server for the repository, so the tests' root-relative /resources/ paths work.
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png' };
const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const path = join(root, decodeURIComponent(url.pathname));
  let body = path.startsWith(root) ? await readFile(path).catch(() => null) : null;
  // A reftest loads no harness, so with ?polyfill the polyfill's script is put at the start of the page here.
  const reftest = /^\/([^/]+)\/tests\/reftests\/[^/]+\.html$/.exec(url.pathname);
  if (body && reftest && url.searchParams.has('polyfill')) {
    body = Buffer.from(`<!doctype html><script src="../../polyfill/${polyfillFile(reftest[1])}"></script>${body}`);
  }
  const headers = { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' };
  let status = body ? 200 : 404;
  // The part of web-platform-tests' ?pipe= that the tests use: trickle(d<seconds>) waits before it responds,
  // status(<code>) and header(<name>,<value>) set those. Pipes are joined with "|".
  for (const [, pipe, argument] of (url.searchParams.get('pipe') ?? '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    if (pipe === 'trickle') await sleep(Number(argument.replace('d', '')) * 1000);
    if (pipe === 'status') status = Number(argument);
    if (pipe === 'header') headers[argument.split(',')[0].toLowerCase()] = argument.split(',').slice(1).join(',');
  }
  response.writeHead(status, headers);
  response.end(status === 204 ? undefined : body);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const chrome = await launchChrome(Number(process.env.CHROME_PORT) || 9335);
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

// A finger: the position is kept between actions, but events are sent only while it touches the screen.
const touches = new Map(); // source ID to { x, y, down }
async function touch(source, action) {
  const finger = touches.get(source.id) ?? { x: 0, y: 0, down: false };
  touches.set(source.id, finger);
  if (action.type === 'pointerMove') {
    const base = action.origin === 'pointer' ? finger : { x: 0, y: 0 };
    Object.assign(finger, { x: base.x + action.x, y: base.y + action.y });
    if (!finger.down) return;
  }
  if (action.type === 'pointerDown') finger.down = true;
  if (action.type === 'pointerUp') finger.down = false;
  const type = { pointerDown: 'touchStart', pointerMove: 'touchMove', pointerUp: 'touchEnd' }[action.type];
  await send('Input.dispatchTouchEvent', { type, touchPoints: finger.down ? [{ x: finger.x, y: finger.y }] : [], modifiers });
}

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
    touches.clear();
    const ticks = Math.max(...sources.map((source) => source.actions.length));
    // Presses in one sequence without a move between them count up, so two make a double-click.
    let clickCount = 0;
    for (let tick = 0; tick < ticks; tick++) {
      for (const source of sources) {
        const action = source.actions[tick];
        if (!action) continue;
        if (action.type === 'pause') await sleep(action.duration ?? 0);
        else if (source.type === 'key') await key(action.type, action.value);
        else if (source.parameters?.pointerType === 'touch') await touch(source, action);
        else if (action.type === 'pointerMove') {
          const base = action.origin === 'pointer' ? pointer : { x: 0, y: 0 };
          pointer = { ...pointer, x: base.x + action.x, y: base.y + action.y };
          await mouse('mouseMoved', { button: pointer.buttons ? 'left' : 'none' });
          clickCount = 0;
        } else if (action.type === 'pointerDown' || action.type === 'pointerUp') {
          // WebDriver numbers the buttons 0 left, 1 middle, 2 right; CDP names them, and uses other bits for "buttons".
          const [button, bit] = [['left', 1], ['middle', 4], ['right', 2]][action.button ?? 0] ?? ['left', 1];
          pointer.buttons = action.type === 'pointerDown' ? bit : 0;
          if (action.type === 'pointerDown') clickCount++;
          await mouse(action.type === 'pointerDown' ? 'mousePressed' : 'mouseReleased', { clickCount, button });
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

// A reftest passes when its page and the reference its <link rel="match"> names look the same. Both are loaded at
// the same window size and their screenshots compared; compare-screenshots.mjs says what counts as the same. A page whose root element has class="reftest-wait" is
// captured once it removes the class. The result has the shape of a harness result with one subtest.
async function screenshot(path) {
  const loaded = new Promise((resolve) => { onLoad = resolve; });
  await send('Page.navigate', { url: `${origin}/${path}${polyfill ? '?polyfill' : ''}` });
  await Promise.race([loaded, chrome.disconnected]);
  await evaluate(`(async () => {
    await document.fonts.ready;
    const frame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
    while (document.documentElement.classList.contains('reftest-wait')) await frame();
    await frame();
    await frame();
  })()`);
  return (await send('Page.captureScreenshot', { format: 'png' })).data;
}

async function runReftest(file) {
  const source = await readFile(join(root, file), 'utf8');
  const link = /<link\s[^>]*rel=["']?(match|mismatch)["']?[^>]*>/i.exec(source);
  const href = link && /href=["']?([^"'\s>]+)/i.exec(link[0])?.[1];
  if (!href) return { status: 1, message: 'The reftest has no <link rel="match"> with an href.', tests: [] };
  const { same, pixels } = compareScreenshots(await screenshot(file), await screenshot(join(file, '..', href).replaceAll('\\', '/')));
  const mismatch = link[1].toLowerCase() === 'mismatch';
  return {
    status: 0,
    tests: [{
      name: `${mismatch ? "doesn't look like" : 'looks like'} ${href}`,
      status: same !== mismatch ? 0 : 1,
      message: same !== mismatch ? null : same ? 'The screenshots look the same.' : `The screenshots differ in ${pixels} places.`,
    }],
  };
}

// Closes the tabs that a test opened and left open, such as when it failed before it could close them. An open tab
// can break the files that run after it: after one, a mouse drag never ended, and pages stopped being drawn.
async function closeOtherTabs() {
  const { targetInfo: own } = await send('Target.getTargetInfo');
  const { targetInfos } = await send('Target.getTargets');
  for (const { type, targetId } of targetInfos) {
    // A tab may close itself in the meantime.
    if (type === 'page' && targetId !== own.targetId) await send('Target.closeTarget', { targetId }).catch(() => {});
  }
}
const isReftest = (file) => file.split('/')[2] === 'reftests';

const SUBTEST = ['PASS', 'FAIL', 'TIMEOUT', 'NOTRUN', 'PRECONDITION_FAILED'];
const HARNESS = ['OK', 'ERROR', 'TIMEOUT', 'PRECONDITION_FAILED'];
let passed = 0;
let total = 0;
let broken = 0;
let expectedFailures = 0;
let unexpected = 0;

// Expected polyfill failures: { "<proposal>": { "<test file>": ["<subtest name>", …] } }.
const expectations = {};
const failures = {};
const expectationsPath = (proposal) => join(root, proposal, 'polyfill', 'expected-failures.json');
async function expected(proposal) {
  expectations[proposal] ??= polyfill ? JSON.parse(await readFile(expectationsPath(proposal), 'utf8').catch(() => '{}')) : {};
  return expectations[proposal];
}

// Subtests whose result with the polyfill depends on timing in the browser: { "<test file>": ["<subtest name>", …] }
// in a proposal's polyfill/varying-results.json. Either result is accepted, and the subtest is never written to
// expected-failures.json. The polyfill's README says why each one varies.
const varying = {};
async function varies(proposal) {
  varying[proposal] ??= polyfill
    ? JSON.parse(await readFile(join(root, proposal, 'polyfill', 'varying-results.json'), 'utf8').catch(() => '{}')) : {};
  return varying[proposal];
}

// Subtests that pass in a browser without the feature on purpose: { "<test file>": { "<subtest name>": "why" } } in a
// proposal's tests/baseline-passes.json, or null when the proposal has no such list.
const baselines = {};
async function baselinePasses(proposal) {
  if (!(proposal in baselines)) {
    const text = await readFile(join(root, proposal, 'tests', 'baseline-passes.json'), 'utf8').catch(() => null);
    baselines[proposal] = text === null ? null : JSON.parse(text);
  }
  return baselines[proposal];
}
let baselineOffenders = 0;
let baselineWarnings = 0;

try {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Runtime.addBinding', { name: '__testdriver' });
  await send('Emulation.setFocusEmulationEnabled', { enabled: true }); // Headless pages are otherwise never focused.
  await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 768, deviceScaleFactor: 1, mobile: false });

  for (const file of selected) {
    // A file whose results aren't the expected ones is run once more, because a few tests depend on timing.
    for (let attempt = 1; attempt <= 2; attempt++) {
      modifiers = 0;
      await closeOtherTabs();
      // The browser refuses fullscreen and pointer lock to a page whose view doesn't have the focus, which the focus
      // emulation above doesn't change. Headless Chrome on Windows doesn't give it the focus.
      await send('Page.bringToFront');
      const loaded = new Promise((resolve) => { onLoad = resolve; });
      if (!isReftest(file)) {
        await send('Page.navigate', { url: `${origin}/${file}${polyfill ? '?polyfill' : ''}` });
        await Promise.race([loaded, chrome.disconnected]); // A lost connection to Chrome ends the whole run.
      }
      // The timer is cleared once the file finishes, so it doesn't keep the process alive after the last file.
      let timer;
      const timeout = new Promise((resolve) => {
        timer = setTimeout(() => resolve({ status: 2, message: 'The runner timed out.', tests: [] }), 120_000);
      });
      const results = await Promise.race([isReftest(file) ? runReftest(file) : evaluate('window.__testResults'), timeout, chrome.disconnected])
        ?? { status: 1, message: 'The harness did not load.', tests: [] };
      clearTimeout(timer);

      const proposal = file.split('/')[0];
      const name = file.split('/').slice(2).join('/'); // "x.html", or "reftests/x.html".
      const known = new Set(update ? [] : (await expected(proposal))[name] ?? []);
      const unsteady = new Set((await varies(proposal))[name] ?? []);
      const ok = results.tests.filter((test) => test.status === 0).length;
      const harnessFailed = results.status !== 0;
      const failed = results.tests.filter((test) => test.status !== 0);
      const surprises = [
        ...failed.filter((test) => !known.has(test.name) && !unsteady.has(test.name)),
        ...results.tests.filter((test) => test.status === 0 && known.has(test.name) && !unsteady.has(test.name)),
      ];
      if (attempt === 1 && polyfill && !update && (harnessFailed || surprises.length)) {
        console.log(`retry ${file}`);
        continue;
      }
      if (baseline) {
        const list = await baselinePasses(proposal);
        const listed = new Set(Object.keys(list?.[name] ?? {}));
        const passing = results.tests.filter((test) => test.status === 0);
        const offenders = list ? passing.filter((test) => !listed.has(test.name)) : [];
        const missing = list ? results.tests.filter((test) => test.status !== 0 && listed.has(test.name)) : [];
        const absent = [...listed].filter((subtest) => !results.tests.some((test) => test.name === subtest));
        if (attempt === 1 && (offenders.length || missing.length)) {
          console.log(`retry ${file}`);
          continue;
        }
        const bad = offenders.length + missing.length + absent.length;
        baselineOffenders += bad;
        passed += passing.length;
        total += results.tests.length;
        if (harnessFailed) broken++;
        const mark = bad ? 'FAIL' : !list && passing.length ? 'warn' : 'ok  ';
        console.log(`${mark}  ${file}  ${passing.length}/${results.tests.length} pass without the feature`);
        if (harnessFailed) console.log(`        harness ${HARNESS[results.status]}: ${results.message}`);
        for (const test of passing) {
          if (!list) {
            baselineWarnings++;
            console.log(`        WARNING passes without the feature (${proposal} has no tests/baseline-passes.json)  ${test.name}`);
          } else if (listed.has(test.name)) {
            console.log(`        guard, listed in baseline-passes.json  ${test.name}`);
          } else {
            console.log(`        FAIL passes without the feature, and isn't in baseline-passes.json  ${test.name}`);
          }
        }
        for (const test of missing) {
          console.log(`        FAIL listed in baseline-passes.json, but ${SUBTEST[test.status]}  ${test.name}${test.message ? `\n          ${test.message}` : ''}`);
        }
        for (const subtest of absent) console.log(`        FAIL listed in baseline-passes.json, but there is no such subtest  ${subtest}`);
        break;
      }
      passed += ok;
      total += results.tests.length;
      if (harnessFailed) broken++;
      expectedFailures += failed.filter((test) => known.has(test.name) || unsteady.has(test.name)).length;
      unexpected += surprises.length;
      const steadyFailures = failed.filter((test) => !unsteady.has(test.name));
      if (steadyFailures.length) (failures[proposal] ??= {})[name] = steadyFailures.map((test) => test.name).sort();
      const mark = harnessFailed || surprises.length ? 'FAIL' : failed.length ? 'xfail' : 'ok  ';
      console.log(`${mark}  ${file}  ${ok}/${results.tests.length}`);
      if (harnessFailed) console.log(`        harness ${HARNESS[results.status]}: ${results.message}`);
      for (const test of failed) {
        const label = unsteady.has(test.name) ? `varies, ${SUBTEST[test.status]} this time`
          : known.has(test.name) ? `expected ${SUBTEST[test.status]}` : SUBTEST[test.status];
        console.log(`        ${label}  ${test.name}${test.message ? `\n          ${test.message}` : ''}`);
      }
      for (const test of surprises.filter((test) => test.status === 0)) console.log(`        UNEXPECTED PASS  ${test.name}`);
      break;
    }
  }
  console.log(`\n${passed}/${total} subtests passed in ${selected.length} files${broken ? `; ${broken} files had harness errors` : ''}.`);
  if (baseline) {
    console.log(`Baseline: ${baselineOffenders} results differ from baseline-passes.json` +
      `${baselineWarnings ? `; ${baselineWarnings} passes in proposals without a baseline-passes.json (warnings only)` : ''}.`);
    process.exitCode = baselineOffenders ? 1 : 0;
  } else if (update) {
    // Only the files that ran are rewritten, so a narrowed run keeps the rest of a proposal's list.
    for (const proposal of new Set(selected.map((file) => file.split('/')[0]))) {
      const list = JSON.parse(await readFile(expectationsPath(proposal), 'utf8').catch(() => '{}'));
      for (const file of selected) {
        const owner = file.split('/')[0];
        const name = file.split('/').slice(2).join('/');
        if (owner !== proposal) continue;
        if (failures[proposal]?.[name]) list[name] = failures[proposal][name];
        else delete list[name];
      }
      const sorted = Object.fromEntries(Object.entries(list).sort(([a], [b]) => a.localeCompare(b)));
      if (Object.keys(sorted).length) await writeFile(expectationsPath(proposal), `${JSON.stringify(sorted, null, 2)}\n`);
      else await rm(expectationsPath(proposal), { force: true });
    }
    console.log('Expected failures updated.');
    process.exitCode = broken ? 1 : 0;
  } else if (polyfill) {
    console.log(`${expectedFailures} failures were expected; ${unexpected} results were not.`);
    process.exitCode = !unexpected && !broken ? 0 : 1;
  } else {
    process.exitCode = passed === total && !broken ? 0 : 1;
  }
} finally {
  await chrome.close();
  server.close();
}
