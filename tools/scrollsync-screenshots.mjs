// Regenerates scrollsync-attribute/spec/images/*.png from scrollsync-attribute/polyfill/demo.html.
//
// Usage:  node tools/scrollsync-screenshots.mjs
//
// Needs Node 22 or later and Chrome; see chrome.mjs. Each image is the demo's .shot wrapper for one example, at
// 2x, in the light color scheme, with scrollbars shown so that their thumbs show the panes' positions. The script
// scrolls one pane in each example and lets the polyfill move the others before it takes the picture.
// The script prints each image's CSS size, which is what the width and height attributes in index.bs should be.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome, sleep } from './chrome.mjs';

const root = new URL('../scrollsync-attribute/', import.meta.url);
const page = new URL('polyfill/demo.html', root).href;
const out = fileURLToPath(new URL('spec/images/', root));
mkdirSync(out, { recursive: true });

// What to scroll in each shot. The polyfill moves the rest of the group at the next frame.
const SCROLLS = {
  // The After pane, so that line 14 is at the top and line 18, which changed, is in view.
  diff: `const after = shot.querySelectorAll('pre')[1];
    const { lineHeight, paddingTop } = getComputedStyle(after);
    after.scrollTop = 13 * parseFloat(lineHeight) + parseFloat(paddingTop);`,
  // The source, halfway down.
  doc: `const source = shot.querySelector('textarea');
    source.scrollTop = (source.scrollHeight - source.clientHeight) / 2;`,
  // The body, sideways, so that April is the first column.
  header: `const body = shot.querySelector('.body');
    body.scrollLeft = body.querySelector('td:nth-child(4)').offsetLeft;`,
};

const chrome = await launchChrome(9337, { scrollbars: true });
const { send, evaluate } = chrome;

try {
  await send('Emulation.setDeviceMetricsOverride', { width: 800, height: 2400, deviceScaleFactor: 2, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await send('Page.enable');
  await send('Page.navigate', { url: page });
  await sleep(1500);

  const sizes = {};
  for (const [name, scroll] of Object.entries(SCROLLS)) {
    const clip = await evaluate(`(async () => {
      const shot = document.querySelector('#shot-${name}');
      ${scroll}
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const r = shot.getBoundingClientRect();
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
