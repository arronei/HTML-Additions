/**
 * Polyfill for the HTML `autocurrent` attribute, as defined in ../spec/index.bs ("The Autocurrent Attribute").
 *
 * Load it once, anywhere in the page:  <script src="autocurrent-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't do what a browser engine can, the code approximates; README.md lists those spots.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('autoCurrent' in HTMLElement.prototype) return; // Native support.

  // §2.1 The content attribute: an enumerated attribute with the states page, section, and none.
  // The missing value default is none; the invalid value default, and the empty string, are page.
  function autocurrentState(el) {
    const value = el.getAttribute('autocurrent');
    if (value === null) return 'none';
    return value.toLowerCase() === 'section' ? 'section' : 'page';
  }

  // §2.2 The IDL attribute, limited to only known values.
  Object.defineProperty(HTMLElement.prototype, 'autoCurrent', {
    configurable: true,
    enumerable: true,
    get() { const state = autocurrentState(this); return state === 'none' ? '' : state; },
    set(value) { this.setAttribute('autocurrent', value); },
  });

  // §2.1 Candidate links: a and area elements with href, inside a current-link container.
  const isLink = (el) => (el instanceof HTMLAnchorElement || el instanceof HTMLAreaElement) && el.hasAttribute('href');
  const container = (el) => el.parentElement?.closest('[autocurrent]') ?? null;

  // §3.1 Comparing URLs. The URL API has no fragment-is-null or opaque-path flags, so read them off the
  // serialization: '#' always starts the fragment, and only hierarchical paths start with '/'.
  const hasFragment = (url) => url.href.includes('#');
  const hasOpaquePath = (url) => !url.pathname.startsWith('/');

  function pathOf(url) {
    const path = url.pathname.slice(1).split('/');
    if (path.length > 1 && path.at(-1) === '') path.pop();
    return path;
  }

  function trim(url) {
    const result = new URL(url);
    result.hash = '';
    result.search = '';
    if (!hasOpaquePath(result)) result.pathname = `/${pathOf(result).join('/')}`;
    return result.href;
  }

  const isTheCurrentPage = (link, page) => !hasFragment(link) && trim(link) === trim(page);

  function isASectionOf(link, page) {
    if (hasFragment(link) || hasOpaquePath(link) || hasOpaquePath(page)) return false;
    if (link.protocol !== page.protocol || link.host !== page.host) return false;
    const prefix = pathOf(link);
    const path = pathOf(page);
    if (prefix.length === 1 && prefix[0] === '') return false;
    return prefix.length <= path.length && prefix.every((segment, i) => segment === path[i]);
  }

  // §3.2 The current value of a link
  function currentValue(el, page) {
    let url;
    try {
      url = new URL(el.getAttribute('href'), el.baseURI);
    } catch {
      return null;
    }
    if (isTheCurrentPage(url, page)) return 'page';
    if (autocurrentState(container(el)) === 'section' && isASectionOf(url, page)) return 'true';
    return null;
  }

  // §3.3 The automatic current state. The spec keeps it inside the browser and writes nothing. Script can't set
  // accessibility state on an ordinary link, so the polyfill writes a real aria-current attribute on each link
  // whose state isn't null, and removes it when the state becomes null. That is the design in the spec's
  // "Writing aria-current into the markup" alternate.
  let automaticallyCurrent = new Set();
  let currentLinksUpdateQueued = false;

  // Records of author changes. An author change to aria-current hands that link back to the author.
  function handleMutations(records) {
    for (const record of records) {
      if (record.attributeName === 'aria-current') automaticallyCurrent.delete(record.target);
    }
  }

  function updateTheCurrentLinks() {
    handleMutations(observer.takeRecords());
    currentLinksUpdateQueued = false;
    const page = new URL(document.URL);
    const marked = new Set();
    // TODO: arronei: rescans every link in every container on any relevant change, O(links); track
    // changed subtrees if pages with thousands of links need it.
    for (const el of document.querySelectorAll('[autocurrent] a[href], [autocurrent] area[href]')) {
      if (!isLink(el)) continue;
      if (el.hasAttribute('aria-current') && !automaticallyCurrent.has(el)) continue; // The author set it.
      const value = currentValue(el, page);
      if (value === null) continue;
      marked.add(el);
      if (el.getAttribute('aria-current') !== value) el.setAttribute('aria-current', value);
    }
    for (const el of automaticallyCurrent) if (!marked.has(el)) el.removeAttribute('aria-current');
    automaticallyCurrent = marked;
    observer.takeRecords(); // Our own changes don't count as the author's.
  }

  function queueACurrentLinksUpdate() {
    if (currentLinksUpdateQueued) return;
    currentLinksUpdateQueued = true;
    queueMicrotask(updateTheCurrentLinks);
  }

  // DOM changes: the mutation observer's callback is itself a microtask, so update in it directly.
  const observer = new MutationObserver((records) => {
    handleMutations(records);
    updateTheCurrentLinks();
  });
  observer.observe(document, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['href', 'autocurrent', 'aria-current'],
  });

  // URL changes: the Navigation API reports every same-document change, including intercepted navigations.
  // Browsers without it get history.pushState() and replaceState(), back and forward, and fragment changes.
  window.navigation?.addEventListener('currententrychange', queueACurrentLinksUpdate);
  for (const name of ['pushState', 'replaceState']) {
    const original = History.prototype[name];
    History.prototype[name] = function (...args) {
      const result = original.apply(this, args);
      queueACurrentLinksUpdate();
      return result;
    };
  }
  addEventListener('popstate', queueACurrentLinksUpdate);
  addEventListener('hashchange', queueACurrentLinksUpdate);

  // §3.5 :current-page and :current-section. Script can't add pseudo-classes, so matches() answers for them,
  // after bringing the links up to date so the answer is never a microtask behind.
  const STATES = { ':current-page': 'page', ':current-section': 'true' };
  const matches = Element.prototype.matches;
  Element.prototype.matches = function (selectors) {
    const state = STATES[String(selectors).trim()];
    if (!state) return matches.call(this, selectors);
    updateTheCurrentLinks();
    return automaticallyCurrent.has(this) && this.getAttribute('aria-current') === state;
  };

  queueACurrentLinksUpdate();
})();
