// Polyfill for the <toolbar> element. See ../spec/ and README.md.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('HTMLToolbarElement' in globalThis) return;

  const TOOLBAR = 'toolbar';
  const FORM_CONTROLS = 'button, input, select, textarea, fieldset';

  // toolbar -> { items, radios, order, used, previous, lastInTarget, disabled, written, more }: its items; other radio buttons; everything in it, in order; the item used
  // last, and what came before that when it left; what had the focus last in its target; the controls it disables; its own ARIA attributes; and null or { button, menu }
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
    return style.flexDirection.endsWith('-reverse') && style.readingFlow !== 'flex-visual' ? keys.reverse() : keys;
  }

  const ARROWS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
  const ALL = [...ARROWS, 'Home', 'End'];
  const NOT_FIELDS = ['button', 'submit', 'reset', 'image', 'checkbox', 'file', 'color'];

  // The keys that a control uses itself.
  function usedKeys(element) {
    if (element.isContentEditable) return ALL;
    switch (element.localName) {
      case 'input':
        if (element.type === 'radio') return radioGroup(element).filter((radio) => !radio.matches(':disabled')).length > 1 ? ARROWS : [];
        return NOT_FIELDS.includes(element.type) ? [] : ALL;
      case 'textarea': case 'iframe': case 'audio': case 'video':
        return ALL;
      case 'select': {
        if (matchesAny(element, ':open')) return ALL;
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
    const value = !isStop ? '-1' : parseInt(own, 10) > 0 ? '0' : own;
    if (value === own) tabIndexes.delete(element);
    else tabIndexes.set(element, { own, written: value });
    if (element.getAttribute('tabindex') === value) return;
    if (value === null) element.removeAttribute('tabindex');
    else element.setAttribute('tabindex', value);
  }

  const matchesAny = (element, ...selectors) => selectors.some((selector) => {
    try { return element.matches(selector); } catch { return false; }
  });
  // The values that make a focus group in Chrome 159, or take an element out of one.
  const FOCUS_GROUP = ['toolbar', 'tablist', 'radiogroup', 'listbox', 'menu', 'menubar', 'none'].map((value) => `[focusgroup~=${value} i]`).join();
  const isIndependent = (element) => !element.hasAttribute('data-overflow-menu') && matchesAny(element, TOOLBAR, FOCUS_GROUP,
    ':popover-open', ':modal', ':fullscreen');

  const flatChildren = (element) => {
    if (element.shadowRoot) return element.shadowRoot.children;
    const assigned = element.localName === 'slot' ? element.assignedElements() : [];
    return assigned.length ? assigned : element.children;
  };

  // The children of a toolbar, in the order that reading-flow gives them.
  function childrenOf(toolbar) {
    const children = [...flatChildren(toolbar)];
    const { display, readingFlow, flexDirection } = getComputedStyle(toolbar);
    if (!/flex$/.test(display) || !readingFlow?.startsWith('flex-')) return children;
    const isMore = (child) => child.matches('[data-overflow-button], [data-overflow-menu]');
    const units = children.filter((child) => !isMore(child)).sort((a, b) => getComputedStyle(a).order - getComputedStyle(b).order);
    const more = children.filter(isMore);
    return readingFlow === 'flex-visual' && flexDirection.endsWith('-reverse') ? [...more, ...units.reverse()] : [...units, ...more];
  }

  // Every element of a toolbar that can be an item or have focus, in order.
  function* contents(element) {
    for (const child of states.has(element) ? childrenOf(element) : flatChildren(element)) {
      if (isIndependent(child)) continue;
      yield child;
      yield* contents(child);
    }
  }

  const FOCUSABLE = 'a[href], button, input:not([type=hidden i]), select, textarea, iframe, audio[controls], video[controls], details > summary:first-of-type';
  // The Tab key passes over the shadow tree of a host with a negative tabindex.
  function isInSkippedHost(element) {
    for (let { host } = element.getRootNode(); host; { host } = host.getRootNode()) if (parseInt(ownTabIndex(host), 10) < 0) return true;
    return false;
  }

  // An area that scrolls and has no controls in it can have the focus.
  const isScroller = (element) => !element.querySelector(FOCUSABLE) && scrollKeys(element).length > 0;
  function canBeItem(element) {
    const own = ownTabIndex(element);
    const number = own === null ? NaN : parseInt(own, 10);
    if (number < 0) return false;
    const editingHost = element.isContentEditable && !element.parentElement?.isContentEditable;
    if (Number.isNaN(number) && !element.matches(FOCUSABLE) && !editingHost && !isScroller(element)) return false;
    if (element.matches(':disabled') || element.closest('[inert]') || isInSkippedHost(element)) return false;
    return element.checkVisibility({ visibilityProperty: true });
  }

  function isItem(element) {
    if (!canBeItem(element)) return false;
    if (element.localName !== 'input' || element.type !== 'radio') return true;
    const group = radioGroup(element).filter(canBeItem);
    return element === (group.find((radio) => radio === deepActive()) ?? group.find((radio) => radio.checked) ?? group[0]);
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

    const before = [...state.items, ...state.radios];
    const order = toolbar.isConnected ? [...contents(toolbar)] : [];
    state.items = order.filter(isItem);
    const { items } = state;
    // The other buttons of a radio group, which the browser can make tab stops when one has the focus.
    state.radios = order.filter((element) => element.localName === 'input' && element.type === 'radio' && !items.includes(element) && canBeItem(element));
    const active = deepActive();
    if (items.includes(active)) state.used = active;
    const current = currentItem(state, order);

    const stops = new Set([current]);
    if (current && current === active) {
      const used = usedKeys(active);
      if (keysOf(toolbar).some((key) => used.includes(key))) {
        const i = items.indexOf(active);
        stops.add(items[i - 1]).add(items[i + 1]);
      }
    }
    for (const item of [...items, ...state.radios]) setTabStop(item, stops.has(item));
    for (const item of before) {
      if (!items.includes(item) && !state.radios.includes(item) && tabIndexes.has(item) && !isInAnotherToolbar(item, toolbar)) setTabStop(item, true);
    }
  }

  function currentItem(state, order) {
    const { items, used, order: oldOrder } = state;
    if (toolbarIsGone(order)) return null;
    state.order = order;
    if (!used) return items[0] ?? null;
    let place = order.indexOf(used);
    if (place >= 0) {
      state.previous = undefined;
      if (items.includes(used)) return used;
      const inGroup = used.type === 'radio' && items.find((item) => item.type === 'radio' && radioGroup(used).includes(item));
      if (inGroup) return inGroup;
    } else {
      // It has left the toolbar. Its place is after the element before it that is still there, or at the start if that is null.
      const left = state.previous === undefined ? used : state.previous;
      if (!order.includes(left)) state.previous = left && (oldOrder.slice(0, oldOrder.indexOf(left)).findLast((element) => order.includes(element)) ?? null);
      place = order.indexOf(state.previous) + 0.5; // -0.5 for null
    }
    return items.find((item) => order.indexOf(item) > place) ?? items.findLast((item) => order.indexOf(item) < place) ?? null;
  }

  // A toolbar that is out of the document keeps what it had.
  const toolbarIsGone = (order) => order.length === 0;

  const isInAnotherToolbar = (element, toolbar) => {
    const other = element.closest(TOOLBAR);
    return other !== null && other !== toolbar;
  };

  // Whether an element is in one that is disabled, and not in its legend.
  const isInDisabled = (element, selector) => {
    for (let bar = element.parentElement?.closest(selector); bar; bar = bar.parentElement?.closest(selector)) {
      if (bar.hasAttribute('disabled') && !legendOf(bar)?.contains(element)) return true;
    }
    return false;
  };
  const isDisabled = (toolbar) => toolbar.hasAttribute('disabled') || isInDisabled(toolbar, `${TOOLBAR}, fieldset`);

  // Controls that are disabled only because of a toolbar.
  const disabledByToolbar = new WeakSet();
  function syncDisabled(toolbar, state) {
    const isCustom = (element) => element.localName.includes('-') && customElements.get(element.localName)?.formAssociated;
    const controls = new Set([...toolbar.querySelectorAll(FORM_CONTROLS), ...[...toolbar.querySelectorAll('*')].filter(isCustom), ...state.disabled]);
    for (const control of controls) {
      if (isInDisabled(control, TOOLBAR)) {
        if (control.hasAttribute('disabled')) continue;
        control.setAttribute('disabled', '');
        disabledByToolbar.add(control);
        state.disabled.add(control);
      } else {
        state.disabled.delete(control);
        if (disabledByToolbar.delete(control)) control.removeAttribute('disabled');
      }
    }
    if (isDisabled(toolbar) && state.more?.menu.matches(':popover-open')) state.more.menu.hidePopover();
  }

  // ---- Accessibility ----

  let ids = 0;
  function syncAria(toolbar, state) {
    if (!toolbar.hasAttribute('role')) toolbar.setAttribute('role', 'toolbar');
    setOwn(toolbar, state, 'focusgroup', toolbar.parentElement?.closest('[focusgroup]') ? 'none' : null);
    const isUpDown = keysOf(toolbar).includes('ArrowUp');
    const legend = legendOf(toolbar);
    if (legend && !legend.id) legend.id = `toolbar-legend-${++ids}`;
    setOwn(toolbar, state, 'aria-controls', targetOf(toolbar)?.id ?? null);
    setOwn(toolbar, state, 'aria-orientation', isUpDown ? 'vertical' : 'horizontal');
    setOwn(toolbar, state, 'aria-disabled', isDisabled(toolbar) ? 'true' : null);
    setOwn(toolbar, state, 'aria-labelledby', legend && !toolbar.hasAttribute('aria-label') ? legend.id : null);
  }

  // Sets an attribute, unless the page has set it.
  function setOwn(toolbar, { written }, name, value) {
    const now = toolbar.getAttribute(name);
    if (now !== null && now !== written[name]) return;
    written[name] = value;
    if (now === value) return;
    if (value === null) toolbar.removeAttribute(name);
    else toolbar.setAttribute(name, value);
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
    const wereInMenu = [...contents(menu)];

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
    // Whether what is in the row, from one end to the other, is no longer than the room there is.
    const fits = () => {
      const style = getComputedStyle(toolbar);
      const boxes = [...toolbar.children].filter((child) => child !== menu && child.getClientRects().length).map((child) => {
        const box = child.getBoundingClientRect();
        const { marginTop, marginBottom, marginLeft, marginRight } = getComputedStyle(child);
        return isUpDown ? [box.top - parseFloat(marginTop), box.bottom + parseFloat(marginBottom)]
          : [box.left - (child === button ? 0 : parseFloat(marginLeft)), box.right + (child === button ? 0 : parseFloat(marginRight))];
      });
      const room = isUpDown ? toolbar.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
        : toolbar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      return Math.max(...boxes.map(([, end]) => end)) - Math.min(...boxes.map(([start]) => start)) <= room + 0.5;
    };
    const units = [...toolbar.children].filter((child) => child !== button && child !== menu && child !== legendOf(toolbar));
    if (toolbar.checkVisibility() && !fits()) {
      button.hidden = false;
      while (units.length && !fits()) move(menu, units.pop(), menu.firstChild);
    }
    if (button.hidden && menu.matches(':popover-open')) menu.hidePopover();
    // A control that went into the closed menu, or a browser that drops the focus in a move.
    if (active && active !== deepActive() && toolbar.contains(active)) active.focus();
    if (menu.contains(active) && !menu.matches(':popover-open')) button.focus();
    else if (active === button && button.hidden) (wereInMenu.find(isItem) ?? [...contents(toolbar)].find(isItem))?.focus();
  }

  // ---- The element that the toolbar works on ----

  function targetOf(toolbar) {
    const id = toolbar.getAttribute('for');
    return id ? toolbar.getRootNode().querySelector(`[id="${CSS.escape(id)}"]`) : null;
  }

  const isIn = (node, element) => {
    for (; node; node = node.assignedSlot ?? node.parentNode ?? node.host) if (node === element) return true;
    return false;
  };

  // Each toolbar remembers what lost the focus last in its target. What is in a toolbar that is in its own target doesn't count.
  window.addEventListener('focusout', (event) => {
    const path = event.composedPath();
    for (const toolbar of toolbars) {
      const target = targetOf(toolbar);
      if (target && path.includes(target) && !path.includes(toolbar)) states.get(toolbar).lastInTarget = path[0];
    }
  }, true);

  const usesAKey = (element) => {
    if (element.matches(':disabled') || !usedKeys(element).length) return false;
    // An area that scrolls can have the focus only if it has a tabindex, or nothing in it can.
    return element.matches(FOCUSABLE) || element.isContentEditable || element.hasAttribute('tabindex') || isScroller(element);
  };
  const labelIn = (path) => path.find((node) => node.localName === 'label' && node.control);

  // Whether a press leaves the focus and the selection in a toolbar's target.
  function keepsFocus(path) {
    const active = deepActive();
    const outer = path.findLast((node) => {
      const target = states.has(node) && targetOf(node);
      return target && isIn(active, target) && !isIn(active, node);
    });
    if (!outer) return false;
    const inside = path.slice(0, path.indexOf(outer)).filter((node) => node instanceof Element);
    const label = labelIn(inside);
    return !inside.some(usesAKey) && !(label && usesAKey(label.control));
  }

  window.addEventListener('mousedown', (event) => {
    if (!event.defaultPrevented && keepsFocus(event.composedPath())) event.preventDefault();
  });

  // A label's own click would focus the control.
  window.addEventListener('click', (event) => {
    if (event.defaultPrevented || !event.isTrusted) return;
    const path = event.composedPath();
    const label = labelIn(path);
    if (!label || !keepsFocus(path) || path.slice(0, path.indexOf(label)).some((node) => node.matches?.(FOCUSABLE))) return;
    event.preventDefault();
    label.control.click();
  });

  function returnToTarget(toolbar) {
    const target = targetOf(toolbar);
    if (!target) return false;
    const last = states.get(toolbar).lastInTarget;
    const candidates = [last && isIn(last, target) ? last : null, target, ...target.querySelectorAll(`${FOCUSABLE}, [tabindex], [contenteditable]`)];
    for (const candidate of candidates) {
      if (!candidate || isIn(candidate, toolbar)) continue;
      candidate.focus({ focusVisible: true });
      if (deepActive() === candidate) return true;
    }
    return false;
  }

  // Whether Esc has something else to do, as far as script can tell.
  const escDoesMore = (target) => (target.type === 'search' && target.value) || matchesAny(target, 'select:open')
    || [...document.querySelectorAll(':popover-open')].some((element) => element.popover !== 'manual')
    || document.querySelector(':modal, :fullscreen, dialog[open][closedby=any i]');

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
  // What opened each popover.
  const openers = new WeakMap();
  window.addEventListener('beforetoggle', (event) => {
    if (event.newState === 'open') openers.set(event.target, event.source);
  }, true);
  // Whether a node is in an element, or in a popover that was opened from it, directly or through others.
  const cameFrom = (node, element) => {
    for (; node; node = (node.matches?.(':popover-open') && openers.get(node)) || (node.assignedSlot ?? node.parentNode ?? node.host)) if (node === element) return true;
    return false;
  };

  window.addEventListener('focusout', (event) => {
    queueMicrotask(syncAll);
    const { menu } = states.get(toolbarOf(event))?.more ?? {};
    const to = event.relatedTarget;
    if (to && menu?.matches(':popover-open') && !cameFrom(to, toolbarOf(event))) menu.hidePopover();
  }, true);
  window.addEventListener('change', syncAll, true);
  window.addEventListener('blur', () => queueMicrotask(syncAll)); // The focus went into a nested document.

  window.addEventListener('keydown', (event) => {
    if (!event.isTrusted || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!ALL.includes(event.key) && event.key !== 'Escape') return;
    const toolbar = toolbarOf(event);
    const target = event.composedPath()[0];
    if (event.key === 'Escape') {
      if (toolbar && !escDoesMore(target) && returnToTarget(toolbar)) event.preventDefault();
      return;
    }
    if (!toolbar || usedKeys(target).includes(event.key) || target.closest('select:open')) return;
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
    states.set(toolbar, { items: [], radios: [], order: [], used: null, previous: undefined, lastInTarget: null, disabled: new Set(), written: {}, more: null });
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
  const NO_LAYOUT = ['tabindex', 'disabled', 'inert', 'name', 'href', 'for', 'id', 'role', 'aria-label', 'aria-labelledby', 'aria-orientation', 'aria-disabled', 'aria-controls'];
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
      'orientation', 'overflow', 'for', 'id', 'role', 'aria-label', 'aria-labelledby', 'aria-orientation', 'aria-disabled', 'aria-controls', 'focusgroup'],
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
      toolbar[orientation=vertical i] > [data-overflow-button]:not([hidden]) { margin-inline-start: 0; margin-block-start: auto; }
      toolbar { anchor-scope: --toolbar-more; }
      toolbar > [data-overflow-menu]:popover-open { display: flex; flex-flow: inherit; flex-wrap: wrap; align-items: inherit; gap: inherit;
        column-rule: inherit; row-rule: inherit; box-sizing: border-box; max-inline-size: 100vi; position: fixed; inset: auto; margin: 0; position-anchor: --toolbar-more; position-area: block-end span-inline-start;
        position-try-fallbacks: flip-block, flip-inline; padding: 0.25em; border: 1px solid; background: Canvas; color: CanvasText; }
      toolbar[hidden] { display: none; }
    }`;
  (document.head ?? document.documentElement).prepend(style);
  update();
})();
