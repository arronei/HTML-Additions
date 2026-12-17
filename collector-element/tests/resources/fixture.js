'use strict';

// Inserts markup for one test and removes it afterward. The wait lets a polyfill upgrade the parsed elements;
// a browser that supports the element needs none.
async function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  await Promise.resolve();
  return (id) => container.querySelector(`#${id}`);
}

const FLAGS = ['valueMissing', 'typeMismatch', 'patternMismatch', 'tooLong', 'tooShort', 'rangeUnderflow',
  'rangeOverflow', 'stepMismatch', 'badInput', 'customError'];
const flags = (element) => FLAGS.filter((flag) => element.validity[flag]);
const entries = (form) => [...new FormData(form)].map((entry) => entry.join('='));

const PHONE = `
  <form id="form">
    <label for="phone" id="label">Phone number</label>
    <collector id="phone" name="phone" required formatter="({areaCode}) {centralOfficeCode}-{lineNumber}">
      (<input type="tel" id="area" name="areaCode" maxlength="3">)
      <input type="tel" id="office" name="centralOfficeCode" maxlength="3"> -
      <input type="tel" id="line" name="lineNumber" maxlength="4">
    </collector>
  </form>`;
