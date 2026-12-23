// Shared by the rating input tests.
'use strict';

// Adds the markup to the page until the test ends, and returns a querySelector for it. It waits a microtask, which
// changes nothing in a browser that implements the spec and lets a polyfill see the new elements.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await Promise.resolve();
  return (selector) => container.querySelector(selector);
}

// Records the input and change events fired at an element.
function recordEvents(element) {
  const events = [];
  for (const type of ['input', 'change']) element.addEventListener(type, () => events.push(type));
  return events;
}

// The precondition of every subtest that checks that something is ignored or doesn't change: in a browser without the
// feature the input is in the Text state, and most of those subtests would pass for the wrong reason.
function assert_rating(input) {
  assert_equals(input.type, 'rating', 'precondition: the input should be in the Rating state (#the-rating-state, #idl)');
}

// Two rendering updates, after which a browser that updates hover states, styles, or layout later has done so.
const rendered = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
