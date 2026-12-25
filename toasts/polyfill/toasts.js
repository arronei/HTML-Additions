// A polyfill for popover="toast": short messages that stack, are announced, and go away by themselves.
// Spec: ../spec/index.bs. What it can't do: README.md.
//
// A browser that doesn't know the keyword treats popover="toast" as popover="manual", so showing, hiding, the top
// layer, the events, and :popover-open are the browser's own. This script adds the rest.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if (!('popover' in HTMLElement.prototype)) return;
  const probe = document.createElement('div');
  probe.popover = 'toast';
  if (probe.popover === 'toast') return; // Native support.

  const EDGE = 16; // Space between the stack and the edge of the viewport, in CSS pixels.
  const GAP = 8; // Space between two toasts.
  const WAITING = 'data-toast-waiting';
  const TOAST = '[popover=toast i]';

  const native = {};
  for (const name of ['showPopover', 'hidePopover', 'togglePopover']) native[name] = HTMLElement.prototype[name];

  // In spec terms: the document's toast list, in the order shown. Each entry is { toast, displayed, text, timer }.
  // displayed is 0 while the toast waits, and then says which came first.
  let list = [];
  const pastToasts = []; // { text, time }

  const isToast = (el) => el instanceof HTMLElement && el.matches(TOAST);
  const entryOf = (el) => list.find((entry) => entry.toast === el);
  const displayed = () => list.filter((entry) => entry.displayed).sort((a, b) => a.displayed - b.displayed);
  let count = 0;
  const toastAround = (node) => (node instanceof Node ? displayed().find(({ toast }) => toast.contains(node))?.toast : null) ?? null;

  // ---- The keyword ----

  const { get, set } = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'popover');
  Object.defineProperty(HTMLElement.prototype, 'popover', {
    configurable: true,
    enumerable: true,
    get() { return get.call(this) !== null && isToast(this) ? 'toast' : get.call(this); },
    set,
  });

  // The rules have no specificity, so any author rule wins.
  const sheet = document.createElement('style');
  sheet.textContent = `
    :where(${TOAST}) {
      position: fixed; margin: 0; inset: auto ${EDGE}px ${EDGE}px auto; box-sizing: border-box;
      width: fit-content; height: fit-content; max-width: min(30em, calc(100vw - ${2 * EDGE}px));
      padding: .6em .9em; border: 1px solid; border-radius: .4em;
      translate: 0 var(--toast-shift, 0px);
    }
    [${WAITING}] { display: none !important; }
    @media (prefers-reduced-motion: no-preference) {
      :where(${TOAST}) { transition: translate .2s, opacity .2s; }
      @starting-style { :where(${TOAST}:popover-open) { opacity: 0; } }
    }`;
  (document.head ?? document.documentElement).prepend(sheet);

  // ---- Showing and hiding ----

  // Runs the browser's own show or hide steps. autofocus is taken off for that moment, so showing never moves focus.
  function withoutAutofocus(toast, steps) {
    const marked = [toast, ...toast.querySelectorAll('[autofocus]')].filter((el) => el.hasAttribute('autofocus'));
    const values = marked.map((el) => el.getAttribute('autofocus'));
    for (const el of marked) el.removeAttribute('autofocus');
    const restore = () => marked.splice(0).forEach((el, i) => el.setAttribute('autofocus', values[i]));
    if (!steps) return restore;
    try { return steps(); } finally { restore(); }
  }

  for (const name of ['showPopover', 'togglePopover', 'hidePopover']) {
    HTMLElement.prototype[name] = {
      [name](...args) {
        if (!isToast(this)) return native[name].apply(this, args);
        try {
          return withoutAutofocus(this, () => native[name].apply(this, args));
        } finally {
          settle(this);
        }
      },
    }[name];
  }

  // Buttons run the browser's own steps, not showPopover(), so the end of those steps has to be caught. From script a
  // microtask runs after them. From a real click it runs before them, and the next frame or task is the first chance.
  function afterSteps(toast, open, steps) {
    queueMicrotask(() => {
      if (toast.matches(':popover-open') === open) return void steps();
      const once = () => { steps?.(); steps = null; };
      requestAnimationFrame(once);
      setTimeout(once);
    });
  }

  let raising = false; // While toasts are lifted above a dialog, their events are the polyfill's, not the page's.
  addEventListener('beforetoggle', (event) => {
    const el = event.target;
    if (isToast(el)) {
      if (raising) return void event.stopImmediatePropagation();
      if (event.newState === 'open') {
        const restore = withoutAutofocus(el);
        afterSteps(el, true, () => { restore(); settle(el); });
      } else {
        const entry = entryOf(el);
        if (entry) entry.hadFocus ||= el.contains(document.activeElement);
        afterSteps(el, false, () => settle(el));
      }
    } else if (el instanceof HTMLDialogElement && event.newState === 'closed') {
      // Toasts inside the dialog would stop being rendered with it.
      for (const { toast } of list) if (homes.has(toast) && el.contains(toast)) goHome(toast);
    }
  }, true);

  addEventListener('toggle', (event) => {
    if (isToast(event.target)) {
      if (event.oldState === event.newState) event.stopImmediatePropagation(); // Only lifted.
    } else if (event.target instanceof HTMLElement && (event.target.popover || event.target instanceof HTMLDialogElement)) {
      lift();
    }
  }, true);

  // Brings the list in line with what is showing.
  function settle(toast) {
    const entry = entryOf(toast);
    const showing = isToast(toast) && toast.isConnected && toast.matches(':popover-open');
    if (showing && !entry) {
      list.push({ toast, displayed: 0, text: '', timer: 0 });
      toast.setAttribute(WAITING, '');
      watcher.observe(toast, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['popover', 'disabled', 'tabindex', 'href', 'hidden'] });
      schedule();
    } else if (!showing && entry) {
      drop(entry);
    }
  }

  function drop(entry) {
    const { toast } = entry;
    const order = displayed();
    const at = order.indexOf(entry);
    list = list.filter((other) => other !== entry);
    clearTimeout(entry.timer);
    sizes.unobserve(toast);
    toast.removeAttribute(WAITING);
    toast.style.removeProperty('--toast-shift');
    if (!toast.getAttribute('style')) toast.removeAttribute('style');
    if (homes.has(toast)) goHome(toast);
    if (pointed === toast) pointed = null;
    if (entry.hadFocus) {
      // Newer toasts first, then older ones, then where the user came from.
      const next = [...order.slice(at + 1), ...order.slice(0, at).reverse()].find((other) => controls(other.toast).length);
      const target = next ? controls(next.toast)[0] : cameFrom;
      const origin = cameFrom;
      if (target?.isConnected) target.focus();
      if (next) cameFrom = origin; // Still where the user came from, not the toast that has gone.
    }
    schedule();
  }

  // Changes the DOM can make without an event: text, controls, the attribute, and removal.
  const watcher = new MutationObserver(() => {
    for (const entry of [...list]) {
      const { toast } = entry;
      if (toast.isConnected && !isToast(toast) && toast.matches(':popover-open')) native.hidePopover.call(toast);
      settle(toast);
      if (!list.includes(entry) || !entry.displayed) continue;
      if (message(toast) !== entry.text) {
        announce(entry);
        stopClock(entry);
      }
    }
    schedule();
  });
  // Removals, and an attribute that changes to or from toast while the popover is showing.
  new MutationObserver((records) => {
    for (const { type, target, oldValue } of records) {
      if (type !== 'attributes' || entryOf(target)) continue;
      const was = oldValue?.toLowerCase() === 'toast';
      if (was !== isToast(target) && target.matches(':popover-open')) native.hidePopover.call(target);
    }
    for (const { toast } of [...list]) if (!toast.isConnected) settle(toast);
  }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['popover'], attributeOldValue: true });
  const sizes = new ResizeObserver(() => schedule());
  addEventListener('resize', () => schedule());

  // ---- Waiting and placement ----

  let frame = 0;
  function schedule() {
    frame ||= requestAnimationFrame(() => { frame = 0; update(); });
  }

  const heightOf = (toast) => toast.getBoundingClientRect().height; // Fractions matter; offsetHeight rounds.

  // The height of a toast in the same style with one line of text.
  function oneLine(toast) {
    const style = getComputedStyle(toast);
    const sum = (...names) => names.reduce((total, name) => total + (parseFloat(style[name]) || 0), 0);
    const line = parseFloat(style.lineHeight) || 1.2 * parseFloat(style.fontSize); // "normal" is no number.
    return line + sum('paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth');
  }

  function update() {
    for (const { toast } of [...list]) settle(toast);
    const room = innerHeight - 2 * EDGE;
    let used = displayed().reduce((sum, { toast }) => sum + heightOf(toast) + GAP, 0);
    let blocked = false; // A toast with controls is waiting, and so must the others like it.
    for (const entry of list) {
      if (entry.displayed) continue;
      entry.toast.removeAttribute(WAITING);
      const height = heightOf(entry.toast);
      const hasControls = controls(entry.toast).length > 0;
      // One place is kept free for a message without controls.
      const kept = hasControls ? GAP + oneLine(entry.toast) : 0;
      if (used && (used + height + kept > room || (hasControls && blocked))) {
        entry.toast.setAttribute(WAITING, '');
        if (!hasControls) break; // The ones after it wait too.
        blocked = true; // Only the ones with controls wait for this one.
        continue;
      }
      used += height + GAP;
      entry.displayed = ++count;
      sizes.observe(entry.toast);
      if (topModal()) lift();
      announce(entry);
    }
    // The newest is at the edge, and the older ones are moved away from it.
    let shift = 0;
    for (const { toast } of displayed().reverse()) {
      // The used value of top is where the toast is without its shift, and doesn't change as the page scrolls.
      const atTop = parseFloat(getComputedStyle(toast).top) + heightOf(toast) / 2 < innerHeight / 2;
      const value = `${atTop ? shift : -shift}px`;
      if (toast.style.getPropertyValue('--toast-shift') !== value) toast.style.setProperty('--toast-shift', value);
      shift += heightOf(toast) + GAP;
    }
    runClocks();
  }

  // ---- Above modal dialogs ----

  // A modal dialog makes everything outside it inert, and script can't undo that. So while one is open the toasts are
  // moved into it, with moveBefore(), which keeps their state and focus. A comment marks where each came from.
  const homes = new WeakMap();
  const canMove = 'moveBefore' in Element.prototype;
  let modals = [];

  function topModal() {
    for (const dialog of document.querySelectorAll('dialog:modal')) if (!modals.includes(dialog)) modals.push(dialog);
    modals = modals.filter((dialog) => dialog.isConnected && dialog.matches(':modal'));
    return modals.at(-1) ?? null;
  }

  function goHome(toast) {
    const home = homes.get(toast);
    homes.delete(toast);
    if (home.isConnected && toast.isConnected) home.parentNode.moveBefore(toast, home);
    home.remove();
  }

  function lift() {
    const modal = topModal();
    const focused = document.activeElement;
    raising = true;
    try {
      for (const { toast } of list) {
        if (modal && canMove && !modal.contains(toast)) {
          if (!homes.has(toast)) {
            const home = document.createComment('toast');
            toast.before(home);
            homes.set(toast, home);
          }
          modal.moveBefore(toast, null);
        }
        // Showing it again puts it at the top of the top layer.
        native.hidePopover.call(toast);
        withoutAutofocus(toast, () => native.showPopover.call(toast));
      }
    } finally {
      raising = false;
    }
    if (focused !== document.activeElement && toastAround(focused)) {
      const origin = cameFrom;
      focused.focus({ preventScroll: true });
      cameFrom = origin;
    }
  }

  // ---- Announcing ----

  const CONTROLS = 'a[href], area[href], button, input:not([type=hidden]), select, textarea, summary, iframe, audio[controls], video[controls], [tabindex], [contenteditable]:not([contenteditable=false i])';
  function controls(root) {
    const found = [];
    for (const el of root.querySelectorAll('*')) {
      if (el.matches(CONTROLS) && !el.matches(':disabled, [inert], [inert] *') && el.checkVisibility({ visibilityProperty: true })) found.push(el);
      if (el.shadowRoot) found.push(...controls(el.shadowRoot));
    }
    return found;
  }

  // The toast's text without its buttons. The text of a link is part of the sentence, so it stays.
  function message(toast) {
    const copy = toast.cloneNode(true);
    for (const el of copy.querySelectorAll('button, input, select, textarea, script, style, [hidden], [aria-hidden=true]')) el.remove();
    return copy.textContent.replace(/\s+/g, ' ').trim();
  }

  let live = null; // Live regions for browsers without ariaNotify().
  function announce(entry) {
    entry.text = message(entry.toast);
    const text = entry.text + (controls(entry.toast).length ? ' (Has controls)' : '');
    const urgent = entry.toast.getAttribute('role') === 'alert';
    if (entry.toast.ariaNotify) {
      entry.toast.ariaNotify(text, { priority: urgent ? 'high' : 'normal' });
      return;
    }
    live ??= ['polite', 'assertive'].map((value) => {
      const region = document.createElement('div');
      region.setAttribute('aria-live', value);
      region.style.cssText = 'position: fixed; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%);';
      document.body.append(region);
      return region;
    });
    const line = document.createElement('div');
    line.textContent = text;
    live[Number(urgent)].append(line);
    setTimeout(() => line.remove(), 10_000);
  }

  // ---- The clock ----

  // The spec leaves the time to the browser. This is 5 seconds to notice the toast, and 0.6 seconds a word to read it,
  // which is 100 words a minute. A toast with controls gets 20 seconds more, the least the spec asks for. userSettings stands in for the browser's setting.
  const userSettings = { timeScale: 1 }; // Infinity: toasts stay until closed.
  const displayTime = ({ text, toast }) =>
    (5000 + 600 * text.split(' ').length + (controls(toast).length ? 20_000 : 0)) * userSettings.timeScale;

  let pointed = null; // The toast under the pointer.
  addEventListener('pointerover', (event) => {
    const over = toastAround(event.target);
    if (over === pointed) return;
    pointed = over;
    runClocks();
  }, true);
  document.addEventListener('pointerout', (event) => {
    if (event.relatedTarget || !pointed) return;
    pointed = null;
    runClocks();
  }, true);
  for (const type of ['focus', 'blur']) addEventListener(type, () => runClocks());
  document.addEventListener('visibilitychange', () => runClocks());

  let cameFrom = null; // What had focus before the user moved to the toasts.
  document.addEventListener('focusin', (event) => {
    if (toastAround(event.target) && !toastAround(event.relatedTarget)) cameFrom = event.relatedTarget;
    runClocks();
  }, true);
  document.addEventListener('focusout', () => queueMicrotask(runClocks), true);

  const away = () => document.hidden || (window === top && !document.hasFocus());

  function stopClock(entry) {
    clearTimeout(entry.timer);
    entry.timer = 0;
  }

  function runClocks() {
    const all = pointed || toastAround(document.activeElement) || away();
    for (const entry of displayed()) {
      const time = displayTime(entry);
      if (all || time === Infinity) stopClock(entry);
      else entry.timer ||= setTimeout(() => timeOut(entry), time);
    }
  }

  function timeOut(entry) {
    entry.timer = 0;
    pastToasts.push({ text: entry.text, time: new Date() });
    entry.toast.hidePopover();
  }

  // ---- Keyboard ----

  addEventListener('keydown', (event) => {
    const inside = toastAround(document.activeElement);
    if (event.key === 'Escape' && inside && !event.defaultPrevented) {
      event.preventDefault(); // Keeps the key from closing a dialog as well.
      inside.hidePopover();
    } else if (event.key === 'F8' && event.shiftKey) {
      event.preventDefault();
      showPastToasts();
    } else if (event.key === 'F8') {
      event.preventDefault();
      if (inside) return void cameFrom?.focus();
      const newest = displayed().at(-1)?.toast;
      if (!newest) return;
      const target = controls(newest)[0] ?? newest;
      if (target === newest && !newest.hasAttribute('tabindex')) {
        newest.tabIndex = -1;
        newest.addEventListener('blur', () => newest.removeAttribute('tabindex'), { once: true });
      }
      target.focus();
    }
  });

  // ---- Past toasts ----

  // Stands in for the browser's own interface.
  function showPastToasts() {
    const dialog = document.createElement('dialog');
    dialog.className = 'past-toasts';
    dialog.setAttribute('aria-label', 'Past messages from this page');
    const heading = document.createElement('p');
    heading.textContent = pastToasts.length ? 'Past messages from this page' : 'No past messages from this page';
    const items = document.createElement('ul');
    for (const { text, time } of [...pastToasts].reverse()) {
      const item = document.createElement('li');
      item.textContent = `${time.toLocaleTimeString()}: ${text}`;
      items.append(item);
    }
    const close = document.createElement('button');
    close.textContent = 'Close';
    close.addEventListener('click', () => dialog.close());
    dialog.append(heading, items, close);
    dialog.addEventListener('close', () => dialog.remove());
    document.body.append(dialog);
    dialog.showModal();
  }

  // Not part of the proposal: the user's setting and the list, which a browser would keep in its own interface.
  window.toastsPolyfill = { userSettings, pastToasts, showPastToasts, refresh() { for (const entry of list) stopClock(entry); runClocks(); } };
})();
