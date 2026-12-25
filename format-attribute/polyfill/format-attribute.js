/**
 * Polyfill for the HTML `displayformat` attribute on <data> and <time>, as defined in ../spec/index.bs ("The Format
 * Attribute").
 *
 * Load it once, anywhere in the page:  <script src="format-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side. Where script can't do
 * what a browser engine can, the code approximates; those spots are marked `TODO: arronei:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('formattedValue' in HTMLDataElement.prototype) return; // Native support.

  const asciiLowercase = (s) => s.replace(/[A-Z]/g, (c) => c.toLowerCase());
  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
  const isFormatElement = (node) => node instanceof HTMLDataElement || node instanceof HTMLTimeElement;

  // §2.1 The content attribute
  const DATA_KEYWORDS = new Set(['number', 'percent', 'currency', 'unit', 'compact']);
  const DATE_FIELD_KEYWORDS = new Set(['date', 'time', 'datetime']);
  const STYLES = ['short', 'medium', 'long', 'full'];
  const DISPLAYS = {
    currency: ['symbol', 'narrow', 'code', 'name'],
    unit: ['short', 'long', 'narrow'],
    compact: ['short', 'long'],
    relative: ['long', 'short', 'narrow'],
    duration: ['long', 'short', 'narrow', 'digital'],
  };

  const accepts = (construct) => { try { construct(); return true; } catch { return false; } };
  const isUnitIdentifier = (unit) => accepts(() => new Intl.NumberFormat('en', { style: 'unit', unit }));
  const isTimeZone = (timeZone) => accepts(() => new Intl.DateTimeFormat('en', { timeZone }));

  function classifyFormatOption(token, keyword) {
    const lower = asciiLowercase(token);
    if (DATA_KEYWORDS.has(keyword) && lower === 'signed') return ['sign', lower];
    if (DISPLAYS[keyword]?.includes(lower)) return ['display', lower];
    if (keyword === 'currency' && /^[a-z]{3}$/i.test(token)) return ['currency', token.toUpperCase()];
    if (keyword === 'unit' && lower === 'convert') return ['convert', lower];
    if (keyword === 'unit' && isUnitIdentifier(lower)) return ['unit', lower];
    if (DATE_FIELD_KEYWORDS.has(keyword) && STYLES.includes(lower)) return ['style', lower];
    if (DATE_FIELD_KEYWORDS.has(keyword) && isTimeZone(token)) return ['zone', token];
    return [null, null];
  }

  function parseFormatAttribute(input) {
    const tokens = input.split(/[\t\n\f\r ]+/).filter(Boolean);
    if (!tokens.length) return null;
    const keyword = asciiLowercase(tokens[0]);
    const options = new Map();
    for (const token of tokens.slice(1)) {
      const [kind, option] = classifyFormatOption(token, keyword);
      if (kind && !options.has(kind)) options.set(kind, option);
    }
    return { keyword, options };
  }

  // §3.1 The formatting locale
  function formattingLocale(element) {
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
    // TODO: arronei: ignores xml:lang, <meta http-equiv="content-language">, and the Content-Language header.
    const tag = element.closest('[lang]')?.getAttribute('lang') ?? '';
    let locale;
    try {
      locale = new Intl.Locale(tag);
    } catch {
      return preferences[0] ?? new Intl.NumberFormat().resolvedOptions().locale;
    }
    if (locale.region) return locale.toString();
    const likely = locale.maximize();
    for (const preference of preferences) {
      let candidate;
      try { candidate = new Intl.Locale(preference); } catch { continue; }
      if (!candidate.region) continue;
      const candidateLikely = candidate.maximize();
      if (candidateLikely.language === likely.language && candidateLikely.script === likely.script) {
        return new Intl.Locale(locale, { region: candidate.region }).toString();
      }
    }
    return locale.toString();
  }

  // §2.4 Converting units. Each row: [metric unit, US unit, UK unit, metric units in one US unit].
  const CONVERSIONS = [
    ['kilometer', 'mile', 'mile', 1.609344],
    ['meter', 'foot', 'meter', 0.3048],
    ['centimeter', 'inch', 'centimeter', 2.54],
    ['kilogram', 'pound', 'kilogram', 0.45359237],
    ['gram', 'ounce', 'gram', 28.349523125],
    ['liter', 'gallon', 'liter', 3.785411784],
    ['kilometer-per-hour', 'mile-per-hour', 'mile-per-hour', 1.609344],
    ['celsius', 'fahrenheit', 'celsius', null],
  ];

  // TODO: arronei: script can't read a measurement system the reader set in the operating system, so this is
  // always the default for the region of the first preferred language.
  function readersMeasurementSystem() {
    let region;
    try { region = new Intl.Locale(navigator.languages?.[0] ?? navigator.language).maximize().region; } catch { /* metric */ }
    return ['US', 'LR', 'MM'].includes(region) ? 1 : region === 'GB' ? 2 : 0; // The column in CONVERSIONS.
  }

  function convertUnit(value, unit) {
    const row = CONVERSIONS.find((r) => r[0] === unit || r[1] === unit);
    if (!row) return null;
    const target = row[readersMeasurementSystem()];
    if (target === unit) return null;
    const toMetric = target === row[0];
    const x = Number(value);
    // TODO: arronei: converts as a double, not as an exact decimal.
    const number = row[3] === null ? (toMetric ? (x - 32) * 5 / 9 : x * 9 / 5 + 32) : toMetric ? x * row[3] : x / row[3];
    const written = value.replace(/[eE].*$/, '').replace(/\D/g, '').replace(/^0+/, '').length;
    return { value: number, unit: target, significant: Math.max(2, written) };
  }

  // §2.3 Numbers
  const FLOAT = /^-?(?:\d+(?:\.(\d+))?|\.(\d+))(?:[eE]([+-]?\d+))?$/; // A valid floating-point number.

  function formatNumber(element, keyword, options, locale) {
    const value = element.getAttribute('value');
    const match = value === null ? null : FLOAT.exec(value);
    if (!match) return '';
    const digits = clamp((match[1] ?? match[2] ?? '').length - Number(match[3] ?? 0), 0, 100);
    const intl = {};
    if (options.has('sign')) intl.signDisplay = 'exceptZero';
    const display = options.get('display');
    switch (keyword) {
      case 'number':
        intl.minimumFractionDigits = intl.maximumFractionDigits = digits;
        break;
      case 'percent':
        intl.style = 'percent';
        intl.minimumFractionDigits = intl.maximumFractionDigits = Math.max(0, digits - 2);
        break;
      case 'currency': {
        if (!options.has('currency')) return '';
        intl.style = 'currency';
        intl.currency = options.get('currency');
        if (display) intl.currencyDisplay = display === 'narrow' ? 'narrowSymbol' : display;
        const minor = new Intl.NumberFormat(locale, intl).resolvedOptions().maximumFractionDigits;
        intl.maximumFractionDigits = Math.max(minor, digits);
        break;
      }
      case 'unit':
        if (!options.has('unit')) return '';
        intl.style = 'unit';
        intl.unit = options.get('unit');
        if (display) intl.unitDisplay = display;
        intl.minimumFractionDigits = intl.maximumFractionDigits = digits;
        if (options.has('convert')) {
          const converted = convertUnit(value, intl.unit);
          if (converted) {
            delete intl.minimumFractionDigits;
            delete intl.maximumFractionDigits;
            intl.unit = converted.unit;
            intl.maximumSignificantDigits = converted.significant;
            return new Intl.NumberFormat(locale, intl).format(converted.value);
          }
        }
        break;
      case 'compact':
        intl.notation = 'compact';
        if (display) intl.compactDisplay = display;
        break;
      default:
        return '';
    }
    return new Intl.NumberFormat(locale, intl).format(value); // A string is formatted as an exact decimal.
  }

  // §2.5 Dates and times: the machine-readable equivalent of a <time> element's datetime value, per HTML.
  const DATE = String.raw`(\d{4,})-(\d\d)-(\d\d)`;
  const TIME = String.raw`(\d\d):(\d\d)(?::(\d\d)(?:\.(\d{1,3}))?)?`;
  const PATTERNS = [
    ['month', new RegExp(String.raw`^(\d{4,})-(\d\d)$`)],
    ['date', new RegExp(`^${DATE}$`)],
    ['yearless', /^(?:--)?(\d\d)-(\d\d)$/],
    ['time', new RegExp(`^${TIME}$`)],
    ['local', new RegExp(`^${DATE}[T ]${TIME}$`)],
    ['offset', /^(?:Z|[+-]\d\d:?\d\d)$/],
    ['global', new RegExp(`^${DATE}[T ]${TIME}(Z|([+-])(\\d\\d):?(\\d\\d))$`)],
    ['week', /^\d{4,}-W\d\d$/],
    ['year', /^(\d{4,})$/],
  ];
  const daysInMonth = (year, month) => new Date(Date.UTC(2000, month, 0)).getUTCDate() - (month === 2 && !isLeap(year) ? 1 : 0);
  const isLeap = (year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

  function parseDatetimeValue(input) {
    for (const [kind, pattern] of PATTERNS) {
      const m = pattern.exec(input);
      if (!m) continue;
      const n = m.map(Number);
      let v = { kind };
      if (kind === 'month') v = { kind, year: n[1], month: n[2] };
      if (kind === 'date' || kind === 'local' || kind === 'global') v = { kind, year: n[1], month: n[2], day: n[3] };
      if (kind === 'yearless') v = { kind, month: n[1], day: n[2] };
      if (kind === 'year') v = { kind, year: n[1] };
      const t = kind === 'time' ? 1 : kind === 'local' || kind === 'global' ? 4 : 0;
      if (t) Object.assign(v, { hour: n[t], minute: n[t + 1], second: n[t + 2] || 0, fraction: m[t + 3] ?? '' });
      if (kind === 'global') {
        if (n[10] > 23 || n[11] > 59) return null; // Time-zone offset hours and minutes.
        v.offset = m[8] === 'Z' ? 0 : (m[9] === '-' ? -1 : 1) * (n[10] * 60 + n[11]);
      }
      if (!isValidParse(v)) return null;
      return v;
    }
    return parseDuration(input);
  }

  function isValidParse(v) {
    if ('year' in v && v.year < 1) return false;
    if ('month' in v && (v.month < 1 || v.month > 12)) return false;
    if ('day' in v && (v.day < 1 || v.day > daysInMonth(v.year ?? 2000, v.month))) return false;
    if ('hour' in v && (v.hour > 23 || v.minute > 59 || v.second > 59)) return false;
    return true;
  }

  // A valid duration string: the ISO 8601 form (P1DT2H3M4.5S), or components such as "1h 30m".
  function parseDuration(input) {
    const iso = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)(?:\.(\d{1,3}))?S)?)?$/.exec(input);
    if (iso && input !== 'P' && !input.endsWith('T')) {
      const [, d = 0, h = 0, m = 0, s = 0, f = ''] = iso;
      return { kind: 'duration', ms: ((+d * 24 + +h) * 60 + +m) * 60000 + +s * 1000 + Math.round(Number(`0.${f || 0}`) * 1000) };
    }
    const SCALES = { w: 604800000, d: 86400000, h: 3600000, m: 60000, s: 1000 };
    const component = /\s*(\d+)(?:\.(\d{1,3}))?\s*([wdhms])\s*/giy;
    const seen = new Set();
    let ms = 0;
    let m;
    while ((m = component.exec(input))) {
      const scale = m[3].toLowerCase();
      if (seen.has(scale) || (m[2] && scale !== 's')) return null;
      seen.add(scale);
      ms += Number(m[1]) * SCALES[scale] + Math.round(Number(`0.${m[2] || 0}`) * 1000);
      if (component.lastIndex === input.length) return { kind: 'duration', ms };
    }
    return null;
  }

  // A Date for the fields as written, in UTC, with a leap year, January 1, and midnight for missing fields.
  function asWrittenInUTC(v) {
    const date = new Date(Date.UTC(2000, (v.month ?? 1) - 1, v.day ?? 1, v.hour ?? 0, v.minute ?? 0, v.second ?? 0,
      Math.round(Number(`0.${v.fraction || 0}`) * 1000)));
    if (v.year !== undefined) date.setUTCFullYear(v.year);
    return date;
  }
  const instantOf = (v) => new Date(asWrittenInUTC(v).getTime() - v.offset * 60000); // A global date and time.

  const DATE_KINDS = new Set(['year', 'month', 'date', 'yearless', 'local', 'global']);
  const TIME_KINDS = new Set(['time', 'local', 'global']);
  const FIELDS_BY_KIND = { year: ['year'], month: ['year', 'month'], yearless: ['month', 'day'] };
  const DATE_STYLE_ROWS = { // weekday, year, month, day
    short: [undefined, 'numeric', 'numeric', 'numeric'],
    medium: [undefined, 'numeric', 'short', 'numeric'],
    long: [undefined, 'numeric', 'long', 'numeric'],
    full: ['long', 'numeric', 'long', 'numeric'],
  };

  function formatDateFields(parsed, keyword, options, locale) {
    const style = options.get('style') ?? 'medium';
    let hasDate = DATE_KINDS.has(parsed.kind);
    let hasTime = TIME_KINDS.has(parsed.kind);
    if (keyword === 'date') hasTime = false;
    if (keyword === 'time') hasDate = false;
    if (!hasDate && !hasTime) return '';
    const intl = {};
    if (hasDate) {
      const fields = FIELDS_BY_KIND[parsed.kind] ?? ['weekday', 'year', 'month', 'day'];
      ['weekday', 'year', 'month', 'day'].forEach((field, i) => {
        if (DATE_STYLE_ROWS[style][i] && fields.includes(field)) intl[field] = DATE_STYLE_ROWS[style][i];
      });
    }
    if (hasTime) {
      intl.hour = 'numeric';
      intl.minute = '2-digit';
      if (parsed.second || Number(`0.${parsed.fraction || 0}`)) {
        intl.second = '2-digit';
        if (parsed.fraction) intl.fractionalSecondDigits = parsed.fraction.length;
      }
    }
    let instant;
    if (parsed.kind === 'global') {
      if (options.has('zone')) {
        intl.timeZone = options.get('zone');
        intl.timeZoneName = 'short';
      } // Otherwise the reader's time zone, Intl's default.
      instant = instantOf(parsed);
    } else {
      intl.timeZone = 'UTC';
      instant = asWrittenInUTC(parsed);
    }
    return new Intl.DateTimeFormat(locale, intl).format(instant);
  }

  // §2.6 Relative times
  function formatRelativeTime(parsed, options, locale) {
    const now = new Date(); // The reader's time zone is the local time of Date.
    let n;
    let unit;
    if (parsed.kind === 'global' || parsed.kind === 'local') {
      const instant = parsed.kind === 'global' ? instantOf(parsed) : asWrittenInReaderZone(parsed);
      const d = (instant - now) / 1000;
      const a = Math.abs(d);
      if (a < 86400) {
        [n, unit] = a < 60 ? [0, 'second'] : a < 3600 ? [d / 60, 'minute'] : [d / 3600, 'hour'];
      } else {
        // A day or more away: count calendar days to the date the moment falls on in the reader's zone.
        parsed = { kind: 'date', year: instant.getFullYear(), month: instant.getMonth() + 1, day: instant.getDate() };
      }
    }
    if (unit) {
      // Counted in hours, minutes, or seconds above.
    } else if (parsed.kind === 'date') {
      const today = asWrittenInUTC({ year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() });
      const d = Math.round((asWrittenInUTC(parsed) - today) / 86400000);
      const a = Math.abs(d);
      [n, unit] = a < 7 ? [d, 'day'] : a < 30 ? [d / 7, 'week'] : a < 365 ? [d / 30, 'month'] : [d / 365, 'year'];
    } else if (parsed.kind === 'month') {
      const m = (parsed.year - now.getFullYear()) * 12 + (parsed.month - 1 - now.getMonth());
      [n, unit] = Math.abs(m) < 12 ? [m, 'month'] : [m / 12, 'year'];
    } else if (parsed.kind === 'year') {
      [n, unit] = [parsed.year - now.getFullYear(), 'year'];
    } else {
      return '';
    }
    const intl = { numeric: 'auto' };
    if (options.has('display')) intl.style = options.get('display');
    return new Intl.RelativeTimeFormat(locale, intl).format(Math.trunc(n) || 0, unit);
  }

  // The moment a local date and time happens in the reader's time zone.
  function asWrittenInReaderZone(v) {
    const date = new Date(2000, v.month - 1, v.day, v.hour, v.minute, v.second, Math.round(Number(`0.${v.fraction || 0}`) * 1000));
    date.setFullYear(v.year);
    return date;
  }

  // §2.7 Durations
  function formatDuration(parsed, options, locale) {
    if (parsed.kind !== 'duration') return '';
    if (!Intl.DurationFormat) return ''; // TODO: arronei: browsers without Intl.DurationFormat show the fallback.
    let rest = parsed.ms;
    const record = {};
    for (const [unit, size] of [['days', 86400000], ['hours', 3600000], ['minutes', 60000], ['seconds', 1000], ['milliseconds', 1]]) {
      record[unit] = Math.floor(rest / size);
      rest -= record[unit] * size;
    }
    const intl = {};
    if (options.has('display')) intl.style = options.get('display');
    return new Intl.DurationFormat(locale, intl).format(record);
  }

  function formatDateOrTime(element, keyword, options, locale) {
    const parsed = parseDatetimeValue(datetimeValue(element));
    if (!parsed) return '';
    if (DATE_FIELD_KEYWORDS.has(keyword)) return formatDateFields(parsed, keyword, options, locale);
    if (keyword === 'relative') return formatRelativeTime(parsed, options, locale);
    if (keyword === 'duration') return formatDuration(parsed, options, locale);
    return '';
  }

  // §2.2 The formatted value
  function computeFormattedValue(element) {
    const format = element.getAttribute('displayformat');
    const result = format === null ? null : parseFormatAttribute(format);
    if (!result) return '';
    const { keyword, options } = result;
    const locale = formattingLocale(element);
    try {
      return element instanceof HTMLDataElement
        ? formatNumber(element, keyword, options, locale)
        : formatDateOrTime(element, keyword, options, locale);
    } catch {
      return ''; // Intl rejected an option, such as an unsupported time zone.
    }
  }

  // The absolute date and time of a relative time, for its tooltip.
  function absoluteTime(element) {
    const result = parseFormatAttribute(element.getAttribute('displayformat') ?? '');
    if (result?.keyword !== 'relative') return '';
    const parsed = parseDatetimeValue(datetimeValue(element));
    return parsed ? formatDateFields(parsed, 'datetime', new Map([['style', 'long']]), formattingLocale(element)) : '';
  }

  // §4 Rendering. TODO: arronei: script can't render text in place of an element's children, so the polyfill
  // moves the children out and puts a Text node in, and puts the children back when the element isn't formatted.
  const rendered = new WeakMap(); // element -> { fallback: Node[], text: Text, title: string | null }

  // The nodes the author put in the element: the saved fallback while the polyfill's text is in place.
  function fallbackNodes(element) {
    const state = rendered.get(element);
    return state && element.childNodes.length === 1 && element.firstChild === state.text ? state.fallback : [...element.childNodes];
  }

  // HTML's datetime value: the datetime attribute, or else the element's child text content.
  const datetimeValue = (element) => element.getAttribute('datetime') ??
    fallbackNodes(element).filter((node) => node.nodeType === Node.TEXT_NODE).map((node) => node.data).join('');

  function updateRendering(element) {
    let state = rendered.get(element);
    if (state && !(element.childNodes.length === 1 && element.firstChild === state.text)) {
      rendered.delete(element); // The author changed the children, so they are the new fallback.
      state = undefined;
    }
    const formatted = element.isConnected ? computeFormattedValue(element) : '';
    if (!formatted) {
      if (state) {
        element.replaceChildren(...state.fallback);
        if (state.title !== null && element.getAttribute('title') === state.title) element.removeAttribute('title');
        rendered.delete(element);
      }
      return;
    }
    if (!state) {
      state = { fallback: [...element.childNodes], text: new Text(formatted), title: null };
      rendered.set(element, state);
      element.replaceChildren(state.text);
    } else if (state.text.data !== formatted) {
      state.text.data = formatted;
    }
    // The spec's tooltip for relative times. The author's own title wins.
    const absolute = absoluteTime(element);
    const title = element.getAttribute('title');
    if (absolute && (title === null || title === state.title)) {
      if (title !== absolute) element.setAttribute('title', absolute);
      state.title = absolute;
    } else if (!absolute && state.title !== null && title === state.title) {
      element.removeAttribute('title');
      state.title = null;
    }
  }

  // §2.8 The IDL attributes
  for (const proto of [HTMLDataElement.prototype, HTMLTimeElement.prototype]) {
    Object.defineProperty(proto, 'displayFormat', {
      configurable: true,
      enumerable: true,
      get() { return this.getAttribute('displayformat') ?? ''; },
      set(value) { this.setAttribute('displayformat', value); },
    });
    Object.defineProperty(proto, 'formattedValue', {
      configurable: true,
      enumerable: true,
      get() { return computeFormattedValue(this); },
    });
  }

  // The user agent style sheet rule.
  const sheet = new CSSStyleSheet();
  sheet.replaceSync('data[displayformat], time[displayformat] { unicode-bidi: isolate; }');
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

  // Updating the rendering when an input to the formatted value changes.
  const SELECTOR = 'data[displayformat], time[displayformat]';
  const updateAll = () => document.querySelectorAll(SELECTOR).forEach(updateRendering);

  const observer = new MutationObserver((records) => {
    const targets = new Set();
    const addTree = (node) => {
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      if (node.matches(SELECTOR)) targets.add(node);
      node.querySelectorAll(SELECTOR).forEach((element) => targets.add(element));
    };
    for (const record of records) {
      if (record.type === 'attributes' && record.attributeName === 'lang') addTree(record.target);
      else if (record.type === 'characterData') isFormatElement(record.target.parentNode) && targets.add(record.target.parentNode);
      else if (isFormatElement(record.target)) targets.add(record.target);
      if (record.type === 'childList') record.addedNodes.forEach(addTree);
    }
    targets.forEach(updateRendering);
    observer.takeRecords(); // Drop the records for the polyfill's own changes.
  });
  observer.observe(document, {
    subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['displayformat', 'value', 'datetime', 'lang'],
  });

  addEventListener('languagechange', updateAll);
  // Relative times: at least once a minute. TODO: arronei: time zone changes are only seen on this tick.
  setInterval(() => document.querySelectorAll('time[displayformat]').forEach((element) => {
    if (rendered.has(element) || /^\s*relative(\s|$)/i.test(element.getAttribute('displayformat'))) updateRendering(element);
  }), 30000);
  updateAll();
})();
