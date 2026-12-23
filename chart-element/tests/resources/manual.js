// Shared by the manual tests in manual/. Each element with a data-step attribute is a step that a person judges, and
// becomes one subtest. Every step gets its Pass and Fail buttons at once, so the steps can be done in any order.
//
// First, script checks each step's precondition: the browser has the chart element, each chart in the step is one, and
// charts are laid out, which a chart of two bars on the side shows. In a browser without the feature, or with only its interfaces and styles,
// the step fails at once and its buttons stay disabled, so it can't be marked Pass.
'use strict';

setup({ explicit_timeout: true });

const loaded = new Promise((resolve) => addEventListener('load', resolve));
const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

async function checkPrecondition(root) {
  assert_true('HTMLChartElement' in window, 'precondition: the browser has the chart element (#dom-interface)');
  const charts = root.querySelectorAll('chart');
  assert_greater_than(charts.length, 0, 'precondition: the step has a chart');
  for (const chart of charts) assert_true(chart instanceof HTMLChartElement, 'precondition: the chart is an HTMLChartElement (#dom-interface)');
  const probe = document.createElement('div');
  probe.style.cssText = 'position: absolute; inset: 0 auto auto 0; visibility: hidden';
  probe.innerHTML = '<chart style="inline-size: 300px; block-size: 200px"><data value="10">A</data><data value="20">B</data></chart>';
  document.body.append(probe);
  try {
    await frames();
    const [one, two] = [...probe.querySelectorAll('data')].map((point) => point.getBoundingClientRect().height);
    assert_greater_than(one, 20, 'precondition: charts are laid out: a bar for 10 (#bar-marks)');
    assert_approx_equals(two, 2 * one, 1.5, 'precondition: and one for 20 that is twice as long (#bar-marks)');
  } finally {
    probe.remove();
  }
}

function runManualSteps() {
  // One at a time, so that the probes don't get in each other's way.
  let queue = loaded;
  for (const step of document.querySelectorAll('[data-step]')) {
    const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
    const pass = document.createElement('button');
    const fail = document.createElement('button');
    pass.type = fail.type = 'button';
    pass.textContent = 'Pass';
    fail.textContent = 'Fail';
    pass.disabled = fail.disabled = true;
    step.append(pass, ' ', fail);
    const answer = new Promise((resolve, reject) => {
      pass.onclick = () => { step.dataset.result = 'pass'; resolve(); };
      fail.onclick = () => { step.dataset.result = 'fail'; reject(new Error('the tester saw a different result than the step describes')); };
    });
    answer.catch(() => {});
    const precondition = queue = queue.then(() => checkPrecondition(step)).then(() => {
      pass.disabled = fail.disabled = false;
      return null;
    }, (error) => {
      step.dataset.result = 'fail';
      const note = document.createElement('p');
      note.className = 'precondition';
      note.textContent = `Failed before you could check it: ${error.message}`;
      step.append(note);
      return error;
    });
    promise_test(async () => {
      const error = await precondition;
      if (error) throw error;
      await answer;
    }, title);
  }
}
