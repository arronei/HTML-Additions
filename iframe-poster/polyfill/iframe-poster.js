/**
 * Polyfill for click-to-load iframes, <iframe loading="interaction" poster="...">, as defined in
 * ../spec/index.bs ("Click-to-Load Iframes").
 *
 * Load it once, as early as possible, in the <head>:  <script src="iframe-poster.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Script can't stop the browser from sending the frame's request: it cancels the frame before its
 * document runs and draws the facade into the frame's blank document instead. See README.md.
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

  // §2.3 Waiting for interaction
  const waiting = new Set();
  const interacted = new WeakSet();
  const addedAttributes = new WeakMap(); // The role, aria-label, and tabindex the polyfill set.

  function hasSomethingToLoad(el) {
    if (el.hasAttribute('srcdoc')) return true;
    const src = el.getAttribute('src')?.trim();
    return !!src && src !== 'about:blank';
  }

  const willWaitForInteraction = (el) => isInteraction(el) && !interacted.has(el) && hasSomethingToLoad(el);

  // §2.4 Changes to processing the iframe attributes. The browser has already started the
  // navigation, so cancel it. A frame whose document already loaded can't wait any more.
  function processTheIframeAttributes(el) {
    if (!el.isConnected || !willWaitForInteraction(el)) return;
    if (el.contentDocument?.URL !== 'about:blank') return;
    el.contentWindow.stop();
    waiting.add(el);
    exposeAsButton(el);
    renderTheFacade(el);
  }

  // §2.5 Activation
  function loadAnIframeWaitingForInteraction(el) {
    if (!waiting.delete(el)) return;
    interacted.add(el);
    for (const name of addedAttributes.get(el) ?? []) el.removeAttribute(name);
    addedAttributes.delete(el);
    // Setting the attribute again navigates, and honors loading="lazy" if the page switched to it.
    const name = el.hasAttribute('srcdoc') ? 'srcdoc' : 'src';
    el.setAttribute(name, el.getAttribute(name));
  }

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
      if (event.target instanceof HTMLIFrameElement) onKey(event.target, event);
    });
  }

  // Accessibility considerations: the iframe is a button named by its title, and one tab stop.
  function accessibleName(el) {
    if (el.title) return el.title;
    if (el.hasAttribute('srcdoc')) return 'Load embedded content';
    try { return `Load content from ${new URL(el.getAttribute('src'), el.baseURI).host}`; } catch { return 'Load embedded content'; }
  }

  function exposeAsButton(el) {
    const added = addedAttributes.get(el) ?? [];
    for (const [name, value] of [['role', 'button'], ['tabindex', '0']]) {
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
  }

  const iframesIn = (node) => node instanceof HTMLIFrameElement ? [node]
    : node.querySelectorAll ? node.querySelectorAll('iframe') : [];

  // Watch for iframes and the attributes that change what they load or show.
  // TODO: arronei: doesn't look inside shadow roots.
  new MutationObserver((records) => {
    for (const record of records) {
      const el = record.target;
      if (record.type === 'childList') {
        for (const node of record.removedNodes) for (const frame of iframesIn(node)) forget(frame);
        for (const node of record.addedNodes) for (const frame of iframesIn(node)) processTheIframeAttributes(frame);
      } else if (!(el instanceof HTMLIFrameElement)) {
        continue;
      } else if (record.attributeName === 'loading') {
        // §2.7 Changing the loading attribute.
        if (waiting.has(el) && !isInteraction(el)) loadAnIframeWaitingForInteraction(el);
      } else if (record.attributeName === 'src' || record.attributeName === 'srcdoc') {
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
    attributeFilter: ['src', 'srcdoc', 'loading', 'poster', 'title'],
  });

  for (const frame of document.querySelectorAll('iframe')) processTheIframeAttributes(frame);
})();
