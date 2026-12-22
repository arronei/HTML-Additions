'use strict';

// Inserts markup for one test and removes it afterward. Returns a lookup by id.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = `<style>.pane { overflow: hidden; width: 100px; height: 100px; }</style>${html}`;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => container.querySelector(`#${id}`);
}

// A 100 by 100 pane with overflow: hidden, so there are no scrollbars to change its size. Its content is 500 by 500
// unless `size` says otherwise, so it can scroll 400px each way.
const pane = (id, attributes = '', size = 'width: 500px; height: 500px') =>
  `<div id="${id}" class="pane" ${attributes}><div style="${size}"></div></div>`;

// The spec moves the group while the source is scrolled. A polyfill can only move it when the scroll event fires, at
// the next frame, so tests check after a frame, except the one that checks the timing itself.
const frame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

const offsets = (...panes) => panes.map((p) => [p.scrollTop, p.scrollLeft]);

// A wrapper for the group "g", and a pane of it.
const group = (inner, attributes = '') => `<div scrollsync="g" ${attributes}>${inner}</div>`;
const member = (id, attributes = '', size = undefined) => pane(id, `name="g" ${attributes}`, size);

// Names an element in assertion messages, which read "<what>: <what the spec expects> (<section>)", where <section> is
// an anchor in https://arronei.github.io/HTML-Additions/scrollsync-attribute/spec/.
const describe = (el) => (el === document.documentElement ? 'the viewport' : `#${el.id || el.localName}`);

// Positive precondition for a subtest that checks that something does NOT move: shows, in the same subtest, that the
// feature is there, because a pane of the same group as `source` followed it. Without the feature this fails, so the
// "doesn't move" assertions after it can't pass vacuously.
async function assert_group_moves(source, follower, top = 100) {
  assert_not_equals(source.scrollTop, top, `precondition: ${describe(source)} starts away from ${top}`);
  source.scrollTop = top;
  assert_equals(source.scrollTop, top, `precondition: ${describe(source)} can be scrolled to ${top}`);
  await frame();
  assert_equals(follower.scrollTop, top,
    `precondition: ${describe(follower)}, a pane of the same scroll sync group, follows ${describe(source)} (#synchronizing)`);
}

// Waits for the next scrollend event at a target, or a timeout, so a test can't hang when none comes.
function scrollend(target, ms = 3000) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), ms);
    target.addEventListener('scrollend', () => { clearTimeout(timer); resolve(true); }, { once: true });
  });
}

// Loads the proposal's polyfill into a document a test makes, such as an iframe's srcdoc, when the test itself runs
// with ?polyfill (resources/testharnessreport.js loads it into the test's own document only). Without ?polyfill it adds
// nothing, so the conformance tests still test the browser alone.
const polyfillTag = () => (new URLSearchParams(location.search).has('polyfill')
  ? `<script src="${new URL('../polyfill/scrollsync-attribute.js', location.href)}"><\/script>` : '');

// Escapes markup for an attribute value, such as srcdoc.
const attr = (html) => html.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
