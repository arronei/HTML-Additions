// Shared by the manual tests for the fielderror element.
//
// Each .step element is one subtest that a person answers with Pass or Fail. Before the person can answer, script checks
// that this browser shows messages at all: on a control of its own, which it adds to the step and removes, a message has to
// be hidden, match :reported and have a box once the control is reported, and hide when the value is valid. In a browser
// without the element some steps would look right by accident (a control whose message is hidden always gets a bubble there),
// so there every step fails at once and its Pass and Fail buttons are disabled.
'use strict';

function assert_messages_work(step) {
  assert_true('HTMLFieldErrorElement' in window, 'precondition: the browser should have HTMLFieldErrorElement (#the-dom-interface)');
  const box = document.createElement('div');
  box.innerHTML = '<input id="precondition-field" required><fielderror for="precondition-field">m</fielderror>';
  step.append(box);
  try {
    const [input, error] = box.children;
    assert_false(error.matches(':reported'), 'precondition: a message should not match :reported before a report (#when)');
    assert_equals(error.getClientRects().length, 0, 'precondition: a message should be hidden before a report (#default-style-sheet)');
    input.reportValidity();
    assert_true(error.matches(':reported'), 'precondition: a message should match :reported after reportValidity() (#when)');
    assert_greater_than(error.getClientRects().length, 0, 'precondition: a message should be displayed after reportValidity() (#default-style-sheet)');
    input.value = 'x';
    assert_false(error.matches(':reported'), 'precondition: a message should go away when the value is valid (#when)');
  } finally {
    document.activeElement?.blur();
    box.remove();
  }
}

for (const form of document.querySelectorAll('.sample form')) {
  const status = document.createElement('output');
  form.append(status);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.value = 'Submitted.';
  });
  form.addEventListener('reset', () => { status.value = ''; });
}

window.addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(() => {
  for (const step of document.querySelectorAll('.step')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let precondition = null;
    try {
      assert_messages_work(step);
    } catch (error) {
      precondition = error;
    }
    const pass = document.createElement('button');
    const fail = document.createElement('button');
    pass.type = fail.type = 'button';
    pass.textContent = 'Pass';
    fail.textContent = 'Fail';
    pass.dataset.answer = 'pass';
    fail.dataset.answer = 'fail';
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
})));
