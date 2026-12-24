// Shared by the manual toast tests. Each element with data-step is one subtest, answered with its Pass and Fail buttons.
// A step first checks its preconditions by script, and fails at once with its buttons disabled when they don't hold, as
// in a browser without the feature: every toast in it is in the toast state, and a toast that is shown waits for the
// next rendering update before it is rendered. That one is hidden again before anyone can see or hear it.
'use strict';

function checkPreconditions(step) {
  for (const toast of step.querySelectorAll('[popover]')) {
    assert_equals(toast.popover, 'toast', 'precondition: the toast keyword is supported (#the-toast-state)');
  }
  const probe = document.createElement('div');
  probe.popover = 'toast';
  probe.textContent = 'Probe';
  document.body.append(probe);
  try {
    probe.showPopover();
    assert_true(probe.matches(':popover-open'), 'precondition: a toast can be shown (#showing)');
    assert_false(probe.checkVisibility(), 'precondition: and is displayed by the next rendering update (#waiting)');
    probe.hidePopover();
  } finally {
    probe.remove();
  }
}

// Buttons with data-after show their toast some seconds later, for steps where the tester has to go elsewhere first.
document.addEventListener('click', (event) => {
  const { after, show, text, count } = event.target.dataset;
  if (show) setTimeout(() => { for (const id of show.split(' ')) document.getElementById(id).showPopover(); }, Number(after ?? 0) * 1000);
  if (count) countDown(document.getElementById(count));
  if (text) document.getElementById(text).firstChild.data = event.target.dataset.to;
});

// Changes the number in a toast's text every second, from 60 to 2, so that no other word has to change.
const counting = new Map();
function countDown(toast) {
  clearInterval(counting.get(toast));
  let left = 60;
  const say = () => { toast.firstChild.data = toast.firstChild.data.replace(/\d+/, left); };
  say();
  counting.set(toast, setInterval(() => { left--; if (left > 1 && toast.matches(':popover-open')) say(); else clearInterval(counting.get(toast)); }, 1000));
}

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let precondition = null;
  try {
    checkPreconditions(step);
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
    answers.className = 'answers';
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
