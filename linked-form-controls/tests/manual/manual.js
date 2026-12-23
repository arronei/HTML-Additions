// Shared by the manual tests for linked form controls.
//
// Each .step element is one subtest that a person answers with Pass or Fail. Before the person can answer, script
// checks what it can, the step's precondition: the browser has the link IDL attribute, and the linked controls of the
// step's own form that share a name submit one joined entry. In a browser without the feature a step can look right
// by accident (a field that keeps focus, a value that is cut off as maxlength always did), so there the step fails at
// once and its Pass and Fail buttons are disabled.
//
// Under each step's form, a line shows what script can see while the person works: each control's value, where
// focus is, and what the form would submit. Below it is a log of the input and change events and of focus moving.
'use strict';

const labelOf = (control) => control.getAttribute('aria-label') || control.id || control.localName;

function assert_step_supported(step) {
  assert_true('link' in HTMLInputElement.prototype,
    'precondition: the browser should implement the link attribute: "link" in HTMLInputElement.prototype (#the-link-idl-attribute)');
  const f = step.querySelector('form');
  const linked = [...f.elements].filter((control) => control.matches('input[link]') && control.name);
  assert_greater_than(linked.length, 1, 'precondition: the step should have at least two linked text controls with a name');
  const name = linked[0].name;
  const group = linked.filter((control) => control.name === name && control.getAttribute('link') === linked[0].getAttribute('link'));
  const saved = group.map((control) => control.value);
  try {
    group.forEach((control, i) => { control.value = String((i + 1) % 10); });
    assert_array_equals(new FormData(f).getAll(name), [group.map((control, i) => String((i + 1) % 10)).join('')],
      `precondition: this step's linked controls named "${name}" should submit one joined entry, which shows that the ` +
      'browser treats them as a link group (#patch-construct-the-entry-list)');
  } finally {
    group.forEach((control, i) => { control.value = saved[i]; });
  }
}

for (const step of document.querySelectorAll('.step')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  const f = step.querySelector('form');

  // What script can see, for the person to compare with what the step says.
  const now = document.createElement('output');
  const log = document.createElement('pre');
  log.className = 'log';
  log.setAttribute('aria-label', 'Events in this step');
  f.after(now, log);
  const show = () => {
    const controls = [...f.elements].filter((control) => control.matches('input, select'));
    const active = controls.includes(document.activeElement) ? labelOf(document.activeElement) : 'outside this step';
    const sent = [...new FormData(f)].map(([name, value]) => `${name}=${value}`).join('&');
    now.value = `Values: ${controls.map((control) => `[${control.value}]`).join(' ')}   Focus: ${active}   Submits: ${sent}`;
  };
  const note = (text) => {
    log.textContent = `${log.textContent}${text}\n`.split('\n').slice(-13).join('\n');
  };
  for (const type of ['input', 'change']) {
    f.addEventListener(type, (event) => {
      note(`${type} at ${labelOf(event.target)}${event.inputType ? ` (${event.inputType})` : ''}, while focus is in ` +
        `${f.contains(document.activeElement) ? labelOf(document.activeElement) : 'nothing in this step'}`);
      show();
    });
  }
  f.addEventListener('focusin', (event) => { note(`focus moved to ${labelOf(event.target)}`); show(); });
  f.addEventListener('focusout', show);
  f.addEventListener('compositionstart', () => note('an input method composition started'));
  f.addEventListener('compositionend', () => note('the input method composition was committed'));
  setInterval(show, 500); // Some autofill fires no events.
  show();

  let precondition = null;
  try {
    assert_step_supported(step);
  } catch (error) {
    precondition = error;
  }
  const pass = document.createElement('button');
  const fail = document.createElement('button');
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
