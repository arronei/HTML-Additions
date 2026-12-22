// Shared by the manual tests in ../manual/. Every step (an element with data-step) gets Pass and Fail buttons and one
// promise_test that waits for the answer. First, when the page loads, script checks the step's precondition: the
// browser has the feature (revealed is an attribute of HTMLInputElement and :revealed parses), and each field named in
// data-fields is a password field with reveal, or a text-like field with reveal that is drawn masked, whose revealed
// state is false. A field named in data-plain-fields has no reveal attribute, and only its revealed state is checked.
// A step with data-needs="masked-character" also needs that property. In a browser without the feature the step fails
// at once and its buttons are disabled, so an ordinary password or text field can't be mistaken for a pass or a fail
// of the step itself.
//
// A step with data-informational checks something the spec only recommends ("should") or allows ("may"). It gets no
// Pass or Fail buttons and no subtest: it is there to look at, and its data-informational value says why.
'use strict';
setup({ explicit_timeout: true });

// Whether a text field with reveal is drawn masked here: masked, a value of narrow letters and one of wide letters are
// laid out equally wide (#masked-fields). The probe fields are disabled, so they add no tab stop.
function textFieldsAreMasked() {
  const box = document.createElement('div');
  box.style.cssText = 'position: fixed; top: 0; left: 0; opacity: 0; pointer-events: none';
  box.innerHTML = ['i', 'W'].map((letter) =>
    `<input type="text" reveal disabled value="${letter.repeat(40)}" style="width: 8em; font: 16px sans-serif">`).join('');
  document.body.append(box);
  const [narrow, wide] = [...box.children].map((input) => input.scrollWidth);
  box.remove();
  return narrow === wide;
}

function manualSteps() {
  for (const step of document.querySelectorAll('[data-step]')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let precondition = null;
    try {
      assert_true('revealed' in HTMLInputElement.prototype, 'precondition: HTMLInputElement should have a revealed attribute (#the-idl-attributes)');
      assert_true(CSS.supports('selector(:revealed)'), 'precondition: :revealed should be a supported pseudo-class (#the-revealed-pseudo-class)');
      for (const id of (step.dataset.fields ?? '').split(' ').filter(Boolean)) {
        const field = document.getElementById(id);
        assert_true(['password', 'text', 'search', 'tel', 'url', 'email'].includes(field.type) && field.reveal,
          `precondition: #${id} should be a password field or a text-like field, with reveal`);
        if (field.type !== 'password') {
          assert_true(textFieldsAreMasked(), `precondition: a text field with reveal, such as #${id}, should be drawn masked (#masked-fields)`);
        }
        assert_equals(field.revealed, false, `precondition: #${id}'s revealed state should be false at first (#the-revealed-state)`);
      }
      for (const id of (step.dataset.plainFields ?? '').split(' ').filter(Boolean)) {
        assert_equals(document.getElementById(id).revealed, false, `precondition: #${id}'s revealed state should be false at first (#the-revealed-state)`);
      }
      if (step.dataset.needs === 'masked-character') {
        assert_true(CSS.supports('masked-character', 'star'), 'precondition: masked-character should be a supported property (#the-masked-character-property)');
      }
    } catch (error) {
      precondition = error;
    }
    if ('informational' in step.dataset) {
      const note = document.createElement('p');
      note.className = precondition ? 'precondition' : 'informational';
      note.textContent = precondition ? `Can't be looked at here: ${precondition.message}` :
        `Informational, neither Pass nor Fail: ${step.dataset.informational}`;
      step.append(note);
      continue;
    }
    const answer = new Promise((resolve, reject) => {
      const pass = document.createElement('button');
      const fail = document.createElement('button');
      pass.textContent = 'Pass';
      fail.textContent = 'Fail';
      pass.className = fail.className = 'verdict';
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw or heard a different result than the step describes')); };
      step.append(pass, fail);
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
}

// Shows, in the element with id status, what a field says now and the events it fired: revealed, :revealed, the
// focused element, and beforereveal, reveal, click, input, change, and blur at the field.
function watch(fieldId, statusId) {
  const field = document.getElementById(fieldId);
  const status = document.getElementById(statusId);
  const events = [];
  const show = () => {
    let matches = 'n/a';
    try { matches = field.matches(':revealed'); } catch {}
    const active = document.activeElement;
    status.textContent = `revealed: ${field.revealed}; :revealed: ${matches}; focus: ${active === field ? 'the field' : active === document.body ? 'nothing' : `<${active.localName}>`}\n` +
      `events at the field: ${events.slice(-8).join(', ') || 'none yet'}`;
  };
  for (const type of ['beforereveal', 'reveal', 'click', 'input', 'change', 'blur']) {
    field.addEventListener(type, (event) => {
      events.push(type === 'beforereveal' || type === 'reveal' ? `${type} ${event.oldState}>${event.newState}` : type);
      setTimeout(show);
    });
  }
  for (const type of ['focusin', 'focusout', 'visibilitychange']) document.addEventListener(type, () => setTimeout(show));
  show();
}
