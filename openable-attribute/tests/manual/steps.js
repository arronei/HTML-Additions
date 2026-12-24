// Shared by the manual openable attribute tests. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks by script that an openable element opens, and fails at once with its buttons disabled when it
// doesn't, as in a browser without the feature.
'use strict';

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let precondition = null;
  try {
    const probe = document.createElement('div');
    probe.setAttribute('openable', '');
    probe.textContent = 'Probe';
    step.append(probe);
    const closed = getComputedStyle(probe).display;
    probe.setAttribute('open', '');
    const open = getComputedStyle(probe).display;
    probe.remove();
    assert_equals(`${closed}, ${open}`, 'none, block', 'precondition: an openable element is hidden until it is open (#rendering)');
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
