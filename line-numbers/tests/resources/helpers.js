// Helpers shared by the line numbers tests. Each assertion message says what the spec expects and which section says so:
// "<expectation> (#section)". Sections are anchors in https://arronei.github.io/HTML-Additions/line-numbers/spec/.
//
// The numbers and marks aren't in the document, so script can't read them. What script can see is the room the numbers
// take: the gutter is "wide enough for the widest number" (#rendering-numbers), so it grows when the last number gets
// another digit. gutter() measures it, and countSourceLines() uses it to count the lines. What is painted is tested by
// the pages in reftests/.
'use strict';

// Waits for two rendering updates: "the numbers follow at the next rendering update" (#rendering-numbers).
const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// Adds the HTML to the page for the length of one subtest. Returns a lookup by ID. The text is 16px monospace with 20px
// lines, and pre and code elements have no margin, border, or padding unless the test gives them some.
function fixture(t, html) {
  const container = document.createElement('div');
  container.className = 'fixture';
  container.innerHTML = `<style>
    .fixture { font: 16px/20px monospace; width: 400px; }
    :where(.fixture) :where(pre, code) { font: inherit; margin: 0; padding: 0; border: 0; }
  </style>${html}`;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  const $ = (id) => container.querySelector(`[id="${id}"]`);
  $.container = container;
  return $;
}

// The rectangle of the element's first character that isn't a line break.
function firstCharacter(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const offset = node.data.search(/[^\n]/);
    if (offset === -1) continue;
    const range = document.createRange();
    range.setStart(node, offset);
    range.setEnd(node, offset + 1);
    return range.getBoundingClientRect();
  }
  throw new Error('The element has no text to measure (test setup).');
}

// The distance from an edge of the element's content box to its first character: the gutter's width when the edge is
// the inline-start one, because "the text starts after it" (#rendering-numbers), and 0 without numbers.
function gutter(element, edge = 'left') {
  const box = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const inset = (side) => parseFloat(style[`padding-${side}`]) + parseFloat(style[`border-${side}-width`]);
  const text = firstCharacter(element);
  const sign = edge === 'left' || edge === 'top' ? 1 : -1;
  return sign * (text[edge] - box[edge]) - inset(edge);
}

// A positive precondition for subtests that assert that something has no numbers, is ignored, or is unchanged: a
// browser without the feature fails here instead of passing for nothing.
function assert_numbered(element, what) {
  assert_greater_than(gutter(element), 4,
    `precondition: ${what} should have numbers in a gutter before its text (#rendering-numbers)`);
}
function assert_not_numbered(element, what) {
  assert_approx_equals(gutter(element), 0, 0.5, what);
}
function assert_marks_supported() {
  for (const selector of ['::marked-line', '::marked-line(added)']) {
    assert_true(CSS.supports(`selector(${selector})`), `precondition: ${selector} should be a valid selector (#css)`);
  }
}

// The number of source lines of an element that shows line numbers, found from the gutter: with the first number
// 100000 - k, the last of n lines has six digits, and the gutter is wider, only when n is more than k. The linestart
// attribute is put back afterward.
async function countSourceLines(element, limit = 12) {
  const before = element.getAttribute('linestart');
  const widthFrom = async (start) => {
    element.setAttribute('linestart', String(start));
    await frames();
    return gutter(element);
  };
  const five = await widthFrom(10000);
  const six = await widthFrom(100001);
  assert_greater_than(six, five + 2,
    'precondition: the gutter should be wider for numbers of six digits than of five: "wide enough for the widest number" (#rendering-numbers)');
  let count = 0;
  while (count <= limit && await widthFrom(100000 - count) > (five + six) / 2) count++;
  if (before === null) element.removeAttribute('linestart');
  else element.setAttribute('linestart', before);
  await frames();
  return count;
}

// ---- Colors ----

// The color, as [r, g, b] from 0 to 255, of these computed colors painted one over the other on white. A 2D canvas
// reads any CSS color.
function paint(...colors) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  for (const color of ['rgb(255, 255, 255)', ...colors]) {
    assert_true(CSS.supports('color', color), `"${color}" should be a color: getComputedStyle() should return one for the pseudo-element (#css)`);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
  }
  return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
}

// A color from paint() as it looks when its box has this computed opacity over the backdrop, another color from paint().
const fade = (backdrop, color, opacity) => color.map((value, i) => backdrop[i] + (value - backdrop[i]) * Number(opacity));

// The contrast ratio of two colors from paint(), as WCAG 2 defines it.
function contrast(a, b) {
  const luminance = (color) => {
    const [red, green, blue] = color.map((value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
