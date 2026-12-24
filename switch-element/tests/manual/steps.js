// Shared by the manual switch tests. Each element with data-step is one subtest, answered with its Pass and Fail buttons.
// A step first checks its preconditions by script, and fails at once with its buttons disabled when they don't hold, as in
// a browser without the feature:
//   data-states: the states its switches must be in, in order, "on" or "off", separated by spaces;
//   a click turns on a switch that isn't shown.
// With data-media, its buttons are also disabled while that media query doesn't match.
'use strict';

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let precondition = null;
  try {
    const switches = [...step.querySelectorAll('switch')];
    assert_equals(switches.map((el) => (el.checked === undefined ? 'unknown' : el.checked ? 'on' : 'off')).join(' '), step.dataset.states,
      'precondition: the checked IDL attributes give the states in the markup (#idl)');
    assert_equals(switches[0].type, 'switch', 'precondition: a <switch> is an HTMLSwitchElement (#idl)');
    const probe = document.createElement('switch');
    probe.hidden = true;
    step.append(probe);
    probe.click();
    assert_true(probe.checked, 'precondition: a click turns a switch on (#activation)');
    probe.remove();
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
    } else if (step.dataset.media) {
      const media = matchMedia(step.dataset.media);
      const update = () => { pass.disabled = fail.disabled = !media.matches; };
      media.addEventListener('change', update);
      update();
    }
  });
  answer.catch(() => {});
  promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
}
