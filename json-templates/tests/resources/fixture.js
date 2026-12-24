'use strict';

// Inserts markup for one test and removes it afterward.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (selector) => container.querySelector(selector);
}

// A data: URL that serves this JSON value, or this text as is.
const dataUrl = (value) => 'data:application/json,' + encodeURIComponent(typeof value === 'string' ? value : JSON.stringify(value));

// The precondition of every subtest: the browser has the feature, by the spec's own feature detection (#example-idl).
// A subtest that asserts that something does NOT happen would otherwise pass in any browser, and one that waits for
// an event would time the file out.
function assert_json_templates_supported() {
  assert_true('json' in HTMLTemplateElement.prototype,
    'precondition: the browser implements JSON templates (json is in HTMLTemplateElement.prototype, #json-idl-attribute)');
}

// Resolves with the name of the first load or error event the template fires, or "no event" after 3 seconds. In a
// browser without the feature it rejects at once.
async function loaded(template) {
  assert_json_templates_supported();
  return new Promise((resolve) => {
    template.addEventListener('load', () => resolve('load'), { once: true });
    template.addEventListener('error', () => resolve('error'), { once: true });
    step_timeout(() => resolve('no event'), 3000);
  });
}

// Records the load and error events a template fires, in order.
function record_events(template) {
  const events = [];
  for (const type of ['load', 'error']) template.addEventListener(type, () => events.push(type));
  return events;
}

// A second precondition for subtests that assert that no load, event or rendering happens: a template that is added
// now does load and render, and by then whatever the subtest started before would have happened too.
async function control_template_loads(t) {
  assert_json_templates_supported();
  const $ = fixture(t, `<template id="control" json="${dataUrl({ v: 'control' })}"><i key="v"></i></template><p template="control"></p>`);
  assert_equals(await loaded($('template')), 'load', 'precondition: a control template with a good URL loads (#loading-json-data)');
  assert_equals($('p').textContent, 'control', 'precondition: and renders into its host (#rendering-a-template)');
  await settle();
}

// Renders these items, set through the data property, into a host, and returns a lookup inside the host. The setter
// renders before it returns (#json-idl-attribute), so there is nothing to wait for. host is the host's tag name.
let render_count = 0;
function render_data(t, items, templateHtml, host = 'div') {
  assert_json_templates_supported();
  const id = `render-data-${++render_count}`;
  const $ = fixture(t, `<template id="${id}">${templateHtml}</template><${host} id="host" template="${id}"><!--fallback--></${host}>`);
  $('template').data = items;
  assert_false($('#host').firstChild?.nodeType === Node.COMMENT_NODE,
    'precondition: setting data renders the host at once, and the fallback is gone (#json-idl-attribute)');
  const lookup = (selector) => $(`#host ${selector}`);
  lookup.host = $('#host');
  lookup.template = $('template');
  return lookup;
}

// A URL for this JSON file on another origin, which serves it without CORS headers.
function crossOrigin(path) {
  const url = new URL(path, location.href);
  // Locally, localhost and 127.0.0.1 are different origins; on a WPT server, www1 is another subdomain.
  url.hostname = { localhost: '127.0.0.1', '127.0.0.1': 'localhost' }[url.hostname] ?? `www1.${url.hostname}`;
  return url.href;
}

// Resolves after a few tasks, long enough for anything queued to have run.
const settle = () => new Promise((resolve) => step_timeout(resolve, 100));

// Runs the microtasks that are queued now, and those that they queue, but no task.
async function microtasks() {
  for (let i = 0; i < 20; i++) await Promise.resolve();
}

const cells = (element) => [...element.querySelectorAll('tr')].map((tr) => [...tr.cells].map((td) => td.textContent));
const attributes = (element) => Object.fromEntries([...element.attributes].map((a) => [a.name, a.value]));
