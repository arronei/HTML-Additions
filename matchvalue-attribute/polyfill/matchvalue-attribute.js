/**
 * Polyfill for the HTML `matchvalue` attribute, as defined in ../spec/index.bs ("The Matchvalue Attribute").
 *
 * Load it once, anywhere in the page:  <script src="matchvalue-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * The browser's own constraint validation does the blocking and the messages: a mismatch is applied as a custom
 * validity message, and customError and valueMismatch are patched to tell the two apart. Where script can't
 * observe what a browser engine can, the code approximates; those spots are marked `TODO: arronei:` and listed in
 * README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('matchValue' in HTMLInputElement.prototype) return; // Native support.

  const MESSAGE = 'Please enter the same value again.';
  const input = HTMLInputElement.prototype;
  const native = {
    setCustomValidity: input.setCustomValidity,
    validity: Object.getOwnPropertyDescriptor(input, 'validity').get,
    value: Object.getOwnPropertyDescriptor(input, 'value'),
    customError: Object.getOwnPropertyDescriptor(ValidityState.prototype, 'customError').get,
  };

  // §2.1 Matchable elements: the states that `pattern` applies to.
  const MATCHABLE_TYPES = new Set(['text', 'search', 'tel', 'url', 'email', 'password']);
  const isMatchableElement = (el) => el instanceof HTMLInputElement && MATCHABLE_TYPES.has(el.type);

  // §2.3 The IDL attributes. explicitlySet holds the element set through matchValueElement.
  const explicitlySet = new WeakMap();

  Object.defineProperty(input, 'matchValue', {
    configurable: true,
    enumerable: true,
    get() { return this.getAttribute('matchvalue') ?? ''; },
    set(value) { this.setAttribute('matchvalue', value); },
  });

  Object.defineProperty(input, 'matchValueElement', {
    configurable: true,
    enumerable: true,
    get() { return getTheAttrAssociatedElement(this); },
    set(element) {
      if (element === null || element === undefined) {
        this.removeAttribute('matchvalue');
        explicitlySet.delete(this);
      } else {
        if (!(element instanceof Element)) throw new TypeError('matchValueElement must be an Element or null.');
        this.setAttribute('matchvalue', '');
        explicitlySet.set(this, element);
      }
      update(this);
    },
  });

  // HTML's "get the attr-associated element", for the matchvalue attribute.
  function getTheAttrAssociatedElement(element) {
    const explicit = explicitlySet.get(element);
    // TODO: arronei: setting the attribute clears the explicit element in HTML. Script can't see an attribute change
    // synchronously, so an explicit element counts only while the attribute is still "".
    if (explicit && element.getAttribute('matchvalue') === '') {
      for (let root = element.getRootNode(); ; root = root.host.getRootNode()) {
        if (root.contains(explicit)) return explicit;
        if (!(root instanceof ShadowRoot)) return null;
      }
    }
    explicitlySet.delete(element);
    const id = element.getAttribute('matchvalue');
    if (!id) return null;
    const root = element.getRootNode();
    if (root instanceof Element && root.id === id) return root;
    return root.querySelector?.(`#${CSS.escape(id)}`) ?? null;
  }

  // §2.2 The matched control.
  function matchedControl(element) {
    const target = getTheAttrAssociatedElement(element);
    return target === element || !isMatchableElement(target) ? null : target;
  }

  // §3.1 Suffering from a value mismatch.
  function isSufferingFromValueMismatch(element) {
    if (!isMatchableElement(element)) return false;
    const target = matchedControl(element);
    return target !== null && native.value.get.call(element) !== native.value.get.call(target);
  }

  // §3.2 The valueMismatch flag. The browser blocks submission and shows the message through a custom validity
  // message; the author's own custom message, if any, takes its place, as the spec says.
  const authorMessage = new WeakMap();
  const owners = new WeakMap(); // ValidityState -> its input element

  function update(element) {
    const mismatch = isSufferingFromValueMismatch(element);
    const message = authorMessage.get(element) || (mismatch ? MESSAGE : '');
    native.setCustomValidity.call(element, message);
    if (mismatch) mismatched.add(element);
    else mismatched.delete(element);
  }

  // §3.3 Keeping validity current: re-check every matching control. Inputs that lost the attribute are in mismatched.
  // TODO: arronei: rechecks every matching control in the document on each change; index by matched control if
  // pages with hundreds of them need it. Matching controls inside shadow roots update only when read or edited.
  const mismatched = new Set();
  function updateAll() {
    for (const element of new Set([...document.querySelectorAll('input[matchvalue]'), ...mismatched])) update(element);
  }

  Object.defineProperty(input, 'setCustomValidity', {
    configurable: true,
    writable: true,
    enumerable: true,
    value(error) {
      authorMessage.set(this, String(error));
      update(this);
    },
  });

  Object.defineProperty(input, 'validity', {
    configurable: true,
    enumerable: true,
    get() {
      const validity = native.validity.call(this);
      owners.set(validity, this);
      update(this);
      return validity;
    },
  });

  Object.defineProperty(ValidityState.prototype, 'valueMismatch', {
    configurable: true,
    enumerable: true,
    get() {
      const element = owners.get(this);
      return element ? isSufferingFromValueMismatch(element) : false;
    },
  });

  Object.defineProperty(ValidityState.prototype, 'customError', {
    configurable: true,
    enumerable: true,
    get() {
      const element = owners.get(this);
      return element ? Boolean(authorMessage.get(element)) : native.customError.call(this);
    },
  });

  // Reads that depend on the state check it first, so script never sees a stale answer.
  for (const name of ['checkValidity', 'reportValidity']) {
    const original = input[name];
    input[name] = function () { update(this); return original.call(this); };
  }
  for (const name of ['validationMessage', 'willValidate']) {
    const { get } = Object.getOwnPropertyDescriptor(input, name);
    Object.defineProperty(input, name, { configurable: true, enumerable: true, get() { update(this); return get.call(this); } });
  }
  for (const name of ['checkValidity', 'reportValidity', 'requestSubmit']) {
    const original = HTMLFormElement.prototype[name];
    HTMLFormElement.prototype[name] = function (...args) { updateAll(); return original.apply(this, args); };
  }

  // Setting value from script fires no event.
  // TODO: arronei: setRangeText() and execCommand() edits that fire no input event aren't caught until the next read.
  Object.defineProperty(input, 'value', {
    ...native.value,
    set(value) { native.value.set.call(this, value); updateAll(); },
  });

  // Typing, autofill, and pasting fire input events; reset changes values after the reset event.
  document.addEventListener('input', updateAll, true);
  document.addEventListener('change', updateAll, true);
  document.addEventListener('reset', () => setTimeout(updateAll), true);

  // IDs, types, matchvalue, value attributes, and inserted or removed controls change the matched control.
  new MutationObserver(updateAll).observe(document, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['id', 'type', 'matchvalue', 'value'],
  });
  updateAll();
})();
