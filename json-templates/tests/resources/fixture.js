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

// Resolves with the name of the first load or error event the template fires, or "no event" after 3 seconds.
const loaded = (template) => new Promise((resolve) => {
  template.addEventListener('load', () => resolve('load'), { once: true });
  template.addEventListener('error', () => resolve('error'), { once: true });
  step_timeout(() => resolve('no event'), 3000);
});

// A URL for this JSON file on another origin, which serves it without CORS headers.
function crossOrigin(path) {
  const url = new URL(path, location.href);
  // Locally, localhost and 127.0.0.1 are different origins; on a WPT server, www1 is another subdomain.
  url.hostname = { localhost: '127.0.0.1', '127.0.0.1': 'localhost' }[url.hostname] ?? `www1.${url.hostname}`;
  return url.href;
}

// Resolves after a few tasks, long enough for anything queued to have run.
const settle = () => new Promise((resolve) => step_timeout(resolve, 100));

const cells = (element) => [...element.querySelectorAll('tr')].map((tr) => [...tr.cells].map((td) => td.textContent));
const attributes = (element) => Object.fromEntries([...element.attributes].map((a) => [a.name, a.value]));
