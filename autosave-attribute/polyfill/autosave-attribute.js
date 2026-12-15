/**
 * Polyfill for the HTML `autosave` attribute, as defined in ../spec/index.bs ("The Autosave Attribute").
 *
 * Load it once, before the forms it saves:  <script src="autosave-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Drafts are kept in localStorage. Where script can't do what a browser engine can, the code approximates;
 * those spots are marked `TODO: arronei:` and listed in README.md.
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
    const page = new URL(document.URL);
    page.search = '';
    page.hash = '';
    const index = [...document.querySelectorAll('form[autosave=""]')].indexOf(form);
    return PREFIX + JSON.stringify(['', page.href, index]);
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

  // TODO: arronei: the spec uses the dirty flags, which script can't read; a control that differs from its default
  // stands in. A control the user changed and changed back isn't saved, which restores the same thing.
  function isChanged(control) {
    if (isCheckable(control)) return control.checked !== control.defaultChecked;
    if (control instanceof HTMLSelectElement) return [...control.options].some((option) => option.selected !== option.defaultSelected);
    return control.value !== control.defaultValue;
  }

  function savedValue(control) {
    if (isCheckable(control)) return control.checked;
    if (control instanceof HTMLSelectElement) return [...control.selectedOptions].map((option) => option.value);
    return control.value;
  }

  // §2.5 Save a draft. Saved at once on each input and change event, so nothing is pending at unload.
  // TODO: arronei: the spec also saves changes made by script; without an event, the polyfill doesn't see them.
  function saveDraft(form) {
    const key = autosaveKeyOfForm(form);
    if (!key) return;
    const entries = saveableControls(form).filter(({ control }) => isChanged(control))
      .map(({ control, name, index }) => [name, index, savedValue(control)]);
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
    const key = autosaveKeyOfForm(form);
    const draft = key && JSON.parse(storage().getItem(key));
    if (!draft) return;
    if (Date.now() - draft.savedTime > DRAFT_LIFETIME) return storage().removeItem(key);
    if (!form.dispatchEvent(new Event('restore', { bubbles: true, cancelable: true }))) return;

    const controls = saveableControls(form);
    const restored = [];
    for (const [name, index, value] of draft.entries) {
      const control = controls.find((c) => c.name === name && c.index === index)?.control;
      if (control && applySavedValue(control, value)) restored.push(control);
    }
    for (const control of restored) {
      // TODO: arronei: the spec also sets user validity, so :user-invalid matches; script can't.
      control.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      control.dispatchEvent(new Event('change', { bubbles: true }));
    }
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
      if (!options.some((option) => value.includes(option.value))) return false;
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

  // Saving: the user changed a saveable control. Capture, so a page that stops the event doesn't stop the save.
  for (const type of ['input', 'change']) {
    document.addEventListener(type, (event) => {
      const form = event.target.form;
      if (form?.hasAttribute('autosave') && isSaveableControl(event.target, form)) saveDraft(form);
    }, true);
  }

  // §3.3 Reset clears the draft, unless the reset event is canceled. Window's bubble phase runs after the page's
  // own listeners on the form and the document.
  window.addEventListener('reset', (event) => {
    if (!event.defaultPrevented && event.target instanceof HTMLFormElement) clearDraft(event.target);
  });

  // §3.4 Submission clears the draft.
  // TODO: arronei: the spec waits for the response and keeps the draft after an error; script can't see the
  // response to a navigation, so the polyfill clears the draft when the form is submitted.
  window.addEventListener('submit', (event) => {
    if (!event.defaultPrevented && event.target instanceof HTMLFormElement) clearDraft(event.target);
  });
  const submit = HTMLFormElement.prototype.submit; // form.submit() fires no submit event.
  HTMLFormElement.prototype.submit = function () {
    clearDraft(this);
    return submit.call(this);
  };

  // §3.1 and §3.2 When to restore: every form at the end of parsing, and forms inserted after that.
  // TODO: arronei: the spec restores an inserted form during insertion; a MutationObserver runs a microtask later.
  const restoreAll = (root) => {
    if (root instanceof HTMLFormElement && root.hasAttribute('autosave')) restoreDraft(root);
    for (const form of root.querySelectorAll?.('form[autosave]') ?? []) restoreDraft(form);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => restoreAll(document), { once: true });
  } else {
    restoreAll(document);
  }
  new MutationObserver((records) => {
    if (document.readyState === 'loading') return;
    for (const record of records) {
      for (const node of record.addedNodes) if (node.isConnected) restoreAll(node);
    }
  }).observe(document, { childList: true, subtree: true });
})();
