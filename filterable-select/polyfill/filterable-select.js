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

  // filter -> { input, clear, message, query, matchType, applied, runs, active, rendered }. applied is { needle, matchType } or null.
  const states = new WeakMap();
  const filterOfInput = new WeakMap();

  // ---- The element ----

  function attributeChanged(filter, name) {
    if (states.has(filter) && ['matchtype', 'minlength'].includes(String(name).toLowerCase())) update(filter);
  }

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
    // A change to matchtype or minlength filters at once. The observer sees it only later.
    setAttribute(name, value) { super.setAttribute(name, value); attributeChanged(this, name); }
    removeAttribute(name) { super.removeAttribute(name); attributeChanged(this, name); }
    toggleAttribute(name, ...force) { const has = super.toggleAttribute(name, ...force); attributeChanged(this, name); return has; }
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
    // A copy of a filter has copies of these in it.
    filter.querySelectorAll(':scope > input, :scope > [data-clear-icon]').forEach((el) => el.remove());
    const input = document.createElement('input');
    input.type = 'text';
    input.autocomplete = 'off';
    // No element has an empty ID, so the field isn't part of the form around it.
    input.setAttribute('form', '');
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
    states.set(filter, { input, clear, message, query: '', matchType: filter.matchType, applied: null, runs: 0, active: null, rendered: false });
    filterOfInput.set(input, filter);
    for (const name of PASSED_ON) passOn(filter, name);
    filter.prepend(input, clear);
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
  // Lower case before that, for ẞ. A dotless ı is a letter of its own, and has no other case in Unicode's default folding.
  const fold = (text) => collapse(text).normalize('NFD').split('ı')
    .map((part) => part.toLowerCase().toUpperCase().toLowerCase().replaceAll('ς', 'σ')).join('ı').normalize('NFC');
  const labelOf = (option) => option.getAttribute('label') || option.text;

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
    const run = ++state.runs;
    const proceed = filter.dispatchEvent(new BeforeFilterEvent('beforefilter', { cancelable: true, query }));
    // A listener may have changed the text, which ran these steps again.
    if (state.runs !== run) return;
    state.applied = proceed && query ? { needle: fold(query), matchType } : null;
    setActive(filter, null);
    apply(filter);
  }

  // Marks the options that don't match. It also runs when the options change, and then fires no event.
  function apply(filter) {
    const state = states.get(filter);
    const select = selectOf(filter);
    if (!select) return;
    const { applied } = state;
    for (const option of select.options) {
      const text = applied ? fold(labelOf(option)) : '';
      option.toggleAttribute('data-filtered', !!applied && !(applied.matchType === 'contains' ? text.includes(applied.needle) : text.startsWith(applied.needle)));
    }
    for (const group of select.querySelectorAll('optgroup')) {
      const options = [...group.querySelectorAll('option')];
      group.toggleAttribute('data-filtered', options.length > 0 && options.every((option) => option.hasAttribute('data-filtered')));
    }
    showMessage(filter, select);
    const options = available(select);
    if (hasFocus(filter) && options.includes(state.active)) return;
    setActive(filter, hasFocus(filter)
      ? (!state.query && options.find((option) => option.selected)) || options.find((option) => !option.hasAttribute('data-filtered'))
      : null);
  }

  // An option is highlighted only while the filter has the focus.
  function hasFocus(filter) {
    const { input, rendered } = states.get(filter);
    return rendered && input.matches(':focus');
  }

  // The options that the user can pick now.
  const shown = (select) => [...select.options].filter((option) => option.checkVisibility());
  const available = (select) => shown(select).filter((option) => !option.matches(':disabled'));

  function setActive(filter, option = null, byKey = false) {
    const state = states.get(filter);
    state.active?.removeAttribute('data-active-option');
    state.active = option;
    state.input.ariaActiveDescendantElement = option;
    if (!option) return;
    option.setAttribute('data-active-option', '');
    const select = option.closest('select');
    if (byKey || isDropDown(select)) {
      option.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      return;
    }
    // Only the list box scrolls, and not the page around it.
    const [box, view] = [option.getBoundingClientRect(), select.getBoundingClientRect()];
    const top = view.top + select.clientTop + (parseFloat(select.style.getPropertyValue('--filter-header-size')) || 0);
    if (box.top < top) select.scrollTop += box.top - top;
    else if (box.bottom > view.top + select.clientTop + select.clientHeight) select.scrollTop += box.bottom - (view.top + select.clientTop + select.clientHeight);
  }

  function showMessage(filter, select) {
    const { message, query, rendered } = states.get(filter);
    // It goes where the options are, after the part of the picker that the filter is in.
    let top = filter;
    while (top.parentElement !== select) top = top.parentElement;
    // That part, and what is before it in the picker, stays in place while the options scroll.
    let height = 0;
    let before = true;
    for (const child of select.children) {
      const header = before && !child.matches('button:first-child');
      child.toggleAttribute('data-filter-header', header);
      if (header) {
        if (rendered) child.style.setProperty('--filter-header-start', `${height}px`);
        height += child.getBoundingClientRect().height;
      }
      if (child === top) before = false;
    }
    if (rendered) select.style.setProperty('--filter-header-size', `${height}px`);
    // A copy of a select has a copy of the message.
    for (const el of select.querySelectorAll(':scope > [data-no-matches]')) if (el !== message) el.remove();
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
    // Chrome's constructor drops input types that it doesn't know.
    const edit = (name, init) => Object.defineProperty(new InputEvent(name, init), 'inputType', { value: 'deleteContent' });
    if (!filter.dispatchEvent(edit('beforeinput', { cancelable: true }))) return;
    if (!input.value || input.disabled) return;
    input.value = '';
    input.focus();
    filter.dispatchEvent(edit('input'));
    update(filter);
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

  function onFocusChange(event) {
    const filter = filterOfInput.get(event.composedPath()[0]);
    if (!filter) return;
    // The focus is still on its way out of the field when focusout fires.
    if (event.type === 'focusout' && document.hasFocus()) setActive(filter, null);
    else if (event.type === 'focusin') apply(filter);
  }

  // The keys that point to the next and the previous option.
  function arrowsOf(select) {
    const { writingMode } = getComputedStyle(select);
    if (writingMode.startsWith('horizontal')) return { next: 'ArrowDown', previous: 'ArrowUp' };
    return writingMode.endsWith('rl') ? { next: 'ArrowLeft', previous: 'ArrowRight' } : { next: 'ArrowRight', previous: 'ArrowLeft' };
  }

  // Whether the page hides the filter. That the picker is closed doesn't count.
  function isHidden(filter, select) {
    if (filter.closest('[inert]') || getComputedStyle(filter).visibility !== 'visible') return true;
    for (let el = filter; el !== select; el = el.parentElement) if (getComputedStyle(el).display === 'none') return true;
    return false;
  }

  function onKeyDown(event) {
    if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.composedPath()[0];
    const filter = filterOfInput.get(target);
    if (filter) {
      const select = selectOf(filter);
      if (!select || !isInUse(filter) || event.shiftKey) return;
      // An option may have been shown or hidden by a style since.
      apply(filter);
      if (event.key === 'Enter') {
        event.preventDefault();
        const { active } = states.get(filter);
        if (active && available(select).includes(active)) pick(select, active);
      } else if (Object.values(arrowsOf(select)).includes(event.key)) {
        event.preventDefault();
        const options = available(select);
        const at = options.indexOf(states.get(filter).active);
        const next = event.key === arrowsOf(select).next ? at + 1 : Math.max(at, 1) - 1;
        if (options[next]) setActive(filter, options[next], true);
      }
      return;
    }

    // Not a space: it opens the picker, or chooses the option.
    if ([...event.key].length !== 1 || event.key === ' ') return;
    const select = target instanceof HTMLSelectElement ? target : target instanceof HTMLOptionElement ? target.closest('select') : null;
    const own = select && filterOf(select);
    if (!own || !isInUse(own) || select.matches(':disabled') || isHidden(own, select)) return;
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
    // Beside the select, so that a popover that the select is in stays open.
    select.after(popover);
    popover.showPopover();
    popover.remove();
    select.focus();
  }

  // ---- Opening and closing ----

  // The work waits for the next frame, because it can change the field's size, which is an error in the observer's own callback.
  const rendering = new ResizeObserver((entries) => {
    requestAnimationFrame(() => entries.forEach(({ target }) => onRendered(target)));
  });

  function onRendered(input) {
    const filter = filterOfInput.get(input);
    const state = states.get(filter);
    const rendered = input.getClientRects().length > 0;
    if (rendered === state.rendered) return;
    state.rendered = rendered;
    const select = selectOf(filter);
    if (rendered && select) {
      onOpen(filter, select);
    } else {
      empty(filter);
      if (select) showMessage(filter, select);
    }
  }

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
    for (const { type: kind, target, attributeName, addedNodes, removedNodes } of records) {
      for (const node of removedNodes) {
        if (!(node instanceof Element)) continue;
        for (const filter of [node, ...node.querySelectorAll(FILTER)]) if (states.has(filter) && !selectOf(filter)) empty(filter);
      }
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

  // The filter's picker closed, or it isn't in use anymore.
  function empty(filter) {
    states.get(filter).input.value = '';
    update(filter);
    setActive(filter, null);
  }

  function refresh(select) {
    const filter = filterOf(select);
    if (!filter) {
      for (const el of select.querySelectorAll('[data-filtered]')) el.removeAttribute('data-filtered');
      select.querySelector(':scope > [data-no-matches]')?.remove();
    }
    for (const el of select.querySelectorAll(FILTER)) el.toggleAttribute('data-unused', el !== filter);
    if (!filter || !states.has(filter)) return;
    disableFilters(select);
    apply(filter);
    showClear(filter);
  }

  function disableFilters(root) {
    for (const filter of root.querySelectorAll(FILTER)) {
      const disabled = !!filter.closest('select')?.matches(':disabled');
      // Setting it again to the same value would run the observer again, without end.
      if (states.has(filter) && states.get(filter).input.disabled !== disabled) states.get(filter).input.disabled = disabled;
    }
  }

  const roots = new Set();
  const observer = new MutationObserver(onMutations);

  // ---- The default style sheet ----

  const style = document.createElement('style');
  style.textContent = `
    @layer filterable-select-polyfill {
      selectfilter { display: block; white-space: nowrap; box-sizing: border-box; padding: 0.25em 0.5em; border-block-end: 1px solid; cursor: text; }
      selectfilter > input { all: unset; box-sizing: border-box; inline-size: 100%; }
      selectfilter[clearable] > input { inline-size: calc(100% - 1em); }
      selectfilter > input::placeholder { color: GrayText; }
      selectfilter > [data-clear-icon] { display: inline-block; inline-size: 1em; text-align: center; cursor: default; }
      selectfilter > :not(input:first-child, [data-clear-icon]), selectfilter > [data-clear-icon][hidden] { display: none; }
      selectfilter[data-unused], :not(select, select *) > selectfilter { display: none !important; }
      select > [data-filter-header] { position: sticky; inset-block-start: var(--filter-header-start, 0); z-index: 1; background: Canvas; }
      select option { scroll-margin-block-start: var(--filter-header-size, 0); }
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
    for (const event of ['beforeinput', 'input', 'change', 'select', 'beforefilter']) root.addEventListener(event, onTextEvent, true);
    if (root !== document) root.append(style.cloneNode(true));
  }

  // On the window, these run before any listener that the page adds to an element. watch() has the ones for events that
  // don't leave a shadow tree.
  for (const event of ['beforeinput', 'input', 'change', 'select', 'beforefilter']) addEventListener(event, onTextEvent, true);
  addEventListener('focusin', onFocusChange, true);
  addEventListener('focusout', onFocusChange, true);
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
