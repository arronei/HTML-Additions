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

// A YYYY-MM-DD string for the reader's local date, days from today.
function localDate(days) {
  const d = new Date(Date.now() + days * 86400000);
  return `${String(d.getFullYear()).padStart(4, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// A global date and time string, seconds from now.
const fromNow = (seconds) => new Date(Date.now() + seconds * 1000).toISOString();

// Waits until the rendering has caught up with a change.
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
