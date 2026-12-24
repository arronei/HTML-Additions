// Runs a manual test page. Each <div class="step" id="name"> with an <h2> is one step, and gets Pass and Fail buttons.
//   data-group:     the id of the <rangegroup> it shows
//   data-values:    the values that group must have, which proves that the browser implements the feature
//   data-optional:  adds a button for testers without the hardware the step needs
//   data-selectors: selectors that must parse, separated by "|"
'use strict';
for (const step of document.querySelectorAll('.step')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let precondition = null;
  try {
    assert_true('HTMLRangeGroupElement' in window && 'values' in HTMLRangeGroupElement.prototype,
      'precondition: the browser has HTMLRangeGroupElement, with values (#idl)');
    const group = document.getElementById(step.dataset.group);
    assert_equals(String(group.values), step.dataset.values, `precondition: the values of #${group.id} (#idl)`);
    for (const selector of (step.dataset.selectors ?? '').split('|').filter(Boolean)) {
      assert_true(CSS.supports(`selector(${selector})`), `precondition: ${selector} parses (#pseudo-elements, #thumb-states)`);
    }
  } catch (error) {
    precondition = error;
  }
  const answer = new Promise((resolve, reject) => {
    const [pass, fail, skip] = ['Pass', 'Fail', ...('optional' in step.dataset ? ['Can\'t check'] : [])].map((text) => {
      const button = document.createElement('button');
      button.textContent = text;
      button.disabled = !!precondition;
      step.append(button);
      return button;
    });
    pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
    fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw something other than the step describes')); };
    if (skip) {
      skip.onclick = () => {
        step.dataset.result = 'skip';
        try { assert_implements_optional(false, 'the tester has no way to check this'); } catch (error) { reject(error); }
      };
    }
    if (precondition) {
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
