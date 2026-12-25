/**
 * Polyfill for `enctype="application/json"`, as defined in ../spec/index.bs ("JSON Form Submission").
 *
 * Load it once, anywhere in the page:  <script src="json-enctype.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * A script can't make a navigation with a JSON body, so the polyfill sends the request with fetch() and writes the
 * response into the target window. README.md lists this and the other differences.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  const JSON_TYPE = 'application/json';
  const probe = document.createElement('form');
  probe.enctype = JSON_TYPE;
  if (probe.enctype === JSON_TYPE) return; // Native support.

  // §3 The IDL attributes: the new keyword for the enctype attributes, which are limited to known values.
  for (const [proto, prop, attr] of [[HTMLFormElement.prototype, 'enctype', 'enctype'],
    [HTMLFormElement.prototype, 'encoding', 'enctype'], [HTMLButtonElement.prototype, 'formEnctype', 'formenctype'],
    [HTMLInputElement.prototype, 'formEnctype', 'formenctype']]) {
    const { get, set } = Object.getOwnPropertyDescriptor(proto, prop);
    Object.defineProperty(proto, prop, {
      configurable: true,
      enumerable: true,
      get() { return this.getAttribute(attr)?.toLowerCase() === JSON_TYPE ? JSON_TYPE : get.call(this); },
      set,
    });
  }

  // §4.2 The form submission algorithm's |json| flag: the JSON state is used with POST only.
  function jsonFlag(form, submitter) {
    const attribute = (name) => (submitter?.hasAttribute(`form${name}`)
      ? submitter.getAttribute(`form${name}`) : form.getAttribute(name)) ?? '';
    return attribute('enctype').toLowerCase() === JSON_TYPE && attribute('method').toLowerCase() === 'post';
  }

  // §4.3 Other origins: JSON is only sent over HTTP(S) to the origin of the form's document.
  function sameOriginAction(form, submitter) {
    let url;
    try {
      url = new URL(submitter?.hasAttribute('formaction') ? submitter.formAction : form.action);
    } catch {
      return false;
    }
    return (url.protocol === 'http:' || url.protocol === 'https:') &&
      url.origin === (form.ownerDocument.defaultView ?? self).origin;
  }

  function failTheJSONSubmission(form, why) {
    console.warn(`json-enctype polyfill: the form was not submitted, because ${why}.`, form);
  }

  // Chrome submits controls inside a <datalist>, although HTML says to skip them; skip them the way this browser does.
  const SUBMITS_DATALIST = new FormData(Object.assign(document.createElement('form'),
    { innerHTML: '<datalist><input name="a"></datalist>' })).has('a');
  const skipped = (field) => !field.getAttribute('name') || field.matches(':disabled') ||
    (!SUBMITS_DATALIST && Boolean(field.closest('datalist')));
  const isUncheckedEntry = (field) => field instanceof HTMLInputElement && field.type === 'checkbox' &&
    !field.checked && !field.hasAttribute('value');

  // §4.1 Construct the entry list, with |json| set. An unchecked checkbox with no value attribute makes an empty entry:
  // a hidden input placed after it for a moment gives that entry its place in tree order.
  function constructTheEntryList(form, submitter) {
    const standIns = [...form.elements].filter((field) => isUncheckedEntry(field) && !skipped(field)).map((field) => {
      const hidden = Object.assign(document.createElement('input'), { type: 'hidden', name: field.name });
      if (field.hasAttribute('form')) hidden.setAttribute('form', field.getAttribute('form'));
      field.after(hidden);
      return hidden;
    });
    try {
      return [...(submitter ? new FormData(form, submitter) : new FormData(form))];
    } finally {
      for (const hidden of standIns) hidden.remove();
    }
  }

  // How many entries a control makes, so entries can be matched to controls by name and order.
  // TODO: arronei: dirname and image button entries aren't counted; they only matter if another control shares their name.
  function entryCount(field, submitter) {
    if (field.constructor.formAssociated) return NaN; // A custom element's entry count is unknowable.
    if (skipped(field)) return 0;
    if (field instanceof HTMLSelectElement) return [...field.selectedOptions].filter((o) => !o.matches(':disabled')).length;
    if (field instanceof HTMLTextAreaElement) return 1;
    if (field instanceof HTMLButtonElement) return field === submitter ? 1 : 0;
    if (!(field instanceof HTMLInputElement)) return 0; // <fieldset>, <output>, and <object> make none.
    switch (field.type) {
      case 'checkbox': return field.checked || isUncheckedEntry(field) ? 1 : 0;
      case 'radio': return field.checked ? 1 : 0;
      case 'file': return Math.max(1, field.files.length);
      case 'submit': return field === submitter ? 1 : 0;
      case 'image': case 'button': case 'reset': return 0;
      default: return 1;
    }
  }

  // §2.2 The JSON value that construct the entry list gives an entry, worked out from the control behind it. A value
  // that a formatter or a formdata listener changed no longer matches the control, so it stays a string.
  function jsonValueOf(field, value) {
    if (!(field instanceof HTMLInputElement) || typeof value !== 'string') return value;
    if (field.type === 'checkbox' && !field.checked && value === '' && !field.hasAttribute('value')) return false;
    if (field.type === 'checkbox' && field.checked && value === 'on' && !field.hasAttribute('value')) return true;
    if ((field.type === 'number' || field.type === 'range') && value === field.value) return value === '' ? null : parseFloat(value);
    return value;
  }

  function jsonValues(form, submitter, entries) {
    const owners = new Map(); // name -> the control behind each entry with that name, in order
    for (const field of form.elements) {
      const count = entryCount(field, submitter);
      if (Number.isNaN(count)) {
        console.warn('json-enctype polyfill: form-associated custom elements make every value a string.');
        return entries.map(([, value]) => value);
      }
      if (!owners.has(field.name)) owners.set(field.name, []);
      for (let i = 0; i < count; i++) owners.get(field.name).push(field);
    }
    const seen = new Map();
    return entries.map(([name, value]) => {
      const index = seen.get(name) ?? 0;
      seen.set(name, index + 1);
      const field = owners.get(name)?.[index];
      return field ? jsonValueOf(field, value) : value;
    });
  }

  // §2.4 Parse a JSON path. Returns a list of {key, append}, where key is a string or an index, or null for failure.
  // An index is a BigInt, since it can be any size.
  function parseAJSONPath(name) {
    const first = /^[^[]+/.exec(name)?.[0];
    if (!first) return null;
    const steps = [{ key: first, append: false }];
    let rest = name.slice(first.length);
    while (rest) {
      if (rest === '[]') {
        steps.at(-1).append = true;
        return steps;
      }
      const match = /^\[([^\]]+)\]/.exec(rest); // A key runs up to the first "]", so it can hold a "[".
      if (!match) return null;
      steps.push({ key: /^[0-9]+$/.test(match[1]) ? BigInt(match[1]) : match[1], append: false });
      rest = rest.slice(match[0].length);
    }
    return steps;
  }

  // §2.5 The application/json encoding algorithm. Objects are Maps, so keys keep their order even when they look
  // like numbers. A list keeps only the items that were set, by index, so an index that nothing set (the spec's
  // "empty") takes no room until the body is written, where it becomes null.
  class List {
    items = new Map(); // index (BigInt) -> value
    size = 0n; // One more than the largest index.
    constructor(...values) { for (const value of values) this.append(value); }
    set(index, value) {
      this.items.set(index, value);
      if (index >= this.size) this.size = index + 1n;
    }
    append(value) { this.set(this.size, value); }
    // The items that were set, in the order of their indexes, as [index, value] pairs.
    get entries() { return [...this.items].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)); }
  }
  const missing = (value) => value === undefined;
  const itemAt = (container, key) => (container instanceof Map ? container.get(String(key)) : container.items.get(key));
  const asMap = (list) => new Map(list.entries.map(([index, item]) => [String(index), item]));

  function store(container, key, value) {
    if (container instanceof Map) container.set(String(key), value);
    else container.set(key, value);
  }

  function setAJSONValue(result, path, value, isFile) {
    let container = result;
    for (let i = 0; i < path.length - 1; i++) {
      const { key } = path[i];
      const wantList = typeof path[i + 1].key === 'bigint';
      let child = itemAt(container, key);
      if (missing(child)) child = wantList ? new List() : new Map();
      else if (child instanceof List && !wantList) child = asMap(child);
      else if (!(child instanceof List) && !(child instanceof Map)) child = new Map([['', child]]);
      store(container, key, child);
      container = child;
    }
    let { key, append } = path.at(-1);
    let existing = itemAt(container, key);
    // A value for a key that already holds an object goes under the object's empty key.
    if (existing instanceof Map && !isFile) {
      [container, key, append] = [existing, '', false];
      existing = itemAt(container, key);
    }
    if (missing(existing)) store(container, key, append ? new List(value) : value);
    else if (existing instanceof List) existing.append(value);
    else store(container, key, new List(existing, value));
  }

  // A file's JSON value: its type, its name, and its bytes in base64.
  const fileObject = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Map([['type', file.type], ['name', file.name],
      ['body', reader.result.slice(reader.result.indexOf(',') + 1)]]));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

  // §2.6 The size of the body. A gap in a list is written as null. The spec lets an implementation refuse a body
  // that is too large for it; this one refuses to write more than a million nulls for gaps.
  const MOST_GAP_ITEMS = 1_000_000n;
  class BodyTooLarge extends Error {}

  function serialize(value, budget = { gaps: MOST_GAP_ITEMS }) {
    if (value instanceof Map) return `{${[...value].map(([key, item]) => `${JSON.stringify(key)}:${serialize(item, budget)}`).join(',')}}`;
    if (value instanceof List) {
      budget.gaps -= value.size - BigInt(value.items.size);
      if (budget.gaps < 0n) throw new BodyTooLarge();
      const items = new Array(Number(value.size)).fill('null');
      for (const [index, item] of value.entries) items[Number(index)] = serialize(item, budget);
      return `[${items.join(',')}]`;
    }
    return JSON.stringify(value) ?? 'null';
  }

  async function applicationJSONEncodingAlgorithm(entries, values) {
    const result = new Map();
    for (let i = 0; i < entries.length; i++) {
      const [name] = entries[i];
      const isFile = values[i] instanceof File;
      const value = isFile ? await fileObject(values[i]) : values[i];
      setAJSONValue(result, parseAJSONPath(name) ?? [{ key: name, append: false }], value, isFile);
    }
    return serialize(result);
  }

  // The window that the form's target names. Opened before any await, so a new window isn't blocked as a popup.
  function targetWindow(form, submitter) {
    const name = submitter?.hasAttribute('formtarget') ? submitter.getAttribute('formtarget')
      : form.getAttribute('target') ?? form.ownerDocument.querySelector('base[target]')?.getAttribute('target') ?? '';
    switch (name.toLowerCase()) {
      case '': case '_self': return window;
      case '_parent': return parent;
      case '_top': return top;
      case '_blank': return open();
      default: return open('', name);
    }
  }

  // §4.2 Submit as entity body, for the JSON state. The navigation is approximated with fetch(): mode "same-origin"
  // makes a redirect to another origin a network error, as §4.4 asks.
  async function submitAsJSON(form, submitter) {
    if (!form.isConnected) return; // The form cannot navigate.
    if (!sameOriginAction(form, submitter)) return failTheJSONSubmission(form, 'JSON is only sent to the page\'s own origin');
    const target = targetWindow(form, submitter);
    const entries = constructTheEntryList(form, submitter);
    let body;
    try {
      body = await applicationJSONEncodingAlgorithm(entries, jsonValues(form, submitter, entries));
    } catch (error) {
      if (!(error instanceof BodyTooLarge)) throw error;
      return failTheJSONSubmission(form, 'an array index asks for a body that is too large');
    }
    const action = submitter?.hasAttribute('formaction') ? submitter.formAction : form.action;
    try {
      const response = await fetch(action, {
        method: 'POST', headers: { 'Content-Type': JSON_TYPE }, body, mode: 'same-origin', credentials: 'same-origin',
      });
      const text = await response.text();
      const html = /html/i.test(response.headers.get('content-type') ?? '') ? text
        : `<pre>${text.replace(/[&<]/g, (c) => (c === '&' ? '&amp;' : '&lt;'))}</pre>`;
      target.document.open();
      target.document.write(html);
      target.document.close();
    } catch (error) {
      console.error('json-enctype polyfill: the submission failed.', error);
    }
  }

  // Run after the page's own submit listeners, and only if none of them canceled the submission.
  window.addEventListener('submit', (event) => {
    if (event.defaultPrevented || !jsonFlag(event.target, event.submitter)) return;
    event.preventDefault();
    submitAsJSON(event.target, event.submitter);
  });

  const nativeSubmit = HTMLFormElement.prototype.submit;
  HTMLFormElement.prototype.submit = function submit() {
    if (jsonFlag(this, null)) submitAsJSON(this, null);
    else nativeSubmit.call(this);
  };
})();
