// Regenerates relation-attribute/spec/images/*.png from relation-attribute/polyfill/demo.html.
//
// Usage:  node tools/relation-screenshots.mjs
//
// Needs Node 22 or later and Chrome; see chrome.mjs. Each image is the demo's .shot wrapper for one example, at
// 2x, in the light color scheme.
// The script prints each image's CSS size, which is what the width and height attributes in index.bs should be.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome, sleep } from './chrome.mjs';

const root = new URL('../relation-attribute/', import.meta.url);
const page = new URL('polyfill/demo.html', root).href;
const out = fileURLToPath(new URL('spec/images/', root));

const chrome = await launchChrome(9334);
const { send, evaluate } = chrome;

try {
  await send('Emulation.setDeviceMetricsOverride', { width: 800, height: 2000, deviceScaleFactor: 2, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await send('Page.enable');
  await send('Page.navigate', { url: page });
  await sleep(1500);

  const sizes = {};
  await evaluate(`document.querySelector('#shot-linked input').click()`); // The polyfill checks the second one.
  for (const name of ['parent-states', 'linked']) {
    const clip = await evaluate(`(() => {
      const r = document.querySelector('#shot-${name}').getBoundingClientRect();
      return { x: r.x, y: r.y, width: r.width, height: r.height };
    })()`);
    const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 } });
    writeFileSync(join(out, `${name}.png`), Buffer.from(data, 'base64'));
    sizes[name] = `${Math.round(clip.width)}x${Math.round(clip.height)}`;
  }

  console.log(`Wrote ${Object.keys(sizes).length} images to ${out}`);
  console.table(sizes);
} finally {
  await chrome.close();
}
