/**
 * Polyfill for the HTML `reveal` attribute, as defined in ../spec/index.bs ("The Reveal Attribute").
 *
 * Load it once, anywhere in the page:  <script src="reveal-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Script can't unmask a password field, so while a value shows, the field's type is really "text". The spec says the
 * opposite; README.md lists what that changes.
 */
(() => {
  'use strict';
  if ('revealed' in HTMLInputElement.prototype) return; // Native support.

  const proto = HTMLInputElement.prototype;
  const typeProp = Object.getOwnPropertyDescriptor(proto, 'type');
  const valueProp = Object.getOwnPropertyDescriptor(proto, 'value');

  const revealedFields = new Set();          // Elements whose revealed state is true.
  const saved = new Map();                   // Element -> attributes changed while it shows as type=text.
  const buttons = new Map();                 // Element -> its reveal button.
  const pendingToggle = new WeakMap();       // Element -> { timer, oldState }.

  const isPassword = (el) => revealedFields.has(el) || typeProp.get.call(el) === 'password';

  function isAutofilled(el) {
    for (const selector of [':autofill', ':-webkit-autofill']) {
      try { return el.matches(selector); } catch { /* Try the next spelling. */ }
    }
    return false;
  }

  // §2.2 Can be revealed
  const canBeRevealed = (el) => el.hasAttribute('reveal') && isPassword(el) && el.isConnected &&
    !el.matches(':disabled') && !isAutofilled(el);

  const toggleEvent = (type, oldState, newState, cancelable = false) =>
    typeof ToggleEvent === 'function' ? new ToggleEvent(type, { oldState, newState, cancelable })
      : Object.assign(new Event(type, { cancelable }), { oldState, newState });

  // Show the value: switch to type=text, with spelling, capitalization and correction off (§4).
  // The type IDL attribute keeps returning "password".
  function unmask(el) {
    const { selectionStart, selectionEnd } = el;
    saved.set(el, Object.fromEntries(['type', 'spellcheck', 'autocapitalize', 'autocorrect']
      .map((name) => [name, el.getAttribute(name)])));
    el.setAttribute('spellcheck', 'false');
    el.setAttribute('autocapitalize', 'off');
    el.setAttribute('autocorrect', 'off');
    typeProp.set.call(el, 'text');
    el.setSelectionRange(selectionStart, selectionEnd);
    Object.defineProperty(el, 'type', {
      configurable: true,
      get: () => 'password',
      set(value) { hideThePassword(el); el.type = value; },
    });
  }

  function mask(el) {
    const attributes = saved.get(el);
    saved.delete(el);
    delete el.type;
    if (!attributes) return;
    const { selectionStart, selectionEnd } = el;
    for (const [name, value] of Object.entries(attributes)) {
      if (value === null) el.removeAttribute(name);
      else el.setAttribute(name, value);
    }
    try { el.setSelectionRange(selectionStart, selectionEnd); } catch { /* No longer a text field. */ }
  }

  // §2.2 Queue a reveal event task, coalesced like popovers' toggle events.
  function queueARevealEventTask(el, oldState, newState) {
    const pending = pendingToggle.get(el);
    if (pending) {
      oldState = pending.oldState;
      clearTimeout(pending.timer);
    }
    const timer = setTimeout(() => {
      pendingToggle.delete(el);
      el.dispatchEvent(toggleEvent('reveal', oldState, newState));
    });
    pendingToggle.set(el, { timer, oldState });
  }

  // §2.2 Reveal the password
  function revealThePassword(el) {
    if (!canBeRevealed(el) || revealedFields.has(el)) return;
    if (!el.dispatchEvent(toggleEvent('beforereveal', 'hidden', 'revealed', true))) return;
    if (!canBeRevealed(el) || revealedFields.has(el)) return;
    revealedFields.add(el);
    unmask(el);
    updateButton(el);
    queueARevealEventTask(el, 'hidden', 'revealed');
  }

  // §2.2 Hide the password. Hiding happens even if a beforereveal listener throws.
  function hideThePassword(el) {
    if (!revealedFields.has(el)) return;
    try {
      el.dispatchEvent(toggleEvent('beforereveal', 'revealed', 'hidden'));
    } finally {
      revealedFields.delete(el);
      mask(el);
      updateButton(el);
      queueARevealEventTask(el, 'revealed', 'hidden');
    }
  }

  // §2.3 The reveal button. The polyfill inserts a real <button> right after the field.
  function updateButton(el) {
    let button = buttons.get(el);
    const wanted = el.isConnected && el.hasAttribute('reveal') && isPassword(el);
    if (!wanted) {
      button?.remove();
      buttons.delete(el);
      return;
    }
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Show';
      button.setAttribute('aria-label', 'Show password');
      buttons.set(el, button);
      button.addEventListener('mousedown', (event) => event.preventDefault()); // Keep focus in the field.
      button.addEventListener('click', (event) => {
        // Only the user can press it: script calling button.click() must not get around the setter's rules.
        if (!event.isTrusted) return;
        if (document.activeElement !== button) el.focus();
        if (revealedFields.has(el)) hideThePassword(el);
        else revealThePassword(el);
      });
      button.addEventListener('focusout', (event) => {
        if (event.relatedTarget !== el) hideThePassword(el);
      });
    }
    if (button.previousSibling !== el) el.after(button);
    button.setAttribute('aria-pressed', String(revealedFields.has(el)));
    const disabled = !canBeRevealed(el);
    if (button.disabled !== disabled) button.disabled = disabled; // Setting it again would wake the observer again.
  }

  // §2.6 The IDL attributes
  // TODO: arronei: only the onbeforereveal and onreveal IDL attributes; the content attributes aren't compiled.
  for (const target of [HTMLElement.prototype, Document.prototype, window]) {
    for (const type of ['beforereveal', 'reveal']) {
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
          // A handler that returns false cancels the event, as for any event handler attribute.
          const listener = (event) => { if (handler.call(this, event) === false) event.preventDefault(); };
          handlers.set(this, { handler, listener });
          this.addEventListener(type, listener);
        },
      });
    }
  }

  Object.defineProperty(proto, 'reveal', {
    configurable: true,
    enumerable: true,
    get() { return this.hasAttribute('reveal'); },
    set(value) { this.toggleAttribute('reveal', Boolean(value)); },
  });

  Object.defineProperty(proto, 'revealed', {
    configurable: true,
    enumerable: true,
    get() { return revealedFields.has(this); },
    set(value) {
      if (!value) hideThePassword(this);
      else if (navigator.userActivation?.isActive) revealThePassword(this);
    },
  });

  // §2.4 Hiding the password again: the value changes other than by the user editing it.
  Object.defineProperty(proto, 'value', {
    ...valueProp,
    set(value) {
      valueProp.set.call(this, value);
      hideThePassword(this);
    },
  });

  // §2.4 Hiding the password again: the field can no longer be revealed.
  function checkEveryField() {
    for (const el of revealedFields) if (!canBeRevealed(el)) hideThePassword(el);
    for (const el of new Set([...buttons.keys(), ...document.querySelectorAll('input[reveal]')])) updateButton(el);
  }

  // A type set with setAttribute() while the field shows as text. Setting the type IDL attribute is handled in unmask().
  // TODO: arronei: setAttribute('type', 'text') on a revealed field looks like the polyfill's own change and is missed.
  // TODO: arronei: doesn't see into shadow roots; observe those if a page needs it.
  new MutationObserver((records) => {
    for (const { target, attributeName } of records) {
      if (attributeName === 'type' && revealedFields.has(target) && target.getAttribute('type') !== 'text') {
        saved.get(target).type = target.getAttribute('type');
        hideThePassword(target);
      }
    }
    checkEveryField();
  }).observe(document, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['reveal', 'type', 'disabled'],
  });

  // Focus leaves the field, other than to its own button.
  document.addEventListener('focusout', (event) => {
    const el = event.target;
    if (revealedFields.has(el) && event.relatedTarget !== buttons.get(el)) hideThePassword(el);
  }, true);

  // The form is submitted. Capturing on document runs before the page's own submit listeners.
  // TODO: arronei: form.submit() fires no event, so a field revealed then stays revealed.
  document.addEventListener('submit', (event) => {
    for (const el of revealedFields) if (el.form === event.target) hideThePassword(el);
  }, true);

  // The form is reset, which changes the value.
  document.addEventListener('reset', (event) => {
    for (const el of revealedFields) if (el.form === event.target) hideThePassword(el);
  }, true);

  // The page is hidden.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') for (const el of revealedFields) hideThePassword(el);
  });

  // Autofill and user edits: autofill can't be revealed, and an edit can make a field revealable again.
  // TODO: arronei: autofill that fires no input event leaves the button enabled until the next change, but pressing it
  // still checks canBeRevealed() and does nothing.
  document.addEventListener('input', (event) => {
    const el = event.target;
    if (!(el instanceof HTMLInputElement) || !buttons.has(el)) return;
    if (isAutofilled(el)) hideThePassword(el);
    updateButton(el);
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', checkEveryField);
  else checkEveryField();
})();
