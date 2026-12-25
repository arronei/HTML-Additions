// Polyfill for the tabs and tab elements. See ../spec/index.bs.
//
// Load it with a plain <script> anywhere in the page. It does nothing in a browser that has HTMLTabsElement. It
// can't add ::tab-list, ::tab-panel, or :open, and it adds attributes to the elements to make them work; see the
// README for what differs from the spec.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('HTMLTabsElement' in window) return;

  const HTML = 'http://www.w3.org/1999/xhtml';
  const isTabs = (node) => node?.nodeType === 1 && node.localName === 'tabs' && node.namespaceURI === HTML;
  const isTab = (node) => node?.nodeType === 1 && node.localName === 'tab' && node.namespaceURI === HTML;
  const ours = (node) => node?.nodeType === 1 && node.hasAttribute('data-tabs-polyfill');

  // 2. The tabs element: its tab children, and the selected tab.
  const tabChildren = (tabs) => [...tabs.children].filter(isTab);

  function selectedTab(tabs) {
    const children = tabChildren(tabs);
    return children.find((tab) => tab.hasAttribute('open')) ??
      children.find((tab) => !tab.hasAttribute('disabled')) ?? children[0] ?? null;
  }

  // 4.1 The tab whose label is the strip's one stop: the open tab, or the first that isn't disabled, or null.
  // A tab whose label is hidden or inert is passed over, unless the whole strip is.
  const reachable = (tab) => {
    const label = tabLabel(tab);
    return Boolean(label?.checkVisibility({ visibilityProperty: true })) && !label.closest('[inert]');
  };
  const inStrip = (tabs) => {
    const children = tabChildren(tabs);
    return children.some(reachable) ? children.filter(reachable) : children;
  };
  function stripStop(tabs) {
    const enabled = inStrip(tabs).filter((tab) => !tab.hasAttribute('disabled'));
    const selected = selectedTab(tabs);
    return enabled.includes(selected) ? selected : enabled[0] ?? null;
  }
  const openState = (tab) => isTabs(tab.parentNode) && selectedTab(tab.parentNode) === tab;

  // 3. The tab element: its tab label is its first label child. The polyfill makes one when there is none.
  function tabLabel(tab) {
    const labels = [...tab.children].filter((child) => child.localName === 'label');
    return labels.find((label) => !ours(label)) ?? labels[0] ?? null;
  }

  // 3.2 Events: toggle events are queued and coalesced per tab, like details' toggle events.
  const pendingToggle = new WeakMap();
  function queueToggle(tab, oldState, newState) {
    const pending = pendingToggle.get(tab);
    if (pending) {
      oldState = pending.oldState;
      clearTimeout(pending.timer);
    }
    const timer = setTimeout(() => {
      pendingToggle.delete(tab);
      tab.dispatchEvent(new ToggleEvent('toggle', { oldState, newState }));
    });
    pendingToggle.set(tab, { oldState, timer });
  }

  // 2.1 Update the selected tab.
  const lastSelected = new WeakMap();
  // Tabs that were open when they were removed from their tabs element, so they still get a toggle event.
  const openTabs = new WeakSet();

  function updateSelectedTab(tabs) {
    const old = lastSelected.get(tabs) ?? null;
    const now = selectedTab(tabs);
    render(tabs);
    if (old === now) return;
    lastSelected.set(tabs, now);
    if (old) {
      openTabs.delete(old);
      queueToggle(old, 'open', 'closed');
    }
    if (now) {
      openTabs.add(now);
      queueToggle(now, 'closed', 'open');
    }
  }

  // 3.1 Exclusivity, run when an open attribute appears on a tab.
  function closeOthers(tab) {
    if (!isTabs(tab.parentNode)) return;
    for (const other of tabChildren(tab.parentNode)) {
      if (other !== tab && other.hasAttribute('open')) other.removeAttribute('open');
    }
  }

  // 2.2 Selecting a tab.
  function selectTab(tab) {
    flush();
    if (!isTabs(tab.parentNode)) return;
    if (!tab.hasAttribute('open')) tab.setAttribute('open', '');
    closeOthers(tab);
    flush();
    updateSelectedTab(tab.parentNode);
  }

  function selectTabForUser(tab) {
    const tabs = tab.parentNode;
    const blocked = () => tab.parentNode !== tabs || tab.hasAttribute('disabled') || openState(tab);
    if (!isTabs(tabs) || blocked()) return;
    // A cancelable beforetoggle at the tab about to close, then at the tab about to open.
    const before = (target, oldState, newState) =>
      target.dispatchEvent(new ToggleEvent('beforetoggle', { cancelable: true, oldState, newState }));
    const old = selectedTab(tabs);
    if (old && !before(old, 'open', 'closed')) return;
    if (!before(tab, 'closed', 'open')) return;
    if (blocked()) return;
    selectTab(tab);
    tabs.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Rendering and accessibility. The polyfill's styles lay the labels out in a row (or a column), hide closed
  // panels' children with hidden="until-found", and give the parts their ARIA roles.
  let nextId = 0;
  const ensureId = (element, prefix) => element.id || (element.id = `tabs-polyfill-${prefix}-${++nextId}`);

  function render(tabs) {
    const children = tabChildren(tabs);
    const selected = selectedTab(tabs);
    let list = [...tabs.children].find((child) => child.getAttribute('data-tabs-polyfill') === 'tablist');
    if (!list) {
      list = document.createElement('span');
      list.setAttribute('data-tabs-polyfill', 'tablist');
      list.setAttribute('role', 'tablist');
      tabs.prepend(list);
    }
    const vertical = tabs.getAttribute('orientation')?.toLowerCase() === 'vertical';
    list.setAttribute('aria-orientation', vertical ? 'vertical' : 'horizontal');
    tabs.style.setProperty('--tabs-polyfill-count', children.length);

    const labels = [];
    const stop = stripStop(tabs);
    const place = inStrip(tabs).includes(selected) ? selected : stop;
    children.forEach((tab, index) => {
      // Text directly in a tab can't be hidden, so it goes in a span.
      for (const node of [...tab.childNodes]) {
        if (node.nodeType !== 3 || !node.data.trim()) continue;
        const span = document.createElement('span');
        span.setAttribute('data-tabs-polyfill', 'text');
        node.replaceWith(span);
        span.append(node);
      }
      let label = tabLabel(tab);
      const generated = [...tab.children].find((child) => child.getAttribute('data-tabs-polyfill') === 'label');
      if (generated && label !== generated) generated.remove();
      if (!label) {
        label = document.createElement('label');
        label.setAttribute('data-tabs-polyfill', 'label');
        tab.prepend(label);
      }
      if (label === generated || !generated && ours(label)) label.textContent = `Tab ${index + 1}`;

      const open = tab === selected;
      const disabled = tab.hasAttribute('disabled');
      labels.push(ensureId(label, 'tab'));
      label.setAttribute('role', 'tab');
      label.setAttribute('aria-selected', String(open));
      const panel = ensureId(tab, 'panel');
      if (open) label.setAttribute('aria-controls', panel);
      else label.removeAttribute('aria-controls');
      if (disabled) label.setAttribute('aria-disabled', 'true');
      else label.removeAttribute('aria-disabled');
      // 4.1 The strip stop has the open tab's place in the order. When the open tab is disabled, its label keeps
      // the place, and focus that the Tab key brings there moves on to the stop's label (see focusin below).
      // When the open tab's label is hidden, the stop's label has the place itself.
      label.tabIndex = tab === place && stop ? 0 : -1;
      if (open) {
        tab.setAttribute('role', 'tabpanel');
        tab.setAttribute('aria-labelledby', label.id);
      } else {
        tab.removeAttribute('role');
        tab.removeAttribute('aria-labelledby');
      }
      for (const child of tab.children) {
        if (child === label) continue;
        if (open) {
          if (child.hasAttribute('data-tabs-closed')) {
            child.removeAttribute('data-tabs-closed');
            if (child.getAttribute('hidden') === 'until-found') child.removeAttribute('hidden');
          }
        } else if (!child.hasAttribute('hidden')) {
          child.setAttribute('data-tabs-closed', '');
          child.setAttribute('hidden', 'until-found');
        }
      }
    });
    list.setAttribute('aria-owns', labels.join(' '));
  }

  // Watching the document. Exclusivity and updates follow the spec's insertion, removal, and attribute change
  // steps, a microtask late. IDL attributes call flush() first, so script never sees the gap.
  function handle(records) {
    const touched = new Set();
    const lastOpened = new Map();
    for (const record of records) {
      const target = record.target;
      if (record.type === 'attributes') {
        if (isTabs(target)) touched.add(target);
        if (!isTab(target)) continue;
        // The last tab in this batch to gain open keeps it, as if each change had run in turn.
        if (record.attributeName === 'open' && record.oldValue === null && isTabs(target.parentNode)) {
          lastOpened.set(target.parentNode, target);
        }
        if (isTabs(target.parentNode)) touched.add(target.parentNode);
        continue;
      }
      if (isTabs(target)) touched.add(target);
      if (isTab(target) && isTabs(target.parentNode)) touched.add(target.parentNode);
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1 || ours(node)) continue;
        if (isTab(node) && isTabs(node.parentNode) && node.hasAttribute('open') &&
            tabChildren(node.parentNode).some((tab) => tab !== node && tab.hasAttribute('open'))) {
          node.removeAttribute('open');
        }
        for (const tabs of [node, ...node.querySelectorAll('tabs')]) {
          if (!isTabs(tabs)) continue;
          // Parsed markup: the first tab marked open wins, as each later one is inserted.
          tabChildren(tabs).filter((tab) => tab.hasAttribute('open')).slice(1).forEach((tab) => tab.removeAttribute('open'));
          touched.add(tabs);
        }
      }
      for (const node of record.removedNodes) {
        if (isTab(node) && openTabs.has(node) && !isTabs(node.parentNode)) {
          openTabs.delete(node);
          queueToggle(node, 'open', 'closed');
        }
      }
    }
    for (const tab of lastOpened.values()) if (tab.hasAttribute('open')) closeOthers(tab);
    for (const tabs of touched) if (tabs.isConnected || lastSelected.has(tabs)) updateSelectedTab(tabs);
  }

  const observer = new MutationObserver(handle);
  const flush = () => handle(observer.takeRecords());
  observer.observe(document, {
    subtree: true, childList: true, attributes: true, attributeOldValue: true,
    attributeFilter: ['open', 'disabled', 'orientation'],
  });

  // Tabs elements that aren't in the document still work from script: the IDL attributes render them on demand.
  function prepare(tabs) {
    flush();
    if (!lastSelected.has(tabs)) updateSelectedTab(tabs);
  }

  // 4. User interaction.
  const labelTab = (label) => {
    const tab = label?.parentNode;
    return isTab(tab) && isTabs(tab.parentNode) && tabLabel(tab) === label ? tab : null;
  };

  document.addEventListener('click', (event) => {
    const tab = labelTab(event.target.closest?.('label'));
    if (!tab) return;
    event.preventDefault();
    selectTabForUser(tab);
  });

  // 4.1 A panel with nothing to focus. A tab is a panel stop when it is open and nothing in its panel is in the
  // tab order. The polyfill's tab is display: contents, which browsers won't focus, so the first element of the
  // panel stands in: it gets tabindex="-1" while it has focus, document.activeElement reports the tab, and the
  // polyfill steers Tab and Shift+Tab around it.
  const TABBABLE = 'a[href], area[href], button, input, select, textarea, summary, iframe, [tabindex], ' +
    '[contenteditable], audio[controls], video[controls]';
  const standIn = (tab) => [...tab.children].find((child) => child !== tabLabel(tab) && !ours(child) || child.getAttribute('data-tabs-polyfill') === 'text');
  function isPanelStop(tab) {
    if (!openState(tab) || tab.hasAttribute('tabindex') || !standIn(tab)) return false;
    const label = tabLabel(tab);
    return ![...tab.querySelectorAll(TABBABLE)].some((element) =>
      element !== label && !label?.contains(element) && !element.hasAttribute('data-tabs-stop') &&
      element.tabIndex >= 0 && !element.matches(':disabled') && element.checkVisibility?.() !== false);
  }
  function focusPanel(tab) {
    const target = standIn(tab);
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('data-tabs-stop', '');
      target.setAttribute('tabindex', '-1');
    }
    tab.setAttribute('data-tabs-stop', '');
    target.focus();
  }
  const stopTab = (node) => {
    const tab = node?.parentNode;
    return isTab(tab) && tab.hasAttribute('data-tabs-stop') && node !== tabLabel(tab) ? tab : null;
  };
  document.addEventListener('focusout', (event) => {
    const tab = stopTab(event.target);
    if (!tab) return;
    tab.removeAttribute('data-tabs-stop');
    if (event.target.hasAttribute('data-tabs-stop')) {
      event.target.removeAttribute('data-tabs-stop');
      event.target.removeAttribute('tabindex');
    }
  });
  const activeElement = Object.getOwnPropertyDescriptor(Document.prototype, 'activeElement');
  Object.defineProperty(Document.prototype, 'activeElement', {
    configurable: true,
    enumerable: true,
    get() {
      const active = activeElement.get.call(this);
      return stopTab(active) ?? active;
    },
  });
  let tabAt = 0;
  let shiftTabAt = 0;
  document.addEventListener('keydown', (event) => {
    tabAt = event.key === 'Tab' ? performance.now() : 0;
    shiftTabAt = event.shiftKey ? tabAt : 0;
    const tab = stopTab(event.target);
    if (event.key !== 'Tab' || !tab || event.altKey || event.ctrlKey || event.metaKey) return;
    const label = tabLabel(tab);
    if (label && event.shiftKey) {
      // Back to the strip.
      event.preventDefault();
      label.focus();
    }
  }, true);
  // The Tab key reaches the label of an open tab that is disabled: the strip stop's label takes the focus instead.
  // Shift+Tab into the tabs from after them reaches the open tab's label first; the panel stop comes before it.
  document.addEventListener('focusin', (event) => {
    const tab = labelTab(event.target);
    if (!tab || performance.now() - tabAt > 100) return;
    const back = shiftTabAt === tabAt;
    tabAt = 0;
    const from = event.relatedTarget;
    if (back && from && !tab.parentNode.contains(from) && isPanelStop(tab) &&
        tab.parentNode.compareDocumentPosition(from) & Node.DOCUMENT_POSITION_FOLLOWING) {
      focusPanel(tab);
      return;
    }
    const stop = stripStop(tab.parentNode);
    // Focus that comes from another label of the strip is on its way out of it.
    if (openState(tab) && stop && stop !== tab && labelTab(from)?.parentNode !== tab.parentNode) tabLabel(stop)?.focus();
  });

  // Space acts when it is released, if the label has had focus since it was pressed, as for a button.
  let spaceAt = null;
  document.addEventListener('focusin', () => spaceAt = null);
  window.addEventListener('keyup', (event) => {
    if (event.key !== ' ') return;
    const label = spaceAt;
    spaceAt = null;
    if (label && !event.defaultPrevented && event.target === label) label.click();
  });

  // The keys are the default action of keydown. On the window, so that the page's listeners can cancel the event first.
  window.addEventListener('keydown', (event) => {
    const label = event.target;
    const tab = labelTab(label);
    if (!tab || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const tabs = tab.parentNode;
    const vertical = tabs.getAttribute('orientation')?.toLowerCase() === 'vertical';
    const rtl = tabs.matches(':dir(rtl)');
    // 4.1 Leaving the tab strip: Tab and Shift+Tab start from the open tab's label, whichever label has focus.
    // Focusing it here lets the browser's own navigation carry on from there (the polyfill can't do it without
    // focus events at that label).
    if (event.key === 'Tab') {
      const open = tabChildren(tabs).find(openState);
      if (open && !event.shiftKey && isPanelStop(open)) {
        // 4.1 A panel with nothing to focus: the open tab takes focus after the strip.
        event.preventDefault();
        focusPanel(open);
      } else if (open && open !== tab) tabLabel(open)?.focus({ preventScroll: true });
      return;
    }
    let step = {
      ArrowRight: vertical ? 0 : rtl ? -1 : 1,
      ArrowLeft: vertical ? 0 : rtl ? 1 : -1,
      ArrowDown: vertical ? 1 : 0,
      ArrowUp: vertical ? -1 : 0,
      Home: 'first',
      End: 'last',
    }[event.key];
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (event.key === ' ') spaceAt = label;
      else label.click();
      return;
    }
    if (!step) return;
    event.preventDefault();
    // Disabled tabs are candidates too: the keys stop on them, and selectTabForUser leaves them closed.
    const candidates = inStrip(tabs);
    if (!candidates.length) return;
    let target;
    if (step === 'first') target = candidates[0];
    else if (step === 'last') target = candidates.at(-1);
    else target = candidates[(candidates.indexOf(tab) + step + candidates.length) % candidates.length];
    tabLabel(target).focus({ preventScroll: true });
    tabLabel(target).scrollIntoView({ block: 'nearest', inline: 'nearest' });
    // 2.1 The activation attribute: in the Manual state the keys only move focus.
    if (tabs.getAttribute('activation')?.toLowerCase() !== 'manual') selectTabForUser(target);
  });

  // 4.3 Find-in-page and fragment links: the ancestor revealing algorithm collects the closed tabs around the target,
  // then opens each.
  function reveal(node) {
    flush();
    const closed = (tab) => isTab(tab) && isTabs(tab.parentNode) && !openState(tab);
    for (const tab of [...ancestors(node)].filter(closed)) if (closed(tab)) selectTab(tab);
  }
  document.addEventListener('beforematch', (event) => reveal(event.target), true);
  function revealHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (!target) return;
    flush();
    const hidden = [...ancestors(target)].some((node) => isTab(node) && isTabs(node.parentNode) && !openState(node));
    reveal(target);
    if (hidden) target.scrollIntoView();
  }
  function* ancestors(node) { for (let n = node; n; n = n.parentNode) yield n; }
  window.addEventListener('hashchange', revealHash);

  // 2.3 and 3.3 The IDL attributes, on the elements' actual prototype. Other unknown elements keep plain
  // expando behavior.
  const proto = HTMLUnknownElement.prototype;
  function define(name, check, get, set) {
    Object.defineProperty(proto, name, {
      configurable: true,
      enumerable: true,
      get() { return check(this) ? get.call(this) : undefined; },
      set(value) {
        if (check(this)) set ? set.call(this, value) : undefined;
        else Object.defineProperty(this, name, { value, writable: true, configurable: true, enumerable: true });
      },
    });
  }

  const collections = new WeakMap();
  function tabsCollection(tabs) {
    if (collections.has(tabs)) return collections.get(tabs);
    const list = () => tabChildren(tabs);
    const base = {
      get length() { return list().length; },
      item: (index) => list()[index] ?? null,
      namedItem: (name) => list().find((tab) => tab.id === name || tab.getAttribute('name') === name) ?? null,
      [Symbol.iterator]: () => list()[Symbol.iterator](),
    };
    const collection = new Proxy(base, {
      get: (target, key) => (typeof key === 'string' && /^\d+$/.test(key) ? list()[key] : target[key]),
      has: (target, key) => (typeof key === 'string' && /^\d+$/.test(key) ? Number(key) < list().length : key in target),
    });
    collections.set(tabs, collection);
    return collection;
  }

  define('orientation', isTabs, function () {
    return this.getAttribute('orientation')?.toLowerCase() === 'vertical' ? 'vertical' : 'horizontal';
  }, function (value) { this.setAttribute('orientation', value); });
  define('activation', isTabs, function () {
    return this.getAttribute('activation')?.toLowerCase() === 'manual' ? 'manual' : 'auto';
  }, function (value) { this.setAttribute('activation', value); });
  define('tabs', isTabs, function () { return tabsCollection(this); });
  define('selectedTab', isTabs, function () { prepare(this); return selectedTab(this); });
  define('selectedIndex', isTabs, function () {
    prepare(this);
    return tabChildren(this).indexOf(selectedTab(this));
  }, function (value) {
    prepare(this);
    const tab = tabChildren(this)[Math.trunc(Number(value))];
    if (tab && Number(value) >= 0) selectTab(tab);
  });
  define('open', isTab, function () {
    if (isTabs(this.parentNode)) prepare(this.parentNode);
    return openState(this);
  }, function (value) {
    if (isTabs(this.parentNode)) prepare(this.parentNode);
    if (value) selectTab(this);
    else this.removeAttribute('open');
    flush();
  });
  define('disabled', isTab, function () { return this.hasAttribute('disabled'); }, function (value) {
    this.toggleAttribute('disabled', Boolean(value));
    flush();
  });

  // Stand-ins for the interfaces, so instanceof and feature checks work.
  for (const [name, check] of [['HTMLTabsElement', isTabs], ['HTMLTabElement', isTab]]) {
    const constructor = { [name]: function () { throw new TypeError('Illegal constructor'); } }[name];
    Object.defineProperty(constructor, 'prototype', { value: proto });
    Object.defineProperty(constructor, Symbol.hasInstance, { value: check });
    Object.defineProperty(window, name, { value: constructor, writable: true, configurable: true });
  }

  // The styles. :where() keeps them at zero specificity, so the page's own styles win.
  const style = document.createElement('style');
  style.setAttribute('data-tabs-polyfill', 'style');
  style.textContent = `
    :where(tabs) { display: flex; flex-wrap: wrap; align-items: flex-end; }
    :where(tabs)::after { content: ""; order: 0; flex: 1 0 0; align-self: stretch;
      border-block-end: 1px solid GrayText; }
    :where(tabs > [data-tabs-polyfill=tablist]) { position: absolute; }
    :where(tabs > tab) { display: contents; }
    :where(tabs > tab > label:first-of-type) { order: 0; display: block; padding-block: 0.25em; padding-inline: 0.75em;
      cursor: default; user-select: none; border-block-end: 1px solid GrayText; }
    :where(tabs > tab > label:first-of-type[aria-selected=true]) { border-block-end: 2px solid;
      padding-block-end: calc(0.25em - 1px); }
    :where(tabs > tab[disabled] > label:first-of-type) { color: GrayText; }
    :where(tabs > tab[data-tabs-stop] > :focus-visible) { outline: auto; }
    :where(tabs > tab > :not(label:first-of-type)) { order: 1; flex: 1 1 100%; min-inline-size: 0; }
    :where(tabs > tab > [data-tabs-closed]) { position: absolute; clip-path: inset(50%); pointer-events: none; }

    :where(tabs[orientation=vertical i]) { display: grid; align-content: start;
      grid-template-columns: max-content 1fr;
      grid-template-rows: repeat(var(--tabs-polyfill-count, 1), auto) 1fr; }
    :where(tabs[orientation=vertical i])::after { content: none; }
    :where(tabs[orientation=vertical i] > tab > label:first-of-type) { grid-column: 1; border-block-end: none;
      border-inline-end: 1px solid GrayText; }
    :where(tabs[orientation=vertical i] > tab > label:first-of-type[aria-selected=true]) {
      border-inline-end: 2px solid; padding-block-end: 0.25em; padding-inline-end: calc(0.75em - 1px); }
    :where(tabs[orientation=vertical i] > tab > :not(label:first-of-type)) { grid-column: 2; grid-row: 1 / -1; align-self: start;
      margin-inline-start: 0.5em; }

    /* These rules win over the browser's own for the hidden attribute, so it is repeated here. */
    :where(tabs, tabs > tab, tabs > tab > label:first-of-type):where([hidden]:not([hidden=until-found i])) { display: none; }
  `;
  (document.head ?? document.documentElement).prepend(style);

  // Tabs already in the page.
  function start() {
    for (const tabs of document.querySelectorAll('tabs')) prepare(tabs);
    revealHash();
  }
  for (const tabs of document.querySelectorAll('tabs')) prepare(tabs);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
