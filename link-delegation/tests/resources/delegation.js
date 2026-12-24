// Helpers for the link delegation tests.
'use strict';

// Adds markup to the page for one test, and returns a function that gets its elements by ID.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => document.getElementById(id);
}

// Records the clicks that reach links, as the links' IDs, and keeps every link from being followed.
function recordLinks(t, type = 'click') {
  const links = [];
  const listener = (event) => {
    const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement && node.hasAttribute('href'));
    if (!link) return;
    links.push(link.id);
    event.preventDefault();
  };
  document.addEventListener(type, listener);
  t.add_cleanup(() => document.removeEventListener(type, listener));
  return links;
}

// Delegation follows the click event in the same task. This leaves room for more events, to show that none come.
const settle = () => new Promise((resolve) => setTimeout(resolve, 50));
