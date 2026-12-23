// Shared by the manual tests for the collector element.
//
// Each .step element is one subtest that a person answers with Pass or Fail. Before the person can answer, script
// checks what it can, the step's precondition: the collector in the step is an HTMLCollectorElement and combines its
// pieces into one entry, and, for a step with data-needs="linked", the browser has the linked attribute. In a browser
// without the feature a step can look right by accident (no console warning, the browser's usual message on one
// field), so there the step fails at once and its Pass and Fail buttons are disabled. A page can add a check of its
// own for a step: window.STEP_PRECONDITIONS = { '<step id>': (step) => { …asserts… } }, set before this script runs.
//
// Under each step's form, a line shows what script can see while the person works: the collector's value, its
// validity flags, whether it matches :user-invalid, where focus is, and what the form would submit.
'use strict';

const MANUAL_FLAGS = ['valueMissing', 'typeMismatch', 'patternMismatch', 'tooLong', 'tooShort', 'rangeUnderflow',
  'rangeOverflow', 'stepMismatch', 'badInput', 'customError'];
const labelOf = (control) => control.getAttribute('aria-label') || control.id || control.localName;

function assert_step_supported(step) {
  assert_true(typeof HTMLCollectorElement === 'function',
    'precondition: the browser should implement the collector element: "HTMLCollectorElement" in window (#the-dom-interface)');
  const collector = step.querySelector('collector');
  assert_true(collector instanceof HTMLCollectorElement, 'precondition: the step\'s collector should be an HTMLCollectorElement (#the-dom-interface)');
  const probe = document.createElement('form');
  probe.innerHTML = '<collector name="probe" formatter="[{a}]"><input name="a" value="1"></collector>';
  document.body.append(probe);
  try {
    assert_array_equals([...new FormData(probe)].map((entry) => entry.join('=')), ['probe=[1]'],
      'precondition: a collector with formatter="[{a}]" around an input named "a" with the value "1" should submit the ' +
      'one entry probe=[1], which shows that the browser implements the collector element (#patch-construct-the-entry-list)');
  } finally {
    probe.remove();
  }
  if ((step.dataset.needs ?? '').includes('linked')) {
    assert_true('linked' in HTMLCollectorElement.prototype,
      'precondition: the browser should implement the linked attribute: "linked" in HTMLCollectorElement.prototype (#the-dom-interface)');
    assert_true(collector.linked, 'precondition: the step\'s collector has the linked attribute, so its linked property should be true (#the-dom-interface)');
  }
  window.STEP_PRECONDITIONS?.[step.id]?.(step);
}

// Parsed collectors are HTMLCollectorElements at once in a browser that has the element; a polyfill loaded with
// ?polyfill needs a moment, so the steps are set up after the page has loaded.
window.addEventListener('load', () => {
  for (const step of document.querySelectorAll('.step')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    const collector = step.querySelector('collector');
    const form = step.querySelector('form');

    // What script can see, for the person to compare with what the step says.
    const now = document.createElement('output');
    (form ?? collector).after(now);
    const show = () => {
      const flags = collector.validity ? MANUAL_FLAGS.filter((flag) => collector.validity[flag]) : null;
      const active = step.contains(document.activeElement) && document.activeElement !== document.body
        ? labelOf(document.activeElement) : 'outside this step';
      const sent = form ? [...new FormData(form)].map(([name, value]) => `${name}=${value}`).join('&') : '(no form)';
      let userInvalid = 'no';
      try { if (collector.matches(':user-invalid')) userInvalid = 'yes'; } catch { userInvalid = '(not supported)'; }
      now.value = `Value: ${JSON.stringify(collector.value)}   Validity: ${flags === null ? '(none)' : flags.join(', ') || 'valid'}` +
        `   :user-invalid: ${userInvalid}   Focus: ${active}   Submits: ${sent}`;
    };
    for (const type of ['input', 'change', 'focusin', 'focusout', 'click']) step.addEventListener(type, show);
    setInterval(show, 500); // Autofill and script changes fire no events.
    show();

    let precondition = null;
    try {
      assert_step_supported(step);
    } catch (error) {
      precondition = error;
    }
    const pass = document.createElement('button');
    const fail = document.createElement('button');
    pass.type = fail.type = 'button';
    pass.textContent = 'Pass';
    fail.textContent = 'Fail';
    const answer = new Promise((resolve, reject) => {
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
    });
    answer.catch(() => {});
    step.append(pass, fail);
    if (precondition) {
      pass.disabled = fail.disabled = true;
      step.dataset.result = 'fail';
      const why = document.createElement('p');
      why.className = 'precondition';
      why.textContent = `Failed before you could check it: ${precondition.message}`;
      step.append(why);
    }
    promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
  }
  done();
});
