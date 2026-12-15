// Helpers shared by the built-in commands tests.
'use strict';

// Adds markup to the page for one test, and removes it afterward.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => document.getElementById(id);
}

// A one-second tone as a WAV file, so the media tests need no media file.
function toneURL() {
  const rate = 8000;
  const view = new DataView(new ArrayBuffer(44 + rate));
  const text = (offset, s) => [...s].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
  text(0, 'RIFF'); view.setUint32(4, 36 + rate, true); text(8, 'WAVEfmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate, true); view.setUint16(32, 1, true); view.setUint16(34, 8, true);
  text(36, 'data'); view.setUint32(40, rate, true);
  for (let i = 0; i < rate; i++) view.setUint8(44 + i, 128 + Math.round(20 * Math.sin(2 * Math.PI * 440 * i / rate)));
  return URL.createObjectURL(new Blob([view], { type: 'audio/wav' }));
}

// Resolves after an event, or after a short time without one, with whether the event fired.
const eventFired = (target, type, ms = 1000) => new Promise((resolve) => {
  const timer = setTimeout(() => resolve(false), ms);
  target.addEventListener(type, () => { clearTimeout(timer); resolve(true); }, { once: true });
});

const tick = () => new Promise((resolve) => setTimeout(resolve, 50));
