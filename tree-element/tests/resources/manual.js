// Shared by the manual tests in manual/. Each element with a data-step attribute is a step that a person judges, and
// becomes one subtest. Every step gets its Pass and Fail buttons at once, so the steps can be done in any order.
//
// First, script checks each step's precondition: the browser has the tree element, each tree in the step is one, and the
// selectors in data-selectors are supported. In a browser without the feature the step fails at once and its buttons are
// disabled, so it can't be marked Pass.
//   data-selectors="::tree-toggle ::tree-group": selectors that the step needs, separated by spaces.
'use strict';

setup({ explicit_timeout: true });

function checkPrecondition(root) {
  assert_true('HTMLTreeElement' in window, 'precondition: the browser has the tree element, the spec\'s feature detection (#fallback)');
  const trees = root.querySelectorAll('tree');
  assert_greater_than(trees.length, 0, 'precondition: the step has a tree');
  for (const tree of trees) {
    assert_true(tree instanceof HTMLTreeElement, 'precondition: the tree is an HTMLTreeElement (#the-tree-idl)');
    assert_equals(getComputedStyle(tree).display, 'block', 'precondition: the tree is rendered as one (#layout)');
  }
  for (const selector of (root.dataset.selectors ?? '').split(' ').filter(Boolean)) {
    assert_true(CSS.supports(`selector(${selector})`), `precondition: ${selector} is a supported selector`);
  }
}

function runManualSteps() {
  for (const step of document.querySelectorAll('[data-step]')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let failure = null;
    try { checkPrecondition(step); } catch (error) { failure = error; }

    const answer = new Promise((resolve, reject) => {
      const pass = document.createElement('button');
      const fail = document.createElement('button');
      pass.type = fail.type = 'button';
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
