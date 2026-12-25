/**
 * Polyfill for click-to-load iframes, <iframe loading="interaction" poster="...">, as defined in
 * ../spec/index.bs ("Click-to-Load Iframes").
 *
 * Load it once, as early as possible, in the <head>:  <script src="iframe-poster.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Script can't stop the browser from sending the frame's request: it cancels the frame before its
 * document runs and draws the facade into the frame's blank document instead. See README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('poster' in HTMLIFrameElement.prototype) return; // Native support.

  const isInteraction = (el) => /^interaction$/i.test(el.getAttribute('loading') ?? '');

  // §2.8 The IDL attributes: poster reflects as a URL; loading knows the interaction keyword.
  Object.defineProperty(HTMLIFrameElement.prototype, 'poster', {
    configurable: true,
    enumerable: true,
    get() {
      const value = this.getAttribute('poster');
      if (value === null) return '';
      try { return new URL(value.trim(), this.baseURI).href; } catch { return value; }
    },
    set(value) { this.setAttribute('poster', value); },
  });
  const loading = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'loading');
  Object.defineProperty(HTMLIFrameElement.prototype, 'loading', {
    ...loading,
    get() { return isInteraction(this) ? 'interaction' : loading.get.call(this); },
  });

  // §2.9 The embed and object elements get loading (eager or interaction) and poster too.
  const isPlugin = (el) => el instanceof HTMLEmbedElement || el instanceof HTMLObjectElement;
  const isHost = (el) => el instanceof HTMLIFrameElement || isPlugin(el);
  const resourceAttribute = (el) => el instanceof HTMLObjectElement ? 'data' : 'src';
  const held = new WeakMap(); // A waiting embed or object's own src or data, while the facade stands in for it.
  const absolute = (el, value) => { try { return new URL(value.trim(), el.baseURI).href; } catch { return value; } };
  for (const [Interface, name] of [[HTMLEmbedElement, 'src'], [HTMLObjectElement, 'data']]) {
    Object.defineProperty(Interface.prototype, 'poster', Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'poster'));
    Object.defineProperty(Interface.prototype, 'loading', {
      configurable: true,
      enumerable: true,
      get() { return isInteraction(this) ? 'interaction' : 'eager'; },
      set(value) { this.setAttribute('loading', value); },
    });
    // TODO: arronei: while the element waits, its src or data content attribute holds the facade. The IDL
    // attribute still returns the author's URL.
    const native = Object.getOwnPropertyDescriptor(Interface.prototype, name);
    Object.defineProperty(Interface.prototype, name, {
      ...native,
      get() { return held.has(this) ? absolute(this, held.get(this)) : native.get.call(this); },
    });
  }

  // §2.3 Waiting for interaction
  const waiting = new Set();
  const interacted = new WeakSet();
  const activatedOrigin = new WeakMap(); // The origin the element loaded from when it stopped waiting.
  const addedAttributes = new WeakMap(); // The role, aria-label, and tabindex the polyfill set.

  // The author's resource: for a waiting embed or object, the one the polyfill is holding.
  const resourceOf = (el) => held.get(el) ?? el.getAttribute(resourceAttribute(el));

  function hasSomethingToLoad(el) {
    if (el instanceof HTMLIFrameElement && el.hasAttribute('srcdoc')) return true;
    const src = resourceOf(el)?.trim();
    return !!src && src !== 'about:blank';
  }

  // The resource origin. An opaque origin, such as a data: URL's, is null: it never equals another.
  function resourceOrigin(el) {
    if (el instanceof HTMLIFrameElement && el.hasAttribute('srcdoc')) return location.origin;
    try {
      const origin = new URL(resourceOf(el), el.baseURI).origin;
      return origin === 'null' ? null : origin;
    } catch { return null; }
  }

  function willWaitForInteraction(el) {
    if (!isInteraction(el) || !hasSomethingToLoad(el)) return false;
    if (interacted.has(el)) {
      const origin = resourceOrigin(el);
      if (origin !== null && origin === activatedOrigin.get(el)) return false;
      interacted.delete(el); // Another origin: the user hasn't agreed to it, so wait again.
      activatedOrigin.delete(el);
    }
    return true;
  }

  const isBlank = (el) => { try { return el.contentDocument?.URL === 'about:blank'; } catch { return false; } };

  // §2.4 Changes to processing the iframe attributes. The browser has already started the
  // navigation, so cancel it.
  function processTheIframeAttributes(el) {
    if (isPlugin(el)) return processThePluginAttributes(el);
    if (!el.isConnected || !willWaitForInteraction(el)) return;
    watchForNavigation(el);
    if (isBlank(el)) {
      el.contentWindow.stop();
      waiting.add(el);
      exposeAsButton(el);
      renderTheFacade(el);
    } else if (reloadable.has(el)) {
      // The frame had loaded and is now pointed at another origin. Put a blank document back, and draw the
      // facade when it arrives. location.replace() is allowed across origins.
      waiting.add(el);
      exposeAsButton(el);
      try { el.contentWindow.location.replace('about:blank'); } catch { /* Detached. */ }
    }
  }

  // §2.6 Navigating a waiting frame. A link, form, or script navigated the frame while it waited: the wait is
  // over, and the frame shows what was loaded. Also draws the facade once a blank document is back.
  const reloadable = new WeakSet(); // Frames the user or a script has loaded at least once.
  const watched = new WeakSet();
  function watchForNavigation(el) {
    if (watched.has(el)) return;
    watched.add(el);
    el.addEventListener('load', () => {
      if (!waiting.has(el)) return;
      if (isBlank(el)) { if (!facadeDocuments.has(el.contentDocument)) renderTheFacade(el); return; }
      waiting.delete(el);
      interacted.add(el);
      reloadable.add(el);
      let origin;
      try { origin = el.contentWindow.location.origin; } catch { origin = undefined; } // Unknown across origins.
      if (origin) activatedOrigin.set(el, origin); else activatedOrigin.delete(el);
      removeAddedAttributes(el);
    });
  }

  function removeAddedAttributes(el) {
    for (const name of addedAttributes.get(el) ?? []) el.removeAttribute(name);
    addedAttributes.delete(el);
  }

  // §2.5 Activation
  const ownLoads = new WeakSet();
  function loadAnIframeWaitingForInteraction(el) {
    if (!waiting.delete(el)) return;
    interacted.add(el);
    reloadable.add(el);
    const origin = resourceOrigin(el);
    if (origin) activatedOrigin.set(el, origin); else activatedOrigin.delete(el);
    removeAddedAttributes(el);
    ownLoads.add(el); // The observer must not take the change below for a new resource.
    if (isPlugin(el)) { // Put the author's resource back, which loads it.
      const value = held.get(el);
      held.delete(el);
      facades.delete(el);
      el.setAttribute(resourceAttribute(el), value);
      return;
    }
    // Setting the attribute again navigates, and honors loading="lazy" if the page switched to it.
    const name = el.hasAttribute('srcdoc') ? 'srcdoc' : 'src';
    el.setAttribute(name, el.getAttribute(name));
  }

  // §2.9 A waiting embed or object. Script can't draw into either, and an embed without a resource has no box, so
  // the facade is an SVG document that stands in as the element's resource until the user activates it.
  // TODO: arronei: clicks on that document don't reach this page, so the element ignores the pointer and the
  // polyfill takes clicks by their position. The pointer shows no hand cursor over it.
  const facades = new WeakMap(); // element to the facade URL the polyfill last set
  const xml = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function processThePluginAttributes(el) {
    if (!el.isConnected) return;
    if (!waiting.has(el) && !willWaitForInteraction(el)) return;
    const name = resourceAttribute(el);
    if (!held.has(el)) held.set(el, el.getAttribute(name));
    waiting.add(el);
    exposeAsButton(el);
    const style = getComputedStyle(el);
    const poster = el.hasAttribute('poster') ? `<image href="${xml(el.poster)}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"/>` : '';
    const caption = el.title ? `<rect width="100%" height="2.2em" fill="${captionBand(style.color)}"/><text x="0.75em" y="1.45em" fill="${xml(style.color)}">${xml(el.title)}</text>` : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" style="font: ${xml(style.font)}">${poster}${caption}`
      + '<svg x="50%" y="50%" overflow="visible"><rect x="-34" y="-24" width="68" height="48" rx="12" fill="rgb(0 0 0 / 0.7)"/><path d="M-6 -10 L10 0 L-6 10 Z" fill="white"/></svg></svg>';
    const url = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    if (facades.get(el) === url && el.getAttribute(name) === url) return;
    facades.set(el, url);
    el.setAttribute(name, url);
  }
  const hit = (el, x, y) => { const r = el.getBoundingClientRect(); return x >= r.left && x < r.right && y >= r.top && y < r.bottom; };
  document.addEventListener('click', (event) => {
    if (ownClicks.has(event) || !event.isTrusted) return;
    const el = [...waiting].find((w) => isPlugin(w) && hit(w, event.clientX, event.clientY));
    if (el) fireAClickEvent(el);
  }, true);

  // The click the polyfill fires for a click or a key press on the facade, so pages can cancel it.
  const ownClicks = new WeakSet();
  function fireAClickEvent(el) {
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, composed: true, view: window });
    ownClicks.add(event);
    if (el.dispatchEvent(event)) loadAnIframeWaitingForInteraction(el);
  }

  // Activation behavior for clicks on the iframe element itself, such as iframe.click().
  // TODO: arronei: runs in a bubbling listener on window, so a listener added later on window can
  // still cancel the click after the frame has started loading.
  window.addEventListener('click', (event) => {
    if (!ownClicks.has(event) && waiting.has(event.target) && !event.defaultPrevented) {
      loadAnIframeWaitingForInteraction(event.target);
    }
  });

  // Enter activates on key down and Space on key up, as for a button.
  function onKey(el, event) {
    if (!waiting.has(el) || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === ' ') event.preventDefault();
    if ((event.type === 'keydown' && event.key === 'Enter') || (event.type === 'keyup' && event.key === ' ')) {
      event.preventDefault();
      fireAClickEvent(el);
    }
  }
  for (const type of ['keydown', 'keyup']) {
    document.addEventListener(type, (event) => {
      if (isHost(event.target)) onKey(event.target, event);
    });
  }

  // Accessibility considerations: the iframe is a button named by its title, and one tab stop.
  function accessibleName(el) {
    if (el.title) return el.title;
    if (el.hasAttribute('srcdoc')) return 'Load embedded content';
    try { return `Load content from ${new URL(resourceOf(el), el.baseURI).host}`; } catch { return 'Load embedded content'; }
  }

  function exposeAsButton(el) {
    const added = addedAttributes.get(el) ?? [];
    for (const [name, value] of [['role', 'button'], ['tabindex', '0'], ...(isPlugin(el) ? [['data-poster-waiting', '']] : [])]) {
      if (!el.hasAttribute(name)) { el.setAttribute(name, value); added.push(name); }
    }
    if (!el.hasAttribute('aria-label') || added.includes('aria-label')) {
      el.setAttribute('aria-label', accessibleName(el));
      if (!added.includes('aria-label')) added.push('aria-label');
    }
    addedAttributes.set(el, added);
  }

  // §3.1 The facade, drawn into the frame's blank document.
  const facadeDocuments = new WeakSet();

  function captionBand(color) {
    const [r, g, b] = color.match(/[\d.]+/g).map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 128 ? 'rgb(0 0 0 / 0.55)' : 'rgb(255 255 255 / 0.7)';
  }

  function renderTheFacade(el) {
    const doc = el.contentDocument;
    const style = getComputedStyle(el);
    // TODO: arronei: the spec's UA style sheet sets object-fit: cover while waiting; the polyfill
    // can't tell an author's fill from the initial value, so it treats fill as cover.
    const fit = style.objectFit === 'fill' ? 'cover' : style.objectFit;
    doc.documentElement.innerHTML = `<head><style>
      html, body { margin: 0; block-size: 100%; overflow: hidden; }
      body { position: relative; cursor: pointer; user-select: none; font: ${style.font}; color: ${style.color}; }
      img { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; object-fit: ${fit}; object-position: ${style.objectPosition}; }
      p { position: absolute; inset: 0 0 auto; margin: 0; padding: 0.5em 0.75em; background: ${captionBand(style.color)}; }
      p:empty { display: none; }
      div { position: absolute; inset: 50% auto auto 50%; translate: -50% -50%; inline-size: 68px; block-size: 48px;
            border-radius: 12px; background: rgb(0 0 0 / 0.7); }
      div::after { content: ""; position: absolute; inset: 14px 24px 14px 28px; background: white;
                   clip-path: polygon(0 0, 100% 50%, 0 100%); }
    </style></head><body aria-hidden="true"><p></p><div></div></body>`;
    if (el.hasAttribute('poster')) {
      const img = doc.createElement('img');
      img.alt = '';
      img.loading = 'lazy';
      img.src = el.poster;
      doc.body.prepend(img);
    }
    doc.querySelector('p').textContent = el.title;
    if (facadeDocuments.has(doc)) return;
    facadeDocuments.add(doc);
    // A click anywhere on the facade activates the iframe, through a click event the page can cancel.
    doc.addEventListener('click', (event) => { event.preventDefault(); fireAClickEvent(el); });
    doc.addEventListener('keydown', (event) => onKey(el, event));
    doc.addEventListener('keyup', (event) => onKey(el, event));
  }

  function forget(el) {
    waiting.delete(el);
    interacted.delete(el);
    activatedOrigin.delete(el);
    reloadable.delete(el);
    if (held.has(el)) { // Give a removed embed or object its own resource back.
      const value = held.get(el);
      held.delete(el);
      facades.delete(el);
      removeAddedAttributes(el);
      el.setAttribute(resourceAttribute(el), value);
    }
  }

  const style = new CSSStyleSheet();
  style.replaceSync(':is(embed, object)[data-poster-waiting] { pointer-events: none; }');
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, style];

  const iframesIn = (node) => isHost(node) ? [node]
    : node.querySelectorAll ? node.querySelectorAll('iframe, embed, object') : [];

  // Watch for iframes and the attributes that change what they load or show.
  // TODO: arronei: doesn't look inside shadow roots.
  new MutationObserver((records) => {
    for (const record of records) {
      const el = record.target;
      if (record.type === 'childList') {
        for (const node of record.removedNodes) for (const frame of iframesIn(node)) forget(frame);
        for (const node of record.addedNodes) for (const frame of iframesIn(node)) processTheIframeAttributes(frame);
      } else if (!isHost(el)) {
        continue;
      } else if (record.attributeName === 'loading') {
        // §2.8 Changing the loading attribute.
        if (waiting.has(el) && !isInteraction(el)) loadAnIframeWaitingForInteraction(el);
        else if (!waiting.has(el) && isPlugin(el)) processTheIframeAttributes(el);
      } else if (isPlugin(el)) {
        const name = resourceAttribute(el);
        if (record.attributeName === name) {
          const value = el.getAttribute(name);
          if (value === facades.get(el) || ownLoads.delete(el)) continue; // The polyfill's own change.
          if (waiting.has(el)) { if (value === null) { forget(el); continue; } held.set(el, value); }
          processTheIframeAttributes(el);
        } else if (waiting.has(el) && record.attributeName !== 'srcdoc') {
          processTheIframeAttributes(el); // The poster or the title changed: draw the facade again.
        }
      } else if (record.attributeName === 'data') {
        continue;
      } else if (record.attributeName === 'src' || record.attributeName === 'srcdoc') {
        if (ownLoads.delete(el)) continue; // The polyfill's own change, which loads the frame.
        // The browser has started loading the new resource, so cancel it again.
        waiting.delete(el);
        processTheIframeAttributes(el);
      } else if (waiting.has(el)) {
        if (record.attributeName === 'title') exposeAsButton(el);
        renderTheFacade(el);
      }
    }
  }).observe(document, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['src', 'srcdoc', 'data', 'loading', 'poster', 'title'],
  });

  for (const frame of document.querySelectorAll('iframe, embed, object')) processTheIframeAttributes(frame);
})();
