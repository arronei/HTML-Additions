// Shared by the reftests in reftests/. Their references don't load it, except where they say so.
'use strict';

// Fails the page in a browser without the chart element, where some pages would look like their reference by accident.
if (!('HTMLChartElement' in window)) {
  const note = document.createElement('p');
  note.textContent = 'FAIL: this browser has no chart element';
  note.style.cssText = 'color: red; font: bold 40px sans-serif';
  addEventListener('DOMContentLoaded', () => document.body.prepend(note));
}

// For the painting tests. Where a chart puts its points depends on the browser, on its fonts, and on the axis it
// picks, so the references can't hold the same chart. Instead each test shows a small window, 8 pixels wide and high, of one
// place in a chart, which must be filled with one color. The reference has plain squares of those colors.
//
// Each <div class="peek" data-at="..."> holds a chart. data-at is a JavaScript expression for the place, as [x, y] in the
// chart, where p(id) is the center of a point's mark, r(id) is its box, and mix(a, b, f) is the point at the fraction f of the way from a to b.
function runPeeks() {
  const mix = ([ax, ay], [bx, by], f) => [ax + (bx - ax) * f, ay + (by - ay) * f];
  const peeks = [...document.querySelectorAll('.peek')].map((peek) => {
    const chart = peek.querySelector('chart');
    const origin = chart.getBoundingClientRect();
    const r = (id) => {
      const { left, top, width, height } = peek.querySelector(`[data-id="${id}"]`).getBoundingClientRect();
      return { left: left - origin.left, top: top - origin.top, right: left - origin.left + width, bottom: top - origin.top + height, width, height };
    };
    const p = (id) => [r(id).left + r(id).width / 2, r(id).top + r(id).height / 2];
    const [x, y] = Function('p', 'r', 'mix', `return ${peek.dataset.at}`)(p, r, mix);
    return { peek, chart, x, y };
  });
  for (const { peek, chart, x, y } of peeks) {
    chart.style.marginLeft = `${4 - x}px`;
    chart.style.marginTop = `${4 - y}px`;
    peek.classList.add('done');
  }
  document.documentElement.classList.remove('reftest-wait');
}
// Two frames, for a polyfill that draws in one.
const peekWhenReady = () => addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(runPeeks)));
