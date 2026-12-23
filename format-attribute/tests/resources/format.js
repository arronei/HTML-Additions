// Helpers shared by the format attribute tests.
'use strict';

// The formatted value of a new <data> or <time> element with these attributes, inside an element with this lang.
// lang null means no lang attribute anywhere above the element.
function formatted(tag, attributes, lang = 'en-US', text = '') {
  const parent = document.createElement('div');
  if (lang !== null) parent.setAttribute('lang', lang);
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  element.textContent = text;
  parent.append(element);
  document.body.append(parent);
  try {
    return element.formattedValue;
  } finally {
    parent.remove();
  }
}

const formattedData = (value, format, lang) => formatted('data', { value, displayformat: format }, lang);
const formattedTime = (datetime, format, lang) => formatted('time', { datetime, displayformat: format }, lang);

// A global date and time string, seconds from now.
const fromNow = (seconds) => new Date(Date.now() + seconds * 1000).toISOString();

// Waits until the rendering has caught up with a change.
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// ---------------------------------------------------------------------------------------------------------------
// Added with the requirement-by-requirement pass (REQUIREMENTS.md). Each assertion message in the subtests that use
// these says what the spec expects and which section says so: "<what>: <expectation> (#section)". Sections are
// anchors in https://arronei.github.io/HTML-Additions/format-attribute/spec/.

// A positive precondition for subtests that assert that something is NOT formatted, ignored, or unchanged: in a
// browser without the feature, or with formatting broken, the subtest fails here instead of passing for nothing.
function assert_formats(what = 'this subtest') {
  assert_true('formattedValue' in HTMLDataElement.prototype && 'formattedValue' in HTMLTimeElement.prototype,
    `precondition for ${what}: HTMLDataElement and HTMLTimeElement should have a formattedValue attribute (#the-idl-attributes)`);
  const number = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format('1234.5');
  assert_equals(formatted('data', { value: '1234.5', displayformat: 'number' }, 'en-US', 'fallback'), number,
    `precondition for ${what}: <data value="1234.5" displayformat="number"> in lang="en-US" should be formatted (#numbers)`);
  const date = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' })
    .format(Date.UTC(2026, 11, 14));
  assert_equals(formatted('time', { datetime: '2026-12-14', displayformat: 'date long' }, 'en-US', 'fallback'), date,
    `precondition for ${what}: <time datetime="2026-12-14" displayformat="date long"> in lang="en-US" should be formatted (#dates-and-times)`);
}

// Adds the HTML to the page, inside a container with this lang, for the length of one subtest. Returns a lookup by id.
function fixture(t, html, lang = 'en-US') {
  const container = document.createElement('div');
  if (lang !== null) container.lang = lang;
  container.style.whiteSpace = 'nowrap';
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => { container.remove(); });
  const $ = (id) => container.querySelector(`#${id}`);
  $.container = container;
  return $;
}

const boxWidth = (element) => element.getBoundingClientRect().width;

// Asserts that the element is rendered as this text and nothing else: "the user agent must render it as if its only
// child were a Text node whose data is its formatted value" (#rendering). Checked two ways: innerText, which works
// from the rendering, and the width of the element's box against a plain <span> with the same text beside it (the
// span copies the element's inline style, so both are styled alike). The element must be inline, in a line that
// doesn't wrap.
function assert_rendered_as(element, text, what) {
  const reference = document.createElement('span');
  reference.style.cssText = element.style.cssText;
  // Isolated, as data[displayformat] and time[displayformat] are, so that text on either side of it ("6." for example)
  // can't be kerned with it and change its width.
  reference.style.unicodeBidi = 'isolate';
  reference.style.whiteSpace = 'nowrap';
  reference.textContent = text;
  element.after(reference);
  try {
    assert_greater_than(boxWidth(reference), 0, `${what}: the reference text ${JSON.stringify(text)} should have a width (test setup)`);
    assert_equals(element.innerText, text, `${what}: innerText, which works from the rendering, should be ${JSON.stringify(text)} (#rendering)`);
    assert_equals(boxWidth(element), boxWidth(reference),
      `${what}: the element should be as wide as the text ${JSON.stringify(text)} in a plain span beside it (#rendering)`);
  } finally {
    reference.remove();
  }
}

