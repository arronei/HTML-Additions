/**
 * Polyfill for the <rangegroup> element, as defined in ../spec/index.bs ("Range Inputs with Several Thumbs,
 * Version 2").
 *
 * Load it once, anywhere in the page:  <script src="range-multiple-v2.js"></script>
 *
 * Function names follow the spec's terms, so the two can be read side by side. Each thumb is drawn by its own native
 * range input, laid over a shared track, so the browser handles the keys, focus, and submission. Where script can't do
 * what a browser engine can, the code approximates; those spots are listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  // Chromium's unfinished RangeGroup feature has the interface without `values` and without a shared track, so the
  // interface alone doesn't mean that the browser implements the spec.
  const native = window.HTMLRangeGroupElement?.prototype;
  if (native && 'values' in native) return;

  const HTML = 'http://www.w3.org/1999/xhtml';
  const THUMB = 16; // The thumbs are always 16px, so that a pointer position can be mapped to a value.
  const input = HTMLInputElement.prototype;
  const descriptor = (name) => Object.getOwnPropertyDescriptor(input, name);
  const nativeValue = descriptor('value');
  const getValue = (el) => Number(nativeValue.get.call(el));
  const setValue = (el, value) => nativeValue.set.call(el, value);
  const best = (n) => String(Number(n.toPrecision(15))); // Drops rounding noise, such as 0.30000000000000004.

  const isGroup = (el) => el?.localName === 'rangegroup' && el.namespaceURI === HTML;
  const isRange = (el) => el instanceof HTMLInputElement && el.type === 'range';

  // JS parseFloat stands in for the rules for parsing floating-point number values.
  const parse = (s) => (s !== null && Number.isFinite(parseFloat(s)) ? parseFloat(s) : null);

  // §2.1 Thumbs
  const groupOf = (el) => (isRange(el) ? el.parentElement?.closest('rangegroup') ?? null : null);
  const thumbsOf = (group) => [...group.querySelectorAll('input')].filter((el) => groupOf(el) === group);
  // §2.2 The group legend
  const legendOf = (group) => [...group.children].find((el) => el.localName === 'legend') ?? null;

  // §3.1 The group's minimum and maximum
  const groupMinimum = (group) => parse(group.getAttribute('min')) ?? 0;
  const groupMaximum = (group) => Math.max(parse(group.getAttribute('max')) ?? 100, groupMinimum(group));

  // The polyfill has to write some attributes on the inputs, so that the browser's own range input uses the thumb's
  // limits. This remembers what the author wrote, and what the polyfill wrote in its place.
  const managed = new WeakMap(); // element -> { attribute: { author, written } }
  function authorValue(el, name) {
    const entry = managed.get(el)?.[name];
    const current = el.getAttribute(name);
    return entry && entry.written === current ? entry.author : current;
  }
  function manage(el, name, value) {
    const author = authorValue(el, name);
    const entries = managed.get(el) ?? {};
    if (value === author) delete entries[name];
    else entries[name] = { author, written: value };
    managed.set(el, entries);
    if (el.getAttribute(name) === value) return false;
    if (value === null) el.removeAttribute(name);
    else el.setAttribute(name, value);
    return true;
  }

  // §3.2 A thumb's minimum and maximum
  function thumbRange(el, group) {
    const lowest = groupMinimum(group);
    const highest = groupMaximum(group);
    const clamp = (n) => Math.min(Math.max(n, lowest), highest);
    const min = clamp(parse(authorValue(el, 'min')) ?? lowest);
    const max = Math.max(clamp(parse(authorValue(el, 'max')) ?? highest), min);
    return { min, max };
  }
  const stepBase = (el, group) => parse(authorValue(el, 'min')) ?? groupMinimum(group);
  function allowedValueStep(el) {
    const step = el.getAttribute('step');
    if (step?.toLowerCase() === 'any') return null;
    return parse(step) > 0 ? parse(step) : 1;
  }

  // §3.3 When the limits change
  const joined = new WeakMap(); // input -> the group and limits its value was last sanitized for
  function resanitize(el) {
    // Setting the value attribute again sets the value from it, only while the dirty value flag is false.
    const value = el.getAttribute('value');
    el.setAttribute('value', value ?? '');
    if (value === null) el.removeAttribute('value');
  }
  // The lowest number the thumb can have. The browser counts steps from the min attribute, so writing this one there
  // keeps the thumb's own steps when its min is below the group's.
  function firstStep(el, group) {
    const { min, max } = thumbRange(el, group);
    const first = toStep(el, group, min, Math.ceil);
    return first > max ? min : first;
  }
  function adopt(el, group) {
    const { max } = thumbRange(el, group);
    const min = firstStep(el, group);
    const same = (name, n) => (parse(authorValue(el, name)) === n ? authorValue(el, name) : String(n));
    manage(el, 'min', same('min', min));
    manage(el, 'max', same('max', max));
    const last = joined.get(el);
    const [lowest, highest] = [groupMinimum(group), groupMaximum(group)];
    if (last?.group === group && last.lowest === lowest && last.highest === highest) return;
    joined.set(el, { group, lowest, highest });
    resanitize(el);
  }
  function release(el) {
    if (!joined.delete(el)) return;
    for (const name of ['min', 'max']) manage(el, name, authorValue(el, name));
    el.removeAttribute('data-rangegroup-thumb');
    for (const name of ['--range-start', '--range-top']) el.style.removeProperty(name);
    if (!el.getAttribute('style')) el.removeAttribute('style');
    resanitize(el);
  }

  // §3.4 Neighboring thumbs
  function gapOf(group) {
    return Math.max(parse(group.getAttribute('stepbetween')) ?? 0, 0);
  }
  const COLLISIONS = ['stop', 'push', 'overlap'];
  function collisionOf(group) {
    const value = group.getAttribute('collision')?.toLowerCase();
    return COLLISIONS.includes(value) ? value : 'stop';
  }
  // Rounds to a number the thumb's step allows: up with Math.ceil, down with Math.floor.
  function toStep(el, group, n, round) {
    const step = allowedValueStep(el);
    if (step === null) return Number(best(n));
    const base = stepBase(el, group);
    return Number(best(base + round(Number(((n - base) / step).toPrecision(12))) * step));
  }
  // `side` is -1 for the lower limit and 1 for the upper limit.
  function limit(el, group, side) {
    const { min, max } = thumbRange(el, group);
    let n = side < 0 ? min : max;
    const thumbs = thumbsOf(group);
    const neighbor = thumbs[thumbs.indexOf(el) + side];
    const collision = collisionOf(group);
    if (neighbor && collision !== 'overlap') {
      const wall = collision === 'push' && !neighbor.matches(':disabled') ? limit(neighbor, group, side) : getValue(neighbor);
      n = side < 0 ? Math.max(n, wall + gapOf(group)) : Math.min(n, wall - gapOf(group));
    }
    return toStep(el, group, n, side < 0 ? Math.ceil : Math.floor);
  }
  // Moves a thumb from `current` for the user. Returns null if nothing changes, or the list of thumbs it pushed.
  function moveForUser(el, group, target, current = getValue(el)) {
    const lower = limit(el, group, -1);
    const upper = limit(el, group, 1);
    const next = Math.min(Math.max(target, lower), upper);
    const wrongWay = target > current ? next <= current : target < current ? next >= current : true;
    if (lower > upper || wrongWay) {
      if (getValue(el) !== current) setValue(el, best(current));
      return null;
    }
    setValue(el, best(next));
    const pushed = [];
    if (collisionOf(group) === 'push') {
      const side = next > current ? 1 : -1;
      const thumbs = thumbsOf(group);
      let edge = next;
      for (let i = thumbs.indexOf(el) + side; thumbs[i]; i += side) {
        if ((getValue(thumbs[i]) - Number(best(edge + side * gapOf(group)))) * side >= 0) break;
        edge = toStep(thumbs[i], group, edge + side * gapOf(group), side > 0 ? Math.ceil : Math.floor);
        setValue(thumbs[i], best(edge));
        pushed.push(thumbs[i]);
      }
      pushed.sort((a, b) => thumbs.indexOf(a) - thumbs.indexOf(b));
    }
    return pushed;
  }

  // §5.2 Disabling. The attribute on the group is copied to the controls in it.
  const CONTROLS = 'input, button, select, textarea';
  function disabledByGroup(el) {
    for (let group = el.parentElement?.closest('rangegroup'); group; group = group.parentElement?.closest('rangegroup')) {
      if (group.hasAttribute('disabled') && !legendOf(group)?.contains(el)) return true;
    }
    return false;
  }
  function updateDisabled(el) {
    const author = authorValue(el, 'disabled');
    manage(el, 'disabled', author === null && disabledByGroup(el) ? '' : author);
  }
  const spreadDisabled = (group) => group.querySelectorAll(CONTROLS).forEach(updateDisabled);
  const isDisabled = (group) => {
    const thumbs = thumbsOf(group);
    return group.hasAttribute('disabled') || disabledByGroup(group) || !!group.closest('fieldset:disabled') ||
      (thumbs.length > 0 && thumbs.every((el) => el.matches(':disabled')));
  };

  // §7 Rendering. Zero specificity, so page styles win.
  const style = document.createElement('style');
  style.textContent = `
    :where(rangegroup) { display: block; position: relative; }
    :where([data-rangegroup-slider]) {
      display: block; position: relative; height: ${THUMB}px; margin-block: 4px; touch-action: pan-y; user-select: none;
    }
    :where([data-slider-track]) {
      position: absolute; inset-inline: ${THUMB / 2}px; top: ${THUMB / 2 - 2}px; height: 4px; border-radius: 2px;
    }
    :where([data-slider-segment]) { position: absolute; top: 0; height: 100%; background: #c4c4c4; }
    :where([data-slider-segment][data-selected]) { background: #0075ff; }
    :where([data-rangegroup-disabled]) { opacity: 0.5; }
    :where(input[data-rangegroup-thumb]) {
      appearance: none; -webkit-appearance: none; position: absolute; box-sizing: border-box; margin: 0; padding: 0;
      height: ${THUMB}px; background: transparent; pointer-events: none; outline: none; top: var(--range-top);
      inset-inline-start: var(--range-start); width: ${THUMB}px;
    }
    :where(input[data-rangegroup-thumb])::-webkit-slider-runnable-track { background: none; }
    :where(input[data-rangegroup-thumb])::-moz-range-track { background: none; }
    ${['-webkit-slider-thumb', '-moz-range-thumb'].map((thumb) => `
    :where(input[data-rangegroup-thumb])::${thumb} {
      -webkit-appearance: none; width: ${THUMB}px; height: ${THUMB}px; border: 2px solid #fff; border-radius: 50%;
      background: #0075ff; box-shadow: 0 0 0 1px #0075ff; box-sizing: border-box;
    }
    :where(input[data-rangegroup-thumb]:focus-visible)::${thumb} { box-shadow: 0 0 0 1px #0075ff, 0 0 0 4px #0075ff66; }
    :where(input[data-rangegroup-thumb]:disabled)::${thumb} { background: #767676; box-shadow: 0 0 0 1px #767676; }`).join('')}`;
  (document.head ?? document.documentElement).append(style);

  const sliders = new WeakMap(); // group -> { slider, track }
  function sliderOf(group) {
    let parts = sliders.get(group);
    if (!parts) {
      const slider = document.createElement('span');
      slider.setAttribute('data-rangegroup-slider', '');
      slider.setAttribute('aria-hidden', 'true');
      const track = document.createElement('span');
      track.setAttribute('data-slider-track', '');
      slider.append(track);
      sliders.set(group, (parts = { slider, track }));
      resized.observe(group);
    }
    const legend = legendOf(group);
    if (legend ? legend.nextSibling !== parts.slider : group.firstChild !== parts.slider) {
      if (legend) legend.after(parts.slider);
      else group.prepend(parts.slider);
    }
    return parts;
  }
  const setStyle = (el, name, value) => {
    if (el.style.getPropertyValue(name) !== String(value)) el.style.setProperty(name, value);
  };
  const toggle = (el, name, on) => { if (el.hasAttribute(name) !== on) el.toggleAttribute(name, on); };

  // Puts an input, which is as big as its thumb, where the thumb goes: `share` of the way along the track.
  function place(el, group, slider, share) {
    if (!el.offsetParent || el.offsetParent === group) {
      setStyle(el, '--range-start', `calc((100% - ${THUMB}px) * ${share})`);
      setStyle(el, '--range-top', `${slider.offsetTop}px`);
      return;
    }
    // In a positioned box, the input's offsets count from that box. Correct them by how far off it is.
    const rtl = getComputedStyle(group).direction === 'rtl';
    const track = slider.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    const along = (track.width - THUMB) * share;
    const off = rtl ? box.right - (track.right - along) : track.left + along - box.left;
    const now = (name) => parseFloat(getComputedStyle(el)[name]) || 0;
    if (Math.abs(off) > 0.05) setStyle(el, '--range-start', `${now('insetInlineStart') + off}px`);
    if (Math.abs(track.top - box.top) > 0.05) setStyle(el, '--range-top', `${now('top') + track.top - box.top}px`);
  }

  function draw(group) {
    const { slider, track } = sliderOf(group);
    const lowest = groupMinimum(group);
    const span = groupMaximum(group) - lowest;
    const ratio = (n) => (span > 0 ? (n - lowest) / span : 0);
    const thumbs = thumbsOf(group);
    for (const el of thumbs) {
      toggle(el, 'data-rangegroup-thumb', true);
      place(el, group, slider, ratio(getValue(el)));
      shown.set(el, getValue(el));
    }
    // §7.2 Segments, by position. An input that isn't rendered has no thumb.
    const drawn = thumbs.filter((el) => !group.isConnected || el.getClientRects().length);
    const stops = [0, ...drawn.map((el) => ratio(getValue(el))).sort((a, b) => a - b), 1];
    while (track.children.length > stops.length - 1) track.lastChild.remove();
    while (track.children.length < stops.length - 1) track.append(document.createElement('span'));
    [...track.children].forEach((segment, i) => {
      if (segment.getAttribute('data-slider-segment') !== String(i + 1)) segment.setAttribute('data-slider-segment', i + 1);
      const selected = drawn.length === 1 ? i === 0 : i > 0 && i < stops.length - 2;
      toggle(segment, 'data-selected', selected);
      segment.style.insetInlineStart = `${stops[i] * 100}%`;
      segment.style.width = `${(stops[i + 1] - stops[i]) * 100}%`;
    });
    const disabled = isDisabled(group);
    toggle(slider, 'data-rangegroup-disabled', disabled);
    // §8 Accessibility
    if (!group.hasAttribute('role')) group.setAttribute('role', 'group');
    if ('ariaLabelledByElements' in group && !group.hasAttribute('aria-label') && !group.getAttribute('aria-labelledby')) {
      const legend = legendOf(group);
      if ((group.ariaLabelledByElements?.[0] ?? null) !== legend) group.ariaLabelledByElements = legend && [legend];
    }
    if (disabled !== (group.getAttribute('aria-disabled') === 'true')) {
      if (disabled) group.setAttribute('aria-disabled', 'true');
      else group.removeAttribute('aria-disabled');
    }
  }

  const shown = new WeakMap(); // input -> the value it was last drawn at
  const resized = new ResizeObserver((entries) => entries.forEach(({ target }) => sync(target)));
  function sync(group) {
    for (const el of thumbsOf(group)) adopt(el, group);
    spreadDisabled(group);
    draw(group);
  }
  // Brings one input up to date before script reads or sets it, without waiting for the mutation observer.
  function settle(el) {
    if (!isRange(el)) return null;
    const group = groupOf(el);
    if (group) adopt(el, group);
    else release(el);
    return group;
  }

  // §4 The IDL
  function patch(name, wrap) {
    const old = descriptor(name);
    Object.defineProperty(input, name, { ...old, ...wrap(old) });
  }
  for (const name of ['value', 'valueAsNumber']) {
    patch(name, (old) => ({
      get() { settle(this); return old.get.call(this); },
      set(value) {
        const group = settle(this);
        old.set.call(this, value);
        if (group) draw(group);
      },
    }));
  }
  for (const name of ['stepUp', 'stepDown']) {
    patch(name, (old) => ({
      value: { [name](...args) {
        const group = settle(this);
        old.value.apply(this, args);
        if (group) draw(group);
      } }[name],
    }));
  }
  for (const name of ['min', 'max']) {
    patch(name, (old) => ({ get() { return managed.get(this)?.[name] ? authorValue(this, name) ?? '' : old.get.call(this); } }));
  }
  patch('disabled', (old) => ({
    get() { return managed.get(this)?.disabled ? authorValue(this, 'disabled') !== null : old.get.call(this); },
  }));

  const legendForm = Object.getOwnPropertyDescriptor(HTMLLegendElement.prototype, 'form');
  Object.defineProperty(HTMLLegendElement.prototype, 'form', {
    ...legendForm,
    get() { return isGroup(this.parentElement) ? this.parentElement.form : legendForm.get.call(this); },
  });

  const fire = (el, type) => el.dispatchEvent(new Event(type, { bubbles: true, composed: type === 'input' }));

  const collections = new WeakMap();
  function inputsOf(group) {
    if (!collections.has(group)) {
      const own = {
        item: (i) => thumbsOf(group)[i >>> 0] ?? null,
        namedItem: (name) => (name && thumbsOf(group).find((el) => el.id === name || el.name === name)) || null,
        [Symbol.iterator]: () => thumbsOf(group)[Symbol.iterator](),
      };
      collections.set(group, new Proxy(Object.create(HTMLCollection.prototype), {
        get(target, key) {
          if (Object.hasOwn(own, key)) return own[key];
          if (key === 'length') return thumbsOf(group).length;
          if (typeof key === 'symbol') return Reflect.get(HTMLCollection.prototype, key);
          return /^\d+$/.test(key) ? thumbsOf(group)[key] : own.namedItem(key) ?? undefined;
        },
        has: (target, key) => (/^\d+$/.test(String(key)) ? Number(key) < thumbsOf(group).length : Reflect.has(target, key)),
      }));
    }
    return collections.get(group);
  }

  const cachedValues = new WeakMap();
  const members = {
    disabled: { get() { return this.hasAttribute('disabled'); }, set(on) { this.toggleAttribute('disabled', !!on); } },
    form: { get() {
      const id = this.getAttribute('form');
      if (id === null) return this.closest('form');
      const form = this.getRootNode().getElementById?.(id);
      return form instanceof HTMLFormElement ? form : null;
    } },
    collision: { get() { return collisionOf(this); }, set(value) { this.setAttribute('collision', value); } },
    type: { get: () => 'rangegroup' },
    willValidate: { get: () => false },
    inputs: { get() { return inputsOf(this); } },
    values: {
      get() {
        const list = thumbsOf(this).map((el) => Number(el.value));
        const cached = cachedValues.get(this);
        if (cached && cached.length === list.length && cached.every((n, i) => n === list[i])) return cached;
        cachedValues.set(this, Object.freeze(list));
        return list;
      },
      set(list) {
        if (typeof list !== 'object' || list === null || !(Symbol.iterator in list)) {
          throw new TypeError('values must be set to a sequence of numbers.');
        }
        const items = Array.from(list, Number);
        if (!items.every(Number.isFinite)) throw new TypeError('values must be finite numbers.');
        thumbsOf(this).slice(0, items.length).forEach((el, i) => { el.value = String(items[i]); });
      },
    },
  };
  for (const [name, attribute] of [['name', 'name'], ['min', 'min'], ['max', 'max'], ['stepBetween', 'stepbetween']]) {
    members[name] = {
      get() { return this.getAttribute(attribute) ?? ''; },
      set(value) { this.setAttribute(attribute, value); },
    };
  }
  // The parser makes a <rangegroup> an HTMLUnknownElement, so the members go there and answer only for a rangegroup.
  const host = native ?? HTMLUnknownElement.prototype;
  for (const [name, { get, set }] of Object.entries(members)) {
    if (name in host) continue;
    Object.defineProperty(host, name, {
      configurable: true,
      enumerable: true,
      get() { return isGroup(this) ? get.call(this) : undefined; },
      set(value) {
        if (!isGroup(this)) Object.defineProperty(this, name, { value, configurable: true, enumerable: true, writable: true });
        else if (set) set.call(this, value);
        else throw new TypeError(`Cannot set property ${name} of a rangegroup, which has only a getter`);
      },
    });
  }
  if (!native) {
    window.HTMLRangeGroupElement = class HTMLRangeGroupElement {
      constructor() { throw new TypeError('Illegal constructor'); }
      static [Symbol.hasInstance](el) { return el instanceof HTMLUnknownElement && isGroup(el); }
    };
    Object.defineProperty(window, 'HTMLRangeGroupElement', { enumerable: false });
    Object.setPrototypeOf(window.HTMLRangeGroupElement.prototype, host);
  }

  // §6.2 Keyboard and §6.4 Events. The browser has already moved the thumb when input fires; put it where the spec
  // says, and hide the events when that is where it was.
  document.addEventListener('keydown', (event) => {
    if (groupOf(event.target)) shown.set(event.target, getValue(event.target));
  }, true);
  const unchanged = new WeakSet();
  let pushed = [];
  let dragging = false;
  let endDragIfMoved = () => {};
  let endDragIfDisabled = () => {};
  function onUserChange(event) {
    const el = event.target;
    const group = groupOf(el);
    if (!group || !event.isTrusted || dragging) return;
    if (event.type === 'input') {
      pushed = moveForUser(el, group, getValue(el), shown.get(el)) ?? [];
      if (getValue(el) !== shown.get(el)) unchanged.delete(el);
      else unchanged.add(el);
      draw(group);
      if (unchanged.has(el)) event.stopImmediatePropagation();
    } else if (unchanged.delete(el)) {
      event.stopImmediatePropagation();
    }
  }
  // The pushed thumbs' events, once the moved thumb's own has gone through the page.
  function afterUserChange(event) {
    if (event.isTrusted && !dragging && groupOf(event.target)) for (const el of pushed) fire(el, event.type);
  }
  window.addEventListener('input', afterUserChange);
  window.addEventListener('change', afterUserChange);
  window.addEventListener('input', onUserChange, true);
  window.addEventListener('change', onUserChange, true);

  // §6.3 Pointer. Horizontal tracks only.
  document.addEventListener('pointerdown', (event) => {
    const slider = event.target.closest?.('[data-rangegroup-slider]');
    const group = slider?.parentElement;
    if (!isGroup(group) || event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    sync(group);
    const rtl = getComputedStyle(group).direction === 'rtl';
    const rect = slider.getBoundingClientRect();
    const length = rect.width - THUMB;
    const lowest = groupMinimum(group);
    const span = groupMaximum(group) - lowest;
    // Distances along the track, in pixels from its start.
    const along = (e) => (rtl ? rect.right - e.clientX : e.clientX - rect.left) - THUMB / 2;
    const place = (el) => (span > 0 ? ((getValue(el) - lowest) / span) * length : 0);
    const press = along(event);

    const enabled = thumbsOf(group).filter((el) => !el.matches(':disabled') && el.getClientRects().length);
    if (!enabled.length) return;
    const distance = (el) => Math.abs(place(el) - press);
    const nearest = enabled.filter((el) => distance(el) === Math.min(...enabled.map(distance)));
    const together = nearest.filter((el) => place(el) === place(nearest[0]));
    const onThumb = distance(together[0]) <= THUMB / 2;
    const offset = onThumb ? press - place(together[0]) : 0;
    let picked = together.length === 1 ? together[0]
      : onThumb ? null : press < place(together[0]) ? together[0] : together.at(-1);
    const before = new Map(thumbsOf(group).map((el) => [el, getValue(el)]));

    function moveTo(at) {
      const { min, max } = thumbRange(picked, group);
      const step = allowedValueStep(picked);
      let target = Math.min(Math.max(lowest + (length > 0 ? at / length : 0) * span, min), max);
      if (step !== null) {
        const base = stepBase(picked, group);
        target = base + Math.round((target - base) / step) * step;
        if (target > max) target -= step;
        if (target < min) target += step;
      }
      const others = moveForUser(picked, group, Number(best(target)));
      if (!others) return;
      draw(group);
      for (const el of [picked, ...others]) fire(el, 'input');
    }
    dragging = true;
    picked?.focus({ focusVisible: false });
    if (picked && !onThumb) moveTo(press);
    try { slider.setPointerCapture(event.pointerId); } catch { /* A synthetic event has no pointer to capture. */ }
    const move = (e) => {
      const at = along(e) - offset;
      if (!picked) {
        if (along(e) === press) return;
        picked = along(e) < press ? together[0] : together.at(-1);
        picked.focus({ focusVisible: false });
      }
      moveTo(at);
    };
    // A group or thumb that is removed or moved ends the drag.
    endDragIfMoved = (node, records) => {
      if (!node.contains(group) && !(picked && node.contains(picked))) return;
      const disabling = records.some(({ target, addedNodes }) => [...addedNodes].includes(node) &&
        target.nodeType === Node.ELEMENT_NODE && target.closest('fieldset:disabled, rangegroup[disabled]'));
      // A move that disables a thumb with the focus leaves its change until it loses the focus.
      if (disabling && picked && document.activeElement === picked) commitOnBlur(picked, before.get(picked));
      end();
    };
    const commitOnBlur = (el, committed) => {
      const done = ({ type }) => {
        el.removeEventListener('blur', done);
        el.removeEventListener('change', done);
        if (type === 'blur' && getValue(el) !== committed) fire(el, 'change');
      };
      before.set(el, getValue(el)); // So that the end of the drag doesn't fire it.
      el.addEventListener('blur', done);
      el.addEventListener('change', done);
    };
    endDragIfDisabled = () => { if (picked?.matches(':disabled')) end(); };
    // A thumb that loses the focus fires change if its value has changed, and the drag goes on.
    const blur = ({ target }) => {
      if (target !== picked || getValue(picked) === before.get(picked)) return;
      before.set(picked, getValue(picked));
      fire(picked, 'change');
    };
    const end = () => {
      dragging = false;
      endDragIfMoved = endDragIfDisabled = () => {};
      group.removeEventListener('blur', blur, true);
      slider.removeEventListener('pointermove', move);
      slider.removeEventListener('pointerup', end);
      slider.removeEventListener('pointercancel', end);
      const changed = [...before.keys()].filter((el) => getValue(el) !== before.get(el));
      for (const el of changed.sort((a, b) => (b === picked) - (a === picked))) fire(el, 'change');
    };
    group.addEventListener('blur', blur, true);
    slider.addEventListener('pointermove', move);
    slider.addEventListener('pointerup', end);
    slider.addEventListener('pointercancel', end);
  });

  document.addEventListener('reset', (event) => setTimeout(() => {
    for (const el of event.target.elements) if (groupOf(el)) sync(groupOf(el));
  }));

  // Watches for groups and inputs that come, go, or change.
  function refresh() {
    for (const group of document.querySelectorAll('rangegroup')) sync(group);
  }
  new MutationObserver((records) => {
    for (const { removedNodes } of records) {
      for (const node of removedNodes) {
        endDragIfMoved(node, records);
        if (node.matches?.(CONTROLS)) updateDisabled(node);
        node.querySelectorAll?.(CONTROLS).forEach(updateDisabled);
        for (const el of node.querySelectorAll?.('input') ?? []) if (!groupOf(el)) release(el);
        if (isRange(node) && !groupOf(node)) release(node);
      }
    }
    refresh();
    endDragIfDisabled();
  }).observe(document, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['min', 'max', 'step', 'value', 'type', 'disabled'],
  });
  refresh();
})();
