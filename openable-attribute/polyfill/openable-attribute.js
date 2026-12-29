// Polyfill for the openable, open, and openablegroup attributes, and for the toggle, open, and close commands on
// openable elements. See ../spec/ and README.md.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  const proto = HTMLElement.prototype;
  if ('openable' in proto) return;

  const OPENABLE = '[openable]:not(details, dialog, input, select)';
  const ATTRIBUTES = ['openable', 'open', 'openablegroup', 'hidden', 'command', 'commandfor', 'id', 'aria-expanded'];

  const canBeOpenable = (node) => node instanceof HTMLElement && !node.matches('details, dialog, input, select');
  const isOpenable = (node) => node instanceof HTMLElement && node.matches(OPENABLE);
  const isOpen = (element) => element.hasAttribute('open');
  const isUntilFound = (element) => element.getAttribute('hidden')?.toLowerCase() === 'until-found';

  // ---- Rendering ----

  // In a cascade layer, so any style of the page wins, as over the browser's own style sheet.
  const style = document.createElement('style');
  style.textContent = `@namespace "http://www.w3.org/1999/xhtml";
  @layer openable-attribute-polyfill {
    ${OPENABLE}:not([open]) { display: none; }
    ${OPENABLE}[hidden="until-found" i]:not([open], embed, caption, colgroup, col, thead, tbody, tfoot, tr, td, th, area, base, basefont, datalist, head, link, meta, noembed, noframes, param, rp, script, style, template, title) { /* In place of visibility: hidden-until-found. */ display: block;
      content-visibility: hidden !important; position: absolute !important; inline-size: 0 !important; min-inline-size: 0 !important;
      block-size: 0 !important; min-block-size: 0 !important; margin: 0 !important; border: none !important; padding: 0 !important;
      outline: none !important; box-shadow: none !important; }
    ${OPENABLE}[open][hidden="until-found" i] { content-visibility: visible; }
  }`;
  (document.head ?? document.documentElement).prepend(style);

  // ---- The state ----

  const openers = new WeakMap(); // element -> the element that opened it

  // Handles the page's changes so far, then makes one of the polyfill's own, which the observer needn't see.
  function change(element, open, source) {
    handle(observer.takeRecords());
    write(element, open, source);
    observer.takeRecords();
    exposeAll();
  }

  function write(element, open, source = null) {
    if (isOpen(element) === open) return;
    element.toggleAttribute('open', open);
    if (open) openers.set(element, source);
    queueToggle(element, open ? 'closed' : 'open', open ? 'open' : 'closed', source);
    if (open) closeOthers(element);
  }

  // "Set the open state"
  function setOpenState(element, open, source) {
    if (isOpen(element) === open) return;
    const states = { oldState: open ? 'closed' : 'open', newState: open ? 'open' : 'closed', source };
    if (!element.dispatchEvent(new ToggleEvent('beforetoggle', { ...states, cancelable: open }))) return;
    if (!isOpenable(element) || isOpen(element) === open) return;
    if (open) {
      change(element, true, source);
      if (element.isConnected) focusAutofocus(element);
    } else {
      const focused = element.getRootNode().activeElement;
      const hadFocus = Boolean(focused) && element.contains(focused);
      change(element, false, source);
      if (hadFocus) returnFocus(element);
    }
  }

  // Several changes in a row give one toggle event, with the state from before the first.
  const pendingToggles = new WeakMap();
  function queueToggle(element, oldState, newState, source) {
    const pending = pendingToggles.get(element);
    if (pending) {
      clearTimeout(pending.timer);
      oldState = pending.oldState;
    }
    const timer = setTimeout(() => {
      pendingToggles.delete(element);
      element.dispatchEvent(new ToggleEvent('toggle', { oldState, newState, source }));
    });
    pendingToggles.set(element, { oldState, timer });
  }

  // ---- Focus ----

  // Script can't ask whether an element is focusable, so this tries.
  function tryFocus(element, options) {
    element.focus(options);
    return element.getRootNode().activeElement === element;
  }

  function focusAutofocus(element) {
    if (element.autofocus) tryFocus(element);
    else [...element.querySelectorAll('[autofocus]')].some((candidate) => tryFocus(candidate));
  }

  function containsAcrossShadows(element, node) {
    for (; node; node = node.getRootNode().host) if (element.contains(node)) return true;
    return false;
  }

  function returnFocus(element) {
    const opener = openers.get(element);
    const buttons = [...element.getRootNode().querySelectorAll('button[command]')].filter((button) =>
      ['toggle', 'open'].includes(keywordOf(button)) && commandTarget(button) === element);
    [...(opener ? [opener] : []), ...buttons].some((candidate) =>
      candidate.isConnected && candidate.ownerDocument === element.ownerDocument && !containsAcrossShadows(element, candidate) &&
        tryFocus(candidate, { preventScroll: true }));
  }

  // ---- Groups ----

  // The open elements that have been in their group since before the change being handled.
  const members = new WeakSet();

  const othersOpen = (element) => {
    const name = element.getAttribute('openablegroup');
    if (!name || !isOpenable(element)) return [];
    return [...element.getRootNode().querySelectorAll?.(`${OPENABLE}[open][openablegroup]`) ?? []].filter((other) =>
      other !== element && other.getAttribute('openablegroup') === name);
  };

  function closeOthers(element) {
    members.add(element);
    for (const other of othersOpen(element)) write(other, false);
  }

  // An open element that joins a group gives way to the one that is open already.
  function join(element) {
    if (!isOpenable(element) || !isOpen(element)) return;
    if (othersOpen(element).some((other) => members.has(other))) write(element, false);
    else members.add(element);
  }

  const openablesIn = (node) => node.nodeType !== Node.ELEMENT_NODE ? [] :
    [...(isOpenable(node) ? [node] : []), ...node.querySelectorAll(OPENABLE)];

  // ---- Changes the page makes ----

  const revealed = new WeakSet(); // elements that the browser is about to remove hidden=until-found from

  function handle(records) {
    const opened = [];
    // Whether an element had an attribute just after the change at an index.
    const hadAfter = (i, element, name) => {
      const next = records.slice(i + 1).find((later) => later.target === element && later.attributeName === name);
      return next ? next.oldValue !== null : element.hasAttribute(name);
    };
    records.forEach((record, i) => {
      const { target, attributeName, oldValue } = record;
      if (record.type === 'childList') {
        for (const node of record.removedNodes) openablesIn(node).forEach((element) => members.delete(element));
        // One that was opened only after it was inserted joined while it was closed.
        const openedLater = (element) => records.slice(i + 1).find((later) =>
          later.target === element && later.attributeName === 'open')?.oldValue === null;
        for (const node of record.addedNodes) {
          if (node.isConnected) openablesIn(node).filter((element) => !openedLater(element)).forEach(join);
        }
      } else if (attributeName === 'open' && canBeOpenable(target) && hadAfter(i, target, 'openable')) {
        const was = oldValue !== null;
        const is = hadAfter(i, target, 'open');
        if (was === is) return;
        if (is) openers.delete(target);
        queueToggle(target, was ? 'open' : 'closed', is ? 'open' : 'closed', null);
        if (is) opened.push(target);
      } else if (attributeName === 'openablegroup' || attributeName === 'openable') {
        if (attributeName === 'openable' && canBeOpenable(target) && hadAfter(i, target, 'open')) {
          // An open element that stops being openable counts as closed from then on, and the other way around.
          const was = oldValue !== null;
          const is = hadAfter(i, target, 'openable');
          if (is && !was) openers.delete(target);
          if (was !== is) queueToggle(target, was ? 'open' : 'closed', is ? 'open' : 'closed', null);
        }
        members.delete(target);
        join(target);
      } else if (attributeName === 'hidden' && revealed.delete(target) && !target.hasAttribute('hidden')) {
        target.setAttribute('hidden', 'until-found');
      }
    });
    // The one that was opened last stays open.
    for (const element of opened.reverse()) if (isOpenable(element) && isOpen(element)) closeOthers(element);
  }

  const observer = new MutationObserver((records) => {
    handle(records);
    observer.takeRecords();
    exposeAll();
  });
  observer.observe(document, { subtree: true, childList: true, attributeOldValue: true, attributeFilter: ATTRIBUTES });

  // ---- Links and find-in-page ----

  // The browser finds text in, and follows links into, an element with hidden=until-found itself. It then removes the
  // attribute, which the observer above puts back.
  // An element that is open already has nothing to reveal, so the page doesn't see that event.
  addEventListener('beforematch', (event) => {
    if (!isOpenable(event.target) || !isUntilFound(event.target) || !isOpen(event.target)) return;
    revealed.add(event.target);
    event.stopImmediatePropagation();
  }, true);
  addEventListener('beforematch', ({ target }) => {
    if (!isOpenable(target)) return;
    if (!isUntilFound(target)) return change(target, true, null);
    revealed.add(target);
    change(target, true, null);
  });

  // Every openable element also opens for a link to it, or to something in it.
  function revealFragment() {
    const id = location.hash.slice(1);
    if (!id) return;
    let target = document.getElementById(id);
    try { target ??= document.getElementById(decodeURIComponent(id)); } catch { /* Not valid percent-encoding */ }
    const closed = [];
    for (let node = target; node; node = node.assignedSlot ?? node.parentNode ?? node.host) {
      if (isOpenable(node) && !isOpen(node)) closed.push(node);
    }
    if (!closed.length) return;
    for (const element of closed) change(element, true, null);
    target.scrollIntoView();
  }
  addEventListener('hashchange', revealFragment);
  addEventListener('load', revealFragment);
  // A second click on a link to the fragment that is in the address already fires no hashchange event.
  addEventListener('click', (event) => {
    const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement && node.hash);
    if (link && !event.defaultPrevented && link.href === location.href) setTimeout(revealFragment);
  });

  // ---- Commands ----

  const KEYWORDS = ['toggle', 'open', 'close'];
  const keywordOf = (button) => (button.getAttribute('command') ?? '').replace(/[A-Z]/g, (c) => c.toLowerCase());

  function commandTarget(button) {
    if ('commandForElement' in button) return button.commandForElement;
    const id = button.getAttribute('commandfor');
    return id ? button.getRootNode().querySelector(`#${CSS.escape(id)}`) : null;
  }

  addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.composedPath().find((node) => node instanceof HTMLButtonElement);
    if (!button || button.matches(':disabled')) return;
    if (button.form && button.getAttribute('type')?.toLowerCase() !== 'button') return; // As HTML does.
    const command = keywordOf(button);
    const target = commandTarget(button);
    if (!KEYWORDS.includes(command) || !isOpenable(target)) return;
    const init = { command, source: button, cancelable: true };
    const commandEvent = typeof CommandEvent === 'function' ? new CommandEvent('command', init) :
      Object.assign(new Event('command', { cancelable: true }), { command, source: button });
    if (!target.dispatchEvent(commandEvent) || !target.isConnected || !isOpenable(target)) return;
    setOpenState(target, command === 'open' || (command === 'toggle' && !isOpen(target)), button);
  });

  const nativeCommand = Object.getOwnPropertyDescriptor(HTMLButtonElement.prototype, 'command');
  Object.defineProperty(HTMLButtonElement.prototype, 'command', {
    configurable: true,
    enumerable: true,
    get() { return KEYWORDS.includes(keywordOf(this)) ? keywordOf(this) : nativeCommand?.get.call(this) ?? ''; },
    set(value) { this.setAttribute('command', value); },
  });

  // ---- Accessibility ----

  const exposed = new WeakMap(); // button -> the aria-expanded value the polyfill last set

  function expose(button) {
    const target = KEYWORDS.includes(keywordOf(button)) ? commandTarget(button) : null;
    const current = button.getAttribute('aria-expanded');
    const isAuthors = current !== null && current !== exposed.get(button);
    if (isAuthors) return;
    if (isOpenable(target) && !containsAcrossShadows(target, button)) {
      const value = String(isOpen(target));
      if (current !== value) button.setAttribute('aria-expanded', value);
      exposed.set(button, value);
    } else if (exposed.delete(button)) {
      button.removeAttribute('aria-expanded');
    }
  }

  function exposeAll() {
    document.querySelectorAll('button[command]').forEach(expose);
    observer.takeRecords();
  }

  // ---- IDL ----

  const reflect = (name, attribute, get, set) => Object.defineProperty(proto, name, {
    configurable: true,
    enumerable: true,
    get() { return get(this, attribute); },
    set(value) { set(this, attribute, value); },
  });
  reflect('openable', 'openable', (el, name) => el.hasAttribute(name), (el, name, value) => el.toggleAttribute(name, Boolean(value)));
  reflect('openableGroup', 'openablegroup', (el, name) => el.getAttribute(name) ?? '', (el, name, value) => el.setAttribute(name, value));

  const isDictionary = (value) => value === undefined || value === null || typeof value === 'object' || typeof value === 'function';

  function sourceOf(options) {
    const source = options?.source;
    if (source === undefined) return null;
    if (!(source instanceof HTMLElement)) throw new TypeError('The source option is not an HTMLElement.');
    return source;
  }

  function checkOpenable(element) {
    if (!isOpenable(element)) throw new DOMException('The element is not an openable element.', 'NotSupportedError');
  }

  const methods = {
    openOpenable(options = {}) {
      if (!isDictionary(options)) throw new TypeError('The options are not an object.');
      const source = sourceOf(options);
      checkOpenable(this);
      setOpenState(this, true, source);
    },
    closeOpenable(options = {}) {
      if (!isDictionary(options)) throw new TypeError('The options are not an object.');
      const source = sourceOf(options);
      checkOpenable(this);
      setOpenState(this, false, source);
    },
    toggleOpenable(options = {}) {
      const source = isDictionary(options) ? sourceOf(options) : null;
      const force = isDictionary(options) ? options?.force : Boolean(options);
      checkOpenable(this);
      setOpenState(this, force === undefined ? !isOpen(this) : Boolean(force), source);
      return isOpenable(this) && isOpen(this);
    },
  };
  for (const [name, value] of Object.entries(methods)) {
    Object.defineProperty(proto, name, { configurable: true, enumerable: true, writable: true, value });
  }

  // What was in the page before the polyfill.
  openablesIn(document.documentElement).forEach(join);
  observer.takeRecords();
  exposeAll();
})();
