// Shared by the enabledby-attribute tests. Each assertion says what the spec expects and which section says so, so a
// failure reads as a to-do: "<what>: <expectation> (<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/HTML-Additions/enabledby-attribute/spec/.
'use strict';

// Adds the HTML to the page, inside a new element (a <div>, or a <form> when tag is 'form'), for the length of one
// subtest, and returns a lookup by id inside it. $.root is the container. Nothing is awaited, so a subtest about
// timing can check the state at once: "Whether an element is dormant is worked out on demand … so it is always
// current" (#dormant-elements).
function fixture(t, html, tag = 'div') {
  const container = document.createElement(tag);
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => { container.remove(); });
  const $ = (id) => container.querySelector(`#${CSS.escape(id)}`);
  $.root = container;
  return $;
}

// The same, and then waits a task. For subtests about something other than timing: a script implementation sees
// inserted markup only through a MutationObserver, a microtask late. live-updates.html checks that native support is
// current at once.
async function inserted(t, html, tag) {
  const $ = fixture(t, html, tag);
  await settled(t);
  return $;
}

const settled = (t) => new Promise((resolve) => t.step_timeout(resolve, 0));

// Focus moves in "update the rendering", after animation frame callbacks (#focus), so wait for two frames.
const rendered = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// A form's entry list, as "name=value&…", from FormData (which constructs the entry list).
const entries = (form) => [...new FormData(form)].map(([name, value]) => `${name}=${value}`).join('&');

// Dormancy is read through :dormant. In a browser without the feature, matches(':dormant') throws a SyntaxError, so
// both of these fail there: each is a positive check that the feature is active.
function assert_dormant(el, what, why) {
  assert_true(el.matches(':dormant'), `${what}: should be dormant, and match :dormant (${why})`);
}
function assert_not_dormant(el, what, why) {
  assert_false(el.matches(':dormant'), `${what}: should not be dormant, so should not match :dormant (${why})`);
}

// Form controls in a dormant subtree are disabled (#patch-disabled).
function assert_disabled(el, what, why = 'it is in a dormant subtree, #patch-disabled') {
  assert_true(el.matches(':disabled'), `${what}: should be disabled, and match :disabled (${why})`);
  assert_false(el.matches(':enabled'), `${what}: should not match :enabled (${why})`);
}
function assert_enabled(el, what, why) {
  assert_false(el.matches(':disabled'), `${what}: should not be disabled (${why})`);
}

// Not rendered: display: none from the user agent style sheet's :dormant rule, so no box (#the-dormant-pseudo-class).
function assert_not_rendered(el, what, why = 'the user agent rule :dormant { display: none; }, #the-dormant-pseudo-class') {
  assert_equals(el.getClientRects().length, 0, `${what}: should have no box (${why})`);
}

// Names an element in a message without printing its whole subtree.
function describe(el) {
  if (!el) return 'nothing';
  if (el === document.body) return 'the body';
  return `<${el.localName}${el.id ? ` id="${el.id}"` : ''}>`;
}

function assert_focused(el, what) {
  assert_true(document.activeElement === el,
    `${what}; expected focus on ${describe(el)}, but it is on ${describe(document.activeElement)}`);
}
