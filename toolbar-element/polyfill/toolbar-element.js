// Polyfill for the <toolbar> element. See ../spec/ and README.md.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('HTMLToolbarElement' in globalThis) return;

  const TOOLBAR = 'toolbar';
  const FORM_CONTROLS = 'button, input, select, textarea';

  // toolbar -> { items, current, legend, disabled, more }, where more is null or { button, menu }
  const states = new WeakMap();
  const toolbars = new Set();

  // ---- The element ----

  class HTMLToolbarElement extends HTMLElement {
    get disabled() { return this.hasAttribute('disabled'); }
    set disabled(value) { this.toggleAttribute('disabled', Boolean(value)); }
    get htmlFor() { return this.getAttribute('for') ?? ''; }
    set htmlFor(value) { this.setAttribute('for', value); }
    get orientation() { return isVertical(this) ? 'vertical' : 'horizontal'; }
    set orientation(value) { this.setAttribute('orientation', value); }
    get overflow() { return hasMenu(this) ? 'menu' : 'wrap'; }
    set overflow(value) { this.setAttribute('overflow', value); }
  }
  Object.defineProperty(globalThis, 'HTMLToolbarElement', { value: HTMLToolbarElement, writable: true, configurable: true });

  const isVertical = (toolbar) => toolbar.getAttribute('orientation')?.toLowerCase() === 'vertical';
  const hasMenu = (toolbar) => toolbar.getAttribute('overflow')?.toLowerCase() === 'menu';
  const legendOf = (toolbar) => [...toolbar.children].find((child) => child.localName === 'legend') ?? null;

  // ---- The axis and the keys ----

  // The arrow key that points to each side, in order: inline-start, inline-end, block-start, block-end.
  function sides(style) {
    const rtl = style.direction === 'rtl';
    const [inline, block] = {
      'horizontal-tb': [['ArrowLeft', 'ArrowRight'], ['ArrowUp', 'ArrowDown']],
      'vertical-rl': [['ArrowUp', 'ArrowDown'], ['ArrowRight', 'ArrowLeft']],
      'vertical-lr': [['ArrowUp', 'ArrowDown'], ['ArrowLeft', 'ArrowRight']],
      'sideways-rl': [['ArrowUp', 'ArrowDown'], ['ArrowRight', 'ArrowLeft']],
      'sideways-lr': [['ArrowDown', 'ArrowUp'], ['ArrowLeft', 'ArrowRight']],
    }[style.writingMode] ?? [['ArrowLeft', 'ArrowRight'], ['ArrowUp', 'ArrowDown']];
    return { inline: rtl ? inline.reverse() : inline, block };
  }

  // The back key and the forward key.
  function keysOf(toolbar) {
    const style = getComputedStyle(toolbar);
    const { inline, block } = sides(style);
    if (!/flex$/.test(style.display)) return isVertical(toolbar) ? block : inline;
    const keys = style.flexDirection.startsWith('column') ? block : inline;
    return style.flexDirection.endsWith('-reverse') ? keys.reverse() : keys;
  }

  const ARROWS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
  const ALL = [...ARROWS, 'Home', 'End'];
  const NOT_FIELDS = ['button', 'submit', 'reset', 'image', 'checkbox', 'radio', 'file'];

  // The keys that a control uses itself.
  function usedKeys(element) {
    if (element.isContentEditable) return ALL;
    switch (element.localName) {
      case 'input':
        if (element.type === 'radio') return radioGroup(element).length > 1 ? ARROWS : [];
        return NOT_FIELDS.includes(element.type) ? [] : ALL;
      case 'textarea': case 'iframe': case 'audio': case 'video':
        return ALL;
      case 'select': {
        const dropDown = (element.size || (element.multiple ? 4 : 1)) === 1;
        return dropDown ? ['ArrowUp', 'ArrowDown'] : ['ArrowUp', 'ArrowDown', 'Home', 'End'];
      }
    }
    return scrollKeys(element);
  }

  function scrollKeys(element) {
    const style = getComputedStyle(element);
    const scrolls = (overflow, size, room) => /auto|scroll/.test(overflow) && size > room;
    const x = scrolls(style.overflowX, element.scrollWidth, element.clientWidth);
    const y = scrolls(style.overflowY, element.scrollHeight, element.clientHeight);
    return [...(x ? ['ArrowLeft', 'ArrowRight'] : []), ...(y ? ['ArrowUp', 'ArrowDown'] : []), ...(x || y ? ['Home', 'End'] : [])];
  }

  const radioGroup = (radio) => (radio.name
    ? [...radio.getRootNode().querySelectorAll('input[type=radio i]')].filter((other) => other.name === radio.name && other.form === radio.form)
    : [radio]);

  // ---- The items ----

  // The page's own tabindex of an item whose attribute the polyfill has changed: element -> { own, written }
  const tabIndexes = new WeakMap();

  function ownTabIndex(element) {
    const record = tabIndexes.get(element);
    const now = element.getAttribute('tabindex');
    if (!record) return now;
    if (now === record.written) return record.own;
    tabIndexes.delete(element); // The page has changed it since.
    return now;
  }

  function setTabStop(element, isStop) {
    const own = ownTabIndex(element);
    const value = isStop ? own : '-1';
    if (isStop) tabIndexes.delete(element);
    else tabIndexes.set(element, { own, written: value });
    if (element.getAttribute('tabindex') === value) return;
    if (value === null) element.removeAttribute('tabindex');
    else element.setAttribute('tabindex', value);
  }

  const matchesAny = (element, ...selectors) => selectors.some((selector) => {
    try { return element.matches(selector); } catch { return false; }
  });
  const isIndependent = (element) => !element.hasAttribute('data-overflow-menu') && matchesAny(element, TOOLBAR, '[focusgroup]', 'menubar', '[role=menubar]', '[role=tablist]',
    '[role=toolbar]', '[role=radiogroup]:not(:has(input))', ':popover-open', ':modal', ':fullscreen');

  const flatChildren = (element) => {
    if (element.shadowRoot) return element.shadowRoot.children;
    const assigned = element.localName === 'slot' ? element.assignedElements() : [];
    return assigned.length ? assigned : element.children;
  };

  // Every element of a toolbar that can be an item or have focus, in order.
  function* contents(element) {
    for (const child of flatChildren(element)) {
      if (isIndependent(child)) continue;
      yield child;
      yield* contents(child);
    }
  }

  const FOCUSABLE = 'a[href], button, input:not([type=hidden i]), select, textarea, iframe, audio[controls], video[controls], details > summary:first-of-type';
  function isItem(element) {
    const own = ownTabIndex(element);
    const number = own === null ? NaN : parseInt(own, 10);
    if (number < 0) return false;
    const editingHost = element.isContentEditable && !element.parentElement?.isContentEditable;
    if (Number.isNaN(number) && !element.matches(FOCUSABLE) && !editingHost) return false;
    if (element.matches(':disabled') || element.closest('[inert]')) return false;
    if (!element.checkVisibility({ visibilityProperty: true })) return false;
    if (element.localName === 'input' && element.type === 'radio') {
      const group = radioGroup(element).filter((radio) => !radio.matches(':disabled'));
      const stop = group.find((radio) => radio === deepActive()) ?? group.find((radio) => radio.checked) ?? group[0];
      return element === stop;
    }
    return true;
  }

  function deepActive() {
    let active = document.activeElement;
    while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
    return active;
  }

  // ---- Keeping a toolbar up to date ----

  function sync(toolbar) {
    const state = states.get(toolbar);
    syncDisabled(toolbar, state);
    syncAria(toolbar, state);

    const before = state.items;
    state.items = toolbar.isConnected ? [...contents(toolbar)].filter(isItem) : [];
    const { items } = state;
    const active = deepActive();
    if (items.includes(active)) {
      state.current = active;
    } else if (!items.includes(state.current)) {
      const place = before.indexOf(state.current);
      const still = (item) => items.includes(item);
      state.current = (place < 0 ? null : before.slice(place + 1).find(still) ?? before.slice(0, place).findLast(still)) ?? items[0] ?? null;
    }

    const stops = new Set([state.current]);
    if (state.current && state.current === active) {
      const used = usedKeys(active);
      if (keysOf(toolbar).some((key) => used.includes(key))) {
        const i = items.indexOf(active);
        stops.add(items[i - 1]).add(items[i + 1]);
      }
    }
    for (const item of items) setTabStop(item, stops.has(item));
    for (const item of before) {
      if (!items.includes(item) && tabIndexes.has(item) && !isInAnotherToolbar(item, toolbar)) setTabStop(item, true);
    }
  }

  const isInAnotherToolbar = (element, toolbar) => {
    const other = element.closest(TOOLBAR);
    return other !== null && other !== toolbar;
  };

  // Controls that are disabled only because of a toolbar.
  const disabledByToolbar = new WeakSet();
  function syncDisabled(toolbar, state) {
    const isOff = (element) => {
      for (let bar = element.parentElement?.closest(TOOLBAR); bar; bar = bar.parentElement?.closest(TOOLBAR)) {
        if (bar.hasAttribute('disabled') && !legendOf(bar)?.contains(element)) return true;
      }
      return false;
    };
    const controls = new Set([...toolbar.querySelectorAll(FORM_CONTROLS), ...state.disabled]);
    for (const control of controls) {
      if (isOff(control)) {
        if (control.hasAttribute('disabled')) continue;
        control.setAttribute('disabled', '');
        disabledByToolbar.add(control);
        state.disabled.add(control);
      } else {
        state.disabled.delete(control);
        if (disabledByToolbar.delete(control)) control.removeAttribute('disabled');
      }
    }
  }

  // ---- Accessibility ----

  let ids = 0;
  function syncAria(toolbar, state) {
    if (!toolbar.hasAttribute('role')) toolbar.setAttribute('role', 'toolbar');
    const isUpDown = keysOf(toolbar).includes('ArrowUp');
    const target = targetOf(toolbar);
    if (target && !toolbar.hasAttribute('aria-controls')) toolbar.setAttribute('aria-controls', target.id);
    setOwn(toolbar, 'aria-orientation', isUpDown ? 'vertical' : 'horizontal');
    setOwn(toolbar, 'aria-disabled', toolbar.matches('toolbar[disabled], toolbar[disabled] toolbar') ? 'true' : null);
    const legend = legendOf(toolbar);
    if (legend && !toolbar.hasAttribute('aria-label')) {
      if (!legend.id) legend.id = `toolbar-legend-${++ids}`;
      if (!toolbar.hasAttribute('aria-labelledby') || state.legend) setOwn(toolbar, 'aria-labelledby', legend.id);
      state.legend = legend;
    } else if (state.legend) {
      toolbar.removeAttribute('aria-labelledby');
      state.legend = null;
    }
  }

  function setOwn(element, name, value) {
    if (element.getAttribute(name) === value) return;
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  }

  // ---- The More menu ----

  // The spec has pseudo-elements that hold the boxes of the controls. Script has to add elements and move the controls.
  function makeMore(toolbar) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('data-overflow-button', '');
    button.setAttribute('aria-expanded', 'false');
    button.title = 'More';
    button.setAttribute('aria-label', 'More');
    button.textContent = '⋮';
    const menu = document.createElement('div');
    menu.setAttribute('data-overflow-menu', '');
    menu.setAttribute('role', 'group');
    menu.setAttribute('aria-label', 'More');
    menu.popover = 'auto';
    button.popoverTargetElement = menu;
    menu.addEventListener('beforetoggle', (event) => {
      // Before the menu is hidden, while the control in it still has the focus.
      if (event.newState === 'closed' && menu.contains(deepActive())) button.focus();
    });
    menu.addEventListener('toggle', () => {
      button.setAttribute('aria-expanded', String(menu.matches(':popover-open')));
      sync(toolbar);
    });
    return { button, menu };
  }

  // moveBefore() keeps the focus, and what the control was doing.
  function move(parent, node, before = null) {
    if (parent.moveBefore && node.isConnected && parent.isConnected) parent.moveBefore(node, before);
    else parent.insertBefore(node, before);
  }

  function layOut(toolbar) {
    const state = states.get(toolbar);
    const wants = hasMenu(toolbar) && toolbar.isConnected && /flex$/.test(getComputedStyle(toolbar).display);
    if (!wants && !state.more) return;
    state.more ??= makeMore(toolbar);
    const { button, menu } = state.more;
    const active = deepActive();

    // Everything goes back in the row, to see what fits.
    const before = button.parentNode === toolbar ? button : null;
    for (const unit of [...menu.children]) move(toolbar, unit, before);
    if (!wants) {
      button.remove();
      menu.remove();
      state.more = null;
      return;
    }
    // The button and the menu come last, also after what the page has appended.
    if (toolbar.lastElementChild !== menu) {
      if (button.contains(active)) { move(toolbar, button); } else { toolbar.append(button); }
      move(toolbar, menu);
    }
    button.hidden = true;
    const isUpDown = keysOf(toolbar).includes('ArrowUp');
    const fits = () => (isUpDown ? toolbar.scrollHeight <= toolbar.clientHeight : toolbar.scrollWidth <= toolbar.clientWidth);
    const units = [...toolbar.children].filter((child) => child !== button && child !== menu && child !== legendOf(toolbar));
    if (toolbar.checkVisibility() && !fits()) {
      button.hidden = false;
      while (units.length && !fits()) move(menu, units.pop(), menu.firstChild);
    }
    if (button.hidden && menu.matches(':popover-open')) menu.hidePopover();
    // A control that went into the closed menu, or a browser that drops the focus in a move.
    if (active && active !== deepActive() && toolbar.contains(active)) active.focus();
    if (menu.contains(active) && !menu.matches(':popover-open')) button.focus();
    else if (active === button && button.hidden) units.at(-1)?.focus();
  }

  // ---- The element that the toolbar works on ----

  function targetOf(toolbar) {
    const id = toolbar.getAttribute('for');
    return id ? toolbar.getRootNode().querySelector(`[id="${CSS.escape(id)}"]`) : null;
  }

  // The last element that had focus in each target: target -> element
  const lastFocused = new WeakMap();
  window.addEventListener('focusin', (event) => {
    const path = event.composedPath();
    for (const toolbar of toolbars) {
      const target = targetOf(toolbar);
      if (target && path.includes(target)) lastFocused.set(target, path[0]);
    }
  }, true);

  const hasFocus = (element) => {
    for (let node = deepActive(); node; node = node.assignedSlot ?? node.parentNode ?? node.host) if (node === element) return true;
    return false;
  };

  window.addEventListener('mousedown', (event) => {
    if (event.defaultPrevented) return;
    const path = event.composedPath();
    const toolbar = path.find((node) => states.has(node));
    const target = toolbar && targetOf(toolbar);
    if (!target || !hasFocus(target)) return;
    const inside = path.slice(0, path.indexOf(toolbar)).filter((node) => node instanceof Element);
    if (!inside.some((element) => usedKeys(element).length)) event.preventDefault();
  });

  function returnToTarget(toolbar) {
    const target = targetOf(toolbar);
    if (!target) return false;
    const last = lastFocused.get(target);
    const candidates = [last && target.getRootNode().contains(last) ? last : null, target, ...target.querySelectorAll(`${FOCUSABLE}, [tabindex], [contenteditable]`)];
    for (const candidate of candidates) {
      candidate?.focus({ focusVisible: true });
      if (candidate && deepActive() === candidate) return true;
    }
    return false;
  }

  // ---- Focus and keys ----

  // The toolbar that an event's target is a control of.
  function toolbarOf(event) {
    for (const node of event.composedPath()) {
      if (!(node instanceof Element)) continue;
      if (states.has(node)) return node === event.composedPath()[0] ? null : node;
      if (isIndependent(node)) return null;
    }
    return null;
  }

  const syncAll = () => { for (const toolbar of toolbars) sync(toolbar); };

  // Styles can change with no event. What counts is how things are when a key is pressed.
  window.addEventListener('keydown', syncAll, true);
  window.addEventListener('focusin', syncAll, true);
  window.addEventListener('focusout', (event) => {
    queueMicrotask(syncAll);
    const { menu } = states.get(toolbarOf(event))?.more ?? {};
    const to = event.relatedTarget;
    if (to && menu?.matches(':popover-open') && !toolbarOf(event).contains(to)) menu.hidePopover();
  }, true);
  window.addEventListener('change', syncAll, true);

  window.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!ALL.includes(event.key) && event.key !== 'Escape') return;
    const toolbar = toolbarOf(event);
    const target = event.composedPath()[0];
    if (event.key === 'Escape') {
      const doesMore = document.querySelector(':popover-open') || (target.type === 'search' && target.value);
      if (toolbar && !doesMore && returnToTarget(toolbar)) event.preventDefault();
      return;
    }
    if (!toolbar || usedKeys(target).includes(event.key)) return;
    const { items } = states.get(toolbar);
    const [back, forward] = keysOf(toolbar);
    const order = [...contents(toolbar)];
    const place = order.indexOf(target);
    let destination = null;
    if (event.key === forward) destination = items.find((item) => order.indexOf(item) > place);
    else if (event.key === back) destination = items.findLast((item) => order.indexOf(item) < place);
    else if (event.key === 'Home') destination = items[0];
    else if (event.key === 'End') destination = items.at(-1);
    if (!destination) return;
    event.preventDefault();
    destination.focus({ focusVisible: true });
  });

  // ---- The page's own changes ----

  // A media query can change the layout. The keys are read when they are pressed, but aria-orientation isn't.
  // The toolbar's parent is watched too, because a toolbar with a More menu is only as wide as what is in it.
  const layout = new ResizeObserver(() => {
    for (const toolbar of toolbars) refresh(toolbar);
  });

  // The observer below doesn't need to see the polyfill's own changes.
  function refresh(toolbar) {
    layOut(toolbar);
    sync(toolbar);
    observer.takeRecords();
  }

  function upgrade(toolbar) {
    if (states.has(toolbar)) return;
    Object.setPrototypeOf(toolbar, HTMLToolbarElement.prototype);
    states.set(toolbar, { items: [], current: null, legend: null, disabled: new Set(), more: null });
  }

  function find(root) {
    for (const toolbar of root.querySelectorAll(TOOLBAR)) {
      upgrade(toolbar);
      toolbars.add(toolbar);
      layout.observe(toolbar);
      if (toolbar.parentElement) layout.observe(toolbar.parentElement);
    }
  }

  // Laying out a More menu moves its controls, and a control that moves during a click doesn't get it. So that is done only
  // for changes that can make a difference to what fits.
  const NO_LAYOUT = ['tabindex', 'disabled', 'inert', 'name', 'href', 'for', 'id', 'role', 'aria-label', 'aria-labelledby', 'aria-orientation', 'aria-disabled'];
  function update(records) {
    find(document);
    const changesLayout = !records || records.some(({ attributeName }) => !NO_LAYOUT.includes(attributeName));
    for (const toolbar of toolbars) {
      if (changesLayout) layOut(toolbar);
      sync(toolbar);
      observer.takeRecords();
      if (toolbar.isConnected) continue;
      toolbars.delete(toolbar);
      layout.unobserve(toolbar);
    }
  }

  const observer = new MutationObserver(update);
  observer.observe(document, {
    subtree: true, childList: true, attributes: true, characterData: true,
    attributeFilter: ['disabled', 'hidden', 'inert', 'tabindex', 'contenteditable', 'type', 'name', 'href', 'controls', 'open', 'class', 'style',
      'orientation', 'overflow', 'for', 'id', 'role', 'aria-label', 'aria-labelledby', 'aria-orientation', 'aria-disabled', 'focusgroup'],
  });

  // ---- The default style sheet ----

  const style = document.createElement('style');
  style.textContent = `
    @layer toolbar-element-polyfill {
      toolbar { display: inline-flex; flex-flow: row wrap; align-items: center; gap: 0.25em; box-sizing: border-box; padding: 0.25em; border: 1px solid; }
      toolbar[orientation=vertical i] { flex-direction: column; align-items: stretch; }
      toolbar > legend:first-of-type { box-sizing: border-box; inline-size: 100%; contain: inline-size; }
      toolbar > fieldset, toolbar > [data-overflow-menu] > fieldset { display: flex; flex-flow: inherit; align-items: inherit; gap: 0.25em; min-inline-size: 0; margin: 0; padding: 0; border: 0; }
      toolbar:has(> fieldset, > [data-overflow-menu] > fieldset) { gap: 0.75em; column-rule: 1px solid; }
      toolbar[orientation=vertical i]:has(> fieldset, > [data-overflow-menu] > fieldset) { column-rule: none; row-rule: 1px solid; }
      toolbar[overflow=menu i] { flex-wrap: nowrap; max-inline-size: 100%; }
      toolbar[overflow=menu i] > * { flex-shrink: 0; }
      toolbar[overflow=menu i] > legend:first-of-type { inline-size: auto; contain: none; }
      toolbar > [data-overflow-button]:not([hidden]) { margin-inline-start: auto; anchor-name: --toolbar-more; }
      toolbar { anchor-scope: --toolbar-more; }
      toolbar > [data-overflow-menu]:popover-open { display: flex; flex-flow: inherit; flex-wrap: wrap; align-items: inherit; gap: inherit;
        column-rule: inherit; row-rule: inherit; box-sizing: border-box; max-inline-size: 100vi; position: fixed; inset: auto; margin: 0; position-anchor: --toolbar-more; position-area: block-end span-inline-start;
        position-try-fallbacks: flip-block, flip-inline; padding: 0.25em; border: 1px solid; background: Canvas; color: CanvasText; }
      toolbar[hidden] { display: none; }
    }`;
  (document.head ?? document.documentElement).prepend(style);
  update();
})();
