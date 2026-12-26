/**
 * Polyfill for the HTML <include> element, as defined in ../spec/index.bs ("The Include Element").
 *
 * Load it once, in the <head>:  <script src="include-element.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't do what a browser engine can, the code approximates; those spots are
 * marked `TODO:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('HTMLIncludeElement' in window) return; // Native support.

  // §3.1 The include depth limit is the user agent's own choice; this is the polyfill's.
  const INCLUDE_DEPTH_LIMIT = 16;
  const RENDER_BLOCKING_TIMEOUT = 5000;
  const isInclude = (node) => node instanceof Element && node.localName === 'include' && node.namespaceURI === document.documentElement.namespaceURI;

  // §2.2 The DOM interface
  function HTMLIncludeElement() {
    throw new TypeError('Illegal constructor');
  }
  Object.setPrototypeOf(HTMLIncludeElement.prototype, HTMLElement.prototype);
  Object.setPrototypeOf(HTMLIncludeElement, HTMLElement);

  // TODO: arronei: a plain object standing in for DOMTokenList, which script can't construct.
  const tokenLists = new WeakMap();
  function blockingTokens(element) {
    if (tokenLists.has(element)) return tokenLists.get(element);
    const read = () => [...new Set((element.getAttribute('blocking') ?? '').split(/[\t\n\f\r ]+/).filter(Boolean))];
    const write = (tokens) => element.setAttribute('blocking', tokens.join(' '));
    const list = {
      get value() { return element.getAttribute('blocking') ?? ''; },
      set value(value) { element.setAttribute('blocking', value); },
      get length() { return read().length; },
      item: (index) => read()[index] ?? null,
      contains: (token) => read().includes(token),
      add: (...tokens) => write([...new Set([...read(), ...tokens])]),
      remove: (...tokens) => write(read().filter((t) => !tokens.includes(t))),
      toggle(token, force) {
        const has = read().includes(token);
        if (has && force !== true) { list.remove(token); return false; }
        if (!has && force !== false) { list.add(token); return true; }
        return has;
      },
      supports: (token) => token.toLowerCase() === 'render',
      toString: () => list.value,
      [Symbol.iterator]: () => read()[Symbol.iterator](),
    };
    tokenLists.set(element, list);
    return list;
  }

  Object.defineProperties(HTMLIncludeElement.prototype, {
    src: {
      get() {
        const value = this.getAttribute('src');
        if (value === null) return '';
        return URL.parse(value.trim(), document.baseURI)?.href ?? value;
      },
      set(value) { this.setAttribute('src', value); },
    },
    loading: {
      get() { return this.getAttribute('loading')?.toLowerCase() === 'lazy' ? 'lazy' : 'eager'; },
      set(value) { this.setAttribute('loading', value); },
    },
    blocking: {
      get() { return blockingTokens(this); },
      set(value) { this.setAttribute('blocking', value); },
    },
    unsafe: {
      get() { return this.hasAttribute('unsafe'); },
      set(value) { this.toggleAttribute('unsafe', !!value); },
    },
    [Symbol.toStringTag]: { value: 'HTMLIncludeElement' },
  });
  Object.defineProperty(window, 'HTMLIncludeElement', { value: HTMLIncludeElement, writable: true, configurable: true });

  function upgrade(element) {
    if (isInclude(element) && Object.getPrototypeOf(element) !== HTMLIncludeElement.prototype) {
      Object.setPrototypeOf(element, HTMLIncludeElement.prototype);
    }
  }
  const nativeCreateElement = Document.prototype.createElement;
  Document.prototype.createElement = function (...args) {
    const element = nativeCreateElement.apply(this, args);
    upgrade(element);
    return element;
  };

  // §5 Rendering: the user agent style sheet rule.
  const style = document.createElement('style');
  style.textContent = 'include { display: contents; }';
  document.head ? document.head.prepend(style) : document.documentElement.prepend(style);

  // §3.1 State
  const includeUrls = new WeakMap();
  const ANONYMOUS = 'data-include-without-credentials'; // An attribute, so that cloning copies it.
  const crossOriginContent = new WeakSet(); // Includes whose content came from another origin.
  const controllers = new WeakMap();
  const lazyObservers = new WeakMap();

  const parseSrc = (element) => URL.parse(element.getAttribute('src').trim(), document.baseURI);

  // §3.3 Update the include
  async function updateTheInclude(element) {
    controllers.get(element)?.abort();
    controllers.delete(element);
    lazyObservers.get(element)?.disconnect();
    lazyObservers.delete(element);
    if (!element.isConnected || !element.hasAttribute('src')) return finishTheInclude(element);

    const url = parseSrc(element);
    if (!url || isARepeatedInclude(element, url)) return failTheInclude(element);

    if (blockingTokens(element).contains('render')) blockRendering(element);

    const controller = new AbortController();
    controllers.set(element, controller);
    if (element.loading === 'lazy') {
      await theFallbackIsNearTheViewport(element);
      if (controller.signal.aborted) return;
    }

    let html;
    let crossOrigin = false;
    try {
      // Inside a fragment from another origin, no credentials, and nothing that a request with them left in the cache.
      // TODO: arronei: Chromium still sends a TLS client certificate with 'omit', which script can't prevent.
      const anonymous = loadsWithoutCredentials(element);
      const response = await fetch(url, {
        mode: 'cors', credentials: anonymous ? 'omit' : 'same-origin', cache: anonymous ? 'no-store' : 'default',
        signal: controller.signal,
      });
      // A data: URL has no response URL; its origin is opaque, which is never the page's.
      crossOrigin = new URL(response.url || url).origin !== location.origin;
      const type = (response.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
      if (!response.ok || type !== 'text/html') throw new Error(`HTTP ${response.status} ${type}`);
      html = await response.text();
    } catch {
      if (controller.signal.aborted) return;
      controllers.delete(element);
      return failTheInclude(element);
    }
    if (controller.signal.aborted) return;
    controllers.delete(element);
    if (!insertTheIncludedContent(element, html, url, crossOrigin)) return failTheInclude(element);
    finishTheInclude(element);
    element.dispatchEvent(new Event('load'));
  }

  function isARepeatedInclude(element, url) {
    let depth = 0;
    for (let ancestor = element.parentElement; ancestor; ancestor = ancestor.parentElement) {
      if (!isInclude(ancestor)) continue;
      if (++depth >= INCLUDE_DEPTH_LIMIT || includeUrls.get(ancestor) === url.href) return true;
    }
    return false;
  }

  // True for an include that arrived in a fragment from another origin, or is inside one now.
  // TODO: arronei: cloning an include doesn't copy whether its own content came from another origin.
  function loadsWithoutCredentials(element) {
    if (element.hasAttribute(ANONYMOUS)) return true;
    for (let node = element.parentNode; node; node = node.parentNode ?? node.host) {
      if (crossOriginContent.has(node)) return true;
    }
    return false;
  }

  function failTheInclude(element) {
    setTimeout(() => {
      finishTheInclude(element);
      element.dispatchEvent(new Event('error'));
    });
  }

  function finishTheInclude(element) {
    unblockRendering(element);
  }

  // §3.4 Lazy loading. Observes the fallback's elements; with none, it loads at once.
  // TODO: arronei: fallback that is only text isn't observed, so it loads at once.
  function theFallbackIsNearTheViewport(element) {
    const targets = element.querySelectorAll('*');
    if (!targets.length) return Promise.resolve();
    return new Promise((resolve) => {
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        lazyObservers.delete(element);
        resolve();
      }, { rootMargin: '200px' });
      targets.forEach((target) => observer.observe(target));
      lazyObservers.set(element, observer);
    });
  }

  // §3.5 Render-blocking. Hides the page while a render-blocking include loads.
  // TODO: arronei: hides with CSS instead of holding the first paint, and doesn't know whether the page has painted.
  const blockers = new Set();
  const hide = document.createElement('style');
  hide.textContent = 'html { visibility: hidden !important; }';
  function blockRendering(element) {
    if (!element.parentNode || document.readyState !== 'loading') return;
    blockers.add(element);
    document.documentElement.append(hide);
    setTimeout(() => unblockRendering(element), RENDER_BLOCKING_TIMEOUT);
  }
  function unblockRendering(element) {
    blockers.delete(element);
    if (!blockers.size) hide.remove();
  }

  // §4 Insert the included content
  let nextScope = 0;
  function insertTheIncludedContent(element, html, url, crossOrigin) {
    const unsafe = element.hasAttribute('unsafe');
    let fragment;
    if (unsafe) {
      // Scripts parsed this way run when inserted, as the spec's unsafe steps require.
    // TODO: arronei: the spec has CSP treat these scripts as parser-inserted, so 'strict-dynamic' doesn't trust them.
    // A polyfill can't: scripts a page script inserts count as not parser-inserted, so a 'strict-dynamic' policy trusts them.
      const range = document.createRange();
      range.selectNodeContents(element);
      fragment = range.createContextualFragment(html);
    } else {
      // An inert template, so nothing loads or runs before sanitizing.
      // TODO: arronei: parses with <template> as the context, not the include element.
      const template = document.createElement('template');
      template.innerHTML = html;
      fragment = template.content;
    }
    if (url.hash.length > 1) {
      let id;
      try { id = decodeURIComponent(url.hash.slice(1)); } catch { id = url.hash.slice(1); }
      const target = [...fragment.querySelectorAll('[id]')].find((el) => el.id === id);
      if (!target) return false;
      fragment.replaceChildren(target);
    }
    if (!unsafe) sanitize(fragment);
    // §4.2 Styles from another origin are scoped to the include.
    // TODO: arronei: a <style> is rewritten into an @scope rule, so its text changes; a style sheet link can't be
    // scoped from script and is removed.
    if (!unsafe && crossOrigin) {
      if (!element.hasAttribute('data-include-scope')) element.setAttribute('data-include-scope', String(++nextScope));
      const root = `[data-include-scope="${element.getAttribute('data-include-scope')}"]`;
      for (const style of fragment.querySelectorAll('style')) style.textContent = `@scope (${root}) {\n${style.textContent}\n}`;
      for (const link of fragment.querySelectorAll('link[rel~="stylesheet" i]')) link.remove();
    }
    if (crossOrigin || loadsWithoutCredentials(element)) markIncludes(fragment);
    // Before inserting, so nested includes see them.
    includeUrls.set(element, url.href);
    crossOriginContent[crossOrigin ? 'add' : 'delete'](element);
    element.replaceChildren(fragment);
    return true;
  }

  function markIncludes(fragment) {
    for (const include of fragment.querySelectorAll('include')) include.setAttribute(ANONYMOUS, '');
    for (const template of fragment.querySelectorAll('template')) markIncludes(template.content);
  }

  // The include sanitizer configuration, approximated with a list of what to remove.
  // TODO: arronei: removes known-unsafe markup; the Sanitizer's safe default configuration is an allow-list.
  const UNSAFE_ELEMENTS = 'script, iframe, frame, frameset, object, embed, base, meta, noscript, portal, fencedframe, use';
  const URL_ATTRIBUTES = new Set(['href', 'src', 'action', 'formaction', 'xlink:href', 'data', 'poster', 'background']);
  function sanitize(fragment) {
    for (const element of fragment.querySelectorAll(UNSAFE_ELEMENTS)) element.remove();
    for (const element of fragment.querySelectorAll('*')) {
      for (const { name, value } of [...element.attributes]) {
        const lower = name.toLowerCase();
        const unsafeUrl = URL_ATTRIBUTES.has(lower) && /^\s*javascript:/i.test(value.replace(/[\t\n\r]/g, ''));
        if (lower.startsWith('on') || lower === 'srcdoc' || unsafeUrl || (lower === 'unsafe' && isInclude(element))) {
          element.removeAttribute(name);
        }
      }
    }
    for (const template of fragment.querySelectorAll('template')) sanitize(template.content);
  }

  // §3.2 When to load
  function connected(node) {
    if (!(node instanceof Element) || !node.isConnected) return;
    for (const element of [node, ...node.querySelectorAll('include')]) {
      if (!isInclude(element)) continue;
      upgrade(element);
      if (!element.hasAttribute('src')) continue;
      const url = parseSrc(element);
      if (controllers.has(element) || (url && includeUrls.get(element) === url.href)) continue;
      updateTheInclude(element);
    }
  }

  function disconnected(node) {
    if (!(node instanceof Element) || node.isConnected) return;
    for (const element of [node, ...node.querySelectorAll('include')]) {
      if (!isInclude(element)) continue;
      controllers.get(element)?.abort();
      controllers.delete(element);
      lazyObservers.get(element)?.disconnect();
      lazyObservers.delete(element);
      finishTheInclude(element);
    }
  }

  // TODO: arronei: observes the document only; includes inside shadow roots aren't picked up.
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'childList') {
        record.removedNodes.forEach(disconnected);
        record.addedNodes.forEach(connected);
      } else if (isInclude(record.target) && record.target.isConnected) {
        upgrade(record.target);
        updateTheInclude(record.target);
      }
    }
  }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });

  connected(document.documentElement);
})();
