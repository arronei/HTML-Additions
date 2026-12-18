// A polyfill for The Clearable Attribute (../spec/index.bs): <input clearable> shows a clear button at the end of a
// text, search, number, date, time, or file control. One script, no dependencies.
//
// An input can't have children, so the button is drawn as the control's background, in extra padding at its
// inline-end edge, and a click there is taken as a click on the button. The README lists what that costs.
(() => {
  'use strict';

  // A browser's own implementation is a native accessor. The rating input polyfill also defines `clearable`, as a
  // plain script accessor, and that one must not stop this script.
  const existing = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'clearable');
  if (existing && /\[native code\]/.test(Function.prototype.toString.call(existing.get))) return;
  if (window.clearableAttributePolyfill) return;
  window.clearableAttributePolyfill = true;

  // §2 The states the attribute applies to. An unknown type, such as "rating" without support, is not in the list:
  // the attribute is read, not the IDL attribute, which would call it "text".
  const STATES = new Set(['text', 'search', 'tel', 'url', 'email', 'password', 'date', 'month', 'week', 'time',
    'datetime-local', 'number', 'file']);
  const state = (el) => (el.getAttribute('type') || 'text').toLowerCase();
  const applies = (el) => el.hasAttribute('clearable') && STATES.has(state(el));
  const isFile = (el) => state(el) === 'file';

  // §2 Empty, mutable, shown. The polyfill can't see a partial entry in a date or number control: see the README.
  const isEmpty = (el) => (isFile(el) ? el.files.length === 0 : el.value === '');
  const isMutable = (el) => !el.matches(':disabled') && !el.readOnly;
  const shown = (el) => applies(el) && isMutable(el) && !isEmpty(el);

  // §2.2 The IDL attribute.
  if (!existing) {
    Object.defineProperty(HTMLInputElement.prototype, 'clearable', {
      configurable: true,
      enumerable: true,
      get() { return this.hasAttribute('clearable'); },
      set(value) { this.toggleAttribute('clearable', Boolean(value)); },
    });
  }

  // §3 Rendering. The slot is padding that is always there; the cross is a background that is there while the button
  // is shown.
  const SLOT = 'input[clearable]:is([type=text i], [type=search i], [type=tel i], [type=url i], [type=email i], ' +
    '[type=password i], [type=date i], [type=month i], [type=week i], [type=time i], [type=datetime-local i], ' +
    '[type=number i], [type=file i], :not([type]))';
  const cross = (color) => `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round"/></svg>`)}")`;
  const style = document.createElement('style');
  style.textContent = `
    @layer clearable-attribute-polyfill {
      :where(${SLOT}) { padding-inline-end: 1.25em; }
      :where(${SLOT})[data-clear-shown] {
        background-image: ${cross('#767676')};
        background-repeat: no-repeat; background-size: 0.75em 0.75em;
        background-position: right 0.25em center;
      }
      :where(${SLOT})[data-clear-shown]:dir(rtl) { background-position: left 0.25em center; }
      :where(${SLOT})[data-clear-hover] { cursor: default; }
      :where(${SLOT})::-webkit-search-cancel-button { display: none; }
    }`;
  (document.head || document.documentElement).append(style);

  const refresh = (el) => {
    if (!(el instanceof HTMLInputElement)) return;
    el.toggleAttribute('data-clear-shown', shown(el));
    if (!shown(el)) el.removeAttribute('data-clear-hover');
  };
  const refreshAll = (root) => {
    if (root instanceof HTMLInputElement) refresh(root);
    for (const el of root.querySelectorAll?.('input[clearable], input[data-clear-shown]') ?? []) refresh(el);
  };

  // §3 Whether a pointer event is over the slot: the padding at the inline-end edge of the box.
  const overSlot = (el, event) => {
    const box = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const rtl = cs.direction === 'rtl';
    const border = parseFloat(rtl ? cs.borderLeftWidth : cs.borderRightWidth) || 0;
    const padding = parseFloat(rtl ? cs.paddingLeft : cs.paddingRight) || 0;
    if (event.clientY < box.top || event.clientY > box.bottom) return false;
    return rtl
      ? event.clientX >= box.left + border && event.clientX <= box.left + border + padding
      : event.clientX <= box.right - border && event.clientX >= box.right - border - padding;
  };
  const buttonUnder = (event) => {
    const el = event.target;
    return el instanceof HTMLInputElement && shown(el) && overSlot(el, event) ? el : null;
  };

  // §2.1 Clear the control.
  const nativeValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  const clearTheControl = (el) => {
    if (!shown(el)) return;
    nativeValue.set.call(el, '');
    refresh(el);
    el.focus();
    el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // A press on the button must not move the text cursor or open a picker, and the click clears.
  document.addEventListener('mousedown', (event) => {
    if (event.button === 0 && buttonUnder(event)) event.preventDefault();
  }, true);
  document.addEventListener('click', (event) => {
    // A click made by script, or by a label, has no position and is not a click on the button.
    if (!event.isTrusted && event.detail === 0 && event.clientX === 0 && event.clientY === 0) return;
    const el = buttonUnder(event);
    if (!el) return;
    event.preventDefault();
    clearTheControl(el);
  }, true);
  document.addEventListener('pointermove', (event) => {
    const el = event.target;
    if (el instanceof HTMLInputElement && el.hasAttribute('data-clear-shown')) {
      el.toggleAttribute('data-clear-hover', overSlot(el, event));
    }
  }, true);

  // §2.1 Delete and Backspace clear a file control, which has no editing keys of its own.
  document.addEventListener('keydown', (event) => {
    const el = event.target;
    if (!(el instanceof HTMLInputElement) || !isFile(el) || !shown(el)) return;
    if (event.key !== 'Delete' && event.key !== 'Backspace') return;
    if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
    event.preventDefault();
    clearTheControl(el);
  });

  // The button comes and goes with the value: as the user edits, when script sets the value or the files, when a
  // form is reset, and when the attributes that decide it change.
  for (const type of ['input', 'change']) {
    document.addEventListener(type, (event) => refresh(event.target), true);
  }
  document.addEventListener('reset', (event) => {
    setTimeout(() => refreshAll(event.target));
  }, true);
  for (const name of ['value', 'valueAsNumber', 'valueAsDate', 'files']) {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, name);
    if (!descriptor?.set) continue;
    Object.defineProperty(HTMLInputElement.prototype, name, {
      ...descriptor,
      set(value) {
        descriptor.set.call(this, value);
        if (this.hasAttribute('clearable')) refresh(this);
      },
    });
  }
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'attributes') refreshAll(record.target);
      else for (const node of record.addedNodes) refreshAll(node);
    }
  }).observe(document, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['clearable', 'type', 'readonly', 'disabled', 'value'],
  });
  const start = () => refreshAll(document);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
