// For the reftests that need an image that is still arriving. ../held-worker.js, a service worker, answers every URL
// that has ?hold=<id> and sends nothing until it is told to, so the image stays in the middle of loading for as long
// as the page is open. Reference pages don't load this file.
//
//   await holdReady();                      the service worker controls the page
//   const image = held('baseline.jpg', 'image/jpeg');
//   image.url                               a URL for src, poster, or url()
//   await image.send(1200);                 the file's bytes up to that offset arrive
//
// Start held requests after the load event, so that they don't hold the load event back.
'use strict';

async function holdReady() {
  await navigator.serviceWorker.register('../held-worker.js');
  if (!navigator.serviceWorker.controller) {
    await new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
  }
}

let heldSerial = 0;
function held(file, type) {
  const id = `reftest-${location.pathname.split('/').pop()}-${++heldSerial}-${Date.now()}`;
  const tell = (message) => new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = resolve;
    navigator.serviceWorker.controller.postMessage({ hold: id, ...message }, [channel.port2]);
  });
  return {
    url: `../resources/${file}?hold=${encodeURIComponent(id)}&type=${encodeURIComponent(type)}`,
    send: (offset) => tell({ send: offset }),
  };
}

const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Runs the page's set-up after the load event, gives the browser time to paint, and lets the screenshot be taken.
function reftest(setUp) {
  addEventListener('load', async () => {
    await holdReady();
    await setUp();
    await frames();
    await pause(300);
    await frames();
    document.documentElement.classList.remove('reftest-wait');
  });
}
