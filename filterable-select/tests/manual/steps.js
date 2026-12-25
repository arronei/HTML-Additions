// For the manual filterable select test. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks by script that its select has a filter that works, and fails at once with its buttons
// disabled when it hasn't, as in a browser without the feature.
'use strict';

const fail = (message) => { throw new Error(message); };
function check(select) {
  if (!('HTMLSelectFilterElement' in self)) fail('precondition: the browser has no selectfilter element (#the-selectfilter-element)');
  if (!CSS.supports('appearance', 'base-select')) fail('precondition: no base appearance (#base-only)');
  const filter = select.querySelector('selectfilter');
  let query = null;
  const listener = (event) => { query = event.query; };
  filter.addEventListener('beforefilter', listener);
  filter.value = 'zzz';
  filter.value = '';
  filter.removeEventListener('beforefilter', listener);
  if (query !== '') fail('precondition: the filter does not filter (#filtering)');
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
