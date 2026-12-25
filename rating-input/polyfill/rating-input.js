/**
 * Polyfill for <input type="rating">, as defined in ../spec/index.bs ("The Rating Input Type").
 *
 * Load it once, anywhere in the page:  <script src="rating-input.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't do what a browser engine can, the code approximates; those spots are
 * marked `TODO:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  const probe = document.createElement('input');
  probe.setAttribute('type', 'rating');
  if (probe.type === 'rating') return; // Native support.

  const proto = HTMLInputElement.prototype;
  const native = (name) => Object.getOwnPropertyDescriptor(proto, name);
  const nativeType = native('type');
  const nativeValue = native('value');
  const nativeValueAsNumber = native('valueAsNumber');
  const getValue = (el) => nativeValue.get.call(el);
  const setValue = (el, value) => nativeValue.set.call(el, value);

  // A browser without support treats the element as a text input; the type attribute still says "rating".
  const isRating = (el) => el instanceof HTMLInputElement && el.getAttribute('type')?.toLowerCase() === 'rating';

  // HTML's valid floating-point number. TODO: arronei: min, max, and step use this strict form too, where HTML's
  // parsing rules would also accept leading whitespace and trailing junk.
  const FLOAT = /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][-+]?\d+)?$/;
  const parse = (string) => (string != null && FLOAT.test(string) ? Number(string) : null);
  const tidy = (n) => Number(n.toPrecision(12)); // Hides binary rounding, as in 0.1 * 3.

  // §2.1 Values: the minimum, maximum, and step, and their defaults.
  const minimum = (el) => parse(el.getAttribute('min')) ?? 1;
  const maximum = (el) => Math.max(parse(el.getAttribute('max')) ?? 5, minimum(el));
  function step(el) { // null when the step is "any".
    const attribute = el.getAttribute('step');
    if (attribute?.toLowerCase() === 'any') return null;
    const n = parse(attribute);
    return n > 0 ? n : 1;
  }
  const symbolCount = (el) => Math.max(1, Math.ceil(maximum(el)));

  // §2.1 Snap a rating
  function snapARating(el, n) {
    const min = minimum(el);
    const max = maximum(el);
    const s = step(el);
    n = Math.min(Math.max(n, min), max);
    if (s === null) return n;
    let snapped = tidy(min + Math.round((n - min) / s) * s); // Math.round rounds halves up.
    if (snapped > max) snapped = tidy(snapped - s);
    return snapped;
  }

  // §2.1 The value sanitization algorithm
  const sanitize = (el, value) => {
    const n = parse(value);
    return n === null ? '' : String(snapARating(el, n));
  };

  // §2.1 The rating values. TODO: arronei: capped at 1000, so a huge max can't hang the page.
  function ratingValues(el) {
    const min = minimum(el);
    const s = step(el) ?? 1;
    const count = Math.min(Math.floor((maximum(el) - min) / s + 1e-9) + 1, 1000);
    return Array.from({ length: count }, (_, k) => tidy(min + k * s));
  }

  // §2.2 Set the rating: what a user's change does.
  function setTheRating(el, value) {
    const string = value === null ? '' : String(value);
    if (string === getValue(el)) return;
    setValue(el, string);
    update(el);
    el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const isMutable = (el) => !el.disabled && !el.readOnly;

  // §2.2 The clear button fires a cancelable beforeinput first; false when a listener cancels it. Some browsers'
  // InputEvent constructor drops an input type they don't produce themselves, so the type is set on the event.
  function beforeClear(el) {
    const event = new InputEvent('beforeinput', { bubbles: true, cancelable: true, composed: true, inputType: 'deleteContent' });
    if (event.inputType !== 'deleteContent') Object.defineProperty(event, 'inputType', { value: 'deleteContent' });
    return el.dispatchEvent(event) && clearButtonShown(el);
  }

  // §2.3 The clearable attribute: the clear button has a slot after the last symbol, and is shown only while the
  // rating can be cleared.
  const hasClearButton = (el) => el.hasAttribute('clearable');
  const clearButtonShown = (el) => hasClearButton(el) && isMutable(el) && getValue(el) !== '';
  const slotCount = (el) => symbolCount(el) + (hasClearButton(el) ? 1 : 0); // Symbols, plus the button's slot.
  const isRtl = (el) => getComputedStyle(el).direction === 'rtl';

  // §2.2 Keyboard
  document.addEventListener('keydown', (event) => {
    const el = event.composedPath()[0];
    if (!isRating(el) || event.altKey || event.ctrlKey || event.metaKey) return;
    const rtl = isRtl(el);
    const action = {
      ArrowRight: rtl ? 'previous' : 'next', ArrowLeft: rtl ? 'next' : 'previous', ArrowUp: 'next', ArrowDown: 'previous',
      Home: 'first', End: 'last', Delete: 'clear', Backspace: 'clear',
    }[event.key];
    if (!action) return;
    event.preventDefault();
    if (!isMutable(el)) return;
    const values = ratingValues(el);
    const current = parse(getValue(el));
    if (action === 'next') setTheRating(el, current === null ? values[0] : values.find((v) => v > current) ?? values.at(-1));
    if (action === 'previous' && current !== null) setTheRating(el, values.findLast((v) => v < current) ?? values[0]);
    if (action === 'first') setTheRating(el, values[0]);
    if (action === 'last') setTheRating(el, values.at(-1));
    if (action === 'clear') setTheRating(el, null);
  }, true);

  // Typing, pasting, and dropping don't change a rating. The clear button's own beforeinput is not trusted, and passes. TODO: arronei: IME composition can't be canceled.
  document.addEventListener('beforeinput', (event) => {
    if (event.isTrusted && isRating(event.composedPath()[0])) event.preventDefault();
  }, true);

  // §3.1 The symbols share the content box equally. The drawing keeps its aspect ratio, so find where it is.
  function drawnBox(el) {
    const rect = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    const left = rect.left + el.clientLeft + parseFloat(style.paddingLeft);
    const top = rect.top + el.clientTop + parseFloat(style.paddingTop);
    const width = el.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const height = el.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const drawn = Math.min(width, height * slotCount(el));
    return { left: left + (width - drawn) / 2, width: drawn, rect };
  }

  // §2.2 Pointer: the rating value under the pointer; the current one again clears it.
  document.addEventListener('mousedown', (event) => {
    const el = event.composedPath()[0];
    if (!isRating(el) || event.button !== 0) return;
    event.preventDefault(); // No caret, no text selection, no datalist popup.
    el.focus();
  }, true);
  // The rating value under a pointer event: a number, 'clear' over the clear button's slot, or undefined when the
  // point is outside the control.
  function pickedAt(el, event) {
    const { left, width, rect } = drawnBox(el);
    const { clientX: x, clientY: y } = event;
    // A click forwarded from a <label> has the label's coordinates, and doesn't pick a rating.
    if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom || !width) return undefined;
    const fraction = Math.min(Math.max((x - left) / width, 0), 1);
    const at = (isRtl(el) ? 1 - fraction : fraction) * slotCount(el);
    if (at > symbolCount(el)) return 'clear';
    const values = ratingValues(el);
    return values.find((v) => v >= at - 1e-9) ?? values.at(-1);
  }
  document.addEventListener('click', (event) => {
    const el = event.composedPath()[0];
    if (!isRating(el) || !event.isTrusted || !isMutable(el)) return;
    const picked = pickedAt(el, event);
    if (picked === undefined) return;
    // §2.2 After a click there is no preview until the pointer moves to another rating.
    previews.delete(el);
    clicked.set(el, picked);
    if (picked === 'clear') {
      if (clearButtonShown(el) && beforeClear(el)) setTheRating(el, null);
      else drawTheSymbols(el);
      return;
    }
    setTheRating(el, picked === parse(getValue(el)) ? null : picked);
  }, true);

  // §2.2 The preview rating: while a pointer that can hover is over the symbols, they are drawn for the rating a
  // click there would pick. The value doesn't change.
  const previews = new WeakMap(); // input -> its preview rating
  const clicked = new WeakMap(); // input -> the rating last clicked, which isn't previewed until the pointer moves on
  function preview(el, picked) {
    if (clicked.has(el)) {
      if (clicked.get(el) === picked) return;
      clicked.delete(el);
    }
    // §3.3 --rating-preview: none stands in for the rating-preview property.
    const off = getComputedStyle(el).getPropertyValue('--rating-preview').trim() === 'none';
    const next = typeof picked === 'number' && isMutable(el) && !off ? picked : undefined;
    if (previews.get(el) === next) return;
    if (next === undefined) previews.delete(el);
    else previews.set(el, next);
    drawTheSymbols(el);
  }
  document.addEventListener('pointermove', (event) => {
    const el = event.composedPath()[0];
    if (isRating(el) && event.pointerType !== 'touch') preview(el, pickedAt(el, event));
  }, true);
  for (const type of ['pointerout', 'pointercancel']) {
    document.addEventListener(type, (event) => {
      const el = event.composedPath()[0];
      if (!isRating(el)) return;
      clicked.delete(el);
      preview(el, undefined);
    }, true);
  }

  // §2.4 Form submission: a rating with no value adds no entry, like a radio group with none checked.
  document.addEventListener('formdata', (event) => {
    const skip = new Map();
    for (const el of event.target.elements) {
      if (isRating(el) && el.name && !el.disabled && getValue(el) === '') skip.set(el.name, (skip.get(el.name) ?? 0) + 1);
    }
    if (!skip.size) return;
    const { formData } = event;
    const entries = [...formData];
    for (const [name] of entries) formData.delete(name);
    for (const [name, value] of entries) {
      if (value === '' && skip.get(name)) skip.set(name, skip.get(name) - 1);
      else formData.append(name, value);
    }
  });

  // §2.5 IDL attributes and methods that apply.
  Object.defineProperty(proto, 'clearable', {
    configurable: true,
    enumerable: true,
    get() { return this.hasAttribute('clearable'); },
    set(value) { this.toggleAttribute('clearable', Boolean(value)); },
  });
  Object.defineProperty(proto, 'type', {
    ...nativeType,
    get() { return isRating(this) ? 'rating' : nativeType.get.call(this); },
  });
  Object.defineProperty(proto, 'value', {
    ...nativeValue,
    set(value) {
      if (!isRating(this)) return nativeValue.set.call(this, value);
      setValue(this, sanitize(this, String(value)));
      update(this);
    },
  });
  Object.defineProperty(proto, 'valueAsNumber', {
    ...nativeValueAsNumber,
    get() { return isRating(this) ? parse(getValue(this)) ?? NaN : nativeValueAsNumber.get.call(this); },
    set(n) {
      if (!isRating(this)) return nativeValueAsNumber.set.call(this, n);
      if (n === Infinity || n === -Infinity) throw new TypeError('The value must be finite.');
      this.value = Number.isNaN(n) ? '' : String(n);
    },
  });
  for (const [name, sign] of [['stepUp', 1], ['stepDown', -1]]) {
    const original = proto[name];
    proto[name] = function (n = 1) {
      if (!isRating(this)) return original.call(this, n);
      if (step(this) === null) throw new DOMException('The step is "any".', 'InvalidStateError');
      // TODO: arronei: simpler than HTML's stepUp steps; an empty value starts from 0, so it steps to the minimum.
      this.value = String(snapARating(this, (parse(getValue(this)) ?? 0) + sign * n * step(this)));
    };
  }

  // §2.6 Accessibility: each rating value is a radio, named "N of M" or by a matching <datalist> option's label.
  const format = (n) => n.toLocaleString(); // TODO: arronei: "of" isn't localized.
  function radioName(el, value) {
    const option = [...(el.list?.options ?? [])].find((o) => parse(o.value) === value && o.label.trim());
    return option ? option.label.trim() : `${format(value)} of ${format(maximum(el))}`;
  }

  // The radios can't be children of an <input>, so they live, visually hidden, at the end of the document and the
  // input points at the checked one with aria-activedescendant. Inside a <label> they would add to its name.
  const boxes = new Map(); // radio container -> input
  const boxOf = new WeakMap(); // input -> radio container
  let lastId = 0;
  const HIDDEN = 'position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';

  function exposeTheRadios(el) {
    let box = boxOf.get(el);
    if (!box) {
      box = document.createElement('span');
      box.id = `rating-input-${++lastId}`;
      box.style.cssText = HIDDEN;
      boxOf.set(el, box);
      boxes.set(box, el);
    }
    // TODO: arronei: ratings in shadow roots get their radios there, but the observer doesn't watch shadow roots.
    const root = el.getRootNode();
    const parent = root.body ?? root;
    if (box.parentNode !== parent) parent.append(box);
    const current = parse(getValue(el));
    const radios = ratingValues(el).map((value, k) => {
      const radio = document.createElement('span');
      radio.id = `${box.id}-${k}`;
      radio.setAttribute('role', 'radio');
      radio.setAttribute('aria-checked', String(value === current));
      radio.setAttribute('aria-label', radioName(el, value));
      radio.dataset.value = value;
      return radio;
    });
    box.replaceChildren(...radios);
    if (clearButtonShown(el)) {
      const button = document.createElement('span');
      button.id = `${box.id}-clear`;
      button.setAttribute('role', 'button');
      button.setAttribute('aria-label', 'Clear rating'); // TODO: arronei: not localized.
      button.dataset.clear = '';
      box.append(button);
    }
    el.setAttribute('role', 'radiogroup');
    el.setAttribute('aria-activedescendant', (radios.find((r) => r.ariaChecked === 'true') ?? radios[0]).id);
    // A read-only rating, such as an average of 3.7, may match no radio, so it describes its value.
    if (el.readOnly) el.setAttribute('aria-description', current === null ? 'No rating' : `${format(current)} of ${format(maximum(el))}`);
    else el.removeAttribute('aria-description');
  }

  // An assistive technology that clicks a radio picks that rating.
  document.addEventListener('click', (event) => {
    const el = boxes.get(event.target.parentNode);
    if (!el || !isMutable(el)) return;
    el.focus();
    if ('clear' in event.target.dataset && !beforeClear(el)) return;
    setTheRating(el, 'clear' in event.target.dataset ? null : Number(event.target.dataset.value));
  });

  // §3.3 A preview is drawn lighter than a picked rating. TODO: arronei: only the filled part is lighter, and
  // :preview can't be matched, so authors can't restyle a preview.
  // §3.1 Rendering: draws the symbols as the input's background image, in `color` with the filled part in
  // `accent-color`. --rating-symbol stands in for ::rating-symbol's content.
  const DEFAULT_FILL = '#e8a400';
  const xml = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  function drawTheSymbols(el) {
    const style = getComputedStyle(el);
    const n = symbolCount(el);
    const slots = slotCount(el);
    const value = previews.get(el) ?? parse(getValue(el));
    const rtl = style.direction === 'rtl';
    const filled = style.accentColor === 'auto' ? DEFAULT_FILL : style.accentColor;
    // TODO: arronei: text symbols only; an SVG image can't load the url() images that `content` allows.
    const symbol = /^(["'])(.*)\1$/.exec(style.getPropertyValue('--rating-symbol').trim())?.[2] || '★';
    const text = (x, color, clip = '', glyph = symbol, size = 105) =>
      `<text x="${x + 50}" y="50" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="${xml(color)}" ` +
      `font-family="${xml(style.fontFamily)}"${clip}>${xml(glyph)}</text>`;
    let svg = '';
    for (let i = 0; i < n; i++) {
      const fill = value === null ? 0 : Math.min(Math.max(value - i, 0), 1);
      const x = (rtl ? slots - 1 - i : i) * 100;
      svg += text(x, style.color);
      if (fill) {
        svg += `<clipPath id="f${i}"><rect x="${rtl ? x + 100 * (1 - fill) : x}" width="${100 * fill}" height="100"/></clipPath>`;
        svg += text(x, filled, ` clip-path="url(#f${i})"${previews.has(el) ? ' opacity="0.6"' : ''}`);
      }
    }
    // --rating-clear-icon stands in for ::clear-icon's content.
    if (clearButtonShown(el)) {
      const icon = /^(["'])(.*)\1$/.exec(style.getPropertyValue('--rating-clear-icon').trim())?.[2] || '✕';
      svg += text(rtl ? 0 : n * 100, style.color, '', icon, 60);
    }
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${slots * 100} 100">${svg}</svg>`;
    el.style.setProperty('--rating-symbols', slots);
    el.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function update(el) {
    // §2.1 A value that is out of range or off the step is snapped, as for type=range. TODO: arronei: this sets
    // the dirty value flag, so a later change to the value attribute doesn't show until the form is reset.
    const clean = sanitize(el, getValue(el));
    if (clean !== getValue(el)) setValue(el, clean);
    drawTheSymbols(el);
    exposeTheRadios(el);
  }

  function updateEveryRating() {
    for (const [box, el] of boxes) {
      if (el.isConnected && isRating(el)) continue;
      box.remove();
      boxes.delete(box);
      boxOf.delete(el);
      for (const name of ['role', 'aria-activedescendant', 'aria-description']) el.removeAttribute(name);
      el.style.removeProperty('background-image');
    }
    for (const el of document.querySelectorAll('input[type=rating i]')) update(el);
  }

  // The look of an unstyled rating. :where() keeps it below any author style.
  const css = document.createElement('style');
  css.textContent = `
    :where(input[type=rating i]) {
      box-sizing: content-box; inline-size: calc(var(--rating-symbols, 5) * 1.25em); block-size: 1.25em;
      padding: 0; border: 0; border-radius: 0; background: transparent no-repeat center / 100% 100%;
      font-size: 1.5em; color: GrayText; -webkit-text-fill-color: transparent; caret-color: transparent;
      cursor: pointer; vertical-align: middle;
    }
    :where(input[type=rating i])::selection { background: transparent; }
    :where(input[type=rating i])::placeholder { color: transparent; -webkit-text-fill-color: transparent; }
    :where(input[type=rating i])::-webkit-calendar-picker-indicator { display: none !important; }
    :where(input[type=rating i]:is([readonly], :disabled)) { cursor: default; }
    :where(input[type=rating i]:disabled) { opacity: 0.5; }`;
  document.head.prepend(css);

  // Ratings added or changed later. Mutation observers run a microtask late. Changes to the radios are ignored.
  // TODO: arronei: inline style changes and :hover or :focus styles aren't seen until the next redraw.
  const ours = (record) => boxes.has(record.target) ||
    (record.type === 'childList' && [...record.addedNodes, ...record.removedNodes].every((node) => boxes.has(node)));
  new MutationObserver((records) => { if (!records.every(ours)) updateEveryRating(); }).observe(document, {
    subtree: true, childList: true, attributes: true, characterData: true,
    attributeFilter: ['type', 'value', 'min', 'max', 'step', 'list', 'readonly', 'disabled', 'required', 'clearable', 'dir', 'lang', 'class', 'id', 'label'],
  });
  document.addEventListener('reset', () => setTimeout(updateEveryRating), true); // Fires before the reset.
  addEventListener('DOMContentLoaded', updateEveryRating);
  addEventListener('load', updateEveryRating); // Style sheets and fonts.
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateEveryRating);
  updateEveryRating();
})();
