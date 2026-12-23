// Shared by the manual tests in manual/. Each element with a data-step attribute is a step that a person judges, and
// becomes one subtest. Every step gets its Pass and Fail buttons at once, so the steps can be done in any order.
//
// First, script checks each step's precondition: the browser has rich text fields, and each textarea with a richtext
// attribute in the step is one. In a browser without the feature the step fails at once and its buttons are disabled,
// so it can't be marked Pass.
//   data-check="name": a function of `checks` that also has to hold when the tester presses Pass. It gets the step.
//   data-show-value on a step: shows the value of each of its fields below it, as it changes.
'use strict';

setup({ explicit_timeout: true });

const checks = {};

function checkPrecondition(root) {
  assert_true('richText' in document.createElement('textarea'), 'precondition: richText is in a textarea, the spec\'s feature detection (#the-idl-attributes)');
  const fields = root.querySelectorAll('textarea[richtext]');
  assert_greater_than(fields.length, 0, 'precondition: the step has a rich text field');
  for (const field of fields) {
    assert_true(['html', 'markdown'].includes(field.richText), 'precondition: the field has a rich text state (#the-richtext-attribute)');
    // The value goes through the canonical serialization, which a plain textarea doesn't have. The value set last is the
    // field's own, so the step starts with it.
    const { value, richText } = field;
    field.value = richText === 'html' ? '<b>a</b>' : '__a__';
    const read = field.value;
    field.value = value;
    assert_equals(read, richText === 'html' ? '<p><strong>a</strong></p>' : '**a**', 'precondition: the field reads back the canonical serialization (#value)');
  }
}

function runManualSteps() {
  for (const step of document.querySelectorAll('[data-step]')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let failure = null;
    try { checkPrecondition(step); } catch (error) { failure = error; }

    if ('showValue' in step.dataset) {
      for (const field of step.querySelectorAll('textarea[richtext]')) {
        const output = document.createElement('pre');
        const show = () => { output.textContent = `value: ${field.value}`; };
        field.after(output);
        field.addEventListener('input', show);
        show();
      }
    }

    const answer = new Promise((resolve, reject) => {
      const pass = document.createElement('button');
      const fail = document.createElement('button');
      pass.type = fail.type = 'button';
      pass.textContent = 'Pass';
      fail.textContent = 'Fail';
      pass.onclick = () => {
        try {
          if (step.dataset.check) checks[step.dataset.check](step);
          step.dataset.result = 'pass';
          resolve();
        } catch (error) {
          step.dataset.result = 'fail';
          const note = document.createElement('p');
          note.className = 'precondition';
          note.textContent = `Script found a problem: ${error.message}`;
          step.append(note);
          reject(error);
        }
      };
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
