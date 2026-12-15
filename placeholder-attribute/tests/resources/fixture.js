// Shared helpers for the image placeholder tests.
'use strict';

// Images far below the viewport with loading="lazy" never load, so they wait until a test sets loading="eager".
function fixture(t, html) {
  const container = document.createElement('div');
  container.style.cssText = 'position: absolute; top: 100000px';
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => document.getElementById(id);
}

// A new image URL each time, so no image is already in the cache.
let imageSerial = 0;
const freshImage = () => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"><!--${location.pathname} ${++imageSerial}--></svg>`)}`;
const BROKEN_IMAGE = 'data:image/png;base64,AAAA';

const nextTask = () => new Promise((resolve) => setTimeout(resolve, 0));
const eventOn = (element, type) => new Promise((resolve) => element.addEventListener(type, resolve, { once: true }));
