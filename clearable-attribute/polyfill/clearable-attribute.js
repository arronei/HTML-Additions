// A polyfill for The Clearable Attribute (../spec/index.bs): the clearable attribute shows a clear button at the end
// of a text, search, number, date, time, or file input, a textarea, or a select. One script, no dependencies.
//
// An input can't have children, so the button is drawn as the control's background, in extra padding at its
// inline-end edge, and a click there is taken as a click on the button. The README lists what that costs.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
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
  const isInput = (el) => el instanceof HTMLInputElement;
  const isTextArea = (el) => el instanceof HTMLTextAreaElement;
  const isSelect = (el) => el instanceof HTMLSelectElement;
  const isControl = (el) => isInput(el) || isTextArea(el) || isSelect(el);
  const state = (el) => (el.getAttribute('type') || 'text').toLowerCase();
  const isFile = (el) => isInput(el) && state(el) === 'file';

  // §2.2 A list of options. A drop-down box goes back to its empty option; a list box has none.
  const isListBox = (el) => el.multiple || el.size > 1;
  const emptyOption = (el) => (isListBox(el) ? null : [...el.options].find((option) => option.value === '') ?? null);

  const applies = (el) => {
    if (!isControl(el) || !el.hasAttribute('clearable')) return false;
    if (isInput(el)) return STATES.has(state(el));
    if (isSelect(el)) return isListBox(el) || emptyOption(el) !== null;
    return true;
  };

  // §2 Empty, mutable, shown. The polyfill can't see a partial entry in a date or number control: see the README.
  const isEmpty = (el) => {
    if (isFile(el)) return el.files.length === 0;
    if (isSelect(el)) {
      const selected = [...el.selectedOptions];
      return selected.length === 0 || (selected.length === 1 && selected[0] === emptyOption(el));
    }
    return el.value === '';
  };
  const isMutable = (el) => !el.matches(':disabled') && !el.readOnly;
  const shown = (el) => applies(el) && isMutable(el) && !isEmpty(el);

  // §2.4 The IDL attribute.
  for (const { prototype } of [HTMLInputElement, HTMLTextAreaElement, HTMLSelectElement]) {
    if (Object.getOwnPropertyDescriptor(prototype, 'clearable')) continue;
    Object.defineProperty(prototype, 'clearable', {
      configurable: true,
      enumerable: true,
      get() { return this.hasAttribute('clearable'); },
      set(value) { this.toggleAttribute('clearable', Boolean(value)); },
    });
  }

  // §3 Rendering. The slot is padding that is always there; the cross is a background that is there while the button
  // is shown. A drop-down select draws its arrow in its own end padding, so its slot is before that.
  const INPUT = 'input[clearable]:is([type=text i], [type=search i], [type=tel i], [type=url i], [type=email i], ' +
    '[type=password i], [type=date i], [type=month i], [type=week i], [type=time i], [type=datetime-local i], ' +
    '[type=number i], [type=file i], :not([type]))';
  const TEXTAREA = 'textarea[clearable]';
  const DROPDOWN = 'select[clearable][data-clear-slot]';
  const cross = `url("data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="#767676" stroke-width="1.75" stroke-linecap="round"/></svg>')}")`;
  // The cross under the pointer: as strong as the control's text.
  const strongCross = cross.replace('%23767676', '%231f1f1f');
  const style = document.createElement('style');
  style.textContent = `
    @layer clearable-attribute-polyfill {
      :where(${INPUT}, ${TEXTAREA}) { padding-inline-end: 1.25em; }
      :where(${DROPDOWN}) { padding-inline-end: 2.5em; }
      :where(${INPUT}, ${TEXTAREA}, ${DROPDOWN})[data-clear-shown] {
        background-image: ${cross}; background-repeat: no-repeat; background-size: 0.75em 0.75em;
      }
      :where(${INPUT})[data-clear-shown] { background-position: right 0.25em center; }
      :where(${INPUT})[data-clear-shown]:dir(rtl) { background-position: left 0.25em center; }
      :where(${TEXTAREA})[data-clear-shown] { background-position: right 0.25em top 0.25em; }
      :where(${TEXTAREA})[data-clear-shown]:dir(rtl) { background-position: left 0.25em top 0.25em; }
      :where(${DROPDOWN})[data-clear-shown] { background-position: right 1.5em center; }
      :where(${DROPDOWN})[data-clear-shown]:dir(rtl) { background-position: left 1.5em center; }
      :where(${INPUT}, ${TEXTAREA}, ${DROPDOWN})[data-clear-hover] { cursor: default; background-image: ${strongCross}; }
      :where(${INPUT})::-webkit-search-cancel-button { display: none; }
      :where(ul[data-clear-files]) { list-style: none; margin: 0.25em 0; padding: 0; font-size: smaller; }
      :where(ul[data-clear-files] > li) { width: fit-content; }
      :where(ul[data-clear-files] > li[data-active]) { outline: auto; }
      :where(ul[data-clear-files] button) {
        border: 0; padding: 0 0.25em; background: none; color: #767676; font: inherit; cursor: default;
      }
    }`;
  (document.head || document.documentElement).append(style);

  const refresh = (el) => {
    if (!isControl(el)) return;
    // A drop-down select has a slot only when it has a clear button; a list box has none the polyfill can draw.
    if (isSelect(el)) el.toggleAttribute('data-clear-slot', applies(el) && !isListBox(el));
    el.toggleAttribute('data-clear-shown', shown(el));
    if (!shown(el)) el.removeAttribute('data-clear-hover');
    if (isFile(el) || lists.has(el)) drawTheFileList(el);
    remember(el);
  };
  const refreshAll = (root) => {
    if (isControl(root)) refresh(root);
    else if (root instanceof HTMLOptionElement || root instanceof HTMLOptGroupElement) refresh(root.closest('select'));
    for (const el of root.querySelectorAll?.('[clearable], [data-clear-shown], [data-clear-slot]') ?? []) refresh(el);
  };

  // §3 Whether a pointer event is over the slot. For an input it is the padding at the inline-end edge of the box.
  // For a textarea it is the top of that padding, and for a drop-down select the half of it away from the arrow.
  const overSlot = (el, event) => {
    if (isSelect(el) && isListBox(el)) return false;
    const box = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const rtl = cs.direction === 'rtl';
    const border = parseFloat(rtl ? cs.borderLeftWidth : cs.borderRightWidth) || 0;
    const padding = parseFloat(rtl ? cs.paddingLeft : cs.paddingRight) || 0;
    const em = parseFloat(cs.fontSize) || 16;
    let bottom = box.bottom;
    if (isTextArea(el)) bottom = box.top + (parseFloat(cs.borderTopWidth) || 0) + 1.5 * em;
    if (event.clientY < box.top || event.clientY > bottom) return false;
    const near = isSelect(el) ? padding / 2 : 0;    // the arrow's half
    const far = padding;
    const fromEnd = rtl ? event.clientX - (box.left + border) : (box.right - border) - event.clientX;
    return fromEnd >= near && fromEnd <= far;
  };
  const buttonUnder = (event) => {
    const el = event.target;
    return isControl(el) && shown(el) && overSlot(el, event) ? el : null;
  };

  // §2.1 Clear the control.
  const nativeValue = new Map([HTMLInputElement, HTMLTextAreaElement].map((type) =>
    [type, Object.getOwnPropertyDescriptor(type.prototype, 'value')]));
  // Some browsers' InputEvent constructor drops an input type it doesn't produce itself, so the type is set on the event.
  // `files`, for a file control's beforeinput, are the files about to be removed, in the event's dataTransfer.
  const transfer = (files) => {
    const data = new DataTransfer();
    for (const file of files) data.items.add(file);
    return data;
  };
  const inputEvent = (type, cancelable, files = null) => {
    const dataTransfer = files ? transfer(files) : null;
    const event = new InputEvent(type, { bubbles: true, cancelable, composed: true, inputType: 'deleteContent', data: null, dataTransfer });
    if (event.inputType !== 'deleteContent') Object.defineProperty(event, 'inputType', { value: 'deleteContent' });
    if (dataTransfer && !event.dataTransfer) Object.defineProperty(event, 'dataTransfer', { value: dataTransfer });
    return event;
  };
  const clearTheControl = (el) => {
    if (!shown(el)) return;
    const before = inputEvent('beforeinput', true, isFile(el) ? el.files : null);
    if (!el.dispatchEvent(before) || !shown(el)) return;
    active.delete(el);
    if (isSelect(el)) {
      const empty = emptyOption(el);
      for (const option of el.options) option.selected = false;
      if (empty) empty.selected = true;
    } else {
      nativeValue.get(isInput(el) ? HTMLInputElement : HTMLTextAreaElement).set.call(el, '');
    }
    refresh(el);
    el.focus();
    el.dispatchEvent(inputEvent('input', false));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // §2.3 Several files. A file control can't show a list inside its box, so the list is a <ul> placed after it, with
  // a real button for each file. The active file is the one the arrow keys have reached.
  const lists = new WeakMap();
  const owners = new WeakMap();
  const active = new WeakMap();
  const nativeFiles = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'files');
  const hasFileList = (el) => isFile(el) && el.multiple && applies(el);

  // §2.3.1 Adding files. The browser has already replaced the list by the time the polyfill hears of a pick, so the
  // polyfill remembers the list it last saw, and puts those files back in front of the new ones.
  const remembered = new WeakMap();
  const nothingAdded = new WeakSet();
  const sameFile = (a, b) => a === b || (a.name === b.name && a.size === b.size && a.lastModified === b.lastModified);
  const remember = (el) => (isFile(el) ? remembered.set(el, [...el.files]) : remembered.delete(el));
  const addThePickedFiles = (event) => {
    const el = event.target;
    if (event.type === 'change' && nothingAdded.delete(el)) {
      event.stopImmediatePropagation();
      return;
    }
    const before = remembered.get(el) ?? [];
    if (!hasFileList(el) || before.length === 0) return;
    const picked = [...el.files];
    if (picked.length === before.length && picked.every((file, index) => file === before[index])) return; // not a pick
    const added = picked.filter((file) => !before.some((old) => sameFile(old, file)));
    nativeFiles.set.call(el, transfer([...before, ...added]).files);
    // A pick that added nothing fires nothing.
    if (added.length === 0) {
      event.stopImmediatePropagation();
      if (event.type === 'input') nothingAdded.add(el);
    }
  };
  for (const type of ['input', 'change']) document.addEventListener(type, addThePickedFiles, true);
  const drawTheFileList = (el) => {
    let list = lists.get(el);
    if (!el.isConnected || !hasFileList(el) || el.files.length === 0) {
      list?.remove();
      lists.delete(el);
      active.delete(el);
      return;
    }
    if (!list) {
      list = document.createElement('ul');
      list.setAttribute('data-clear-files', '');
      lists.set(el, list);
      owners.set(list, el);
    }
    if (el.nextSibling !== list) el.after(list);
    if (active.get(el) >= el.files.length) active.delete(el);
    list.replaceChildren(...[...el.files].map((file, index) => {
      const item = document.createElement('li');
      item.toggleAttribute('data-active', active.get(el) === index);
      const name = document.createElement('span');
      name.textContent = file.name;
      item.append(name);
      if (shown(el)) {
        const button = document.createElement('button');
        button.type = 'button';
        button.tabIndex = -1;
        button.textContent = '✕';
        button.setAttribute('aria-label', `Remove ${file.name}`);
        button.dataset.clearFile = index;
        item.append(' ', button);
      }
      return item;
    }));
  };
  const removeAFile = (el, index) => {
    const file = el.files[index];
    if (!shown(el) || !file) return false;
    if (!el.dispatchEvent(inputEvent('beforeinput', true, [file])) || ![...el.files ?? []].includes(file)) return false;
    nativeFiles.set.call(el, transfer([...el.files].filter((other) => other !== file)).files);
    refresh(el);
    el.focus();
    el.dispatchEvent(inputEvent('input', false));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  };
  window.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest?.('[data-clear-file]');
    const el = button && owners.get(button.closest('[data-clear-files]'));
    if (el) removeAFile(el, Number(button.dataset.clearFile));
  });
  document.addEventListener('focusout', (event) => {
    if (active.has(event.target)) {
      active.delete(event.target);
      drawTheFileList(event.target);
    }
  });

  // A press on the button must not move the text cursor or open a picker, and the click clears, unless a listener of
  // the page cancels it. So the place of the click is read before the page's listeners run, and the clear comes after.
  document.addEventListener('mousedown', (event) => {
    if (event.button === 0 && buttonUnder(event)) event.preventDefault();
  }, true);
  const clears = new WeakMap();
  window.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    // A click made by script, or by a label, has no position and is not a click on the button.
    if (!event.isTrusted && event.detail === 0 && event.clientX === 0 && event.clientY === 0) return;
    const el = buttonUnder(event);
    if (!el) return;
    // The browser's own action, such as opening a picker, never happens. From here on the event says only whether the
    // page canceled it.
    event.preventDefault();
    let canceled = false;
    Object.defineProperties(event, {
      preventDefault: { value: () => { canceled = true; } },
      defaultPrevented: { get: () => canceled },
      returnValue: { get: () => !canceled, set: (value) => { if (!value) canceled = true; } },
    });
    let done = false;
    const clear = () => {
      if (!done && !canceled) clearTheControl(el);
      done = true;
    };
    clears.set(event, clear);
    setTimeout(clear);    // for an event whose propagation the page stops
  }, true);
  window.addEventListener('click', (event) => clears.get(event)?.());
  document.addEventListener('pointermove', (event) => {
    const el = event.target;
    if (isControl(el) && el.hasAttribute('data-clear-shown')) {
      el.toggleAttribute('data-clear-hover', overSlot(el, event));
    }
  }, true);

  // §2.1 Delete and Backspace clear a file control or a select, which have no editing keys of their own.
  document.addEventListener('keydown', (event) => {
    const el = event.target;
    if (!(isFile(el) || isSelect(el)) || !shown(el)) return;
    if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
    // §2.3 The arrow keys move the active file through a file list, and the keys then remove that file.
    if (hasFileList(el) && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const at = active.get(el);
      if (event.key === 'ArrowDown') active.set(el, at === undefined ? 0 : Math.min(at + 1, el.files.length - 1));
      else if (at === 0) active.delete(el);
      else if (at !== undefined) active.set(el, at - 1);
      drawTheFileList(el);
      return;
    }
    if (event.key !== 'Delete' && event.key !== 'Backspace') return;
    event.preventDefault();
    if (hasFileList(el) && active.has(el)) {
      const at = active.get(el);
      if (removeAFile(el, at)) {
        if (el.files.length === 0) active.delete(el);
        else active.set(el, Math.min(at, el.files.length - 1));
        drawTheFileList(el);
      }
      return;
    }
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
  const watched = [
    [HTMLInputElement, ['value', 'valueAsNumber', 'valueAsDate', 'files']],
    [HTMLTextAreaElement, ['value']],
    [HTMLSelectElement, ['value', 'selectedIndex']],
  ];
  for (const [{ prototype }, names] of watched) {
    for (const name of names) {
      const descriptor = Object.getOwnPropertyDescriptor(prototype, name);
      if (!descriptor?.set) continue;
      Object.defineProperty(prototype, name, {
        ...descriptor,
        set(value) {
          descriptor.set.call(this, value);
          active.delete(this);
          if (this.hasAttribute('clearable')) refresh(this);
        },
      });
    }
  }
  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'attributes') refreshAll(record.target);
      else {
        for (const node of record.addedNodes) refreshAll(node);
        for (const node of record.removedNodes) {
          if (lists.has(node)) drawTheFileList(node);
          for (const el of node.querySelectorAll?.('input[type=file i][clearable]') ?? []) drawTheFileList(el);
        }
        if (record.target.closest?.('select')) refresh(record.target.closest('select'));
      }
    }
  }).observe(document, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['clearable', 'type', 'readonly', 'disabled', 'value', 'multiple', 'size', 'selected'],
  });
  const start = () => refreshAll(document);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
