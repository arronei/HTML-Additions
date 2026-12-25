/**
 * Polyfill for the HTML `fielderror` element, as defined in ../spec/index.bs ("The Fielderror Element").
 *
 * Load it once, in the <head>:  <script src="fielderror-element.js"></script>
 *
 * Function names follow the spec's terms, so the two can be read side by side. Script can't add a pseudo-class, a
 * user agent shadow tree, or an accessible description, so the polyfill stands in for them: `[data-reported]` for
 * `:reported`, generated content for the browser's message, and `aria-describedby` for the description. Those spots,
 * and the other approximations, are listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('HTMLFieldErrorElement' in window) return; // Native support.

  const nativeMatches = Element.prototype.matches;
  const matches = (el, selector) => nativeMatches.call(el, selector);

  // §4 The DOM interface. The parser makes HTMLUnknownElement objects, which get this prototype when they are found.
  class HTMLFieldErrorElement extends HTMLElement {
    get htmlFor() { return this.getAttribute('for') ?? ''; }
    set htmlFor(value) { this.setAttribute('for', value); }
    get match() { return this.getAttribute('match') ?? ''; }
    set match(value) { this.setAttribute('match', value); }
    get control() { return reportedControl(this); }
  }
  for (const name of ['htmlFor', 'match', 'control']) {
    const descriptor = Object.getOwnPropertyDescriptor(HTMLFieldErrorElement.prototype, name);
    Object.defineProperty(HTMLFieldErrorElement.prototype, name, { ...descriptor, enumerable: true });
  }
  Object.defineProperty(HTMLFieldErrorElement.prototype, Symbol.toStringTag, { configurable: true, value: 'HTMLFieldErrorElement' });
  Object.defineProperty(window, 'HTMLFieldErrorElement', { configurable: true, writable: true, value: HTMLFieldErrorElement });

  const upgrade = (el) => {
    if (el.localName === 'fielderror' && !(el instanceof HTMLFieldErrorElement)) Object.setPrototypeOf(el, HTMLFieldErrorElement.prototype);
    return el;
  };
  const createElement = Document.prototype.createElement;
  Document.prototype.createElement = function (...args) { return upgrade(createElement.apply(this, args)); };

  // Form-associated custom elements keep their validity on their ElementInternals.
  const internals = new WeakMap();
  const attachInternals = HTMLElement.prototype.attachInternals;
  HTMLElement.prototype.attachInternals = function () {
    const result = attachInternals.call(this);
    if (this.constructor.formAssociated) internals.set(this, result);
    return result;
  };
  const validation = (control) => internals.get(control) ?? control;
  const isSubmittable = (el) => matches(el, 'button, input, select, textarea') || internals.has(el);

  // §2.1 The reported control.
  function reportedControl(error) {
    const id = error.getAttribute('for');
    if (!id) return null;
    const root = error.getRootNode();
    const el = root.getElementById ? root.getElementById(id)
      : [root, ...root.querySelectorAll('[id]')].find((candidate) => candidate.id === id);
    return el && isSubmittable(el) ? el : null;
  }

  // §2.2 Matches the problems.
  function matchesTheProblems(error, control) {
    const tokens = (error.getAttribute('match') ?? '').toLowerCase().split(/[\t\n\f\r ]+/).filter(Boolean);
    if (!tokens.length) return true;
    const { validity } = validation(control);
    for (const flag in validity) {
      if (flag !== 'valid' && validity[flag] === true && tokens.includes(flag.toLowerCase())) return true;
    }
    return false;
  }

  // §3.1 Has a problem to report. :invalid matches the candidates for constraint validation that don't satisfy their
  // constraints, and :user-invalid those whose user validity is true.
  const reportRequested = new WeakSet();
  const hasAProblemToReport = (control) =>
    (matches(control, ':user-invalid') && !(pressed && !hadAProblem.has(control))) ||
    (reportRequested.has(control) && matches(control, ':invalid'));

  // While a pointer is pressed, leaving a field starts no report, so what the user is clicking doesn't move away.
  let pressed = false;
  const hadAProblem = new WeakSet(); // The controls that had a problem to report at the last update.
  window.addEventListener('pointerdown', () => {
    update();
    pressed = true;
  }, true);
  for (const type of ['pointerup', 'pointercancel']) {
    window.addEventListener(type, () => setTimeout(() => { // After the click event.
      pressed = false;
      update();
    }), true);
  }

  // §3.2 Find the reporting element.
  function findTheReportingElement(control) {
    if (!hasAProblemToReport(control)) return null;
    for (const error of control.getRootNode().querySelectorAll('fielderror')) {
      if (reportedControl(error) === control && matchesTheProblems(error, control)) return error;
    }
    return null;
  }
  function isReporting(error) {
    const control = reportedControl(error);
    return control !== null && findTheReportingElement(control) === error;
  }

  // §3.3 Has its own message.
  const hasItsOwnMessage = (error) => [...error.childNodes].some((node) =>
    node.nodeType === Node.ELEMENT_NODE || (node.nodeType === Node.TEXT_NODE && /[^\t\n\f\r ]/.test(node.data)));

  // §4.2 The default style sheet. In a layer at the start of the document, so any author rule outside a layer wins.
  const style = document.createElement('style');
  style.textContent = `@layer fielderror-polyfill {
    fielderror { display: block; color: light-dark(#b3261e, #ffb4ab); }
    fielderror:not([data-reported]) { display: none; }
    fielderror[data-fielderror-message]::before { content: attr(data-fielderror-message); unicode-bidi: isolate; }
  }`;
  (document.head ?? document.documentElement).prepend(style);

  // Accessibility considerations: the message is the end of the control's description, and the control is invalid.
  const described = new Map(); // error to { control, id, setInvalid }
  let ids = 0;
  function describe(error, control) {
    const now = described.get(error);
    if (now && now.control === control && now.id === error.id) return;
    if (now) undescribe(error);
    if (!control) return;
    if (!error.id) error.id = `fielderror-${++ids}`;
    const tokens = (control.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean);
    control.setAttribute('aria-describedby', [...tokens, error.id].join(' '));
    const setInvalid = !control.hasAttribute('aria-invalid');
    if (setInvalid) control.setAttribute('aria-invalid', 'true');
    described.set(error, { control, id: error.id, setInvalid });
  }
  function undescribe(error) {
    const { control, id, setInvalid } = described.get(error);
    described.delete(error);
    const tokens = (control.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((token) => token && token !== id);
    if (tokens.length) control.setAttribute('aria-describedby', tokens.join(' '));
    else control.removeAttribute('aria-describedby');
    if (setInvalid) control.removeAttribute('aria-invalid');
  }

  const isBeingRendered = (el) => el.getClientRects().length > 0;

  function setAttribute(el, name, value) {
    if (value === null) el.removeAttribute(name);
    else if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  }

  // Applies §3 to every element in the document.
  function update() {
    for (const error of document.querySelectorAll('fielderror')) {
      upgrade(error);
      const target = reportedControl(error);
      if (target) hadAProblem[hasAProblemToReport(target) ? 'add' : 'delete'](target);
      const reporting = isReporting(error);
      const control = reporting ? target : null;
      setAttribute(error, 'data-reported', reporting ? '' : null);
      setAttribute(error, 'data-fielderror-message',
        reporting && !hasItsOwnMessage(error) ? validation(control).validationMessage : null);
      describe(error, reporting && isBeingRendered(error) ? control : null);
    }
    for (const error of described.keys()) if (!error.isConnected) undescribe(error);
    observer.takeRecords(); // Our own changes.
  }

  // §3.4 The browser's bubble. The browser gives no sign of reporting a problem other than the invalid event, which
  // checkValidity() fires too, so those calls are marked. Canceling the event stops the bubble, and the focus change
  // with it, so the polyfill moves the focus itself.
  let checking = 0;
  let batch = null; // The problems of one submission or reportValidity() call: { first, ours }
  window.addEventListener('invalid', (event) => {
    if (checking) return;
    const control = event.composedPath()[0];
    // Listeners added to the target now run after the page's own, so a canceled event is known.
    control.addEventListener('invalid', () => {
      if (event.defaultPrevented) return;
      reportRequested.add(control);
      if (!batch) {
        update();
        const error = control.isConnected ? findTheReportingElement(control) : null;
        batch = { first: control, ours: !!error && isBeingRendered(error) };
        setTimeout(finishReporting);
      }
      // The browser shows one bubble, for the control it focuses. If that control needs none, there is none.
      if (batch.ours) event.preventDefault();
    }, { once: true });
  }, true);

  function finishReporting() {
    if (!batch) return;
    const { first, ours } = batch;
    batch = null;
    update();
    if (!ours) return;
    first.focus();
    findTheReportingElement(first)?.scrollIntoView({ block: 'nearest' });
  }

  // Not form.elements, which can be a control with that name.
  const { get: formElements } = Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, 'elements');
  for (const { prototype } of [HTMLFormElement, HTMLFieldSetElement, HTMLButtonElement, HTMLInputElement, HTMLSelectElement,
    HTMLTextAreaElement, HTMLOutputElement, HTMLObjectElement, ElementInternals]) {
    const { checkValidity, reportValidity } = prototype;
    prototype.checkValidity = function () {
      checking++;
      try { return checkValidity.call(this); } finally { checking--; }
    };
    prototype.reportValidity = function () {
      finishReporting();
      const outer = checking;
      checking = 0;
      // Events in a tree that isn't in the document don't reach the window's listener above.
      // TODO: arronei: not for a form-associated custom element, whose ElementInternals doesn't give its element.
      const apart = !(this instanceof Element) || this.isConnected ? [] :
        this instanceof HTMLFormElement ? [...formElements.call(this)] : [this];
      const request = (event) => { if (!checking && !event.defaultPrevented) reportRequested.add(event.target); };
      for (const control of apart) control.addEventListener('invalid', request);
      try { return reportValidity.call(this); } finally {
        for (const control of apart) control.removeEventListener('invalid', request);
        checking = outer;
        finishReporting();
      }
    };
  }
  const { requestSubmit, reset } = HTMLFormElement.prototype;
  HTMLFormElement.prototype.requestSubmit = function (...args) {
    try { return requestSubmit.apply(this, args); } finally { finishReporting(); }
  };

  // A form reset also sets report requested to false. The reset event fires first, and can be canceled.
  let resets = [];
  function finishResets() {
    for (const event of resets.splice(0)) {
      if (!event.defaultPrevented) for (const control of event.target.elements) reportRequested.delete(control);
    }
    update();
  }
  window.addEventListener('reset', (event) => {
    resets.push(event);
    setTimeout(finishResets);
  }, true);
  HTMLFormElement.prototype.reset = function () {
    reset.call(this);
    finishResets();
  };

  // Script changes that fire no event.
  const after = (prototype, name) => {
    const descriptor = Object.getOwnPropertyDescriptor(prototype, name);
    const key = descriptor.set ? 'set' : 'value';
    const original = descriptor[key];
    descriptor[key] = { [name](...args) {
      const result = original.apply(this, args);
      update();
      return result;
    } }[name];
    Object.defineProperty(prototype, name, descriptor);
  };
  for (const { prototype } of [HTMLInputElement, HTMLSelectElement, HTMLTextAreaElement]) {
    after(prototype, 'setCustomValidity');
    after(prototype, 'value');
  }
  after(HTMLInputElement.prototype, 'checked');
  after(HTMLSelectElement.prototype, 'selectedIndex');
  after(HTMLButtonElement.prototype, 'setCustomValidity');
  after(ElementInternals.prototype, 'setValidity');

  // The user's changes. Whether :user-invalid matches can change after the event, so look again at the next frame.
  for (const type of ['input', 'change', 'focusout', 'submit']) {
    window.addEventListener(type, () => {
      update();
      requestAnimationFrame(update);
    }, true);
  }

  // §4.1 :reported, in the selectors script passes in, in CSS.supports(), and in <style> elements.
  const toNative = (text) => String(text).replace(/:reported(?![\w-])/g, '[data-reported]');
  for (const [prototype, names] of [
    [Element.prototype, ['matches', 'closest', 'querySelector', 'querySelectorAll']],
    [Document.prototype, ['querySelector', 'querySelectorAll']],
    [DocumentFragment.prototype, ['querySelector', 'querySelectorAll']],
  ]) {
    for (const name of names) {
      const original = prototype[name];
      prototype[name] = function (selectors) {
        const text = toNative(selectors);
        if (text !== String(selectors)) update();
        return original.call(this, text);
      };
    }
  }
  const { supports } = CSS;
  CSS.supports = (...args) => supports.apply(CSS, args.map(toNative));
  function rewriteStyles() {
    for (const el of document.querySelectorAll('style')) {
      const text = toNative(el.textContent);
      if (text !== el.textContent) el.textContent = text;
    }
  }

  // Markup and attribute changes, a microtask late.
  const observer = new MutationObserver(() => {
    rewriteStyles();
    update();
  });
  observer.observe(document, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['for', 'match', 'id', 'required', 'type', 'pattern', 'min', 'max', 'step', 'minlength', 'maxlength',
      'multiple', 'disabled', 'readonly', 'value', 'checked', 'selected', 'name', 'form', 'style', 'class', 'hidden'],
  });
  rewriteStyles();
  update();
})();
