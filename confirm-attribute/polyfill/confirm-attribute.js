/**
 * Polyfill for the HTML `confirm` attribute, as defined in ../spec/index.bs ("The Confirm Attribute").
 *
 * Load it once, anywhere in the page:  <script src="confirm-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't do what a browser engine can, the code approximates; those spots are
 * marked `TODO: arronei:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('confirmMessage' in HTMLButtonElement.prototype) return; // Native support.

  // §2.1 The content attribute: where it applies, and when an element needs confirmation.
  const applies = (el) =>
    el instanceof HTMLButtonElement ||
    (el instanceof HTMLInputElement && /^(submit|image|reset|button)$/.test(el.type)) ||
    ((el instanceof HTMLAnchorElement || el instanceof HTMLAreaElement) && el.hasAttribute('href'));
  const needsConfirmation = (el) => applies(el) && !!el.getAttribute('confirm');

  // A submit button with a form owner asks in form submission (§3.7), after constraint validation.
  const asksInSubmit = (el) => !!el.form && (el.type === 'submit' || el.type === 'image');

  // §2.2 The IDL attributes.
  for (const { prototype } of [HTMLButtonElement, HTMLInputElement, HTMLAnchorElement, HTMLAreaElement]) {
    Object.defineProperty(prototype, 'confirmMessage', {
      configurable: true,
      enumerable: true,
      get() { return this.getAttribute('confirm') ?? ''; },
      set(value) { this.setAttribute('confirm', value); },
    });
  }

  // TODO: arronei: only the onconfirm and ondecline IDL attributes; the onconfirm="…" and ondecline="…" content
  // attributes aren't compiled.
  for (const [target, type] of [HTMLElement.prototype, Document.prototype, window].flatMap((t) => [[t, 'confirm'], [t, 'decline']])) {
    const handlers = new WeakMap();
    Object.defineProperty(target, `on${type}`, {
      configurable: true,
      enumerable: true,
      get() { return handlers.get(this)?.handler ?? null; },
      set(handler) {
        const old = handlers.get(this);
        if (old) this.removeEventListener(type, old.listener);
        handlers.delete(this);
        if (typeof handler !== 'function') return;
        const listener = (event) => handler.call(this, event);
        handlers.set(this, { handler, listener });
        this.addEventListener(type, listener);
      },
    });
  }

  // §3.1 The confirm prompt, as a modal <dialog>. TODO: arronei: not a ::confirm pseudo-element; style
  // dialog.confirm-prompt instead. It inherits from <body>, not from the element.
  const open = new WeakSet(); // Elements whose confirm prompt is open.
  let count = 0;

  function confirmLabel(el) {
    // TODO: arronei: an approximation of the accessible name, enough for buttons and links.
    const root = el.getRootNode();
    const labelledBy = el.getAttribute('aria-labelledby')?.split(/\s+/).map((id) => root.getElementById?.(id)?.textContent ?? '').join(' ');
    const own = el instanceof HTMLInputElement
      ? (el.type === 'image' ? el.alt : el.value || { submit: 'Submit', reset: 'Reset' }[el.type])
      : el.textContent;
    const name = labelledBy?.trim() || el.getAttribute('aria-label')?.trim() || own?.trim() || el.title;
    return name?.replace(/\s+/g, ' ').trim() || 'OK';
  }

  function showThePrompt(el) {
    const dialog = document.createElement('dialog');
    const id = `confirm-prompt-message-${++count}`;
    dialog.className = 'confirm-prompt';
    dialog.setAttribute('role', 'alertdialog');
    dialog.setAttribute('aria-labelledby', id);
    const message = Object.assign(document.createElement('p'), { id, textContent: el.getAttribute('confirm') });
    message.style.whiteSpace = 'pre-line';
    const button = (label, value) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label, value });
      b.addEventListener('click', () => dialog.close(value));
      return b;
    };
    const cancel = button('Cancel', 'cancel'); // TODO: arronei: not localized.
    const buttons = document.createElement('div');
    buttons.style.textAlign = 'end';
    buttons.append(cancel, ' ', button(confirmLabel(el), 'confirm'));
    dialog.append(message, buttons);
    document.body.append(dialog);
    dialog.showModal(); // Remembers the focused element, and moves focus back to it on close.
    cancel.focus();
    return dialog; // Esc closes it with an empty returnValue, which declines.
  }

  // §3.3 Changes while the prompt is open.
  const canNoLongerAsk = (el) => !needsConfirmation(el) || el.matches(':disabled');

  // §3.2 Asking
  function askForConfirmation(el, action) {
    if (!needsConfirmation(el)) return action();
    if (open.has(el)) return;
    open.add(el);
    const dialog = showThePrompt(el);
    dialog.addEventListener('close', () => {
      dialog.remove();
      closeTheConfirmPrompt(el, dialog.returnValue === 'confirm', action);
    });
    // Once per frame, as the spec does in "update the rendering": a removed element closes its prompt with no
    // event, and one that can no longer ask closes it as declined.
    const closePromptsThatCanNoLongerAsk = () => {
      if (!dialog.open) return;
      if (!el.isConnected || canNoLongerAsk(el)) return dialog.close('cancel');
      requestAnimationFrame(closePromptsThatCanNoLongerAsk);
    };
    requestAnimationFrame(closePromptsThatCanNoLongerAsk);
  }

  function closeTheConfirmPrompt(el, confirmed, action) {
    open.delete(el);
    if (!el.isConnected) return;
    if (!confirmed || canNoLongerAsk(el)) {
      el.dispatchEvent(new Event('decline', { bubbles: true }));
      return;
    }
    el.dispatchEvent(new Event('confirm', { bubbles: true }));
    action();
  }

  // §3.4–3.6 Activation behavior. The click goes through first; if nothing canceled it, cancel it here,
  // ask, and on confirm replay it. The replay runs the native activation behavior (reset, command,
  // popover, link), and the capturing listener hides it from the page's click listeners.
  // TODO: arronei: a click listener that stops propagation hides the click from this listener too.
  let replaying = null;
  addEventListener('click', (event) => {
    if (event.target === replaying) event.stopImmediatePropagation();
  }, true);
  addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const el = event.target.closest?.('button, input, a[href], area[href]');
    if (!el || !needsConfirmation(el) || asksInSubmit(el)) return;
    event.preventDefault();
    if (isLink(el) && opensElsewhere(event)) return askForConfirmation(el, () => openElsewhere(el));
    askForConfirmation(el, () => {
      replaying = el;
      try { el.dispatchEvent(new MouseEvent('click', event)); } finally { replaying = null; }
    });
  });

  // §3.6.1 Links opened in a new tab or window: ask in this page first, then open. A copy of a click with a
  // modifier key isn't trusted, so the browser wouldn't open a tab for it; open one directly instead.
  // TODO: arronei: script can't see "Open link in new tab" in the context menu, so that opens with no prompt, and
  // every new place (tab, window, background tab) becomes a new tab.
  const isLink = (el) => el instanceof HTMLAnchorElement || el instanceof HTMLAreaElement;
  const opensElsewhere = (event) => event.ctrlKey || event.metaKey || event.shiftKey;
  const openElsewhere = (el) => window.open(el.href, '_blank', el.relList.contains('opener') ? '' : 'noopener');
  addEventListener('auxclick', (event) => {
    if (event.defaultPrevented || event.button !== 1) return;
    const el = event.target.closest?.('a[href], area[href]');
    if (!el || !needsConfirmation(el)) return;
    event.preventDefault();
    askForConfirmation(el, () => openElsewhere(el));
  });

  // §3.7 Form submission. The submit event fires only after constraint validation passes, so stop it,
  // ask, and on confirm submit again from the same button.
  addEventListener('submit', (event) => {
    const submitter = event.submitter;
    if (!submitter || submitter === replaying || !needsConfirmation(submitter)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const form = event.target;
    askForConfirmation(submitter, () => {
      replaying = submitter;
      try { form.requestSubmit(submitter); } finally { replaying = null; }
    });
  }, true);
})();
