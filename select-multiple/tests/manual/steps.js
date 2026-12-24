// Shared by the manual select multiple tests. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks by script that each select in it has the feature, and fails at once with its buttons
// disabled when one hasn't, as in a browser without the feature.
'use strict';

const fail = (message) => { throw new Error(message); };
function check(select) {
  if (!('multipleTemplateElement' in HTMLSelectedContentElement.prototype)) fail('precondition: multipleTemplateElement is missing (#idl)');
  if (!CSS.supports('selector(selectedcontent::overflow-count)')) fail('precondition: ::overflow-count is not supported (#overflow-count)');
  const list = select.querySelector('selectedcontent[multipletemplate]');
  if (!list?.querySelector('option button[command=deselect]')) fail('precondition: the template is not used for the items (#filling)');
}

const loaded = new Promise((resolve) => addEventListener('load', () => requestAnimationFrame(() => setTimeout(resolve))));
for (const step of document.querySelectorAll('[data-step]')) {
  const answers = document.createElement('p');
  const buttons = ['Pass', 'Fail'].map((text) => Object.assign(document.createElement('button'), { type: 'button', textContent: text, disabled: true }));
  answers.append(buttons[0], ' ', buttons[1]);
  step.append(answers);
  promise_test(async () => {
    await loaded;
    try {
      step.querySelectorAll('select').forEach(check);
    } catch (error) {
      answers.append(` Failed before you could check it: ${error.message}`);
      throw error;
    }
    const passed = await new Promise((resolve) => {
      buttons.forEach((button, index) => {
        button.disabled = false;
        button.addEventListener('click', () => resolve(index === 0));
      });
    });
    step.dataset.result = passed ? 'pass' : 'fail';
    assert_true(passed, 'the tester saw what the step describes');
  }, step.querySelector('h2').textContent.replace(/^\d+\.\s*/, ''));
}
