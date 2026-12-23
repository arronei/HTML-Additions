'use strict';

// Inserts markup for one test and removes it afterward.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (selector) => container.querySelector(selector);
}

// Resolves with the name of the first load or error event the include fires, or "no event" after 3 seconds. A
// browser without HTMLIncludeElement (the spec's own feature detection, #example-idl) never fires either, so there it
// doesn't wait: every subtest that expects an event fails at once instead of timing the file out.
const loaded = (include) => new Promise((resolve) => {
  if (!('HTMLIncludeElement' in self)) {
    resolve('no event (this browser has no HTMLIncludeElement)');
    return;
  }
  include.addEventListener('load', () => resolve('load'), { once: true });
  include.addEventListener('error', () => resolve('error'), { once: true });
  step_timeout(() => resolve('no event'), 3000);
});

// Sections named in assertion messages are anchors in this spec.
const SPEC = 'https://arronei.github.io/HTML-Additions/include-element/spec/';

// The positive precondition for subtests that assert that something does NOT happen (no event, no request, nothing
// removed, nothing changed): the browser has the feature at all. Without it such a subtest would pass in any browser.
function assert_include_supported() {
  assert_true('HTMLIncludeElement' in self,
    'precondition: the browser implements the include element (HTMLIncludeElement is exposed on Window, #the-idl)');
  assert_true(document.createElement('include') instanceof self.HTMLIncludeElement,
    'precondition: createElement("include") returns an HTMLIncludeElement (#the-idl)');
}

// A second precondition for the same subtests: an include that the subtest adds now, for a fragment that exists, does
// load, and by then anything else the subtest started at the same time would have loaded too. Resolves once it has.
async function control_include_loads(t, url = 'resources/header.html?control') {
  assert_include_supported();
  const control = document.createElement('include');
  control.src = url;
  const event = loaded(control);
  document.body.append(control);
  t.add_cleanup(() => control.remove());
  assert_equals(await event, 'load', 'precondition: a control include for a fragment that exists loads (#updating-the-include)');
  return control;
}

// Records the load and error events an include fires, in order.
function record_events(include) {
  const events = [];
  for (const type of ['load', 'error']) include.addEventListener(type, () => events.push(type));
  return events;
}

// A URL for this file on another origin, which serves it without CORS headers.
function crossOrigin(path) {
  const url = new URL(path, location.href);
  // Locally, localhost and 127.0.0.1 are different origins; on a WPT server, www1 is another subdomain.
  url.hostname = { localhost: '127.0.0.1', '127.0.0.1': 'localhost' }[url.hostname] ?? `www1.${url.hostname}`;
  return url.href;
}

// A data: URL that serves this HTML.
const htmlUrl = (html) => 'data:text/html,' + encodeURIComponent(html);

// Resolves after a few tasks, long enough for anything queued to have run.
const settle = () => new Promise((resolve) => step_timeout(resolve, 100));

// Waits until the include, or an include inside it, has loaded or failed: polls, since nested includes are new elements.
async function until(t, check) {
  for (let i = 0; i < 60 && !check(); i++) await new Promise((resolve) => t.step_timeout(resolve, 50));
  return !!check();
}

// A blob: URL that serves this HTML. Unlike a data: URL it has the page's own origin, so a fragment from it is not
// "from another origin" (#scoped-styles). type is the blob's type, which becomes the response's Content-Type.
function blobUrl(t, html, type = 'text/html') {
  const url = URL.createObjectURL(new Blob([html], { type }));
  t.add_cleanup(() => URL.revokeObjectURL(url));
  return url;
}

// The include sanitizer configuration (#include-sanitizer-configuration), built with the Sanitizer API from the
// browser's own built-in safe default configuration: "the built-in safe default configuration, with these elements
// and attributes also allowed": include (src, loading, blocking), style (media, blocking), link (rel, href, media,
// crossorigin, integrity, blocking), and style, id and class on any HTML element. Passing it to setHTML(), which
// sanitizes safely, gives what an include must insert: "sanitize fragment given the include sanitizer configuration
// and true" (#inserting).
function include_sanitizer() {
  const HTML = 'http://www.w3.org/1999/xhtml';
  const extra = {
    include: ['src', 'loading', 'blocking'],
    style: ['media', 'blocking'],
    link: ['rel', 'href', 'media', 'crossorigin', 'integrity', 'blocking'],
  };
  const config = new Sanitizer().get();
  for (const name of Object.keys(extra)) {
    if (!config.elements.some((element) => element.name === name && element.namespace === HTML)) {
      config.elements.push({ name, namespace: HTML, attributes: [] });
    }
  }
  const global = new Set((config.attributes ?? []).map((attribute) => attribute.name));
  for (const element of config.elements) {
    if (element.namespace !== HTML) continue;
    const have = new Set((element.attributes ?? []).map((attribute) => attribute.name));
    element.attributes ??= [];
    for (const name of [...(extra[element.name] ?? []), 'style', 'id', 'class']) {
      if (!have.has(name) && !global.has(name)) element.attributes.push({ name, namespace: null });
    }
  }
  return new Sanitizer(config);
}

// What a sanitized include must hold for this markup, as innerHTML: the markup parsed with an include element as the
// context and sanitized with the include sanitizer configuration.
function expected_sanitized(html) {
  const reference = document.createElement('include');
  reference.setHTML(html, { sanitizer: include_sanitizer() });
  return reference.innerHTML;
}
