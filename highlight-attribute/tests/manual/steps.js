// Shared by the manual highlight tests. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks its preconditions by script, and fails at once with its buttons disabled when they don't
// hold, as in a browser without the feature: every code element with a highlight attribute in the step is in a language
// the browser supports, and its keywords have a color of their own (in forced colors, only that ::token() is supported).
'use strict';

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let precondition = null;
  try {
    assert_true(CSS.supports('selector(::token(keyword))'), 'precondition: ::token() is supported (#token-syntax)');
    const codes = step.querySelectorAll('code[highlight]');
    assert_greater_than(codes.length, 0, 'precondition: the step has highlighted code');
    for (const code of codes) {
      assert_in_array(code.highlight.toLowerCase(), CSS.highlightLanguages, 'precondition: the language is supported (#the-idl-attributes)');
      if (matchMedia('(forced-colors: active)').matches) continue;
      assert_not_equals(getComputedStyle(code, '::token(keyword)').color, getComputedStyle(code).color,
        'precondition: keywords have a color of their own (#default-theme)');
    }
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
