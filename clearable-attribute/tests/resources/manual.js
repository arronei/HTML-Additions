// Shared by the manual tests in manual/. Each element with a data-step attribute is a step that a person judges, and
// becomes one subtest. Every step gets its Pass and Fail buttons at once, so the steps can be done in any order.
//
// First, script checks each step's precondition: the browser has the clearable attribute, the step's clearable
// controls reflect it, and the selectors in data-selectors are supported. In a browser without the feature the step
// fails at once and its buttons are disabled, so it can't be marked Pass.
//   data-files="name,name": the names of the files that script puts in the step's file controls first.
//   data-selectors="::clear-icon ::file-item": selectors that the step needs.
'use strict';

setup({ explicit_timeout: true });

function manualFiles(control, list) {
  const data = new DataTransfer();
  for (const name of list) data.items.add(new File([name], name));
  control.files = data.files;
}

function checkPrecondition(root = document) {
  assert_true('clearable' in HTMLInputElement.prototype, 'precondition: the browser supports clearable, the spec\'s feature detection (#example-idl)');
  for (const control of root.querySelectorAll('[clearable]')) {
    assert_true(control.clearable, 'precondition: clearable is true on the control (#idl)');
  }
  for (const selector of (root.dataset?.selectors ?? '').split(' ').filter(Boolean)) {
    assert_true(CSS.supports(`selector(${selector})`), `precondition: ${selector} is a supported selector`);
  }
}

function runManualSteps() {
  for (const step of document.querySelectorAll('[data-step]')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    if (step.dataset.files) {
      for (const control of step.querySelectorAll('input[type=file]')) manualFiles(control, step.dataset.files.split(','));
    }
    let failure = null;
    try { checkPrecondition(step); } catch (error) { failure = error; }

    const answer = new Promise((resolve, reject) => {
      const pass = document.createElement('button');
      const fail = document.createElement('button');
      pass.textContent = 'Pass';
      fail.textContent = 'Fail';
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
      step.append(pass, ' ', fail);
      if (failure) {
        pass.disabled = fail.disabled = true;
        step.dataset.result = 'fail';
        const note = document.createElement('p');
        note.className = 'precondition';
        note.textContent = `Failed before you could check it: ${failure.message}`;
        step.append(note);
      }
    });
    answer.catch(() => {});
    promise_test(() => (failure ? Promise.reject(failure) : answer), title);
  }
}
