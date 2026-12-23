// Shared by the manual rating tests. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks its preconditions by script, and fails at once with its buttons disabled when they don't
// hold, as in a browser without the feature:
//   every input[type=rating] in the step is in the Rating state, and not a text field;
//   data-selectors: selectors, separated by spaces, that must parse;
//   data-supports: a CSS declaration that must be supported.
'use strict';

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let precondition = null;
  try {
    const ratings = step.querySelectorAll('input[type=rating]');
    assert_greater_than(ratings.length, 0, 'precondition: the step has a rating');
    for (const input of ratings) assert_equals(input.type, 'rating', 'precondition: the input is in the Rating state (#idl)');
    for (const selector of (step.dataset.selectors ?? '').split(' ').filter(Boolean)) {
      assert_true(CSS.supports(`selector(${selector})`), `precondition: ${selector} parses (#rendering-and-styling)`);
    }
    const [property, value] = (step.dataset.supports ?? '').split(':').map((part) => part.trim());
    if (property) assert_true(CSS.supports(property, value), `precondition: ${property}: ${value} is supported (#styling-the-preview)`);
  } catch (error) {
    precondition = error;
  }
  const answer = new Promise((resolve, reject) => {
    const pass = document.createElement('button');
    const fail = document.createElement('button');
    pass.type = fail.type = 'button';
    pass.textContent = 'Pass';
    fail.textContent = 'Fail';
    pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
    fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
    step.append(pass, fail);
    if (precondition) {
      pass.disabled = fail.disabled = true;
      step.dataset.result = 'fail';
      const note = document.createElement('p');
      note.className = 'precondition';
      note.textContent = `Failed before you could check it: ${precondition.message}`;
      step.append(note);
    }
  });
  answer.catch(() => {});
  promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
}