// A YYYY-MM-DD string for the reader's calendar date this many days from today. It counts calendar days, not
// periods of 24 hours, so a daylight saving change between the two days can't move it to the neighboring date.
function calendarDate(days) {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, 12);
  return `${String(d.getFullYear()).padStart(4, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// The reader's measurement system when the reader has set none: "the measurement system that the Unicode Common
// Locale Data Repository gives for the region of the user's first preferred language, after adding likely subtags:
// "US" for the United States, Liberia, and Myanmar; "UK" for the United Kingdom; and "metric" everywhere else"
// (#converting-units). A test page can't read a system the reader set in the operating system; see
// manual/reader-settings-manual.html.
function readersMeasurementSystem() {
  const region = new Intl.Locale(navigator.languages[0]).maximize().region;
  return ['US', 'LR', 'MM'].includes(region) ? 'US' : region === 'GB' ? 'UK' : 'metric';
}

// The spec's unit conversion table (#conversion-table). factor: one of the US unit is this many of the metric unit.
const CONVERSION_TABLE = [
  { quantity: 'Long distance', metric: 'kilometer', US: 'mile', UK: 'mile', factor: '1.609344' },
  { quantity: 'Length', metric: 'meter', US: 'foot', UK: 'meter', factor: '0.3048' },
  { quantity: 'Short length', metric: 'centimeter', US: 'inch', UK: 'centimeter', factor: '2.54' },
  { quantity: 'Mass', metric: 'kilogram', US: 'pound', UK: 'kilogram', factor: '0.45359237' },
  { quantity: 'Small mass', metric: 'gram', US: 'ounce', UK: 'gram', factor: '28.349523125' },
  { quantity: 'Volume', metric: 'liter', US: 'gallon', UK: 'liter', factor: '3.785411784' },
  { quantity: 'Speed', metric: 'kilometer-per-hour', US: 'mile-per-hour', UK: 'mile-per-hour', factor: '1.609344' },
  { quantity: 'Temperature', metric: 'celsius', US: 'fahrenheit', UK: 'celsius', factor: null },
];

// Exact decimal arithmetic for the expected converted values, so the expectations don't share a double's rounding
// with an implementation. A decimal is { m: BigInt, s: number }, meaning m / 10^s.
const Decimal = {
  parse(string) {
    const [, sign, int = '', frac = '', exp = '0'] = /^(-?)(\d*)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(string);
    let m = BigInt(`${int}${frac}` || '0');
    let s = frac.length - Number(exp);
    if (s < 0) { m *= 10n ** BigInt(-s); s = 0; }
    return { m: sign ? -m : m, s };
  },
  mul: (a, b) => ({ m: a.m * b.m, s: a.s + b.s }),
  add(a, b) {
    const s = Math.max(a.s, b.s);
    return { m: a.m * 10n ** BigInt(s - a.s) + b.m * 10n ** BigInt(s - b.s), s };
  },
  // a / b to 60 places past the decimal point, rounded toward zero: far more than any expectation is rounded to.
  div(a, b) {
    const places = 60;
    return { m: a.m * 10n ** BigInt(places + b.s) / (b.m * 10n ** BigInt(a.s)), s: places };
  },
  toString({ m, s }) {
    const negative = m < 0n;
    const digits = String(negative ? -m : m).padStart(s + 1, '0');
    const text = s ? `${digits.slice(0, -s)}.${digits.slice(-s)}` : digits;
    return `${negative ? '-' : ''}${text}`;
  },
};

// "Let number be value converted from unit to target with the exact relation in the last column of row"
// (#converting-units, convert a unit, step 4), as an exact decimal string.
function convertExactly(value, row, toMetric) {
  const x = Decimal.parse(value);
  const d = (string) => Decimal.parse(string);
  let result;
  if (row.factor === null) {
    // F = C × 9 ÷ 5 + 32.
    result = toMetric ? Decimal.div(Decimal.mul(Decimal.add(x, d('-32')), d('5')), d('9'))
      : Decimal.add(Decimal.mul(x, d('1.8')), d('32'));
  } else {
    result = toMetric ? Decimal.mul(x, d(row.factor)) : Decimal.div(x, d(row.factor));
  }
  return Decimal.toString(result);
}

// "Let significant be the number of ASCII digits written in value before any exponent, not counting leading zeros,
// or 2 if that is larger" (#converting-units, convert a unit, step 5).
const significantDigits = (value) => Math.max(2, value.replace(/[eE].*$/, '').replace(/\D/g, '').replace(/^0+/, '').length);

// "The fraction digits of a valid floating-point number" (#numbers).
function fractionDigits(value) {
  const [, frac = '', exp = '0'] = /^-?\d*(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(value);
  return Math.min(Math.max(frac.length - Number(exp), 0), 100);
}

// What <data value displayformat="unit <unit> convert [options]"> shows for this reader, by the spec's algorithms
// (#numbers, format a number, the "unit" case, and #converting-units). extra: other Intl.NumberFormat options the
// subtest's own options add, such as unitDisplay or signDisplay.
function expectedConverted(value, unit, extra = {}, locale = 'en-US') {
  const system = readersMeasurementSystem();
  const row = CONVERSION_TABLE.find((r) => r.metric === unit || r.US === unit);
  const target = row?.[system];
  if (!row || target === unit) {
    const digits = fractionDigits(value);
    return new Intl.NumberFormat(locale, { style: 'unit', unit, minimumFractionDigits: digits, maximumFractionDigits: digits, ...extra })
      .format(value);
  }
  return new Intl.NumberFormat(locale, { style: 'unit', unit: target, maximumSignificantDigits: significantDigits(value), ...extra })
    .format(convertExactly(value, row, target === row.metric));
}

// In a row of the conversion table, the unit this reader is NOT shown: the one that convert changes.
function foreignUnit(row) {
  const target = row[readersMeasurementSystem()];
  return target === row.metric ? row.US : row.metric;
}
