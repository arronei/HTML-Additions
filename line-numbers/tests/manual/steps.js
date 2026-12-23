// Shared by the manual line numbers tests. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks its preconditions by script, and fails at once with its buttons disabled when they don't
// hold, as in a browser without the feature:
//   ::line-number, ::marked-line, and ::marked-line(added) parse;
//   every element with a linenumbers attribute in the step has a gutter before its text.
'use strict';

// Throws when a precondition of the step doesn't hold.
function checkPreconditions(step) {
  for (const selector of ['::line-number', '::marked-line', '::marked-line(added)']) {
    assert_true(CSS.supports(`selector(${selector})`), `precondition: ${selector} is a valid selector (#css)`);
  }
  for (const element of step.querySelectorAll('[linenumbers]')) {
    const range = document.createRange();
    const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode();
    range.setStart(text, 0);
    range.setEnd(text, 1);
    const inset = parseFloat(getComputedStyle(element).paddingLeft) + element.clientLeft;
    assert_greater_than(range.getBoundingClientRect().left - element.getBoundingClientRect().left - inset, 4,
      'precondition: the numbered element has a gutter before its text (#rendering-numbers)');
  }
}

// The page is drawn once before the preconditions are checked.
const drawn = new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  const pass = document.createElement('button');
  const fail = document.createElement('button');
  pass.type = fail.type = 'button';
  pass.textContent = 'Pass';
  fail.textContent = 'Fail';
  pass.disabled = fail.disabled = true;
  step.append(pass, fail);
  const answer = drawn.then(() => {
    try {
      checkPreconditions(step);
    } catch (error) {
      step.dataset.result = 'fail';
      const note = document.createElement('p');
      note.className = 'precondition';
      note.textContent = `Failed before you could check it: ${error.message}`;
      step.append(note);
      throw error;
    }
    pass.disabled = fail.disabled = false;
    return new Promise((resolve, reject) => {
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
    });
  });
  answer.catch(() => {});
  promise_test(() => answer, title);
}
