// Polyfill for the <selectfilter> element. See ../spec/ and README.md. The browser itself has to support base appearance
// for <select>, and it opens and closes the picker.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('HTMLSelectFilterElement' in globalThis) return;

  const FILTER = 'selectfilter';
  // What the filter passes on to the <input> that the polyfill puts in it.
  const PASSED_ON = ['placeholder', 'inputmode', 'enterkeyhint', 'autocapitalize', 'autocorrect', 'spellcheck',
    'writingsuggestions', 'aria-label', 'aria-labelledby', 'aria-describedby'];
  const OWN = ['minlength', 'matchtype', 'clearable'];

  // filter -> { input, clear, message, query, matchType, canceled, active, rendered }
  const states = new WeakMap();
  const filterOfInput = new WeakMap();

  // ---- The element ----

  class HTMLSelectFilterElement extends HTMLElement {
    get value() { return states.get(this).input.value; }
    set value(value) {
      states.get(this).input.value = value;
      update(this);
    }
    get placeholder() { return this.getAttribute('placeholder') ?? ''; }
    set placeholder(value) { this.setAttribute('placeholder', value); }
    get matchType() { return this.getAttribute('matchtype')?.toLowerCase() === 'starts-with' ? 'starts-with' : 'contains'; }
    set matchType(value) { this.setAttribute('matchtype', value); }
    get minLength() { return minLengthOf(this) ?? -1; }
    set minLength(value) {
      const number = value | 0;
      if (number < 0) throw new DOMException(`The value provided (${number}) is negative.`, 'IndexSizeError');
      this.setAttribute('minlength', number);
    }
    get clearable() { return this.hasAttribute('clearable'); }
    set clearable(value) { this.toggleAttribute('clearable', !!value); }
    get labels() { return labelsOf(this); }
    get selectionStart() { return states.get(this).input.selectionStart; }
    set selectionStart(value) { states.get(this).input.selectionStart = value; }
    get selectionEnd() { return states.get(this).input.selectionEnd; }
    set selectionEnd(value) { states.get(this).input.selectionEnd = value; }
    get selectionDirection() { return states.get(this).input.selectionDirection; }
    set selectionDirection(value) { states.get(this).input.selectionDirection = value; }
    select() { states.get(this).input.select(); }
    setSelectionRange(...args) { states.get(this).input.setSelectionRange(...args); }
    setRangeText(...args) {
      states.get(this).input.setRangeText(...args);
      update(this);
    }
    focus(options) { states.get(this).input.focus(options); }
    blur() { states.get(this).input.blur(); }
  }

  class BeforeFilterEvent extends Event {
    #query;
    constructor(type, init = {}) {
      super(type, init);
      this.#query = String(init.query ?? '');
    }
    get query() { return this.#query; }
  }
  Object.assign(globalThis, { HTMLSelectFilterElement, BeforeFilterEvent });
  for (const constructor of [HTMLSelectFilterElement, BeforeFilterEvent]) {
    Object.defineProperty(globalThis, constructor.name, { enumerable: false });
  }

  function minLengthOf(filter) {
    const match = /^[\t\n\f\r ]*\+?(\d+)/.exec(filter.getAttribute('minlength') ?? '');
    return match ? Number(match[1]) : null;
  }

  function labelsOf(filter) {
    const root = filter.getRootNode();
    return [...root.querySelectorAll?.('label') ?? []].filter((label) => (label.hasAttribute('for')
      ? label.htmlFor && root.querySelector(`[id="${CSS.escape(label.htmlFor)}"]`) === filter
      : label.querySelector('selectfilter, input, select, textarea, button, meter, output, progress') === filter));
  }

  function upgrade(filter) {
    if (states.has(filter)) return;
    Object.setPrototypeOf(filter, HTMLSelectFilterElement.prototype);
    const input = document.createElement('input');
    input.type = 'text';
    input.autocomplete = 'off';
    input.role = 'searchbox';
    const clear = document.createElement('span');
    clear.dataset.clearIcon = '';
    clear.ariaHidden = 'true';
    clear.textContent = '×';
    // The mouse button must not take the focus from the text.
    clear.addEventListener('mousedown', (event) => event.preventDefault());
    clear.addEventListener('click', () => clearText(filter));
    const message = document.createElement('div');
    message.dataset.noMatches = '';
    message.setAttribute('role', 'status');
    states.set(filter, { input, clear, message, query: '', matchType: filter.matchType, canceled: false, active: null, rendered: false });
    filterOfInput.set(input, filter);
    for (const name of PASSED_ON) passOn(filter, name);
    filter.replaceChildren(input, clear);
    // A picker's contents have a size only while it is open.
    rendering.observe(input);
  }

  function passOn(filter, name) {
    const { input } = states.get(filter);
    const value = filter.getAttribute(name);
    if (value === null) input.removeAttribute(name);
    else input.setAttribute(name, value);
  }

  // ---- A select and its filter ----

  function selectOf(filter) {
    const select = filter.closest('select');
    return select && !filter.closest('option, optgroup, selectedcontent, select > button') && filterOf(select) === filter ? select : null;
  }

  const filterOf = (select) => [...select.querySelectorAll(FILTER)]
    .find((el) => !el.closest('option, optgroup, selectedcontent, select > button')) ?? null;

  const isDropDown = (select) => (select.size || (select.multiple ? 4 : 1)) === 1;

  // Only a select with base appearance has a place for the filter.
  function isInUse(filter) {
    const select = selectOf(filter);
    if (!select || !states.has(filter) || getComputedStyle(select).appearance !== 'base-select') return false;
    return isDropDown(select)
      ? getComputedStyle(select, '::picker(select)').appearance === 'base-select'
      : states.get(filter).input.getClientRects().length > 0;
  }

  // ---- Filtering ----

  const collapse = (text) => text.replace(/[\t\n\f\r ]+/g, ' ').replace(/^ | $/g, '');
  // Upper case first, so that ß is ss. Lower case gives a sigma at the end of a word another form.
  const fold = (text) => collapse(text).normalize('NFD').toUpperCase().toLowerCase().replaceAll('ς', 'σ').normalize('NFC');

  function queryOf(filter) {
    const query = collapse(states.get(filter).input.value);
    return query.length < (minLengthOf(filter) ?? 0) ? '' : query;
  }

  function update(filter) {
    const state = states.get(filter);
    const query = isInUse(filter) ? queryOf(filter) : '';
    const { matchType } = filter;
    showClear(filter);
    if (query === state.query && (matchType === state.matchType || query === '')) {
      state.matchType = matchType;
      return;
    }
    state.query = query;
    state.matchType = matchType;
    const event = new BeforeFilterEvent('beforefilter', { cancelable: true, query });
    state.canceled = !filter.dispatchEvent(event);
    // A listener may have changed the text, which ran these steps again.
    if (state.query !== query) return;
    state.active = null;
    apply(filter);
  }

  // Marks the options that don't match. It also runs when the options change, and then fires no event.
  function apply(filter) {
    const state = states.get(filter);
    const select = selectOf(filter);
    if (!select) return;
    const needle = fold(state.query);
    const all = !needle || state.canceled || !isInUse(filter);
    for (const option of select.options) {
      const text = all ? '' : fold(option.label);
      option.toggleAttribute('data-filtered', !all && !(state.matchType === 'contains' ? text.includes(needle) : text.startsWith(needle)));
    }
    for (const group of select.querySelectorAll('optgroup')) {
      const options = [...group.querySelectorAll('option')];
      group.toggleAttribute('data-filtered', options.length > 0 && options.every((option) => option.hasAttribute('data-filtered')));
    }
    showMessage(filter, select);
    if (!state.rendered) return;
    const { active } = state;
    if (active && available(select).includes(active)) return;
    setActive(filter, state.query ? available(select)[0] : available(select).find((option) => option.selected) ?? available(select)[0]);
  }

  // The options that the user can pick now.
  const shown = (select) => [...select.options].filter((option) => option.checkVisibility());
  const available = (select) => shown(select).filter((option) => !option.matches(':disabled'));

  function setActive(filter, option = null) {
    const state = states.get(filter);
    state.active?.removeAttribute('data-active-option');
    state.active = option;
    state.input.ariaActiveDescendantElement = option;
    if (!option) return;
    option.setAttribute('data-active-option', '');
    option.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function showMessage(filter, select) {
    const { message, query, rendered } = states.get(filter);
    // It goes where the options are, after the part of the picker that the filter is in.
    let top = filter;
    while (top.parentElement !== select) top = top.parentElement;
    for (const child of select.children) child.toggleAttribute('data-filter-header', child === top);
    if (top.nextSibling !== message) top.after(message);
    const text = rendered && query && !shown(select).length ? 'No matches' : '';
    if (message.textContent !== text) message.textContent = text;
  }

  // ---- Events ----

  const copy = (event) => new InputEvent(event.type, {
    cancelable: event.cancelable, inputType: event.inputType, data: event.data, dataTransfer: event.dataTransfer,
    isComposing: event.isComposing,
  });

  // The input's own events would reach the select, whose listeners take them for a choice. The filter gets copies that
  // don't bubble.
  function onTextEvent(event) {
    const filter = filterOfInput.get(event.composedPath()[0]);
    if (!filter) return;
    event.stopImmediatePropagation();
    if (event.type === 'change' || event.type === 'beforefilter') {
      // Chrome's experimental filtering runs on any input in a select. This stops it.
      event.preventDefault();
      return;
    }
    if (!filter.dispatchEvent(event instanceof InputEvent ? copy(event) : new Event(event.type))) event.preventDefault();
    if (event.type === 'input' && !event.isComposing) update(filter);
  }

  function clearText(filter) {
    const { input } = states.get(filter);
    if (!input.value || input.disabled) return;
    if (!filter.dispatchEvent(new InputEvent('beforeinput', { cancelable: true, inputType: 'deleteContent' }))) return;
    input.value = '';
    filter.dispatchEvent(new InputEvent('input', { inputType: 'deleteContent' }));
    update(filter);
    input.focus();
  }

  function showClear(filter) {
    const { clear, input } = states.get(filter);
    clear.hidden = !filter.clearable;
    clear.style.visibility = input.value && !input.disabled ? '' : 'hidden';
  }

  // Types a character that was meant for the select or an option.
  function type(filter, text) {
    const { input } = states.get(filter);
    const init = { inputType: 'insertText', data: text };
    if (!filter.dispatchEvent(new InputEvent('beforeinput', { ...init, cancelable: true }))) return;
    input.setRangeText(text, input.selectionStart, input.selectionEnd, 'end');
    filter.dispatchEvent(new InputEvent('input', init));
    update(filter);
  }

  function onKeyDown(event) {
    if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.composedPath()[0];
    const filter = filterOfInput.get(target);
    if (filter) {
      const select = selectOf(filter);
      if (!select || !isInUse(filter)) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        const { active } = states.get(filter);
        if (active && available(select).includes(active)) pick(select, active);
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const options = available(select);
        const at = options.indexOf(states.get(filter).active);
        const next = event.key === 'ArrowDown' ? at + 1 : Math.max(at, 1) - 1;
        if (options[next]) setActive(filter, options[next]);
      }
      return;
    }

    // Not a space: it opens the picker, or chooses the option.
    if ([...event.key].length !== 1 || event.key === ' ') return;
    const select = target instanceof HTMLSelectElement ? target : target instanceof HTMLOptionElement ? target.closest('select') : null;
    const own = select && filterOf(select);
    if (!own || !isInUse(own) || select.matches(':disabled')) return;
    event.preventDefault();
    if (isDropDown(select) && !select.matches(':open')) select.showPicker();
    states.get(own).input.focus();
    type(own, event.key);
  }

  function pick(select, option) {
    if (select.multiple) {
      option.selected = !option.selected;
    } else {
      const changed = !option.selected;
      option.selected = true;
      if (isDropDown(select)) close(select);
      if (!changed) return;
    }
    select.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // A select has no method that closes its picker, but another popover that opens does.
  function close(select) {
    const popover = document.createElement('div');
    popover.popover = 'auto';
    document.body.append(popover);
    popover.showPopover();
    popover.remove();
    select.focus();
  }

  // ---- Opening and closing ----

  const rendering = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      const filter = filterOfInput.get(target);
      const state = states.get(filter);
      const rendered = target.getClientRects().length > 0;
      if (rendered === state.rendered) continue;
      state.rendered = rendered;
      const select = selectOf(filter);
      if (rendered && select) {
        onOpen(filter, select);
      } else {
        state.input.value = '';
        update(filter);
        setActive(filter, null);
        if (select) showMessage(filter, select);
      }
    }
  });

  function onOpen(filter, select) {
    if (isDropDown(select)) {
      const root = select.getRootNode();
      const focused = root.activeElement;
      const autofocus = [...select.querySelectorAll('[autofocus]')].find((el) => el.checkVisibility());
      if (!autofocus && focused && select.contains(focused)) states.get(filter).input.focus();
    }
    // Text that was typed or set before the picker had a size.
    update(filter);
    apply(filter);
  }

  // ---- Keeping up with the page ----

  const OBSERVED = {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: [...PASSED_ON, ...OWN, 'label', 'disabled', 'hidden', 'multiple', 'size'],
  };

  function onMutations(records) {
    const selects = new Set();
    for (const { type: kind, target, attributeName, addedNodes } of records) {
      for (const node of addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.localName === FILTER) upgrade(node);
        node.querySelectorAll(FILTER).forEach(upgrade);
      }
      const element = target instanceof Element ? target : target.parentElement;
      if (kind === 'attributes' && states.has(target)) {
        if (PASSED_ON.includes(attributeName)) passOn(target, attributeName);
        update(target);
      }
      // What the polyfill itself writes in the picker doesn't count.
      if (element?.closest('[data-no-matches], selectfilter, selectedcontent')) continue;
      const select = element?.closest('select');
      if (select) selects.add(select);
    }
    for (const select of selects) refresh(select);
    if (records.some(({ attributeName }) => attributeName === 'disabled')) roots.forEach(disableFilters);
  }

  function refresh(select) {
    const filter = filterOf(select);
    for (const el of select.querySelectorAll(FILTER)) el.toggleAttribute('data-unused', el !== filter);
    if (!filter || !states.has(filter)) return;
    disableFilters(select);
    apply(filter);
    showClear(filter);
  }

  function disableFilters(root) {
    for (const filter of root.querySelectorAll(FILTER)) {
      if (states.has(filter)) states.get(filter).input.disabled = !!filter.closest('select')?.matches(':disabled');
    }
  }

  const roots = new Set();
  const observer = new MutationObserver(onMutations);

  // ---- The default style sheet ----

  const style = document.createElement('style');
  style.textContent = `
    @layer filterable-select-polyfill {
      selectfilter { display: flex; align-items: center; box-sizing: border-box; padding: 0.25em 0.5em; border-block-end: 1px solid; cursor: text; }
      selectfilter > input { all: unset; flex: 1; min-inline-size: 0; }
      selectfilter > input::placeholder { color: GrayText; }
      selectfilter > [data-clear-icon] { inline-size: 1em; text-align: center; cursor: default; }
      selectfilter > [data-clear-icon][hidden], selectfilter[data-unused], :not(select, select *) > selectfilter { display: none; }
      select > [data-filter-header] { position: sticky; inset-block-start: 0; z-index: 1; background: Canvas; }
      select option { scroll-margin-block-start: 5em; }
      option[data-filtered], optgroup[data-filtered], select:has(option[data-filtered]) hr { display: none; }
      option[data-active-option] { background-color: color-mix(in lab, currentColor 10%, transparent); outline: 2px solid; outline-offset: -2px; }
      select > [data-no-matches] { padding: 0.5em; color: GrayText; }
      select > [data-no-matches]:empty { display: none; }
    }`;

  function watch(root) {
    if (roots.has(root)) return;
    roots.add(root);
    observer.observe(root, OBSERVED);
    root.querySelectorAll(FILTER).forEach(upgrade);
    root.querySelectorAll('select').forEach(refresh);
    for (const event of ['beforeinput', 'input', 'change', 'beforefilter']) root.addEventListener(event, onTextEvent, true);
    if (root !== document) root.append(style.cloneNode(true));
  }

  // On the window, these run before any listener that the page adds to an element. watch() has the ones for events that
  // don't leave a shadow tree.
  for (const event of ['beforeinput', 'input', 'change', 'beforefilter']) addEventListener(event, onTextEvent, true);
  addEventListener('keydown', onKeyDown);
  addEventListener('compositionend', (event) => {
    const filter = filterOfInput.get(event.composedPath()[0]);
    if (filter) update(filter);
  });
  // A click on the filter's label, or on its own padding.
  addEventListener('click', (event) => {
    const target = event.composedPath()[0];
    if (event.defaultPrevented || !(target instanceof Element) || filterOfInput.has(target)) return;
    const label = target.closest('label');
    const filter = label ? [...label.getRootNode().querySelectorAll(FILTER)].find((el) => labelsOf(el).includes(label)) : target.closest(FILTER);
    if (filter && states.has(filter)) states.get(filter).input.focus();
  });

  (document.head ?? document.documentElement).prepend(style);
  watch(document);

  const { createElement } = Document.prototype;
  Document.prototype.createElement = function (...args) {
    const element = createElement.apply(this, args);
    if (element.localName === FILTER) upgrade(element);
    return element;
  };
  const { attachShadow } = Element.prototype;
  Element.prototype.attachShadow = function (...args) {
    const root = attachShadow.apply(this, args);
    watch(root);
    return root;
  };
})();
