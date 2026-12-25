/**
 * Polyfill for range inputs with two thumbs, <input type=range multiple>, as defined in ../spec/index.bs
 * ("Range Inputs with Two Thumbs").
 *
 * Load it once, anywhere in the page:  <script src="range-multiple.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * The input itself draws the low thumb and the track; the polyfill puts a second range input, the high thumb,
 * right after it and lays it over the first. Where script can't do what a browser engine can, the code
 * approximates; those spots are marked `TODO: arronei:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('values' in HTMLInputElement.prototype) return; // Native support.

  const proto = HTMLInputElement.prototype;
  const nativeValue = Object.getOwnPropertyDescriptor(proto, 'value');
  const nativeValueAsNumber = Object.getOwnPropertyDescriptor(proto, 'valueAsNumber');
  const multipleDescriptor = Object.getOwnPropertyDescriptor(proto, 'multiple');
  const { stepUp, stepDown } = proto;
  const getValue = (el) => nativeValue.get.call(el);
  const setValue = (el, value) => nativeValue.set.call(el, value);
  const invalidState = () => new DOMException('The input is not in a state where this applies.', 'InvalidStateError');

  const isRange = (el) => el instanceof HTMLInputElement && el.type === 'range';
  const highThumbs = new WeakMap(); // input -> the input drawn as its high thumb
  const owners = new WeakMap(); // high thumb -> its input
  // §2.1 Multiple ranges. The polyfill's own high thumbs are never multiple ranges.
  const isMultipleRange = (el) => isRange(el) && el.multiple && !owners.has(el);

  // HTML's minimum, maximum, and allowed value step. JS parseFloat stands in for the rules for parsing
  // floating-point number values.
  const parse = (s) => (Number.isFinite(parseFloat(s)) ? parseFloat(s) : null);
  const minimum = (el) => parse(el.getAttribute('min')) ?? 0;
  const maximum = (el) => parse(el.getAttribute('max')) ?? 100;
  function allowedValueStep(el) {
    const step = el.getAttribute('step');
    if (step?.toLowerCase() === 'any') return null;
    return parse(step) > 0 ? parse(step) : 1;
  }
  const VALID_FLOAT = /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][-+]?\d+)?$/;
  const validFloat = (s) => (s !== undefined && VALID_FLOAT.test(s) && Number.isFinite(Number(s)) ? Number(s) : null);
  const stripWhitespace = (s) => s.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, '');

  // §2.2 Clamp a range number
  function clampARangeNumber(n, el) {
    const min = minimum(el);
    const max = maximum(el);
    if (n < min) n = min;
    else if (max >= min && n > max) n = max;
    const step = allowedValueStep(el);
    if (step !== null) {
      n = min + Math.round((n - min) / step) * step; // Math.round breaks ties toward the greater number.
      if (max >= min && n > max) n -= step;
      n = Number(n.toPrecision(15)); // Drop binary rounding noise, such as 0.30000000000000004.
    }
    return n;
  }

  // For later (the spec's "The mingap design"): a minimum gap between the thumbs, and the limits it sets on each.
  // It is not part of the spec yet, so it is off unless the page sets window.rangeGapPolyfill = true first. Without
  // it the gap is 0, and the two limits are the other thumb's value.
  const GAP = window.rangeGapPolyfill === true;
  function minimumGap(el) {
    if (!GAP) return 0;
    const gap = parse(el.getAttribute('mingap'));
    if (gap === null || gap < 0) return 0;
    return Math.min(gap, Math.max(maximum(el) - minimum(el), 0));
  }
  const tidy = (n) => Number(n.toPrecision(15));
  // The greatest value a thumb can have: the maximum, or the last step below it.
  const greatest = (el) => clampARangeNumber(Math.max(maximum(el), minimum(el)), el);
  function highestLowValue(el, n) {
    const min = minimum(el);
    const step = allowedValueStep(el);
    let limit = tidy(n - minimumGap(el));
    if (step !== null) limit = tidy(min + Math.floor(tidy((limit - min) / step)) * step);
    return Math.max(limit, min);
  }
  function lowestHighValue(el, n) {
    const min = minimum(el);
    const step = allowedValueStep(el);
    let limit = tidy(n + minimumGap(el));
    if (step !== null) limit = tidy(min + Math.ceil(tidy((limit - min) / step)) * step);
    return Math.min(limit, greatest(el));
  }

  // §2.2 The value sanitization algorithm
  // `previous` is the low and high value before the change, when there was one: if only the low number changed,
  // it is the one that gives way to the minimum gap.
  function sanitize(el, value, previous = null) {
    const tokens = value.split(',').map(stripWhitespace);
    let low = clampARangeNumber(validFloat(tokens[0]) ?? minimum(el), el);
    let high = clampARangeNumber(validFloat(tokens[1]) ?? maximum(el), el);
    if (low > high) [low, high] = [high, low];
    const gap = minimumGap(el);
    if (tidy(high - low) < gap) {
      if (previous && high === previous[1] && low !== previous[0]) {
        low = highestLowValue(el, high);
        if (tidy(high - low) < gap) high = lowestHighValue(el, low);
      } else {
        high = lowestHighValue(el, low);
        if (tidy(high - low) < gap) low = highestLowValue(el, high);
      }
    }
    return `${low},${high}`;
  }
  const numbers = (value) => value.split(',').map(Number);

  // The value and dirty value flag of each multiple range. Reading it re-sanitizes, which covers changes to min,
  // max, and step (§2.3) without waiting for the mutation observer.
  const states = new WeakMap();
  function state(el) {
    const attribute = el.getAttribute('value') ?? '';
    let s = states.get(el);
    if (!s) {
      // §2.3 A range that gains `multiple` keeps its value if it was changed. Script can't read the dirty value
      // flag, but a copy keeps it, and follows a new value attribute only if the flag is clear.
      const copy = el.cloneNode();
      const before = getValue(copy);
      copy.setAttribute('value', String(before === String(minimum(el)) ? maximum(el) : minimum(el)));
      const dirty = getValue(copy) === before;
      s = { dirty, attribute, value: dirty ? getValue(el) : attribute };
      states.set(el, s);
    } else if (!s.dirty && s.attribute !== attribute) {
      const previous = numbers(s.value);
      s.attribute = attribute;
      s.value = sanitize(el, attribute, previous);
    }
    s.value = sanitize(el, s.value);
    return s;
  }

  // §2.3 Losing `multiple` leaves the low value. The input's own value already holds it.
  function forget(el) {
    if (!states.has(el)) return;
    setValue(el, String(numbers(states.get(el).value)[0]));
    states.delete(el);
  }

  function setMultipleValue(el, value) {
    const s = state(el);
    s.dirty = true;
    s.value = sanitize(el, value, numbers(s.value));
    update(el);
  }

  // §3.3 Stepping a thumb: stepUp(n, thumb) and stepDown(n, thumb).
  const stepper = (method, sign) => ({
    [method.name](n = 1, thumb) {
      if (!isMultipleRange(this)) return method.call(this, ...(arguments.length ? [n] : []));
      if (thumb === undefined) throw invalidState();
      if (thumb !== 'low' && thumb !== 'high') throw new TypeError(`'${thumb}' is not a valid RangeThumb.`);
      const step = allowedValueStep(this);
      if (step === null) throw invalidState();
      const delta = sign * Math.trunc(Number(n) || 0) * step;
      let [low, high] = numbers(state(this).value);
      if (thumb === 'low') low = Math.min(clampARangeNumber(low + delta, this), highestLowValue(this, high));
      else high = Math.max(clampARangeNumber(high + delta, this), lowestHighValue(this, low));
      setMultipleValue(this, `${low},${high}`);
    },
  })[method.name];

  // §3.2 Other IDL members, and the value IDL attribute.
  Object.defineProperties(proto, {
    value: {
      ...nativeValue,
      get() { return isMultipleRange(this) ? state(this).value : (forget(this), getValue(this)); },
      set(value) {
        if (!isMultipleRange(this)) return forget(this), setValue(this, value);
        setMultipleValue(this, value === null ? '' : String(value));
      },
    },
    valueAsNumber: {
      ...nativeValueAsNumber,
      get() { return isMultipleRange(this) ? NaN : nativeValueAsNumber.get.call(this); },
      set(value) {
        if (isMultipleRange(this)) throw invalidState();
        nativeValueAsNumber.set.call(this, value);
      },
    },
    // §2.3 Losing `multiple` keeps the low value, so read it while the input is still a multiple range.
    multiple: {
      ...multipleDescriptor,
      set(value) {
        if (isMultipleRange(this)) state(this);
        multipleDescriptor.set.call(this, value);
      },
    },
    stepUp: { configurable: true, enumerable: true, writable: true, value: stepper(stepUp, 1) },
    stepDown: { configurable: true, enumerable: true, writable: true, value: stepper(stepDown, -1) },
  });

  // §3.1 The values attribute
  const EMPTY = Object.freeze([]);
  const cachedValues = new WeakMap();
  function toDoubles(list) {
    if (typeof list !== 'object' || list === null || !(Symbol.iterator in list)) {
      throw new TypeError('values must be set to a sequence of numbers.');
    }
    return Array.from(list, (item) => {
      const n = Number(item);
      if (!Number.isFinite(n)) throw new TypeError('values must be finite numbers.');
      return n;
    });
  }
  Object.defineProperty(proto, 'values', {
    configurable: true,
    enumerable: true,
    get() {
      if (!isRange(this)) return EMPTY;
      const list = isMultipleRange(this) ? numbers(state(this).value) : [parseFloat(getValue(this))];
      const cached = cachedValues.get(this);
      if (cached?.join() === list.join()) return cached;
      cachedValues.set(this, Object.freeze(list));
      return cachedValues.get(this);
    },
    set(list) {
      const items = toDoubles(list);
      if (!isRange(this)) throw invalidState();
      this.value = isMultipleRange(this) ? items.slice(0, 2).join() : items.length ? String(items[0]) : '';
    },
  });

  // For later: minGap reflects the mingap content attribute.
  if (GAP) Object.defineProperty(proto, 'minGap', {
    configurable: true,
    enumerable: true,
    get() { return this.getAttribute('mingap') ?? ''; },
    set(value) { this.setAttribute('mingap', value); },
  });

  // §6 Rendering and styling. Zero specificity, so page styles win. --range-low and --range-high, from 0 to 1,
  // place the selected part of the track.
  // TODO: arronei: the thumbs are always 16px, so valueAt() can map a pointer to a value; a page that resizes
  // them must keep THUMB in step.
  const THUMB = 16;
  const style = document.createElement('style');
  style.textContent = `
    :where(input[type=range][multiple], input[data-range-high]) {
      appearance: none; -webkit-appearance: none; height: ${THUMB}px; background: transparent;
    }
    :where(input[type=range][multiple]:not([data-range-high])) {
      --start: calc(${THUMB / 2}px + (100% - ${THUMB}px) * var(--range-low, 0));
      --end: calc(${THUMB / 2}px + (100% - ${THUMB}px) * var(--range-high, 1));
      background: linear-gradient(to right, #c4c4c4 var(--start), #0075ff var(--start) var(--end), #c4c4c4 var(--end))
        center / 100% 4px no-repeat;
    }
    :where(input[type=range][multiple]:not([data-range-high]):dir(rtl)) { background-image:
      linear-gradient(to left, #c4c4c4 var(--start), #0075ff var(--start) var(--end), #c4c4c4 var(--end)); }
    :where(input[data-range-high]) { position: absolute; margin: 0; box-sizing: border-box; pointer-events: none; }
    :where(input[type=range][multiple], input[data-range-high])::-webkit-slider-runnable-track { background: none; }
    :where(input[type=range][multiple], input[data-range-high])::-moz-range-track { background: none; }
    :where(input[type=range][multiple], input[data-range-high])::-webkit-slider-thumb {
      -webkit-appearance: none; width: ${THUMB}px; height: ${THUMB}px; border: 2px solid #fff; border-radius: 50%;
      background: #0075ff; box-shadow: 0 0 0 1px #0075ff; box-sizing: border-box;
    }
    :where(input[type=range][multiple], input[data-range-high])::-moz-range-thumb {
      width: ${THUMB}px; height: ${THUMB}px; border: 2px solid #fff; border-radius: 50%;
      background: #0075ff; box-shadow: 0 0 0 1px #0075ff; box-sizing: border-box;
    }
    :where(input[type=range][multiple], input[data-range-high]):focus-visible { outline: none; }
    :where(input[type=range][multiple], input[data-range-high]):focus-visible::-webkit-slider-thumb {
      box-shadow: 0 0 0 1px #0075ff, 0 0 0 4px #0075ff66;
    }
    :where(input[type=range][multiple], input[data-range-high]):focus-visible::-moz-range-thumb {
      box-shadow: 0 0 0 1px #0075ff, 0 0 0 4px #0075ff66;
    }
    :where(input[type=range][multiple]:disabled, input[data-range-high]:disabled) { opacity: 0.5; }`;
  document.head ? document.head.append(style) : document.documentElement.append(style);

  // §8 Accessibility: the high thumb is named after the input, plus "high".
  // TODO: arronei: the input stays one slider named by its label; the spec's group, the "low" name, and the
  // thumbs' dynamic aria-valuemin and aria-valuemax need the engine.
  const nameOf = (el) =>
    el.getAttribute('aria-label') ?? [...(el.labels ?? [])].map((label) => label.textContent.trim()).join(' ');

  // Adds, updates, or removes the high thumb, and draws both thumbs at the current value.
  function update(el) {
    let high = highThumbs.get(el);
    if (!isMultipleRange(el) || !el.isConnected) {
      high?.remove();
      highThumbs.delete(el);
      if (!isMultipleRange(el)) forget(el);
      return;
    }
    if (!high) {
      high = document.createElement('input');
      high.type = 'range';
      high.setAttribute('data-range-high', '');
      high.setAttribute('form', ''); // No form owner, so it isn't submitted or in form.elements.
      owners.set(high, el);
      highThumbs.set(el, high);
      resized.observe(el); // Observing twice is harmless.
    }
    if (el.nextElementSibling !== high) el.after(high);
    for (const name of ['min', 'max', 'step', 'disabled']) {
      if (el.hasAttribute(name)) high.setAttribute(name, el.getAttribute(name));
      else high.removeAttribute(name);
    }
    high.setAttribute('aria-label', `${nameOf(el)} high`.trim());

    const [low, hi] = numbers(state(el).value);
    setValue(el, String(low));
    setValue(high, String(hi));
    const min = minimum(el);
    const span = maximum(el) - min;
    const ratio = (n) => (span > 0 ? Math.min(Math.max((n - min) / span, 0), 1) : 0);
    el.style.setProperty('--range-low', ratio(low));
    el.style.setProperty('--range-high', ratio(hi));
    position(el, high);
  }

  // Lays the high thumb exactly over the input. It is absolutely positioned at its static position, right after
  // the input, then moved onto it.
  // TODO: arronei: rerun only on resizes; a layout change that moves the input but not the high thumb, such as
  // text inserted before it on the same line, leaves the high thumb behind until the next update.
  function position(el, high) {
    high.hidden = !el.getClientRects().length;
    if (high.hidden) return;
    const a = el.getBoundingClientRect();
    high.style.width = `${a.width}px`;
    high.style.height = `${a.height}px`;
    high.style.translate = '';
    const b = high.getBoundingClientRect();
    high.style.translate = `${a.left - b.left}px ${a.top - b.top}px`;
  }
  const resized = new ResizeObserver((entries) => entries.forEach(({ target }) => update(target)));

  // §4.2 Keyboard, and §4.4 Events. Each thumb is a native range, so the browser handles the keys; the polyfill
  // keeps the thumbs from crossing and moves the high thumb's events to the input.
  const suppressChange = new WeakSet();
  function onUserChange(event) {
    if (!event.isTrusted) return;
    const thumb = event.target;
    const el = owners.get(thumb) ?? thumb;
    if (!isMultipleRange(el)) return;
    let stop = false;
    if (event.type === 'input') {
      const s = state(el);
      const before = s.value;
      let [low, high] = numbers(s.value);
      if (thumb === el) low = Math.min(Number(getValue(el)), highestLowValue(el, high));
      else high = Math.max(Number(getValue(thumb)), lowestHighValue(el, low));
      s.value = `${low},${high}`;
      s.dirty = true;
      update(el);
      // §4.2 A key that would move a thumb past the other changes nothing, and fires no events.
      stop = s.value === before;
      if (stop) suppressChange.add(el);
    } else if (suppressChange.has(el)) {
      suppressChange.delete(el);
      stop = true;
    }
    if (stop || thumb !== el) event.stopImmediatePropagation();
    if (!stop && thumb !== el) el.dispatchEvent(new Event(event.type, { bubbles: true, composed: event.composed }));
  }
  document.addEventListener('input', onUserChange, true);
  document.addEventListener('change', onUserChange, true);

  // §4.3 Pointer
  // TODO: arronei: horizontal controls only; a vertical writing mode needs clientY here.
  function valueAt(el, clientX) {
    const rect = el.getBoundingClientRect();
    let ratio = (clientX - rect.left - THUMB / 2) / (rect.width - THUMB);
    ratio = Math.min(Math.max(ratio, 0), 1);
    if (getComputedStyle(el).direction === 'rtl') ratio = 1 - ratio;
    return minimum(el) + ratio * (maximum(el) - minimum(el));
  }

  document.addEventListener('pointerdown', (event) => {
    const el = event.target;
    if (!isMultipleRange(el) || el.matches(':disabled') || event.button !== 0) return;
    event.preventDefault(); // Keeps the input's own thumb from following the pointer.
    const s = state(el);
    const start = s.value;
    const [low, high] = numbers(s.value);
    const at = valueAt(el, event.clientX);
    // When the thumbs meet and the press is on them, the first drag picks the thumb.
    const pixels = (n) => (n * (el.getBoundingClientRect().width - THUMB)) / (maximum(el) - minimum(el));
    const onThumbs = pixels(Math.abs(at - low)) <= THUMB / 2;
    let thumb = low !== high ? (Math.abs(at - low) <= Math.abs(at - high) ? 'low' : 'high')
      : onThumbs ? null : at < low ? 'low' : 'high';

    function moveTo(clientX) {
      const v = clampARangeNumber(valueAt(el, clientX), el);
      const [l, h] = numbers(s.value);
      if (!thumb) {
        if (v === l) return;
        thumb = v < l ? 'low' : 'high';
      }
      (thumb === 'low' ? el : highThumbs.get(el))?.focus();
      const next = thumb === 'low' ? `${Math.min(v, highestLowValue(el, h))},${h}` : `${l},${Math.max(v, lowestHighValue(el, l))}`;
      if (next === s.value) return;
      s.value = next;
      s.dirty = true;
      update(el);
      el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    }
    if (thumb) moveTo(event.clientX);
    else el.focus();

    el.setPointerCapture?.(event.pointerId);
    const move = (e) => moveTo(e.clientX);
    const up = () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      if (s.value !== start) el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
  }, true);

  // §5 Form submission: the input submits its own value, the low number, so put the whole value in its place.
  // TODO: arronei: matches each multiple range's entry by name and low number, in tree order; another control
  // with the same name and value just before it would be replaced instead.
  document.addEventListener('formdata', (event) => {
    const ranges = [...event.target.elements].filter((el) =>
      isMultipleRange(el) && el.name && !el.matches(':disabled') && !el.closest('datalist'));
    if (!ranges.length) return;
    const entries = [...event.formData];
    for (const entry of entries) {
      const [next] = ranges;
      if (next && entry[0] === next.name && entry[1] === getValue(next)) entry[1] = ranges.shift().value;
    }
    for (const [name] of entries) event.formData.delete(name);
    for (const [name, value] of entries) event.formData.append(name, value);
  }, true);

  // Form reset: the reset event fires before the controls reset. The value is right at once; the thumbs are
  // drawn a task later, after the browser resets the input's own value.
  document.addEventListener('reset', (event) => {
    const ranges = [...event.target.elements].filter(isMultipleRange);
    for (const el of ranges) {
      const s = state(el);
      s.dirty = false;
      s.attribute = s.value = el.getAttribute('value') ?? '';
    }
    setTimeout(() => ranges.forEach(update));
  }, true);

  // §2.3 Changes to attributes, and inputs added or removed. Mutation observers run a microtask late.
  // TODO: arronei: doesn't see into shadow roots.
  function updateAll(root) {
    if (isRange(root) && !owners.has(root)) update(root);
    for (const el of root.querySelectorAll?.('input') ?? []) {
      if (!owners.has(el) && (isMultipleRange(el) || highThumbs.has(el))) update(el);
    }
  }
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'attributes') {
        if (record.target instanceof HTMLInputElement && !owners.has(record.target)) update(record.target);
      } else {
        for (const node of [...record.addedNodes, ...record.removedNodes]) updateAll(node);
        for (const input of record.target.querySelectorAll?.(':scope > input') ?? []) {
          if (highThumbs.has(input)) update(input);
        }
      }
    }
  }).observe(document, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['type', 'multiple', 'min', 'max', 'step', 'mingap', 'value', 'disabled', 'aria-label'],
  });

  // The thumbs stay in place as the window resizes.
  addEventListener('resize', () => document.querySelectorAll('input[type=range][multiple]').forEach(update));

  updateAll(document);
})();
