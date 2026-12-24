// Regenerates select-multiple/spec/images/*.png from select-multiple/polyfill/figures.html.
//
// Usage:  node tools/select-multiple-screenshots.mjs
//
// Needs Node 22 or later and Chrome; see chrome.mjs. Chrome has to support base appearance for
// <select multiple size="1">, which this script turns on with a flag (Chrome 159 works). Each image is one .shot wrapper
// on that page, at 2x, in the light color scheme.
// The script prints each image's CSS size, which is what the width and height attributes in index.bs should be.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome, sleep } from './chrome.mjs';

const root = new URL('../select-multiple/', import.meta.url);
const page = new URL('polyfill/figures.html', root).href;
const out = fileURLToPath(new URL('spec/images/', root));
mkdirSync(out, { recursive: true });

process.env.CHROME_ARGS = `${process.env.CHROME_ARGS ?? ''} --enable-experimental-web-platform-features`;
const chrome = await launchChrome(9337);
const { send, evaluate } = chrome;

async function capture(clip) {
  const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 } });
  return data;
}

try {
  await send('Emulation.setDeviceMetricsOverride', { width: 760, height: 3200, deviceScaleFactor: 2, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await send('Page.enable');
  await send('Page.navigate', { url: page });
  await sleep(1500);
  await evaluate('ready.then(() => true)');

  // Only one picker can be open at a time, and a picker takes no space on the page. So open each one, take its picture,
  // and put the picture in the place of the select.
  const count = await evaluate(`document.querySelectorAll('[data-open]').length`);
  for (let i = 0; i < count; i++) {
    const at = await evaluate(`(() => {
      const panel = document.querySelectorAll('[data-open]')[${i}];
      panel.closest('.shot').style.blockSize = '620px';
      const r = panel.querySelector('select').getBoundingClientRect();
      return { x: r.x + r.width - 12, y: r.y + r.height / 2 };
    })()`);
    for (const type of ['mousePressed', 'mouseReleased']) {
      await send('Input.dispatchMouseEvent', { type, ...at, button: 'left', clickCount: 1 });
    }
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1, y: 1 });
    await sleep(500);
    // The clip has room at the sides and below for the picker's shadow and the focus ring.
    const clip = await evaluate(`(() => {
      const panel = document.querySelectorAll('[data-open]')[${i}];
      const select = panel.querySelector('select');
      if (!select.matches(':open')) throw new Error('The picker did not open.');
      const r = panel.getBoundingClientRect();
      const last = select.options[select.options.length - 1].getBoundingClientRect();
      return { x: r.x - 20, y: r.y, width: r.width + 40, height: Math.ceil(last.bottom - r.y) + 32 };
    })()`);
    const data = await capture(clip);
    await evaluate(`(async () => {
      const panel = document.querySelectorAll('[data-open]')[${i}];
      const img = new Image(${clip.width}, ${clip.height});
      img.src = 'data:image/png;base64,${data}';
      await img.decode();
      img.style.margin = '0 -20px -20px';
      panel.replaceChildren(img);
      panel.closest('.shot').style.blockSize = '';
    })()`);
  }

  const sizes = {};
  for (const name of ['intro', 'template', 'deselect', 'overflow', 'default']) {
    const clip = await evaluate(`(() => {
      const r = document.querySelector('#shot-${name}').getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: Math.ceil(r.height) };
    })()`);
    writeFileSync(join(out, `${name}.png`), Buffer.from(await capture(clip), 'base64'));
    sizes[name] = `${clip.width}x${clip.height}`;
  }

  console.log(`Wrote ${Object.keys(sizes).length} images to ${out}`);
  console.table(sizes);
} finally {
  await chrome.close();
}
