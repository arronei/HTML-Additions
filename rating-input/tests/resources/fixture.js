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
