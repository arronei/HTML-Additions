/**
 * Polyfill for the HTML `switch` element, as defined in ../spec/index.bs ("The Switch Element").
 *
 * Load it once, in the <head>:  <script src="switch-element.js"></script>
 *
 * Script can't make an element a form control, or add pseudo-classes and CSS properties, so the polyfill stands in for
 * them: attributes that start with `data-switch-` for `:checked` and the other states, `--switch-position` for
 * `switch-position`, `::before` for a thumb the author didn't write, and real ARIA attributes. Those spots, and the
 * other approximations, are listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('HTMLSwitchElement' in window) return; // Native support.

  const LABELABLE = 'button, input:not([type=hidden i]), meter, output, progress, select, textarea, switch';
  const nativeMatches = Element.prototype.matches;
  const isSwitch = (node) => node instanceof Element && node.localName === 'switch' && node.namespaceURI === 'http://www.w3.org/1999/xhtml';

  // ---- §2 The element's state ----

  const states = new WeakMap(); // switch -> { on, dirty }
  const stateOf = (el) => {
    if (!states.has(el)) states.set(el, { on: el.hasAttribute('checked'), dirty: false });
    return states.get(el);
  };

  function setOn(el, on, dirty = true) {
    Object.assign(stateOf(el), { on, dirty });
    expose(el);
  }

  function isDisabled(el) {
    if (el.hasAttribute('disabled')) return true;
    for (let fieldset = el.closest('fieldset[disabled]'); fieldset; fieldset = fieldset.parentElement?.closest('fieldset[disabled]')) {
      const legend = [...fieldset.children].find((child) => child.localName === 'legend');
      if (!legend?.contains(el)) return true;
    }
    return false;
  }

  function formOwner(el) {
    const id = el.getAttribute('form');
    if (id === null) return el.closest('form');
    const owner = el.getRootNode().getElementById?.(id);
    return owner instanceof HTMLFormElement ? owner : null;
  }

  // §2.4 Labels
  function labeledControl(label) {
    if (!label.hasAttribute('for')) return label.querySelector(LABELABLE);
    const control = label.getRootNode().getElementById?.(label.getAttribute('for'));
    return control && nativeMatches.call(control, LABELABLE) ? control : null;
  }
  const nativeControl = Object.getOwnPropertyDescriptor(HTMLLabelElement.prototype, 'control');
  Object.defineProperty(HTMLLabelElement.prototype, 'control', {
    ...nativeControl,
    get() {
      const control = labeledControl(this);
      return isSwitch(control) ? control : nativeControl.get.call(this);
    },
  });
  const labelsOf = (el) => [...el.getRootNode().querySelectorAll('label')].filter((label) => labeledControl(label) === el);

  // ---- §2.6 The DOM interface ----

  // The parser makes HTMLUnknownElement objects, which get this prototype when they are found.
  const reflectBoolean = (name) => ({
    get() { return this.hasAttribute(name); },
    set(value) { this.toggleAttribute(name, Boolean(value)); },
  });
  const interfaces = {
    HTMLSwitchElement: ['switch', {
      checked: { get() { return stateOf(this).on; }, set(value) { setOn(this, Boolean(value)); } },
      defaultChecked: reflectBoolean('checked'),
      disabled: reflectBoolean('disabled'),
      form: { get() { return formOwner(this); } },
      labels: { get() { return labelsOf(this); } },
      name: { get() { return this.getAttribute('name') ?? ''; }, set(value) { this.setAttribute('name', value); } },
      type: { get() { return 'switch'; } },
      value: { get() { return this.getAttribute('value') ?? 'on'; }, set(value) { this.setAttribute('value', value); } },
    }],
    HTMLSwitchSideElement: ['on, off', {}],
    HTMLSwitchThumbElement: ['thumb', {}],
  };
  const prototypes = {};
  for (const [name, [tags, members]] of Object.entries(interfaces)) {
    const constructor = { [name]: class extends HTMLElement {} }[name];
    for (const [member, accessor] of Object.entries(members)) {
      Object.defineProperty(constructor.prototype, member, { ...accessor, configurable: true, enumerable: true });
    }
    Object.defineProperty(constructor.prototype, Symbol.toStringTag, { configurable: true, value: name });
    Object.defineProperty(window, name, { configurable: true, writable: true, value: constructor });
    for (const tag of tags.split(', ')) prototypes[tag] = constructor.prototype;
  }
  const upgrade = (el) => {
    const prototype = Object.hasOwn(prototypes, el.localName) && prototypes[el.localName];
    if (prototype && Object.getPrototypeOf(el) === HTMLUnknownElement.prototype) Object.setPrototypeOf(el, prototype);
    return el;
  };
  const { createElement } = Document.prototype;
  Document.prototype.createElement = function (...args) { return upgrade(createElement.apply(this, args)); };
  const { cloneNode } = Node.prototype;
  Node.prototype.cloneNode = function (...args) {
    const copy = cloneNode.apply(this, args);
    if (isSwitch(this)) states.set(upgrade(copy), { ...stateOf(this) });
    return copy;
  };

  // ---- §4 Accessibility, and the attributes that stand in for pseudo-classes ----

  function setAttribute(el, name, value) {
    if (value === null) el.removeAttribute(name);
    else if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  }

  let ids = 0;
  const ours = new WeakMap(); // switch -> the attributes the polyfill added, where an author's own would win
  function setUnlessAuthored(el, name, value) {
    if (!ours.has(el)) ours.set(el, new Set());
    if (el.hasAttribute(name) && !ours.get(el).has(name)) return;
    ours.get(el).add(name);
    setAttribute(el, name, value);
  }

  function expose(el) {
    const { on } = stateOf(el);
    const disabled = isDisabled(el);
    setAttribute(el, 'data-switch-checked', on ? '' : null);
    setAttribute(el, 'data-switch-default', el.hasAttribute('checked') ? '' : null);
    setAttribute(el, 'data-switch-disabled', disabled ? '' : null);
    setAttribute(el, 'data-switch-enabled', disabled ? null : '');
    setUnlessAuthored(el, 'role', 'switch');
    setAttribute(el, 'aria-checked', String(on));
    setAttribute(el, 'aria-disabled', disabled ? 'true' : null);
    setUnlessAuthored(el, 'tabindex', disabled ? null : '0');
    for (const part of el.children) setAttribute(part, 'aria-hidden', 'true'); // Not part of the name.
    const labels = el.hasAttribute('aria-label') ? [] : labelsOf(el);
    for (const label of labels) if (!label.id) label.id = `switch-label-${++ids}`;
    setUnlessAuthored(el, 'aria-labelledby', labels.map((label) => label.id).join(' ') || null);
    observer.takeRecords();
  }

  // ---- §2.2 Activation ----

  // As on a checkbox, the state changes before the click event, and goes back if the event is canceled.
  const clicks = new Map(); // click event -> { el, before }
  window.addEventListener('click', (event) => {
    const el = event.composedPath().find(isSwitch);
    if (!el) return;
    if (isDisabled(el) || (event.isTrusted && ignoreClick === el)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    const before = { ...stateOf(el) };
    clicks.set(event, { el, before });
    setOn(el, !before.on);
    setTimeout(finishClick, 0, event); // In case a listener stops the event on its way.
  }, true);

  function finishClick(event) {
    if (!clicks.has(event)) return;
    const { el, before } = clicks.get(event);
    clicks.delete(event);
    if (event.defaultPrevented) return setOn(el, before.on, before.dirty);
    if (!el.isConnected) return;
    el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  window.addEventListener('click', (event) => {
    if (clicks.has(event)) return finishClick(event);
    if (event.defaultPrevented) return;
    // A click on a label. One on another control inside the label is for that control.
    const path = event.composedPath();
    const label = path.find((node) => node instanceof HTMLLabelElement);
    const control = label && labeledControl(label);
    if (!isSwitch(control) || isDisabled(control)) return;
    const inside = path.slice(0, path.indexOf(label));
    if (inside.some((node) => node instanceof Element && nativeMatches.call(node, `a[href], ${LABELABLE}`))) return;
    control.focus({ focusVisible: false });
    control.click();
  });

  // §2.2 Keyboard: Space, on release, and Enter submits the form as from a checkbox.
  let spaceDown = null;
  window.addEventListener('keydown', (event) => {
    const el = event.composedPath()[0];
    if (!isSwitch(el) || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || isDisabled(el)) return;
    if (event.key === ' ') {
      event.preventDefault(); // Don't scroll.
      spaceDown = el;
    } else if (event.key === 'Enter') {
      const form = formOwner(el);
      const button = form && [...form.elements].find((other) => other.type === 'submit' || other.type === 'image');
      if (button) button.click();
      else form?.requestSubmit();
    }
  });
  window.addEventListener('keyup', (event) => {
    if (event.key !== ' ') return;
    const el = event.composedPath()[0];
    if (el === spaceDown && !event.defaultPrevented) el.click();
    spaceDown = null;
  });

  // ---- §2.3 Dragging the thumb ----

  const DRAG_THRESHOLD = 3;
  let drag = null; // { el, pointerId, start, from, range, sign, axis, position }
  let ignoreClick = null; // The switch whose click after a drag the polyfill has already dealt with.

  window.addEventListener('pointerdown', (event) => {
    ignoreClick = null;
    const el = event.composedPath().find(isSwitch);
    if (!el || drag || event.button !== 0 || !event.isPrimary || isDisabled(el)) return;
    const style = getComputedStyle(el);
    const vertical = !style.writingMode.startsWith('horizontal');
    const thumb = [...el.children].find((child) => child.localName === 'thumb');
    const size = (box) => parseFloat(box.inlineSize) || 0;
    drag = {
      el,
      pointerId: event.pointerId,
      axis: vertical ? 'clientY' : 'clientX',
      sign: (style.direction === 'rtl') !== (style.writingMode === 'sideways-lr') ? -1 : 1,
      range: Math.max(1, size(style) - inlineExtras(style) - size(thumb ? getComputedStyle(thumb) : getComputedStyle(el, '::before'))),
      from: stateOf(el).on ? 1 : 0,
      position: null, // Until the pointer has moved far enough.
    };
    drag.start = event[drag.axis];
  });
  // inline-size includes padding and border only with box-sizing: border-box.
  const inlineExtras = (style) => style.boxSizing !== 'border-box' ? 0
    : ['paddingInlineStart', 'paddingInlineEnd', 'borderInlineStartWidth', 'borderInlineEndWidth'].reduce((sum, name) => sum + parseFloat(style[name]), 0);

  window.addEventListener('pointermove', (event) => {
    if (event.pointerId !== drag?.pointerId) return;
    const moved = (event[drag.axis] - drag.start) * drag.sign;
    if (drag.position === null) {
      if (Math.abs(moved) < DRAG_THRESHOLD) return;
      drag.el.setPointerCapture(event.pointerId);
      drag.el.style.setProperty('transition', 'none', 'important');
    }
    drag.position = Math.min(1, Math.max(0, drag.from + moved / drag.range));
    drag.el.style.setProperty('--switch-position', drag.position, 'important');
  });

  function endDrag(event) {
    if (event.pointerId !== drag?.pointerId) return;
    const { el, position } = drag;
    drag = null;
    if (position === null) return; // A plain press.
    ignoreClick = el;
    setTimeout(() => { if (ignoreClick === el) ignoreClick = null; }, 50);
    el.style.removeProperty('transition');
    getComputedStyle(el).getPropertyValue('--switch-position'); // Move on from where the thumb was let go.
    if (event.type === 'pointerup' && (position >= 0.5) !== stateOf(el).on) el.click();
    el.style.removeProperty('--switch-position');
    if (!el.getAttribute('style')) el.removeAttribute('style');
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  // ---- §2.5 Forms ----

  const switchesOf = (form) => [...form.getRootNode().querySelectorAll('switch')].filter((el) => formOwner(el) === form);

  window.addEventListener('formdata', (event) => {
    for (const el of switchesOf(event.composedPath()[0])) {
      if (stateOf(el).on && el.getAttribute('name') && !isDisabled(el) && !el.closest('datalist')) {
        event.formData.append(el.getAttribute('name'), el.value);
      }
    }
  }, true);

  window.addEventListener('reset', (event) => {
    if (event.defaultPrevented) return;
    for (const el of switchesOf(event.composedPath()[0])) setOn(el, el.hasAttribute('checked'), false);
  });

  // ---- §3 Rendering ----

  CSS.registerProperty({ name: '--switch-position', syntax: '<number>', inherits: true, initialValue: '0' });

  // The rules of the spec's default style sheet. In a layer at the start of the document, so any author rule outside a
  // layer wins.
  const style = document.createElement('style');
  style.textContent = `@layer switch-polyfill {
    switch {
      --switch-position: 0;
      display: inline-grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); align-items: center;
      box-sizing: border-box; min-inline-size: 3.4em; max-inline-size: 100%; min-block-size: 1.875em; padding: 1px;
      vertical-align: middle; overflow: clip; border: 1px solid; border-radius: 1em;
      font-size: 0.8em; line-height: 1.25; white-space: nowrap; text-align: center;
      color: color-mix(in srgb, CanvasText 65%, Canvas);
      background-color: color-mix(in srgb, AccentColor calc(var(--switch-position) * 100%), Canvas);
      cursor: default; user-select: none; touch-action: pan-y pinch-zoom; print-color-adjust: exact;
    }
    switch[data-switch-checked] { --switch-position: 1; border-color: AccentColor; color: AccentColorText; }
    switch[data-switch-disabled] { opacity: 0.5; }
    switch > * { display: none; }
    switch > on, switch > off, switch > thumb, switch:not(:has(> thumb))::before { grid-area: 1 / 1; }
    switch > on:not(on ~ *), switch > off:not(off ~ *) {
      display: block; min-inline-size: 0; overflow: clip; text-overflow: ellipsis;
    }
    switch > on { padding-inline: 0.6em 1.8em; opacity: var(--switch-position); }
    switch > off { padding-inline: 1.8em 0.6em; opacity: calc(1 - var(--switch-position)); }
    switch > thumb:not(thumb ~ *), switch:not(:has(> thumb))::before {
      content: ""; display: grid; place-content: center; box-sizing: border-box; position: relative;
      inline-size: 1.5em; block-size: 1.5em; border-radius: 1em;
      margin-inline-start: calc(var(--switch-position) * (100% - 1.5em));
      background-color: currentColor;
    }
    switch > thumb::before { content: none; }
    switch > thumb > on, switch > thumb > off { grid-area: 1 / 1; }
    switch > thumb > on { opacity: var(--switch-position); color: AccentColor; }
    switch > thumb > off { opacity: calc(1 - var(--switch-position)); color: Canvas; }
    @media (prefers-reduced-motion: no-preference) {
      switch { transition: --switch-position 150ms, color 150ms, border-color 150ms; }
    }
    @media (forced-colors: active) {
      switch { forced-color-adjust: none; color: ButtonText; background-color: ButtonFace; }
      switch[data-switch-checked] { color: HighlightText; background-color: Highlight; border-color: ButtonText; }
      switch[data-switch-disabled] { color: GrayText; background-color: ButtonFace; border-color: GrayText; opacity: 1; }
      switch[data-switch-checked][data-switch-disabled] { color: ButtonFace; background-color: GrayText; }
      switch > thumb > on, switch > thumb > off { color: ButtonFace; }
      switch[data-switch-checked] > thumb > on { color: Highlight; }
      switch[data-switch-disabled] > thumb > on { color: GrayText; }
    }
  }`;
  (document.head ?? document.documentElement).prepend(style);

  // The spec's names in the page's own <style> elements and selectors, as the polyfill's stand-ins.
  const toNativeSelector = (text) => String(text)
    .replace(/:(checked|default|disabled|enabled)(?![\w-])/g, ':is(:$1, [data-switch-$1])')
    .replace(/((?:^|[\s,>+~}])switch(?![\w-])(?:[^\s,{}()]|\([^()]*(?:\([^()]*\)[^()]*)*\))*)::slider-thumb(?![\w-])/g, '$1::before');
  const toNative = (text) => toNativeSelector(text)
    .replace(/(?<![\w-])switch-position\(\s*\)/g, 'var(--switch-position)')
    .replace(/(?<![\w-])switch-position(?![\w(-])/g, '--switch-position');
  for (const [prototype, names] of [
    [Element.prototype, ['matches', 'closest', 'querySelector', 'querySelectorAll']],
    [Document.prototype, ['querySelector', 'querySelectorAll']],
    [DocumentFragment.prototype, ['querySelector', 'querySelectorAll']],
  ]) {
    for (const name of names) {
      const original = prototype[name];
      prototype[name] = function (selectors) { return original.call(this, toNativeSelector(selectors)); };
    }
  }
  const { supports } = CSS;
  CSS.supports = (...args) => supports.apply(CSS, args.map(toNative));

  const rewritten = new WeakMap();
  function rewriteStyles() {
    for (const el of document.querySelectorAll('style')) {
      if (el === style || rewritten.get(el) === el.textContent) continue;
      const text = toNative(el.textContent);
      if (text !== el.textContent) el.textContent = text;
      rewritten.set(el, text);
    }
  }

  // ---- The page's own changes, a microtask late ----

  function update() {
    rewriteStyles();
    for (const el of document.querySelectorAll('switch, on, off, thumb')) {
      upgrade(el);
      if (isSwitch(el)) expose(el);
    }
    observer.takeRecords();
  }
  const observer = new MutationObserver((records) => {
    for (const { target, attributeName } of records) {
      // Until the user or the page has changed the state, it follows the attribute.
      if (attributeName === 'checked' && isSwitch(target) && !stateOf(target).dirty) stateOf(target).on = target.hasAttribute('checked');
    }
    update();
  });
  observer.observe(document, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['checked', 'disabled', 'form', 'for', 'id', 'aria-label', 'aria-labelledby', 'aria-checked', 'role', 'tabindex'],
  });
  update();
})();
