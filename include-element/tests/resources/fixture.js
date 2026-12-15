'use strict';

// Inserts markup for one test and removes it afterward.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (selector) => container.querySelector(selector);
}

// Resolves with the name of the first load or error event the include fires, or "no event" after 3 seconds.
const loaded = (include) => new Promise((resolve) => {
  include.addEventListener('load', () => resolve('load'), { once: true });
  include.addEventListener('error', () => resolve('error'), { once: true });
  step_timeout(() => resolve('no event'), 3000);
});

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
