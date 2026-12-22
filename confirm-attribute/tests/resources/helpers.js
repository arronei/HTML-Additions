// Shared by the confirm attribute tests. The prompt isn't in the DOM, so the tests answer it with keys: focus starts
// on Cancel, so Enter declines, Tab then Enter confirms, and Esc declines.
'use strict';

const [TAB, ENTER, ESC] = ['\uE004', '\uE007', '\uE00C'];

function press(...keys) {
  const actions = new test_driver.Actions();
  for (const key of keys) actions.keyDown(key).keyUp(key);
  return actions.send();
}
const decline = () => press(ENTER);
const accept = () => press(TAB, ENTER);

// Adds markup to the page for one test and returns a lookup by id. Cleanup presses Esc first, in case a failed test
// left a prompt open.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(async () => {
    await press(ESC);
    container.remove();
  });
  return (id) => container.querySelector(`#${id}`);
}

// Records events at the fixture, captured so non-bubbling ones such as command count, as "type:target id".
// Submissions are canceled so the page stays put.
function record(t, types = ['click', 'confirm', 'decline', 'submit', 'reset', 'command']) {
  const events = [];
  for (const type of types) {
    const listener = (e) => {
      if (!e.target.id) return;
      events.push(`${type}:${e.target.id}`);
      if (type === 'submit') e.preventDefault();
    };
    document.addEventListener(type, listener, true);
    t.add_cleanup(() => document.removeEventListener(type, listener, true));
  }
  return events;
}

// Resolves with "confirm" or "decline", whichever fires first at the element, or with "no answer" after 2 seconds,
// so a browser without a prompt fails the test instead of timing out.
const answered = (el) => new Promise((resolve) => {
  el.addEventListener('confirm', () => resolve('confirm'), { once: true });
  el.addEventListener('decline', () => resolve('decline'), { once: true });
  step_timeout(() => resolve('no answer'), 2000);
});

// Waits long enough for an answer that shouldn't come.
const settle = () => new Promise((resolve) => step_timeout(resolve, 100));

// Space, for the cancel button (#asking-steps runs the focusing steps for it).
const SPACE = '\uE00D';

// True when the page is inert, as the spec makes it while a confirm prompt is open (#the-confirm-prompt): a probe
// button added to the page can't take focus. It is how a subtest proves that a prompt is open before it checks that
// something didn't happen. Without a prompt the probe takes focus, and gives it back to the element that had it.
function pageIsInert() {
  const probe = document.createElement('button');
  probe.type = 'button';
  probe.textContent = 'probe';
  document.body.append(probe);
  const before = document.activeElement;
  probe.focus();
  const inert = document.activeElement !== probe;
  probe.remove();
  if (!inert && before && before !== document.body) before.focus();
  return inert;
}

// Asserts that a prompt is open, as the positive precondition of a subtest that then checks for no effect.
function assert_prompt_open(description) {
  assert_true(pageIsInert(), `precondition: ${description} should open a confirm prompt, which makes the rest of the page inert (#the-confirm-prompt)`);
}

// Records the events fired at an element, with their properties, for the subtests of the events themselves.
function eventsAt(t, el, types = ['confirm', 'decline']) {
  const seen = [];
  for (const type of types) {
    const listener = (e) => seen.push(e);
    el.addEventListener(type, listener);
    t.add_cleanup(() => el.removeEventListener(type, listener));
  }
  return seen;
}
