// Shared by the manual link delegation tests. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks by script that a click in an area reaches its link, and fails at once with its buttons
// disabled when it doesn't, as in a browser without the feature. With data-touch, its buttons are also disabled where there
// is no touch screen.
'use strict';

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let precondition = null;
  try {
    const probe = document.createElement('div');
    probe.innerHTML = '<p activates="probe-link">Probe</p><a id="probe-link" href="#probe">Probe</a>';
    step.append(probe);
    let clicks = 0;
    probe.querySelector('a').addEventListener('click', (event) => { event.preventDefault(); clicks++; });
    probe.querySelector('p').click();
    probe.remove();
    assert_equals(clicks, 1, 'precondition: a click in an area goes to its link (#activation)');
    if (step.dataset.touch !== undefined) assert_greater_than(navigator.maxTouchPoints, 0, 'precondition: a touch screen');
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
    const answers = document.createElement('p');
    answers.append(pass, ' ', fail);
    step.append(answers);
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
