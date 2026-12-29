// Polyfill for the tabs, tabstrip, tab, tabpanels, and tabpanel elements. See ../spec/index.bs.
//
// Load it with a plain <script> anywhere in the page. It does nothing in a browser that has HTMLTabPanelElement.
// The spec's states are plain attributes (selected on the tab, active on the panel), so the polyfill keeps them as
// the spec does. See the README for what differs.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('HTMLTabPanelElement' in window) return;

  const HTML = 'http://www.w3.org/1999/xhtml';
  const is = (name) => (node) => node?.nodeType === 1 && node.localName === name && node.namespaceURI === HTML;
  const isTabs = is('tabs');
  const isStrip = is('tabstrip');
  const isTab = is('tab');
  const isPanels = is('tabpanels');
  const isPanel = is('tabpanel');

  // 2.1 The parts of a tabs element: its tab strip and panel group are its first tabstrip and tabpanels children.
  const stripOf = (tabs) => [...tabs.children].find(isStrip) ?? null;
  const groupOf = (tabs) => [...tabs.children].find(isPanels) ?? null;
  const tabsOf = (tabs) => [...(stripOf(tabs)?.children ?? [])].filter(isTab);
  const panelsOf = (tabs) => [...(groupOf(tabs)?.children ?? [])].filter(isPanel);

  // A tab's or a panel's tabs element, or null when it isn't part of one.
  function ownerOfTab(tab) {
    const strip = tab.parentNode;
    return isStrip(strip) && isTabs(strip.parentNode) && stripOf(strip.parentNode) === strip ? strip.parentNode : null;
  }
  function ownerOfPanel(panel) {
    const group = panel.parentNode;
    return isPanels(group) && isTabs(group.parentNode) && groupOf(group.parentNode) === group ? group.parentNode : null;
  }

  // 2.2 Pairing: a tab's panel is the first panel of its tabs element whose ID is the tab's for value, and a
  // panel's tab is the first tab whose panel it is.
  function panelOf(tab) {
    const tabs = ownerOfTab(tab);
    const id = tab.getAttribute('for');
    if (!tabs || !id) return null;
    return panelsOf(tabs).find((panel) => panel.id === id) ?? null;
  }
  function tabOf(panel) {
    const tabs = ownerOfPanel(panel);
    return tabs ? tabsOf(tabs).find((tab) => panelOf(tab) === panel) ?? null : null;
  }

  // 2.3 The selected tab: the explicitly selected tab, or else the default.
  const explicit = new WeakMap();
  // Tabs whose selected attribute the polyfill wrote for a default selection. It isn't the author's choice.
  const mirrored = new WeakSet();
  function selectedTab(tabs) {
    const list = tabsOf(tabs);
    const chosen = explicit.get(tabs);
    if (chosen && list.includes(chosen)) return chosen;
    return list.find((tab) => !tab.hasAttribute('disabled')) ?? list[0] ?? null;
  }
  const activePanel = (tabs) => {
    const tab = selectedTab(tabs);
    return tab ? panelOf(tab) : null;
  };

  // 8.1 The strip stop, the one tab that the Tab key reaches: the selected tab, or the first that isn't disabled if the
  // selected one is.
  // A tab that is hidden or inert is passed over, unless the whole strip is.
  function inStrip(tabs) {
    const all = tabsOf(tabs);
    const reachable = all.filter((tab) => tab.checkVisibility({ visibilityProperty: true }) && !tab.closest('[inert]'));
    return reachable.length ? reachable : all;
  }
  function stripStop(tabs) {
    const enabled = inStrip(tabs).filter((tab) => !tab.hasAttribute('disabled'));
    const selected = selectedTab(tabs);
    return enabled.includes(selected) ? selected : enabled[0] ?? null;
  }

  // 7.1 Events: toggle events are queued and coalesced per panel, like details' toggle events.
  const pendingToggle = new WeakMap();
  function queueToggle(panel, oldState, newState) {
    const pending = pendingToggle.get(panel);
    if (pending) {
      oldState = pending.oldState;
      clearTimeout(pending.timer);
    }
    const timer = setTimeout(() => {
      pendingToggle.delete(panel);
      panel.dispatchEvent(new ToggleEvent('toggle', { oldState, newState }));
    });
    pendingToggle.set(panel, { oldState, timer });
  }

  let nextId = 0;
  const ensureId = (element, prefix) => element.id || (element.id = `tabs-polyfill-${prefix}-${++nextId}`);
  const set = (element, name, value) => { if (element.getAttribute(name) !== value) element.setAttribute(name, value); };
  const unset = (element, name) => { if (element.hasAttribute(name)) element.removeAttribute(name); };
  const vertical = (strip) => strip?.getAttribute('orientation')?.toLowerCase() === 'vertical';

  // 8.1 The strip's back key and forward key, from its layout: the main axis of a flex container, and otherwise the
  // axis that the orientation attribute names. The writing mode and the direction say where that points on the screen.
  const SIDES = {
    'horizontal-tb': [['ArrowLeft', 'ArrowRight'], ['ArrowUp', 'ArrowDown']],
    'vertical-rl': [['ArrowUp', 'ArrowDown'], ['ArrowRight', 'ArrowLeft']],
    'vertical-lr': [['ArrowUp', 'ArrowDown'], ['ArrowLeft', 'ArrowRight']],
    'sideways-rl': [['ArrowUp', 'ArrowDown'], ['ArrowRight', 'ArrowLeft']],
    'sideways-lr': [['ArrowDown', 'ArrowUp'], ['ArrowLeft', 'ArrowRight']],
  };
  function keysOf(strip) {
    const style = getComputedStyle(strip);
    const [inline, block] = SIDES[style.writingMode] ?? SIDES['horizontal-tb'];
    const flex = /flex$/.test(style.display);
    const column = flex ? style.flexDirection.startsWith('column') : vertical(strip);
    // With reading-flow: flex-visual the keys go through a reversed strip as it is seen.
    const reversed = flex && style.flexDirection.endsWith('-reverse') && style.readingFlow !== 'flex-visual';
    const [back, forward] = column ? block : inline;
    return (!column && style.direction === 'rtl') !== reversed ? [forward, back] : [back, forward];
  }
  // The order the keys go through the tabs in: tree order, unless reading-flow says otherwise.
  function inReadingFlow(strip, list) {
    const style = getComputedStyle(strip);
    if (!/flex$/.test(style.display) || !/^flex-(visual|flow)$/.test(style.readingFlow ?? '')) return list;
    const sorted = list.toSorted((a, b) => getComputedStyle(a).order - getComputedStyle(b).order);
    return style.readingFlow === 'flex-visual' && style.flexDirection.endsWith('-reverse') ? sorted.reverse() : sorted;
  }
  const showOrientation = (strip) =>
    set(strip, 'aria-orientation', /Up|Down/.test(keysOf(strip)[0]) ? 'vertical' : 'horizontal');
  // The keys are read when they are pressed, but a media query can change the layout with no change in the DOM.
  const layout = new ResizeObserver((entries) => {
    for (const tabs of new Set(entries.map(({ target }) => target.closest('tabs')))) {
      const strip = tabs && stripOf(tabs);
      if (!strip) continue;
      showOrientation(strip);
      const stop = stripStop(tabs); // A style can hide a tab, or show it.
      for (const tab of tabsOf(tabs)) set(tab, 'tabindex', tab === stop ? '0' : '-1');
    }
  });

  const TABBABLE = 'a[href], area[href], button, input, select, textarea, summary, iframe, [tabindex], ' +
    '[contenteditable], audio[controls], video[controls]';
  // 8.1.2 A panel is a panel stop when it is active and nothing in it is in the tab order.
  const hasTabbable = (panel) => [...panel.querySelectorAll(TABBABLE)].some((element) =>
    element.tabIndex >= 0 && !element.matches(':disabled') && !element.closest('[inert]'));

  // 2.4 Reflect the selection: the selected and active attributes, the toggle events, and what the polyfill has to
  // add by hand: roles, the roving tabindex, and hidden="until-found" on the inactive panels.
  const lastActive = new WeakMap();
  const known = new WeakSet();
  function reflect(tabs) {
    known.add(tabs);
    const strip = stripOf(tabs);
    const list = tabsOf(tabs);
    const selected = selectedTab(tabs);
    const chosen = explicit.get(tabs);
    const isExplicit = Boolean(chosen) && chosen === selected;
    if (chosen && !isExplicit) explicit.delete(tabs);
    const active = selected ? panelOf(selected) : null;
    const stop = stripStop(tabs);

    if (strip) {
      set(strip, 'role', 'tablist');
      showOrientation(strip);
      layout.observe(strip);
    }
    for (const tab of list) {
      const on = tab === selected;
      if (on) {
        if (!tab.hasAttribute('selected')) tab.setAttribute('selected', '');
        if (isExplicit) mirrored.delete(tab); else mirrored.add(tab);
      } else {
        unset(tab, 'selected');
        mirrored.delete(tab);
      }
      set(tab, 'role', 'tab');
      layout.observe(tab);
      set(tab, 'aria-selected', String(on));
      const panel = panelOf(tab);
      if (on && panel) set(tab, 'aria-controls', panel.id); else unset(tab, 'aria-controls');
      if (tab.hasAttribute('disabled')) set(tab, 'aria-disabled', 'true'); else unset(tab, 'aria-disabled');
      set(tab, 'tabindex', tab === stop ? '0' : '-1');
    }
    for (const panel of panelsOf(tabs)) {
      const on = panel === active;
      const tab = tabOf(panel);
      set(panel, 'role', 'tabpanel');
      if (tab) set(panel, 'aria-labelledby', ensureId(tab, 'tab')); else unset(panel, 'aria-labelledby');
      if (on) {
        if (!panel.hasAttribute('active')) panel.setAttribute('active', '');
        if (panel.hasAttribute('data-tabs-hidden')) {
          panel.removeAttribute('data-tabs-hidden');
          if (panel.getAttribute('hidden') === 'until-found') panel.removeAttribute('hidden');
        }
        const panelStop = !hasTabbable(panel);
        if (panelStop && (!panel.hasAttribute('tabindex') || panel.hasAttribute('data-tabs-stop'))) {
          panel.setAttribute('data-tabs-stop', '');
          set(panel, 'tabindex', '0');
        } else if (!panelStop && panel.hasAttribute('data-tabs-stop') && document.activeElement !== panel) {
          panel.removeAttribute('data-tabs-stop');
          panel.removeAttribute('tabindex');
        }
      } else {
        unset(panel, 'active');
        if (!panel.hasAttribute('hidden')) {
          panel.setAttribute('data-tabs-hidden', '');
          panel.setAttribute('hidden', 'until-found');
        }
        if (panel.hasAttribute('data-tabs-stop')) {
          panel.removeAttribute('data-tabs-stop');
          panel.removeAttribute('tabindex');
        }
      }
    }

    const old = lastActive.get(tabs) ?? null;
    if (old !== active) {
      lastActive.set(tabs, active);
      if (old) queueToggle(old, 'open', 'closed');
      if (active) queueToggle(active, 'closed', 'open');
    }
    // The polyfill's own attribute changes aren't the page's, so their records are dropped.
    observer.takeRecords();
  }

  // Watching the document. The insertion, removal, and attribute change steps run here, a microtask late. The IDL
  // attributes call flush() first, so script never sees the gap.
  function handle(records) {
    const touched = new Set();
    const touch = (tabs) => { if (tabs) touched.add(tabs); };
    const near = (node) => {
      // The tabs element a change at this node can affect.
      if (isTabs(node)) return node;
      if (isStrip(node) || isPanels(node)) return isTabs(node.parentNode) ? node.parentNode : null;
      if (isTab(node)) return ownerOfTab(node);
      if (isPanel(node)) return ownerOfPanel(node);
      return null;
    };
    for (const record of records) {
      const target = record.target;
      if (record.type === 'attributes') {
        const tabs = near(target);
        touch(tabs);
        if (record.attributeName !== 'selected' || !isTab(target) || !tabs) continue;
        if (target.hasAttribute('selected')) {
          // 2.4 Setting selected on a tab selects it. The last one set in a batch wins, as if each ran in turn.
          mirrored.delete(target);
          explicit.set(tabs, target);
        } else if (explicit.get(tabs) === target) {
          explicit.delete(tabs);
        }
        continue;
      }
      touch(near(target));
      // A change inside a panel can change whether it is a panel stop.
      const within = target.nodeType === 1 ? target.closest('tabpanel') : null;
      if (within) touch(ownerOfPanel(within));
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        touch(near(node));
        for (const tabs of node.querySelectorAll('tabs')) touched.add(tabs);
        // 2.4 A tab inserted with selected is the explicit choice if there isn't one already: the first wins.
        const inserted = isTab(node) ? [node] : [...node.querySelectorAll('tab')];
        for (const tab of inserted) {
          const tabs = ownerOfTab(tab);
          if (!tabs || !tab.hasAttribute('selected') || mirrored.has(tab)) continue;
          const chosen = explicit.get(tabs);
          if (!chosen || !tabsOf(tabs).includes(chosen)) explicit.set(tabs, tab);
        }
      }
    }
    for (const tabs of touched) if (tabs.isConnected || known.has(tabs)) reflect(tabs);
  }

  const observer = new MutationObserver(handle);
  const flush = () => handle(observer.takeRecords());
  observer.observe(document, {
    subtree: true, childList: true, attributes: true, attributeOldValue: true,
    attributeFilter: ['selected', 'active', 'disabled', 'for', 'id', 'orientation', 'tabindex', 'href', 'hidden', 'inert'],
  });

  // A tabs element that isn't in the document still works from script: the IDL attributes reflect it on demand.
  function prepare(tabs) {
    flush();
    if (!tabs) return;
    if (!known.has(tabs)) {
      const marked = tabsOf(tabs).find((tab) => tab.hasAttribute('selected'));
      if (marked) explicit.set(tabs, marked);
    }
    reflect(tabs);
  }

  // 7. Selecting a tab.
  function select(tab) {
    const tabs = ownerOfTab(tab);
    if (!tabs) return;
    prepare(tabs);
    explicit.set(tabs, tab);
    reflect(tabs);
  }

  function selectForUser(tab) {
    const tabs = ownerOfTab(tab);
    if (!tabs) return;
    prepare(tabs);
    const blocked = () => ownerOfTab(tab) !== tabs || tab.hasAttribute('disabled') || selectedTab(tabs) === tab;
    if (blocked()) return;
    // A cancelable beforetoggle at the panel about to close, then at the panel about to open.
    const before = (target, oldState, newState) =>
      target.dispatchEvent(new ToggleEvent('beforetoggle', { cancelable: true, oldState, newState }));
    const old = activePanel(tabs);
    const next = panelOf(tab);
    if (old && old !== next && !before(old, 'open', 'closed')) return;
    if (next && old !== next && !before(next, 'closed', 'open')) return;
    flush();
    if (blocked()) return;
    select(tab);
    tabs.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 8. User interaction.
  const tabAt = (node) => {
    const tab = node?.nodeType === 1 ? node.closest('tab') : node?.parentElement?.closest('tab');
    return tab && ownerOfTab(tab) ? tab : null;
  };

  // On the window, so that the page's listeners have had their chance to cancel the event.
  window.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const tab = tabAt(event.target);
    if (tab) selectForUser(tab);
  });

  // Space acts when it is released, if the tab has had focus since it was pressed, as for a button.
  let spaceAt = null;
  document.addEventListener('focusin', () => spaceAt = null);
  window.addEventListener('keyup', (event) => {
    if (event.key !== ' ') return;
    const tab = spaceAt;
    spaceAt = null;
    if (tab && !event.defaultPrevented && event.target === tab) tab.click();
  });

  window.addEventListener('keydown', (event) => {
    if (event.defaultPrevented) return;
    const tab = isTab(event.target) && ownerOfTab(event.target) ? event.target : null;
    if (!tab || event.altKey || event.ctrlKey || event.metaKey) return;
    const tabs = ownerOfTab(tab);
    prepare(tabs);
    // 8.1.1 Leaving the tab strip: Tab and Shift+Tab start from the selected tab, whichever tab has focus. Focusing
    // it here lets the browser's own navigation carry on from there. No tab is a stop while it does, or it could go to
    // the strip stop, which is another tab when the selected one is disabled.
    if (event.key === 'Tab') {
      const selected = selectedTab(tabs);
      if (selected !== tab) selected.focus({ preventScroll: true });
      for (const each of tabsOf(tabs)) set(each, 'tabindex', '-1');
      observer.takeRecords();
      const restore = () => reflect(tabs);
      selected.addEventListener('blur', restore, { once: true });
      setTimeout(restore);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (event.key === ' ') spaceAt = tab;
      else tab.click();
      return;
    }
    const strip = stripOf(tabs);
    showOrientation(strip);
    const [back, forward] = keysOf(strip);
    const step = { [forward]: 1, [back]: -1, Home: 'first', End: 'last' }[event.key];
    if (!step) return;
    event.preventDefault();
    // Disabled tabs are candidates too: the keys stop on them, and selectForUser leaves them unselected.
    const candidates = inReadingFlow(strip, inStrip(tabs));
    let target;
    if (step === 'first') target = candidates[0];
    else if (step === 'last') target = candidates.at(-1);
    else target = candidates[(candidates.indexOf(tab) + step + candidates.length) % candidates.length];
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    // The activation attribute: in the Manual state the keys only move focus.
    if (tabs.getAttribute('activation')?.toLowerCase() !== 'manual') selectForUser(target);
  });

  // 8.3 Find-in-page and fragment links: the ancestor revealing algorithm selects the tab of each inactive panel
  // around the target.
  function reveal(node) {
    flush();
    let revealed = false;
    for (let current = node; current; current = current.parentNode) {
      if (!isPanel(current)) continue;
      const tabs = ownerOfPanel(current);
      if (!tabs) continue;
      prepare(tabs);
      const tab = tabOf(current);
      if (tab && activePanel(tabs) !== current) {
        select(tab);
        revealed = true;
      }
    }
    return revealed;
  }
  document.addEventListener('beforematch', (event) => reveal(event.target), true);
  function revealHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = id && document.getElementById(id);
    if (target && reveal(target)) target.scrollIntoView();
  }
  window.addEventListener('hashchange', revealHash);

  // 10. Omitted and misplaced wrappers. The spec's rules are for the HTML parser. The polyfill applies them once,
  // to the markup in the page when it has loaded.
  function fixUp(tabs) {
    const strips = [...tabs.children].filter(isStrip);
    const groups = [...tabs.children].filter(isPanels);
    const looseTabs = [...tabs.children].filter(isTab);
    const loosePanels = [...tabs.children].filter(isPanel);
    let strip = strips[0];
    let group = groups[0];
    const strayPanels = strips.flatMap((s) => [...s.children].filter(isPanel));
    const strayTabs = groups.flatMap((g) => [...g.children].filter(isTab));
    if (!strip && (looseTabs.length || strayTabs.length)) {
      strip = document.createElement('tabstrip');
      if (group) group.before(strip); else (looseTabs[0] ?? tabs.firstChild).before(strip);
    }
    if (!group && (loosePanels.length || strayPanels.length)) {
      group = document.createElement('tabpanels');
      if (strip) strip.after(group); else loosePanels[0].before(group);
    }
    // Everything of one kind goes to the first wrapper of that kind, in tree order.
    const order = (a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    const movedTabs = [...looseTabs, ...strayTabs, ...strips.slice(1).flatMap((s) => [...s.children].filter(isTab))].sort(order);
    const movedPanels = [...loosePanels, ...strayPanels, ...groups.slice(1).flatMap((g) => [...g.children].filter(isPanel))].sort(order);
    if (movedTabs.length) {
      const all = [...[...strip.children].filter(isTab), ...movedTabs].sort(order);
      strip.append(...all);
    }
    if (movedPanels.length) {
      const all = [...[...group.children].filter(isPanel), ...movedPanels].sort(order);
      group.append(...all);
    }
    for (const extra of [...strips.slice(1), ...groups.slice(1)]) {
      // What is left in an extra wrapper joins the first one of its kind, as if its tags had not been there.
      const first = isStrip(extra) ? strip : group;
      for (const { name, value } of extra.attributes) if (!first.hasAttribute(name)) first.setAttribute(name, value);
      first.append(...extra.childNodes);
      extra.remove();
    }
  }

  // The IDL attributes, on the elements' actual prototype. Other unknown elements keep plain expando behavior.
  const proto = HTMLUnknownElement.prototype;
  function define(name, cases) {
    const find = (element) => cases.find(([check]) => check(element));
    Object.defineProperty(proto, name, {
      configurable: true,
      enumerable: true,
      get() {
        const found = find(this);
        return found ? found[1].call(this) : undefined;
      },
      set(value) {
        const found = find(this);
        if (found) found[2]?.call(this, value);
        else Object.defineProperty(this, name, { value, writable: true, configurable: true, enumerable: true });
      },
    });
  }

  const collections = new WeakMap();
  function collection(tabs, name, list) {
    const key = collections.get(tabs) ?? collections.set(tabs, {}).get(tabs);
    if (key[name]) return key[name];
    const base = {
      get length() { return list().length; },
      item: (index) => list()[index] ?? null,
      namedItem: (id) => list().find((element) => element.id === id || element.getAttribute('name') === id) ?? null,
      [Symbol.iterator]: () => list()[Symbol.iterator](),
    };
    return key[name] = new Proxy(base, {
      get: (target, prop) => (typeof prop === 'string' && /^\d+$/.test(prop) ? list()[prop] : target[prop]),
      has: (target, prop) => (typeof prop === 'string' && /^\d+$/.test(prop) ? Number(prop) < list().length : prop in target),
    });
  }

  const keyword = (name, values) => [
    function () {
      const value = this.getAttribute(name)?.toLowerCase();
      return values.includes(value) ? value : values[0];
    },
    function (value) { this.setAttribute(name, value); },
  ];
  define('activation', [[isTabs, ...keyword('activation', ['auto', 'manual'])]]);
  define('orientation', [[isStrip, ...keyword('orientation', ['horizontal', 'vertical'])]]);
  define('tabs', [[isTabs, function () { return collection(this, 'tabs', () => tabsOf(this)); }]]);
  define('panels', [[isTabs, function () { return collection(this, 'panels', () => panelsOf(this)); }]]);
  define('selectedTab', [[isTabs, function () { prepare(this); return selectedTab(this); }]]);
  define('activePanel', [[isTabs, function () { prepare(this); return activePanel(this); }]]);
  define('selectedIndex', [[isTabs, function () {
    prepare(this);
    return tabsOf(this).indexOf(selectedTab(this));
  }, function (value) {
    prepare(this);
    const index = Math.trunc(Number(value));
    const tab = index >= 0 ? tabsOf(this)[index] : null;
    if (tab) select(tab);
  }]]);
  define('select', [[isTabs, function () {
    return (tab) => {
      if (!isTab(tab)) throw new TypeError('Failed to execute \'select\': parameter 1 is not of type \'HTMLTabElement\'.');
      if (ownerOfTab(tab) === this) select(tab);
    };
  }]]);
  define('htmlFor', [[isTab, function () { return this.getAttribute('for') ?? ''; },
    function (value) { this.setAttribute('for', value); flush(); }]]);
  define('selected', [[isTab, function () {
    const tabs = ownerOfTab(this);
    prepare(tabs);
    return Boolean(tabs) && selectedTab(tabs) === this;
  }, function (value) {
    const tabs = ownerOfTab(this);
    prepare(tabs);
    if (value) {
      if (tabs) select(this); else this.setAttribute('selected', '');
    } else {
      this.removeAttribute('selected');
      flush();
    }
  }]]);
  define('disabled', [[isTab, function () { return this.hasAttribute('disabled'); }, function (value) {
    this.toggleAttribute('disabled', Boolean(value));
    flush();
  }]]);
  define('panel', [[isTab, function () { flush(); return panelOf(this); }]]);
  define('tab', [[isPanel, function () { flush(); return tabOf(this); }]]);
  define('active', [[isPanel, function () {
    const tabs = ownerOfPanel(this);
    prepare(tabs);
    return Boolean(tabs) && activePanel(tabs) === this;
  }]]);

  // Stand-ins for the interfaces, so instanceof and feature checks work.
  for (const [name, check] of [['HTMLTabsElement', isTabs], ['HTMLTabStripElement', isStrip], ['HTMLTabElement', isTab],
    ['HTMLTabPanelElement', isPanel]]) {
    const constructor = { [name]: function () { throw new TypeError('Illegal constructor'); } }[name];
    Object.defineProperty(constructor, 'prototype', { value: proto });
    Object.defineProperty(constructor, Symbol.hasInstance, { value: check });
    Object.defineProperty(window, name, { value: constructor, writable: true, configurable: true });
  }

  // 9. The styles. :where() keeps them at zero specificity, so the page's own styles win. They are the spec's
  // suggested styles: they need nothing that CSS doesn't already have.
  const style = document.createElement('style');
  style.setAttribute('data-tabs-polyfill', 'style');
  style.textContent = `
    :where(tabs) { display: block; }
    :where(tabs > tabstrip) { display: flex; border-block-end: 1px solid GrayText; }
    :where(tabs > tabstrip[orientation=vertical i]) { flex-direction: column; border-block-end: none;
      border-inline-end: 1px solid GrayText; }
    :where(tabs:has(> tabstrip[orientation=vertical i])) { display: flex; }
    :where(tabs:has(> tabstrip[orientation=vertical i]) > tabpanels) { flex: 1; }
    :where(tabs > tabstrip > tab) { display: block; padding-block: 0.25em; padding-inline: 0.75em; cursor: default; user-select: none; }
    :where(tabs > tabstrip > tab[selected]) { border-block-end: 2px solid; padding-block-end: calc(0.25em - 2px); }
    :where(tabs > tabstrip[orientation=vertical i] > tab[selected]) { border-block-end: none; border-inline-end: 2px solid;
      padding-block-end: 0.25em; padding-inline-end: calc(0.75em - 2px); }
    :where(tabs > tabstrip > tab[disabled]) { color: GrayText; }
    :where(tabs > tabpanels) { display: block; padding: 0.5em; }
    :where(tabs > tabpanels > tabpanel) { display: block; }
    /* In place of visibility: hidden-until-found. */
    :where(tabs > tabpanels > tabpanel:not([active])) { content-visibility: hidden !important; position: absolute !important; inline-size: 0 !important; min-inline-size: 0 !important;
      block-size: 0 !important; min-block-size: 0 !important; margin: 0 !important; border: none !important; padding: 0 !important;
      outline: none !important; box-shadow: none !important; }
    :where(tabs, tabs > tabstrip, tabs > tabstrip > tab, tabs > tabpanels, tabs > tabpanels > tabpanel):where([hidden]:not([hidden=until-found i])) { display: none; }
  `;
  (document.head ?? document.documentElement).prepend(style);

  // Tabs already in the page.
  function start() {
    for (const tabs of document.querySelectorAll('tabs')) fixUp(tabs);
    for (const tabs of document.querySelectorAll('tabs')) prepare(tabs);
    revealHash();
  }
  if (document.readyState === 'loading') {
    for (const tabs of document.querySelectorAll('tabs')) prepare(tabs);
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else start();
})();
