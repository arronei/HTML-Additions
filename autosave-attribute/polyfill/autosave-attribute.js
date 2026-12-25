/**
 * Polyfill for the HTML `autosave` attribute, as defined in ../spec/index.bs ("The Autosave Attribute").
 *
 * Load it once, before the forms it saves:  <script src="autosave-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Drafts are kept in localStorage. Where script can't do what a browser engine can, the code approximates;
 * those spots are marked `TODO: arronei:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('autosave' in HTMLFormElement.prototype) return; // Native support.

  const PREFIX = 'autosave-attribute:';
  const DRAFT_LIFETIME = 7 * 24 * 60 * 60 * 1000; // A week, as the spec suggests.

  // §2.2 Autosave keys, as a localStorage key. localStorage is already per origin and partitioned.
  function autosaveKeyOfForm(form) {
    const value = form.getAttribute('autosave');
    if (value === null || !storage()) return null;
    if (value !== '') return PREFIX + JSON.stringify([value, null, null]);
    if (!form.isConnected) return null; // It has no place in the page's order.
    const page = new URL(document.URL);
    page.search = '';
    page.hash = '';
    const index = shadowIncluding(document, 'form[autosave=""]').indexOf(form);
    return PREFIX + JSON.stringify(['', page.href, index]);
  }

  // The shadow root of an element. Script can't see a closed one, so attachShadow() below notes those it makes.
  // TODO: arronei: a closed shadow root written in markup, with shadowrootmode="closed", can't be found.
  const closedRoots = new WeakMap();
  const shadowRootOf = (element) => element.shadowRoot ?? closedRoots.get(element) ?? null;

  // The elements that match a selector in a tree and the shadow trees in it, in shadow-including tree order.
  function shadowIncluding(root, selector, found = []) {
    if (root instanceof Element) {
      if (root.matches(selector)) found.push(root);
      const shadow = shadowRootOf(root);
      if (shadow) shadowIncluding(shadow, selector, found);
    }
    for (const child of root.children ?? []) shadowIncluding(child, selector, found);
    return found;
  }

  // §2.4 The draft store: localStorage, which throws in opaque origins such as sandboxed iframes.
  function storage() {
    try {
      return window.localStorage;
    } catch {
      return null;
    }
  }

  // §2.3 Saveable controls
  const SAVEABLE_TYPES = new Set(['text', 'search', 'tel', 'url', 'email', 'date', 'month', 'week', 'time',
    'datetime-local', 'number', 'range', 'color', 'checkbox', 'radio']);
  const isCheckable = (control) => control instanceof HTMLInputElement && (control.type === 'checkbox' || control.type === 'radio');

  // HTML's autofill field name, reduced to what this needs: the last token, or the form's "off".
  function autofillFieldName(control) {
    const tokens = (control.getAttribute('autocomplete') ?? '').trim().toLowerCase().split(/\s+/)
      .filter((token) => token && token !== 'webauthn');
    if (tokens.length) return tokens.at(-1) === 'on' ? 'on' : tokens.at(-1);
    return control.form?.getAttribute('autocomplete')?.trim().toLowerCase() === 'off' ? 'off' : 'on';
  }

  function isSaveableControl(control, form) {
    if (control.form !== form || !control.getAttribute('name')) return false;
    if (!(control instanceof HTMLTextAreaElement || control instanceof HTMLSelectElement ||
      (control instanceof HTMLInputElement && SAVEABLE_TYPES.has(control.type)))) return false;
    const field = autofillFieldName(control);
    return !['off', 'current-password', 'new-password', 'one-time-code'].includes(field) && !field.startsWith('cc-');
  }

  // Saveable controls with their index among the saveable controls of the same name.
  function saveableControls(form) {
    const counts = new Map();
    return [...form.elements].filter((control) => isSaveableControl(control, form)).map((control) => {
      const index = counts.get(control.name) ?? 0;
      counts.set(control.name, index + 1);
      return { control, name: control.name, index };
    });
  }

  // TODO: arronei: the spec uses the dirty flags, which script can't read; a control that differs from a fresh copy of
  // its own markup stands in. A control the user changed and changed back isn't saved, which restores the same thing.
  // The copy is parsed in a template, so it has the state the page gave it: a range's default value, a select's
  // first option, and so on.
  function isChanged(control) {
    const template = document.createElement('template');
    template.innerHTML = control.outerHTML;
    const fresh = template.content.firstElementChild;
    return !fresh || JSON.stringify(savedValue(fresh)) !== JSON.stringify(savedValue(control));
  }

  function savedValue(control) {
    if (isCheckable(control)) return control.checked;
    if (control instanceof HTMLSelectElement) return [...control.selectedOptions].map((option) => option.value);
    return control.value;
  }

  // The page value: what the page gave the control, before the user changed anything. Saved with each entry, so a
  // draft isn't restored over a value the server has changed since (§2.6.1).
  function pageValue(control) {
    if (isCheckable(control)) return control.hasAttribute('checked');
    if (control instanceof HTMLSelectElement) return [...control.options].filter((o) => o.hasAttribute('selected')).map((o) => o.value);
    if (control instanceof HTMLTextAreaElement) return control.textContent;
    return control.getAttribute('value') ?? '';
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // §2.6.2 Values from session history: Chromium puts them back in a task between DOMContentLoaded and pageshow,
  // after the draft was restored, and fires no event. The spec has it do so before, so that the draft wins. Script
  // can't move it, so on going back the polyfill notes the value of each control that a draft had an entry for, and
  // of each one the user edits until then, and puts it back at pageshow.
  // TODO: arronei: a value that the page's script sets on such a control in between, without an event, is lost too:
  // script can't tell it from session history's.
  const keepOverHistory = new Map();
  let shown = document.readyState === 'complete';
  const mayRefill = () => !shown &&
    performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
  const undoHistory = () => { for (const [control, value] of keepOverHistory) applySavedValue(control, value); };
  window.addEventListener('pageshow', () => {
    shown = true;
    undoHistory();
    keepOverHistory.clear();
  }, { once: true });

  // §2.4 Each form's waiting entries: the entries of the draft it restored that no control has taken yet.
  const waitingEntries = new WeakMap();

  // §2.5 Save a draft. Saved at once on each input and change event, so nothing is pending at unload.
  // TODO: arronei: the spec also saves changes made by script; without an event, the polyfill doesn't see them.
  let draftsRestored = false; // The document's drafts restored flag.
  const pendingForms = new WeakSet(); // Changed while the page was loading, and not saved yet.
  const restoringForms = new WeakSet(); // The restoring flag.
  function saveDraft(form) {
    if (restoringForms.has(form)) {
      pendingForms.add(form); // Its restore event is firing; restoreAll() saves it afterward.
      return;
    }
    const key = autosaveKeyOfForm(form);
    if (!key) {
      if (form.hasAttribute('autosave')) pendingForms.add(form); // Saved once the form is back in the page.
      return;
    }
    if (!restoredForms.has(form) && (!form.isConnected || !draftsRestored) && storage().getItem(key) !== null) {
      pendingForms.add(form); // The draft is still to be restored; saving now would replace it.
      return;
    }
    pendingForms.delete(form);
    restoredForms.add(form); // From here on the draft is this form's own.
    const controls = saveableControls(form);
    const entries = controls.filter(({ control }) => isChanged(control))
      .map(({ control, name, index }) => [name, index, savedValue(control), pageValue(control)]);
    // Entries still waiting for a control are kept, so a form that script is still building doesn't lose them.
    for (const entry of waitingEntries.get(form) ?? []) {
      if (!controls.some((c) => c.name === entry[0] && c.index === entry[1])) entries.push(entry);
    }
    try {
      if (entries.length) storage().setItem(key, JSON.stringify({ savedTime: Date.now(), entries }));
      else storage().removeItem(key);
    } catch {
      storage().removeItem(key); // Over the quota: the spec lets the user agent drop the draft.
    }
  }

  // §2.6 Restore a draft
  const restoredForms = new WeakSet(); // The restored flag.

  function restoreDraft(form) {
    if (restoredForms.has(form)) return;
    restoredForms.add(form);
    // Events in a form that is taken out of the page don't reach the document's listeners below.
    for (const type of ['input', 'change']) {
      form.addEventListener(type, (event) => {
        if (!form.isConnected && form.hasAttribute('autosave') && isSaveableControl(event.target, form)) saveDraft(form);
      }, true);
    }
    const key = autosaveKeyOfForm(form);
    const draft = key && JSON.parse(storage().getItem(key));
    if (!draft) return;
    if (Date.now() - draft.savedTime > DRAFT_LIFETIME) return storage().removeItem(key);
    restoringForms.add(form);
    const restore = form.dispatchEvent(new Event('restore', { bubbles: true, cancelable: true }));
    restoringForms.delete(form);
    if (!restore) return;

    waitingEntries.set(form, [...draft.entries]);
    restoreWaitingEntries(form);
  }

  function restoreWaitingEntries(form) {
    const controls = saveableControls(form);
    const restored = [];
    const stillWaiting = [];
    for (const entry of waitingEntries.get(form) ?? []) {
      const [name, index, value, savedPageValue] = entry;
      const control = controls.find((c) => c.name === name && c.index === index)?.control;
      if (!control) {
        stillWaiting.push(entry);
        continue;
      }
      if (isChanged(control)) { // The user, or the page's script, got there first.
        if (mayRefill()) keepOverHistory.set(control, savedValue(control));
        continue;
      }
      // A radio button that the user, or a script, checked stays checked.
      if (value === true && control.type === 'radio' && radioGroup(control).some((r) => r.checked && isChanged(r))) continue;
      // A draft saved by an earlier version of the polyfill has no page value; restore it as before.
      if (entry.length > 3 && !same(savedPageValue, pageValue(control))) continue; // §2.6.1: the server's value changed.
      if (applySavedValue(control, value)) restored.push(control);
      if (mayRefill()) keepOverHistory.set(control, savedValue(control));
    }
    waitingEntries.set(form, stillWaiting);
    for (const control of restored) {
      // TODO: arronei: the spec also sets user validity, so :user-invalid matches; script can't.
      control.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      control.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  // The other radio buttons in a control's group; a control with a form owner shares it with its group.
  const radioGroup = (control) => [...control.form.elements]
    .filter((other) => other !== control && other.type === 'radio' && other.name === control.name);

  // §2.6.3 Controls that join the form later take their values in a task of their own, after the script that added
  // them is done.
  const queued = new WeakSet();
  function queueRestoreOfWaitingEntries(form) {
    if (!waitingEntries.get(form)?.length || queued.has(form)) return;
    queued.add(form);
    setTimeout(() => {
      queued.delete(form);
      restoreWaitingEntries(form);
    });
  }

  // The steps inside the loop of "restore a draft". Returns whether the control changed.
  function applySavedValue(control, value) {
    if (isCheckable(control)) {
      if (typeof value !== 'boolean' || value === control.checked) return false;
      control.checked = value;
      return true;
    }
    if (control instanceof HTMLSelectElement) {
      if (!Array.isArray(value)) return false;
      const options = [...control.options];
      if (!options.some((option) => value.includes(option.value)) && !(control.multiple && !value.length)) return false;
      if (control.multiple) {
        let changed = false;
        for (const option of options) {
          const selected = value.includes(option.value);
          changed ||= option.selected !== selected;
          option.selected = selected;
        }
        return changed;
      }
      const option = options.find((o) => value.includes(o.value));
      if (option.selected) return false;
      option.selected = true;
      return true;
    }
    if (typeof value !== 'string' || value === control.value) return false;
    control.value = value;
    return true;
  }

  // §2.7 Clear a draft
  function clearDraft(form) {
    pendingForms.delete(form);
    waitingEntries.delete(form);
    const key = autosaveKeyOfForm(form);
    if (key) storage().removeItem(key);
  }

  // §2.8 The IDL attribute and method
  Object.defineProperty(HTMLFormElement.prototype, 'autosave', {
    configurable: true,
    enumerable: true,
    get() { return this.getAttribute('autosave') ?? ''; },
    set(value) { this.setAttribute('autosave', value); },
  });
  Object.defineProperty(HTMLFormElement.prototype, 'clearDraft', {
    configurable: true,
    writable: true,
    value: function clearDraftMethod() { clearDraft(this); },
  });

  // TODO: arronei: only the onrestore IDL attribute; the onrestore="…" content attribute isn't compiled.
  for (const target of [HTMLElement.prototype, Document.prototype, window]) {
    const handlers = new WeakMap();
    Object.defineProperty(target, 'onrestore', {
      configurable: true,
      enumerable: true,
      get() { return handlers.get(this)?.handler ?? null; },
      set(handler) {
        const old = handlers.get(this);
        if (old) this.removeEventListener('restore', old.listener);
        handlers.delete(this);
        if (typeof handler !== 'function') return;
        const listener = (event) => { if (handler.call(this, event) === false) event.preventDefault(); };
        handlers.set(this, { handler, listener });
        this.addEventListener('restore', listener);
      },
    });
  }

  // Saving: the user changed a saveable control. Capture, so a page that stops the event doesn't stop the save.
  // On the document and on each shadow root: an event from a shadow tree is hidden from, or retargeted for, the page.
  function listenForChanges(root) {
    for (const type of ['input', 'change']) root.addEventListener(type, noteChange, true);
  }
  function noteChange(event) {
    const [target] = event.composedPath(); // In a shadow tree that isn't watched yet, event.target is its host.
    const form = target.form;
    if (!form?.hasAttribute('autosave') || !isSaveableControl(target, form)) return;
    if (mayRefill()) {
      for (const control of target.type === 'radio' ? [target, ...radioGroup(target)] : [target]) {
        keepOverHistory.set(control, savedValue(control));
      }
      undoHistory(); // Session history may have replaced the others already; don't save its values.
    }
    saveDraft(form);
  }
  listenForChanges(document);

  // §3.3 Reset clears the draft, unless the reset event is canceled. Window's bubble phase runs after the page's
  // own listeners on the form and the document. The event doesn't leave a shadow tree, so it is heard at its root.
  const onReset = (event) => {
    if (event.defaultPrevented || !(event.target instanceof HTMLFormElement)) return;
    clearDraft(event.target);
    for (const control of event.target.elements) keepOverHistory.delete(control);
  };
  window.addEventListener('reset', onReset);

  // §3.4 Submission clears the draft.
  // TODO: arronei: the spec waits for the response and keeps the draft after an error; script can't see the
  // response to a navigation, so the polyfill clears the draft when the form is submitted.
  const onSubmit = (event) => {
    if (!event.defaultPrevented && event.target instanceof HTMLFormElement) clearDraft(event.target);
  };
  window.addEventListener('submit', onSubmit);
  const submit = HTMLFormElement.prototype.submit; // form.submit() fires no submit event.
  HTMLFormElement.prototype.submit = function () {
    clearDraft(this);
    return submit.call(this);
  };

  // §3.1 and §3.2 When to restore: every form at the end of parsing, and forms inserted after that.
  // TODO: arronei: the spec restores an inserted form during insertion; a MutationObserver runs a microtask later.
  const restoreAll = (root) => {
    for (const host of shadowIncluding(root, '*')) if (shadowRootOf(host)) watch(shadowRootOf(host));
    for (const form of shadowIncluding(root, 'form[autosave]')) {
      restoreDraft(form);
      if (pendingForms.has(form)) saveDraft(form);
    }
  };
  // Listens to a shadow root and watches it for new nodes, once.
  const watched = new WeakSet();
  function watch(root) {
    if (watched.has(root)) return;
    watched.add(root);
    listenForChanges(root);
    // Added again as each event comes down to the form, so that they run after the component's own listeners here.
    for (const [type, listener] of [['reset', onReset], ['submit', onSubmit]]) {
      root.addEventListener(type, () => {
        root.removeEventListener(type, listener);
        root.addEventListener(type, listener);
      }, true);
    }
    observer.observe(root, OBSERVED);
  }
  const attachShadow = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function (init) {
    const root = attachShadow.call(this, init);
    if (root.mode === 'closed') closedRoots.set(this, root);
    watch(root);
    return root;
  };
  const restoreDocument = () => {
    if (draftsRestored) return;
    restoreAll(document);
    draftsRestored = true;
  };
  const CONTROLS = 'input, textarea, select';
  const OBSERVED = { childList: true, subtree: true, attributes: true, attributeFilter: ['name', 'form'] };
  const observer = new MutationObserver((records) => {
    if (document.readyState === 'loading') return;
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!node.isConnected) continue;
        restoreAll(node);
        // §2.6.3 A control that joined a form may have an entry waiting for it.
        for (const control of shadowIncluding(node, CONTROLS)) if (control.form) queueRestoreOfWaitingEntries(control.form);
      }
      // A control that gained a name, or another form owner, became a saveable control.
      if (record.type === 'attributes' && record.target.form) queueRestoreOfWaitingEntries(record.target.form);
    }
  });
  observer.observe(document, OBSERVED);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', restoreDocument, { once: true });
    // A page that is stopped while it loads fires no DOMContentLoaded. In a task, which doesn't run if the page was closed.
    document.addEventListener('readystatechange', () => { if (document.readyState === 'complete') setTimeout(restoreDocument); });
  } else {
    restoreDocument();
  }
})();
