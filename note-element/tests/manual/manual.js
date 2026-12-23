// Shared by the manual tests for the note element.
//
// Each .step element is one subtest that a person answers with Pass or Fail. Before the person can answer, script
// checks what it can, the step's precondition: every note in the step that has data-expect="footnote" is shown as a
// footnote (its box is below the block it was written in, in its notes area), and every note with
// data-expect="in-place" is shown where it was written. In a browser without the note element every note's text is in
// its paragraph, and a step can then look right by accident (a screen reader reads the note's text, a copied sentence
// has it), so there the step fails at once and its Pass and Fail buttons are disabled. A page can add a check of its
// own for a step: window.STEP_PRECONDITIONS = { '<step id>': (step) => { ...asserts... } }, set before this script runs.
'use strict';

function assert_step_supported(step) {
  const notes = [...step.querySelectorAll('note[data-expect]')];
  assert_greater_than(notes.length, 0, 'precondition: the step has a note to check');
  for (const note of notes) {
    // The polyfill moves a footnote out of its paragraph, so the place it was written is kept by id.
    const written = document.getElementById(note.dataset.in);
    assert_not_equals(written, null, `precondition: the block the note was written in (#${note.dataset.in}) should exist`);
    assert_greater_than(note.getClientRects().length, 0, 'precondition: the note should be rendered (#footnote-presentation)');
    const [box, block] = [note.getBoundingClientRect(), written.getBoundingClientRect()];
    if (note.dataset.expect === 'footnote') {
      assert_greater_than_equal(box.top, block.bottom - 1,
        'precondition: the browser should show the note as a footnote, in its notes area below the block it was written in, ' +
        'not in the middle of its text (#presentations, #user-agent-styles)');
    } else {
      assert_less_than(box.top, block.bottom, 'precondition: the note in place should be where it was written (#presentations)');
      assert_greater_than_equal(box.bottom, block.top, 'precondition: the note in place should be where it was written (#presentations)');
    }
  }
  window.STEP_PRECONDITIONS?.[step.id]?.(step);
}

// A browser that has the elements shows footnotes at once; a polyfill loaded with ?polyfill needs a moment, so the
// steps are set up after the page has loaded and rendered.
window.addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(() => {
  for (const step of document.querySelectorAll('.step')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    let precondition = null;
    try {
      assert_step_supported(step);
    } catch (error) {
      precondition = error;
    }
    const pass = document.createElement('button');
    const fail = document.createElement('button');
    pass.type = fail.type = 'button';
    pass.textContent = 'Pass';
    fail.textContent = 'Fail';
    pass.dataset.answer = 'pass';
    fail.dataset.answer = 'fail';
    const answer = new Promise((resolve, reject) => {
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
    });
    answer.catch(() => {});
    step.append(pass, fail);
    if (precondition) {
      pass.disabled = fail.disabled = true;
      step.dataset.result = 'fail';
      const why = document.createElement('p');
      why.className = 'precondition';
      why.textContent = `Failed before you could check it: ${precondition.message}`;
      step.append(why);
    }
    promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
  }
  done();
})));
