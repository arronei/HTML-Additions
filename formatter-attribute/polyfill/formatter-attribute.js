/**
 * Polyfill for the HTML `formatter` attribute, as defined in ../spec/index.bs ("The Formatter Attribute").
 *
 * Load it once, anywhere in the page:  <script src="formatter-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't observe what a browser engine can, the code approximates; those spots are
 * marked `TODO:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('formatter' in HTMLInputElement.prototype) return; // Native support.

  // §2.3 Custom elements: a form-associated custom element is formattable when its class has a true static
  // `formattable` property. Its submission value is private to the browser, so setFormValue() is wrapped to keep a copy.
  const internalsOwner = new WeakMap(); // ElementInternals -> its element
  const submissionValue = new WeakMap(); // element -> string, File, [[name, value], …], or null
  const attachInternals = HTMLElement.prototype.attachInternals;
  HTMLElement.prototype.attachInternals = function () {
    const internals = attachInternals.call(this);
    internalsOwner.set(internals, this);
    if (!submissionValue.has(this)) submissionValue.set(this, null);
    return internals;
  };
  const setFormValue = ElementInternals.prototype.setFormValue;
  ElementInternals.prototype.setFormValue = function (value, ...rest) {
    const result = setFormValue.call(this, value, ...rest);
    const owner = internalsOwner.get(this);
    if (owner) submissionValue.set(owner, value instanceof FormData ? [...value] : value ?? null);
    return result;
  };
  const isCustom = (el) => Boolean(el.constructor.formAssociated) && el.localName.includes('-');

  // The static `formattable` property is read once, when the element is defined, as formAssociated is.
  const formattableClasses = new WeakSet();
  const define = CustomElementRegistry.prototype.define;
  CustomElementRegistry.prototype.define = function (name, constructor, ...rest) {
    const formattable = Boolean(constructor?.formAssociated) && Boolean(constructor.formattable);
    const result = define.call(this, name, constructor, ...rest);
    if (formattable) formattableClasses.add(constructor);
    return result;
  };

  // §2.1 Formattable elements
  const FORMATTABLE_TYPES = new Set(['text', 'search', 'tel', 'url', 'email', 'password', 'date', 'month', 'week',
    'time', 'datetime-local', 'number', 'range', 'color', 'hidden']);
  const isFormattable = (el) => (el instanceof HTMLInputElement && FORMATTABLE_TYPES.has(el.type)) ||
    el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement || (isCustom(el) && formattableClasses.has(el.constructor));

  // §2.2.2 Parsing. A template is a list of strings (literal text) and placeholders ({ transformations }).
  const stripAsciiWhitespace = (string) => string.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, '');
  const MAX_PAD_LENGTH = 2 ** 24; // The polyfill's own limit: the spec lets a user agent refuse a length it can't support.

  function parsePlaceholder(identifier) {
    const parts = identifier.split(':');
    if (parts[0] !== 'value') return null;
    const transformations = [];
    for (const part of parts.slice(1)) {
      if (part === 'upper' || part === 'lower' || part === 'trim') {
        transformations.push({ name: part });
      } else if (part.startsWith('pad(') && part.endsWith(')')) {
        const args = part.slice(4, -1).split(',').map(stripAsciiWhitespace);
        if (args.length > 2 || !/^[0-9]+$/.test(args[0])) return null;
        const fill = args.length === 2 ? args[1] : '0';
        if ([...fill].length !== 1 || Number(args[0]) > MAX_PAD_LENGTH) return null;
        transformations.push({ name: 'pad', length: Number(args[0]), fill });
      } else {
        return null;
      }
    }
    return { transformations };
  }

  // Returns { tokens, unknown }: unknown lists the text of each unknown placeholder, for the console warning.
  function parseFormatterTemplate(input) {
    const tokens = [];
    const unknown = [];
    const codePoints = [...input];
    let literal = '';
    for (let position = 0; position < codePoints.length;) {
      const c = codePoints[position];
      if ((c === '{' || c === '}') && codePoints[position + 1] === c) {
        literal += c;
        position += 2;
        continue;
      }
      if (c === '{') {
        let end = position + 1;
        while (end < codePoints.length && codePoints[end] !== '{' && codePoints[end] !== '}') end++;
        const identifier = codePoints.slice(position + 1, end).join('');
        if (identifier && codePoints[end] === '}') {
          if (literal) tokens.push(literal);
          literal = '';
          const placeholder = parsePlaceholder(identifier);
          if (placeholder) tokens.push(placeholder);
          else unknown.push(`{${identifier}}`); // An unknown placeholder is replaced with nothing.
          position = end + 1;
          continue;
        }
      }
      literal += c; // Includes an unmatched brace, which is kept as literal text.
      position++;
    }
    if (literal) tokens.push(literal);
    return { tokens, unknown };
  }

  // §2.2.3 Formatting
  function applyTransformation(transformation, value) {
    switch (transformation.name) {
      case 'upper': return value.toUpperCase();
      case 'lower': return value.toLowerCase();
      case 'trim': return stripAsciiWhitespace(value);
      default: { // pad
        const missing = transformation.length - [...value].length;
        return missing > 0 ? transformation.fill.repeat(missing) + value : value;
      }
    }
  }

  const warnedFor = new WeakMap(); // element -> the attribute value its unknown placeholders were last reported for

  function formatValue(element, value) {
    const template = element.getAttribute('formatter');
    if (!template || value === '') return value;
    const { tokens, unknown } = parseFormatterTemplate(template);
    if (unknown.length && warnedFor.get(element) !== template) {
      warnedFor.set(element, template);
      for (const text of unknown) {
        console.warn(`formatter: unknown placeholder "${text}". It was replaced with nothing.`, element);
      }
    }
    return tokens.map((token) => (typeof token === 'string' ? token
      : token.transformations.reduce((result, transformation) => applyTransformation(transformation, result), value))).join('');
  }

  // §2.4 The IDL attributes
  for (const Interface of [HTMLInputElement, HTMLSelectElement, HTMLTextAreaElement]) {
    const brandCheck = (object) => {
      if (!(object instanceof Interface)) throw new TypeError('Illegal invocation');
    };
    Object.defineProperty(Interface.prototype, 'formatter', {
      configurable: true,
      enumerable: true,
      get() { brandCheck(this); return this.getAttribute('formatter') ?? ''; },
      set(value) { brandCheck(this); this.setAttribute('formatter', value); },
    });
    Object.defineProperty(Interface.prototype, 'formattedValue', {
      configurable: true,
      enumerable: true,
      // TODO: a textarea with wrap="hard" submits its value with the line breaks the browser added; script can't see those.
      get() { brandCheck(this); return isFormattable(this) ? formatValue(this, this.value) : ''; },
    });
  }

  // §3.1 Form submission: rewrite the entry list in the formdata event, which FormData() and submission both fire.
  let lastSubmitter = null;
  document.addEventListener('submit', (event) => { lastSubmitter = event.submitter; }, true);

  // Chrome submits controls inside a <datalist>, although HTML says to skip them; count entries the way this browser does.
  const SUBMITS_DATALIST = new FormData(Object.assign(document.createElement('form'),
    { innerHTML: '<datalist><input name="a"></datalist>' })).has('a');

  // The entries "construct the entry list" makes for a control, as [name, control] pairs, so entries can be matched to
  // controls. The control is null where the entry is never formatted. Returns null when the entries can't be known.
  function entriesOf(field) {
    const name = field.getAttribute('name');
    const disabled = field.matches(':disabled') || (!SUBMITS_DATALIST && field.closest('datalist'));
    if (isCustom(field)) {
      if (!submissionValue.has(field)) return null; // Its internals were attached before this script loaded.
      const value = submissionValue.get(field);
      if (disabled || value === null) return [];
      if (Array.isArray(value)) return value.map(([entryName]) => [entryName, null]);
      return name ? [[name, typeof value === 'string' ? field : null]] : [];
    }
    if (!name || disabled) return [];
    const repeat = (count, owner = field) => Array.from({ length: count }, () => [name, owner]);
    if (field instanceof HTMLSelectElement) return repeat([...field.selectedOptions].filter((o) => !o.matches(':disabled')).length);
    if (field instanceof HTMLTextAreaElement) return repeat(1);
    if (field instanceof HTMLButtonElement) return repeat(field === lastSubmitter ? 1 : 0, null);
    if (field instanceof HTMLInputElement) {
      switch (field.type) {
        case 'checkbox': case 'radio': return repeat(field.checked ? 1 : 0, null);
        case 'file': return repeat(Math.max(1, field.files.length), null);
        case 'submit': return repeat(field === lastSubmitter ? 1 : 0, null);
        case 'image': case 'button': case 'reset': return []; // An image button's entries use other names.
        // A hidden input named _charset_ with no value attribute submits the encoding's name, which is never formatted.
        case 'hidden': return repeat(1, name.toLowerCase() === '_charset_' && !field.hasAttribute('value') ? null : field);
        default: return repeat(1);
      }
    }
    return []; // <fieldset>, <output>, and <object> contribute nothing.
  }

  document.addEventListener('formdata', (event) => {
    const fields = [...event.target.elements];
    queueMicrotask(() => { lastSubmitter = null; });
    if (!fields.some((field) => field.hasAttribute('formatter') && isFormattable(field))) return;

    const owners = new Map(); // name -> the control behind each entry with that name, in order
    for (const field of fields) {
      const made = entriesOf(field);
      if (!made) return console.warn('formatter polyfill: a custom element that attached its internals before the polyfill loaded prevents formatting.');
      for (const [name, owner] of made) {
        if (!owners.has(name)) owners.set(name, []);
        owners.get(name).push(owner);
      }
    }

    const entries = [...event.formData];
    const seen = new Map();
    const result = entries.map(([name, value]) => {
      const index = seen.get(name) ?? 0;
      seen.set(name, index + 1);
      const field = owners.get(name)?.[index];
      return [name, field && isFormattable(field) && typeof value === 'string' ? formatValue(field, value) : value];
    });
    if (result.every(([, value], i) => value === entries[i][1])) return;

    for (const name of new Set(entries.map(([name]) => name))) event.formData.delete(name);
    for (const [name, value] of result) event.formData.append(name, value);
  }, true); // Capture, so the form's own formdata listeners see the formatted values.
})();
