// Shared by the manual tests for click-to-load iframes.
//
// Each .step element is one subtest that a person answers with Pass or Fail. Before the person can answer, script
// checks what it can: the step's precondition. In a browser without the feature the frames have loaded, and a person
// can't always tell that from the right result (a loaded video page also has a picture and a play button), so there
// the step fails at once and its Pass and Fail buttons are disabled.
//
//   data-waiting="id id"   those elements must be waiting for interaction when the page has loaded: no document ran
//                          in them, and an iframe still has its initial about:blank document.
//   data-supports="…"      a CSS.supports() condition that must be true.
//   data-after-click="id"  Pass and Fail stay disabled until the tester has clicked or pressed a key on that element
//                          (a trusted click event) and a document has run in it.
'use strict';

const ran = []; // The URLs of the documents that told this page they ran.
const clicked = new Set(); // IDs of the elements that got a trusted click.
window.addEventListener('message', (event) => {
  if (event.data?.type !== 'frame-ran') return;
  ran.push(event.data.href);
  window.dispatchEvent(new Event('frame-ran'));
});
document.addEventListener('click', (event) => {
  if (event.isTrusted && event.target.id) clicked.add(event.target.id);
}, true);

const resourceOf = (el) => new URL(el.getAttribute(el.localName === 'object' ? 'data' : 'src'), document.baseURI).href;
const didRun = (el) => ran.includes(resourceOf(el));

function assert_waiting_for_interaction(el) {
  assert_false(didRun(el),
    `precondition: #${el.id} should be waiting for interaction, so no document should have run in it (#waiting-for-interaction)`);
  if (el.localName === 'iframe') {
    assert_equals(el.contentDocument?.URL, 'about:blank',
      `precondition: #${el.id} should be waiting for interaction, with its initial about:blank document (#patch-process-iframe-attributes)`);
  }
}

// Every other frame on the page has had its chance to load once the window's load event has fired and a control
// frame, added then, has run.
const settled = new Promise((resolve) => {
  window.addEventListener('load', () => {
    const control = document.createElement('iframe');
    control.hidden = true;
    control.src = new URL('../resources/frame.html?manual-control', location.href).href;
    const url = control.src;
    (function poll() { ran.includes(url) ? setTimeout(resolve, 200) : setTimeout(poll, 20); })();
    document.body.append(control);
  });
});

for (const step of document.querySelectorAll('.step')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  const pass = document.createElement('button');
  const fail = document.createElement('button');
  const note = document.createElement('p');
  pass.textContent = 'Pass';
  fail.textContent = 'Fail';
  pass.disabled = fail.disabled = true;
  note.className = 'precondition';
  step.append(pass, fail, note);

  const answer = new Promise((resolve, reject) => {
    pass.onclick = () => { step.dataset.result = 'pass'; pass.disabled = fail.disabled = true; resolve(); };
    fail.onclick = () => {
      step.dataset.result = 'fail';
      pass.disabled = fail.disabled = true;
      reject(new Error('the tester saw a different result than the step describes'));
    };
  });
  answer.catch(() => {});

  // The steps are checked and unlocked together, so they can be answered in any order; the subtests, which run one at
  // a time, wait for the answers.
  const outcome = (async () => {
    await settled;
    try {
      for (const id of (step.dataset.waiting ?? '').split(' ').filter(Boolean)) {
        assert_waiting_for_interaction(document.getElementById(id));
      }
      if (step.dataset.supports) {
        assert_true(CSS.supports(step.dataset.supports), `precondition: CSS.supports("${step.dataset.supports}")`);
      }
    } catch (error) {
      step.dataset.result = 'fail';
      note.textContent = `Failed before you could check it: ${error.message}`;
      throw error;
    }
    const id = step.dataset.afterClick;
    if (id) {
      const el = document.getElementById(id);
      note.textContent = 'Pass and Fail unlock once you have activated the element and it has loaded.';
      while (!(clicked.has(id) && didRun(el))) {
        await new Promise((resolve) => {
          window.addEventListener('frame-ran', resolve, { once: true });
          document.addEventListener('click', () => setTimeout(resolve), { once: true, capture: true });
        });
      }
      note.textContent = '';
    }
    pass.disabled = fail.disabled = false;
    return answer;
  })();
  outcome.catch(() => {});
  promise_test(() => outcome, title);
}
