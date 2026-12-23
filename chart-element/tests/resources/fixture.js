'use strict';

// Inserts markup for one test, waits for it to render, and removes it afterward. Charts are laid out when the
// page renders; a browser that supports them returns up-to-date boxes at once, and a polyfill may need the frame.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await rendered();
  return (selector) => container.querySelector(selector);
}
const rendered = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

const box = (element) => element.getBoundingClientRect();
const isDrawn = (element) => element.getClientRects().length > 0;
const center = (element) => {
  const r = box(element);
  return [r.left + r.width / 2, r.top + r.height / 2];
};
// Layout rounds to fractions of a pixel, so geometry is compared to within one and a half pixels.
const assert_near = (actual, expected, description) =>
  assert_approx_equals(actual, expected, 1.5, description);

// Two series of two categories each, with no gaps, so slots and bands are easy to compare.
const TWO_SERIES = `
  <chart type="bar" style="row-gap: 0; column-gap: 0">
    <series name="2025"><data id="a1" value="10">Q1</data><data id="a2" value="20">Q2</data></series>
    <series name="2026"><data id="b1" value="5">Q1</data><data id="b2" value="15">Q2</data></series>
  </chart>`;

// The helpers below are for the tests of 2026-12-23 and later.

// The box as numbers that are easy to compare with assert_box_near(): left, top, right, and bottom.
const assert_box_near = (actual, expected, description) => {
  for (const edge of ['left', 'top', 'right', 'bottom']) assert_near(actual[edge], expected[edge], `${description}: ${edge}`);
};
// Copies a box, so that it can be compared after the chart changes.
const copy = ({ left, top, right, bottom, width, height }) => ({ left, top, right, bottom, width, height });
// Whether two boxes overlap by more than rounding.
const overlap = (a, b) => a.left < b.right - 1.5 && b.left < a.right - 1.5 && a.top < b.bottom - 1.5 && b.top < a.bottom - 1.5;
// Whether a text node is drawn. A text node has no boxes of its own to ask for, so a range around it does.
const isTextDrawn = (node) => {
  const range = document.createRange();
  range.selectNodeContents(node);
  return [...range.getClientRects()].some((rect) => rect.width > 0 && rect.height > 0);
};
