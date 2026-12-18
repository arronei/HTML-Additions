// Shared by the hidden-visually tests. Each assertion says what the spec expects and which section says so, so a
// failure reads as a to-do: "<what>: <expectation> (<section>)", followed by the harness's "expected … but got …".
//
// Sections are anchors in https://arronei.github.io/HTML-Additions/hidden-visually/spec/.
'use strict';

// Adds the HTML to the page for the length of one subtest, and returns a lookup by id.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => { container.remove(); });
  return (id) => container.querySelector(`#${id}`);
}

// Restores the URL's fragment after a subtest that navigates to one, without a new fragment navigation.
// history.replaceState() changes the URL only: it doesn't run fragment navigation, so it doesn't reset the document's
// target element (:target keeps matching the last target). A subtest that needs a different target navigates to one.
// Here that is harmless, because the fixture that holds the target is removed after the subtest.
function restore_fragment(t) {
  const hash = location.hash;
  t.add_cleanup(() => { history.replaceState(null, '', hash || location.pathname + location.search); });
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

const px = (value) => parseFloat(value) || 0;

// The size the user agent rule's width: 1px and height: 1px give the element's border box, on each axis. With
// box-sizing: content-box (the initial value), the content box is exactly 1px, so the border box is 1px plus padding
// and border. With box-sizing: border-box (a <button> in some user agents), width: 1px is the border box, which
// can't be smaller than padding plus border, so it is the larger of 1px and those. Either way, an element without
// padding or border has a border box of exactly 1×1px: "It keeps a 1px box, rather than none" (#rendering).
function expected_box(el) {
  const s = getComputedStyle(el);
  const x = px(s.paddingLeft) + px(s.paddingRight) + px(s.borderLeftWidth) + px(s.borderRightWidth);
  const y = px(s.paddingTop) + px(s.paddingBottom) + px(s.borderTopWidth) + px(s.borderBottomWidth);
  const border = s.boxSizing === 'border-box';
  return {
    width: border ? Math.max(1, x) : 1 + x,
    height: border ? Math.max(1, y) : 1 + y,
    how: border ? 'box-sizing: border-box, so the larger of 1px and its padding plus border'
      : `box-sizing: content-box, so a 1px content box plus ${x}px × ${y}px of padding and border`,
  };
}

// The element is visually hidden: rendered, with a box, and styled by the user agent rule in #rendering.
function assert_visually_hidden(el, what) {
  const s = getComputedStyle(el);
  assert_not_equals(s.display, 'none',
    `${what}: should be rendered, not display: none (visually hidden content "is being rendered", #visually-hidden; ` +
    'the [hidden] { display: none } rule skips the visually hidden states, #rendering)');
  assert_greater_than(el.getClientRects().length, 0,
    `${what}: should have a box in the layout tree ("It has a box", #visually-hidden)`);
  assert_equals(s.position, 'absolute', `${what}: position should be absolute (user agent rule, #rendering)`);
  const rect = el.getBoundingClientRect();
  const box = expected_box(el);
  // Exact, not "at most": a 0×0 box is what the spec rules out ("It keeps a 1px box, rather than none", #rendering).
  assert_approx_equals(rect.width, box.width, 0.01,
    `${what}: the border box should be ${box.width}px wide (user agent rule width: 1px; ${box.how}; #rendering)`);
  assert_approx_equals(rect.height, box.height, 0.01,
    `${what}: the border box should be ${box.height}px high (user agent rule height: 1px; ${box.how}; #rendering)`);
  assert_equals(s.overflowX, 'hidden', `${what}: overflow-x should be hidden (user agent rule overflow: hidden, #rendering)`);
  assert_equals(s.overflowY, 'hidden', `${what}: overflow-y should be hidden (user agent rule overflow: hidden, #rendering)`);
  assert_equals(s.clipPath, 'inset(50%)', `${what}: clip-path should be inset(50%) (user agent rule, #rendering)`);
  assert_equals(s.whiteSpace, 'nowrap', `${what}: white-space should be nowrap (user agent rule, #rendering)`);
}

// The element is shown: rendered in the flow, and the user agent rule in #rendering doesn't apply to it, so none of
// the six properties it sets has the rule's value. Used for a visually-until-focus element while it is revealed. A
// browser that treats the keyword as plain hidden fails here, at display, rather than passing because nothing is
// clipped. The elements it is used on have no author styles, so their values are the usual ones.
function assert_shown(el, what) {
  const s = getComputedStyle(el);
  assert_not_equals(s.display, 'none',
    `${what}: should be shown, but display is none (the [hidden] { display: none } rule skips visually-until-focus, #rendering)`);
  assert_greater_than(el.getClientRects().length, 0, `${what}: should have a box in the layout tree`);
  const why = 'the user agent rule doesn\'t apply while the element is revealed (#revealed, #rendering)';
  assert_equals(s.position, 'static', `${what}: position should be static, back in the flow; ${why}`);
  assert_equals(s.clipPath, 'none', `${what}: clip-path should be none; ${why}`);
  assert_equals(s.overflowX, 'visible', `${what}: overflow-x should be visible; ${why}`);
  assert_equals(s.overflowY, 'visible', `${what}: overflow-y should be visible; ${why}`);
  assert_not_equals(s.whiteSpace, 'nowrap', `${what}: white-space should not be nowrap; ${why}`);
  const rect = el.getBoundingClientRect();
  assert_greater_than(rect.width, 1, `${what}: should be wider than 1px (no width: 1px); ${why}`);
  assert_greater_than(rect.height, 1, `${what}: should be higher than 1px (no height: 1px); ${why}`);
}

// The declarations of the user agent rule in #rendering, for a reference element styled by an author rule.
const UA_RULE_DECLARATIONS = 'position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;';

// Every computed property of two elements, compared. Returns the differences as text.
function computed_differences(a, b) {
  const sa = getComputedStyle(a);
  const sb = getComputedStyle(b);
  const out = [];
  for (let i = 0; i < sa.length; i++) {
    const name = sa[i];
    const [va, vb] = [sa.getPropertyValue(name), sb.getPropertyValue(name)];
    if (va !== vb) out.push(`${name}: ${va} (expected ${vb})`);
  }
  return out;
}
