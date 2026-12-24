// Helpers shared by the openable attribute tests.
'use strict';

// Adds markup to the page for one test, and removes it afterward. Returns a function that finds an element by its ID.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => document.getElementById(id);
}

const BUTTONS = `<button id="toggle" commandfor="o" command="toggle">Toggle</button>
  <button id="open" commandfor="o" command="open">Open</button>
  <button id="close" commandfor="o" command="close">Close</button>`;

const shown = (element) => element.checkVisibility({ contentVisibilityAuto: true }) && getComputedStyle(element).contentVisibility !== 'hidden';

// Long enough for a queued toggle event, and for a polyfill to see a change.
const settle = () => new Promise((resolve) => setTimeout(resolve, 50));

// Records an element's beforetoggle and toggle events as text.
function recordToggles(...elements) {
  const seen = [];
  for (const element of elements) {
    for (const type of ['beforetoggle', 'toggle']) {
      element.addEventListener(type, (event) => {
        if (event.target === element) seen.push(`${type} ${element.id} ${event.oldState}-${event.newState}`);
      });
    }
  }
  return seen;
}

// Assertion messages say what the spec expects and which section says so: "<what> (#section)". Sections are anchors in
// https://arronei.github.io/HTML-Additions/openable-attribute/spec/.
function assert_state(element, open, what) {
  assert_equals(element.hasAttribute('open'), open, `${what}: the open attribute (#the-open-attribute)`);
  assert_equals(shown(element), open, `${what}: whether it is shown (#rendering)`);
}

function assert_feature() {
  assert_true('openable' in HTMLElement.prototype, 'precondition: the browser supports the openable attribute (#example-detect)');
}
