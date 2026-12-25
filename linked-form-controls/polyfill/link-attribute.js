/**
 * Polyfill for the HTML `link` attribute, as defined in ../spec/index.bs ("Linked Form Controls").
 *
 * Load it once, anywhere in the page:  <script src="link-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't observe what a browser engine can, the code approximates; those spots are
 * marked `TODO:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('link' in HTMLInputElement.prototype) return; // Native support.

  // §2.1 Linkable elements
  const TEXT_TYPES = new Set(['text', 'search', 'tel', 'password']);
  const isTextControl = (el) => el instanceof HTMLInputElement && TEXT_TYPES.has(el.type);
  const isLinkable = (el) => isTextControl(el) || (el instanceof HTMLSelectElement && !el.multiple);

  // §2.3 The IDL attribute
  for (const proto of [HTMLInputElement.prototype, HTMLSelectElement.prototype]) {
    Object.defineProperty(proto, 'link', {
      configurable: true,
      enumerable: true,
      get() { return this.getAttribute('link') ?? ''; },
      set(value) { this.setAttribute('link', value); },
    });
  }

  // §2.4 Link groups: the same link value, in the same tree, with the same form owner, in tree order.
  // TODO: arronei: scans every [link] element in the tree on each call; cache per event if forms get very large.
  // A collector with a `linked` attribute makes its collected controls one group (The Collector Element, "Linked
  // collectors"). The collector polyfill, when loaded, says which controls those are.
  function collectorGroup(element) {
    const collector = element.parentElement?.closest('collector');
    if (!collector?.hasAttribute('linked')) return null;
    const collected = window.collectorPolyfill?.collectedControls(collector) ?? [];
    return collected.includes(element) ? collected.filter(isLinkable) : null;
  }

  function linkGroup(element) {
    const collected = collectorGroup(element);
    if (collected) return collected;
    const name = element.getAttribute('link');
    if (!name) return [element];
    const root = element.getRootNode();
    const candidates = [...(root instanceof Element ? [root] : []), ...root.querySelectorAll?.('[link]') ?? []];
    return candidates.filter((candidate) =>
      isLinkable(candidate) && candidate.getAttribute('link') === name && candidate.form === element.form);
  }

  function nextLinkedControl(element) {
    const group = linkGroup(element);
    return group[group.indexOf(element) + 1] ?? null;
  }

  function previousLinkedControl(element) {
    const group = linkGroup(element);
    return group[group.indexOf(element) - 1] ?? null;
  }

  const isLinkedControl = (el) => isLinkable(el) && linkGroup(el).length > 1;
  const isLinkedTextControl = (el) => isTextControl(el) && isLinkedControl(el);

  // TODO: arronei: approximates "focusable" with :disabled, inert, and checkVisibility().
  const isAvailable = (el) =>
    !el.matches(':disabled') &&
    !(isTextControl(el) && el.readOnly) &&
    !el.closest('[inert]') &&
    el.checkVisibility?.({ visibilityProperty: true, checkVisibilityCSS: true }) !== false;

  function findAvailable(element, step) {
    let current = step(element);
    while (current && !isAvailable(current)) current = step(current);
    return current;
  }
  const nextAvailableLinkedControl = (el) => findAvailable(el, nextLinkedControl);
  const previousAvailableLinkedControl = (el) => findAvailable(el, previousLinkedControl);

  const isFocused = (el) => el.getRootNode().activeElement === el;

  function focusWithSelection(control, start, end = start) {
    control.focus();
    if (isFocused(control) && isTextControl(control)) control.setSelectionRange(start, end);
  }

  // §3.1 Advancing focus
  // TODO: arronei: stands in for the user setting in spec §6. <html data-link-auto-advance="off"> turns it off.
  const autoAdvanceIsOff = () => document.documentElement.dataset.linkAutoAdvance === 'off';

  function advanceFocus(control) {
    if (autoAdvanceIsOff()) return;
    const next = nextAvailableLinkedControl(control);
    if (next) focusWithSelection(next, 0, isTextControl(next) ? next.value.length : 0);
  }

  function checkForAutomaticAdvance(control) {
    const max = control.maxLength; // -1 means no maximum allowed value length
    const end = control.value.length;
    if (!isFocused(control) || max < 0 || end < max) return;
    if (control.selectionStart !== end || control.selectionEnd !== end) return;
    advanceFocus(control);
  }

  // §3.2 Distributing text
  const isLeadingSurrogate = (unit) => unit >= 0xd800 && unit <= 0xdbff;
  const isTrailingSurrogate = (unit) => unit >= 0xdc00 && unit <= 0xdfff;

  function distributeText(control, text, start, end, moveFocus = true, inputType = 'insertText') {
    const max = control.maxLength;
    if (max < 0) return false;
    const before = control.value.slice(0, start);
    const after = control.value.slice(end);
    if (before.length + text.length + after.length <= max) return false;

    let target = control;
    let prefix = before;
    let suffix = after;
    let remaining = text;
    let lastTarget = control;
    let caret = before.length;
    const changed = [];

    for (;;) {
      const limit = target.maxLength;
      const room = Math.max(0, limit < 0 ? remaining.length : limit - prefix.length);
      let piece = remaining.slice(0, room);
      if (piece && remaining.length > piece.length && isLeadingSurrogate(piece.charCodeAt(piece.length - 1))) {
        piece = piece.slice(0, -1);
      }
      remaining = remaining.slice(piece.length);

      const excess = limit < 0 ? 0 : Math.max(0, prefix.length + piece.length + suffix.length - limit);
      let kept = suffix.slice(Math.min(excess, suffix.length));
      if (kept && isTrailingSurrogate(kept.charCodeAt(0))) kept = kept.slice(1);

      const newValue = prefix + piece + kept;
      if (newValue !== target.value) {
        target.value = newValue;
        changed.push(target);
      }
      lastTarget = target;
      caret = prefix.length + piece.length;

      if (!remaining) break;
      const next = nextAvailableLinkedControl(target);
      if (!next || !isTextControl(next) || (next.type === 'password') !== (target.type === 'password')) break;
      target = next;
      prefix = '';
      suffix = next.value;
    }

    if (moveFocus) {
      if (lastTarget !== control) lastTarget.focus();
      if (isFocused(lastTarget)) lastTarget.setSelectionRange(caret, caret);
    }
    // TODO: arronei: the spec queues these as tasks; dispatching synchronously keeps the same order.
    for (const changedControl of changed) {
      changedControl.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, inputType }));
      if (!moveFocus || (changedControl !== control && changedControl !== lastTarget)) {
        changedControl.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    return true;
  }

  // §3.3 Moving between linked text controls
  function deleteBackward(control) {
    // The browser's own command keeps grapheme clusters, undo, and beforeinput/input native.
    if (document.execCommand('delete')) return;
    // TODO: arronei: fallback removes one code point, without beforeinput or undo.
    const value = control.value;
    const pair = value.length > 1 && isTrailingSurrogate(value.charCodeAt(value.length - 1)) &&
      isLeadingSurrogate(value.charCodeAt(value.length - 2));
    control.value = value.slice(0, pair ? -2 : -1);
    control.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, inputType: 'deleteContentBackward' }));
  }

  // User actions. Bubble-phase listeners run after the page's own, so a canceled event is respected.
  const INSERTIONS = new Set(['insertText', 'insertFromPaste', 'insertFromDrop', 'insertReplacementText', 'insertFromYank']);

  // §3.2 A numeric link group: every linked text control in it has inputmode="numeric". Text pasted or dropped
  // into one keeps only its digits.
  const isNumericGroup = (control) => {
    const texts = linkGroup(control).filter(isTextControl);
    return texts.length > 0 && texts.every((el) => (el.getAttribute('inputmode') ?? '').toLowerCase() === 'numeric');
  };
  const FILTERED = new Set(['insertFromPaste', 'insertFromDrop']);

  document.addEventListener('beforeinput', (event) => {
    const control = event.composedPath()[0];
    if (event.defaultPrevented || event.isComposing || !INSERTIONS.has(event.inputType)) return;
    if (!isLinkedTextControl(control)) return;
    const raw = (event.data ?? event.dataTransfer?.getData('text/plain') ?? '').replace(/[\r\n]+/g, '');
    const text = FILTERED.has(event.inputType) && isNumericGroup(control) ? raw.replace(/\P{Nd}/gu, '') : raw;
    if (text !== raw && !text) { event.preventDefault(); return; } // Nothing left to insert.
    if (distributeText(control, text, control.selectionStart, control.selectionEnd, true, event.inputType)) {
      event.preventDefault();
    } else if (text !== raw) {
      // The digits fit in this control. Insert them in place of what was pasted; the browser's own command keeps undo.
      event.preventDefault();
      if (!document.execCommand('insertText', false, text)) control.setRangeText(text, control.selectionStart, control.selectionEnd, 'end');
    }
  });

  document.addEventListener('input', (event) => {
    const control = event.composedPath()[0];
    if (event.isComposing || !event.inputType?.startsWith('insert') || !isLinkedTextControl(control)) return;
    checkForAutomaticAdvance(control); // Synchronous, so the next keystroke already lands in the next control.
  });

  document.addEventListener('compositionend', (event) => {
    const control = event.composedPath()[0];
    if (isLinkedTextControl(control)) checkForAutomaticAdvance(control);
  });

  // §3.3 Deleting across controls. Backspace at the start of a control moves to the previous one and deletes there.
  // With the platform's word modifier (Control, or Option on Apple platforms) the caret is moved and the key is left
  // to the browser, which then deletes a word in the control that now has focus. Delete at the end of a control
  // removes the start of the next control's value and leaves focus and the caret where they are, as Delete does in
  // one field.
  const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  function deleteForwardIn(next, word) {
    const value = next.value;
    if (!value) return;
    // TODO: arronei: a word is approximated as leading white space and then a run of letters, digits, and
    // underscores, or one other character. A browser engine uses the platform's own word boundaries.
    const length = word ? /^\s*(?:[\p{L}\p{N}_]+|\S)?/u.exec(value)[0].length || 1
      : segmenter ? segmenter.segment(value)[Symbol.iterator]().next().value.segment.length : 1;
    const inputType = word ? 'deleteWordForward' : 'deleteContentForward';
    if (!next.dispatchEvent(new InputEvent('beforeinput', { bubbles: true, composed: true, cancelable: true, inputType }))) return;
    // TODO: arronei: setting the value from script isn't on the control's undo stack.
    next.value = value.slice(length);
    next.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, inputType }));
  }
  const APPLE = /Mac|iPhone|iPad/.test(navigator.platform);
  document.addEventListener('keydown', (event) => {
    const control = event.composedPath()[0];
    if (event.defaultPrevented || event.isComposing || event.metaKey || event.shiftKey) return;
    if (event.key !== 'Backspace' && event.key !== 'Delete') return;
    if (!isLinkedTextControl(control) || control.selectionStart !== control.selectionEnd) return;
    const word = APPLE ? event.altKey && !event.ctrlKey : event.ctrlKey && !event.altKey;
    if (!word && (event.altKey || event.ctrlKey)) return;
    if (event.key === 'Backspace') {
      if (control.selectionStart !== 0 || !word) return; // The plain key is handled below.
      const previous = previousAvailableLinkedControl(control);
      if (isTextControl(previous)) focusWithSelection(previous, previous.value.length);
    } else if (control.selectionEnd === control.value.length) {
      const next = nextAvailableLinkedControl(control);
      if (!isTextControl(next)) return;
      event.preventDefault();
      deleteForwardIn(next, word);
    }
  });

  document.addEventListener('keydown', (event) => {
    const control = event.composedPath()[0];
    if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!isLinkedTextControl(control) || control.selectionStart !== control.selectionEnd) return;

    const atStart = control.selectionStart === 0;
    const atEnd = control.selectionEnd === control.value.length;
    const rtl = getComputedStyle(control).direction === 'rtl';

    if (event.key === 'Backspace' && atStart) {
      const previous = previousAvailableLinkedControl(control);
      if (!previous) return;
      event.preventDefault();
      if (!isTextControl(previous)) return previous.focus();
      focusWithSelection(previous, previous.value.length);
      if (isFocused(previous)) deleteBackward(previous);
    } else if (event.key === (rtl ? 'ArrowRight' : 'ArrowLeft') && atStart) {
      const previous = previousAvailableLinkedControl(control);
      if (!isTextControl(previous)) return;
      event.preventDefault();
      focusWithSelection(previous, previous.value.length);
    } else if (event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') && atEnd) {
      const next = nextAvailableLinkedControl(control);
      if (!isTextControl(next)) return;
      event.preventDefault();
      focusWithSelection(next, 0);
    }
  });

  // §3.1 for <select>: advance only when an option is picked from the drop-down box.
  // TODO: arronei: a native picker isn't observable from script, so a change right after a navigation or
  // type-ahead key counts as "not picked"; a change after a pointer press, Enter, or Space counts as picked.
  const changedByKeyboard = new WeakSet();
  document.addEventListener('keydown', (event) => {
    const select = event.composedPath()[0];
    if (!(select instanceof HTMLSelectElement)) return;
    if (event.key === 'Enter' || event.key === ' ') changedByKeyboard.delete(select);
    else if (!event.altKey && (/^(Arrow|Page|Home$|End$)/.test(event.key) || event.key.length === 1)) changedByKeyboard.add(select);
  }, true);
  document.addEventListener('pointerdown', (event) => {
    const select = event.composedPath()[0].closest?.('select');
    if (select) changedByKeyboard.delete(select);
  }, true);
  document.addEventListener('change', (event) => {
    const select = event.composedPath()[0];
    if (!(select instanceof HTMLSelectElement) || select.size > 1 || changedByKeyboard.has(select)) return;
    if (isLinkedControl(select) && isFocused(select)) advanceFocus(select);
  });

  // §4 Form submission: rewrite the entry list in the formdata event, which FormData() and submission both fire.
  let lastSubmitter = null;
  document.addEventListener('submit', (event) => { lastSubmitter = event.submitter; }, true);

  const enabledSelectedOptions = (select) => [...select.selectedOptions].filter((option) => !option.matches(':disabled'));

  function joinedGroup(control) {
    if (collectorGroup(control)) return [control]; // The collector decides what is submitted.
    return linkGroup(control).filter((member) =>
      member.getAttribute('name') === control.getAttribute('name') && member.form && member.form === control.form &&
      !member.matches(':disabled') && !member.closest('datalist'));
  }

  function joinedValue(group) {
    return group.map((member) => member instanceof HTMLSelectElement
      ? enabledSelectedOptions(member).map((option) => option.value).join('')
      : member.value).join('');
  }

  // Chrome submits controls inside a <datalist>, although HTML says to skip them; count entries the way this browser does.
  const SUBMITS_DATALIST = new FormData(Object.assign(document.createElement('form'),
    { innerHTML: '<datalist><input name="a"></datalist>' })).has('a');

  // How many entries "construct the entry list" makes for a control, so entries can be matched to controls.
  function entryCount(field) {
    if (field.constructor.formAssociated) return NaN; // A custom element's entry count is unknowable.
    if (!field.getAttribute('name') || field.matches(':disabled') || (!SUBMITS_DATALIST && field.closest('datalist'))) return 0;
    if (field instanceof HTMLSelectElement) return enabledSelectedOptions(field).length;
    if (field instanceof HTMLTextAreaElement) return 1;
    if (field instanceof HTMLButtonElement) return field === lastSubmitter ? 1 : 0;
    if (field instanceof HTMLInputElement) {
      switch (field.type) {
        case 'checkbox': case 'radio': return field.checked ? 1 : 0;
        case 'file': return Math.max(1, field.files.length);
        case 'submit': return field === lastSubmitter ? 1 : 0;
        case 'button': case 'reset': return 0;
        default: return 1;
      }
    }
    return 0; // <fieldset>, <output>, and <object> contribute nothing.
  }

  document.addEventListener('formdata', (event) => {
    const owners = new Map(); // name -> [the control behind each entry with that name, whether it's a dirname entry]
    const own = (name, field, dir) => owners.set(name, [...owners.get(name) ?? [], [field, dir]]);
    for (const field of event.target.elements) {
      const count = entryCount(field);
      if (Number.isNaN(count)) return console.warn('link polyfill: form-associated custom elements prevent joining.');
      for (let i = 0; i < count; i++) own(field.getAttribute('name'), field, false);
      if (count && (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) && field.hasAttribute('dirname')) own(field.getAttribute('dirname'), field, true);
    }

    const entries = [...event.formData];
    const seen = new Map();
    const done = new Set();
    const result = [];
    let joined = false;
    for (const [name, value] of entries) {
      const index = seen.get(name) ?? 0;
      seen.set(name, index + 1);
      const [field, dir] = owners.get(name)?.[index] ?? [];
      const group = field && isLinkedControl(field) ? joinedGroup(field) : [];
      if (group.length < 2 || (dir && field === group[0])) {
        result.push([name, value]);
        continue;
      }
      joined = true;
      if (dir) continue; // Only the group's first member submits a dirname entry.
      // The joined entry goes where the group's first member would have put its entry.
      if (done.has(group[0]) || (field !== group[0] && entryCount(group[0]) > 0)) continue;
      done.add(group[0]);
      result.push([name, joinedValue(group)]);
    }
    lastSubmitter = null;
    if (!joined) return;

    for (const name of new Set(entries.map(([name]) => name))) event.formData.delete(name);
    for (const [name, value] of result) event.formData.append(name, value);
  }, true); // Capture, so the form's own formdata listeners see the joined values.
})();
