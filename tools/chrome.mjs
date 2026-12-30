// Starts headless Chrome and returns a minimal DevTools protocol client for its page. Shared by the scripts in
// this folder.
//
// Needs Node 22 or later (for the built-in WebSocket) and Chrome. Set CHROME to the browser's path if it isn't
// in a standard location.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Scrollbars are hidden unless `scrollbars` is true, so screenshots don't depend on the platform's scrollbars.
export async function launchChrome(port, { scrollbars = false } = {}) {
  const path = [
    process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find((candidate) => candidate && existsSync(candidate));
  if (!path) throw new Error('Chrome not found. Set CHROME to its path.');

  const profile = mkdtempSync(join(tmpdir(), 'chrome-'));
  const flags = ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`];
  // CHROME_ARGS adds switches, such as --enable-blink-features=HighlightAttribute to turn on a patched feature.
  flags.push(...(process.env.CHROME_ARGS ?? '').split(' ').filter(Boolean));
  if (!scrollbars) flags.push('--hide-scrollbars');
  const browser = spawn(path, [...flags, 'about:blank'], { stdio: 'ignore' });
  async function close() {
    browser.kill();
    await sleep(500);
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }

  let target;
  // Up to 30 seconds: the port may not be open yet, and once it is, the first page may not be listed yet.
  for (let i = 0; i < 150 && !target; i++) {
    try {
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
    } catch {
      // Not listening yet.
    }
    if (!target) await sleep(200);
  }
  if (!target) {
    await close();
    throw new Error('Chrome did not start.');
  }

  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve) => socket.addEventListener('open', resolve));
  let lastId = 0;
  const pending = new Map();
  const listeners = new Map();
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (message.method) listeners.get(message.method)?.forEach((listener) => listener(message.params));
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  });

  // Once the connection is lost, every pending and later send() is rejected, and `disconnected` rejects, so a
  // caller waiting on something else (a load event) can stop too.
  let closing = false;
  let lost = null;
  let onLost;
  const disconnected = new Promise((resolve, reject) => { onLost = reject; });
  disconnected.catch(() => {}); // Rejected only if someone is listening; not an unhandled rejection.
  function disconnect() {
    if (lost) return;
    lost = new Error(closing ? 'The connection to Chrome was closed.' : 'Chrome exited, or its connection was lost.');
    for (const reply of pending.values()) reply({ lost });
    pending.clear();
    onLost(lost);
  }
  socket.addEventListener('close', disconnect);

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    if (lost) {
      reject(lost);
      return;
    }
    const id = ++lastId;
    pending.set(id, (message) => (message.lost ? reject(message.lost) : message.error ? reject(new Error(`${method}: ${message.error.message}`)) : resolve(message.result)));
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  const on = (method, listener) => listeners.set(method, [...(listeners.get(method) ?? []), listener]);

  return {
    send,
    evaluate,
    on,
    disconnected,
    async close() {
      closing = true;
      socket.close();
      await close();
    },
  };
}
