// Shared by the manual pending forms tests. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks its preconditions by script, and fails at once with its buttons disabled when they don't
// hold, as in a browser without the feature: a form with singlesubmit must be submitting after a press, and ignore a
// second one. With data-server, a service worker must be available, to stand in for a slow server.
//
// A form with data-wait stays on the page: script "sends" it, which takes that many milliseconds.
'use strict';

for (const form of document.querySelectorAll('form[data-wait]')) {
  let sent = 0;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.querySelector('output').value = `Submitted ${++sent} time${sent === 1 ? '' : 's'}.`;
    event.waitUntil?.(new Promise((resolve) => setTimeout(resolve, Number(form.dataset.wait))));
  });
}

function check_feature() {
  assert_true('singleSubmit' in HTMLFormElement.prototype, 'precondition: the browser implements singlesubmit (#the-singlesubmit-attribute)');
  const form = document.createElement('form');
  form.hidden = true;
  form.singleSubmit = '';
  form.innerHTML = '<button></button>';
  let submits = 0;
  let end;
  form.addEventListener('submit', (event) => {
    submits++;
    event.preventDefault();
    event.waitUntil(new Promise((resolve) => { end = resolve; }));
  });
  document.body.append(form);
  form.firstChild.click();
  form.firstChild.click();
  const { submitting } = form;
  end();
  form.remove();
  assert_true(submitting, 'precondition: a form whose submit event waits for a promise is submitting (#script)');
  assert_equals(submits, 1, 'precondition: a form with singlesubmit ignores a second press (#the-singlesubmit-attribute)');
}

let precondition = null;
try {
  check_feature();
} catch (error) {
  precondition = error;
}
// Without the feature, or without the server, nothing may leave the page.
for (const form of document.querySelectorAll('form:not([data-wait])')) {
  form.addEventListener('submit', (event) => { if (precondition || !navigator.serviceWorker) event.preventDefault(); });
}
if (!precondition && navigator.serviceWorker && document.querySelector('[data-server]')) {
  navigator.serviceWorker.register('../resources/server-sw.js', { scope: '../resources/' })
    .then((registration) => add_completion_callback(() => registration.unregister()));
}

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let problem = precondition;
  if (!problem && 'server' in step.dataset && !navigator.serviceWorker) {
    problem = new Error('precondition: a service worker stands in for a slow server, and it needs a secure origin');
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
    if (problem) {
      pass.disabled = fail.disabled = true;
      step.dataset.result = 'fail';
      const note = document.createElement('p');
      note.className = 'precondition';
      note.textContent = `Failed before you could check it: ${problem.message}`;
      step.append(note);
    }
  });
  answer.catch(() => {});
  promise_test(() => (problem ? Promise.reject(problem) : answer), title);
}
