// Shared by the manual tabs element tests. Each element with data-step is one subtest, answered with its Pass and Fail
// buttons. A step first checks its preconditions by script, and fails at once with its buttons disabled when they don't
// hold, as in a browser without the feature:
//   every tabs element in the step has a selected tab, and shows that tab's content and no other's.
// data-opens="id": Pass stays disabled until the tab with that id has opened, by toggle, and with no change event, since
// the step is about a tab that opens without the user choosing it.
'use strict';

for (const step of document.querySelectorAll('[data-step]')) {
  const title = step.querySelector('h2').textContent.replace(/^\d+\.\s*/, '');
  let precondition = null;
  try {
    assert_true('HTMLTabsElement' in window, 'precondition: this browser has the tabs element (#fallback)');
    const all = step.querySelectorAll('tabs');
    assert_greater_than(all.length, 0, 'precondition: the step has a tabs element');
    for (const tabs of all) {
      assert_true(tabs.selectedTab instanceof HTMLTabElement, 'precondition: a tab is open (#the-selected-tab)');
      const outer = tabs.parentElement.closest('tab');
      if (outer && !outer.open) continue;
      for (const tab of tabs.tabs) {
        const content = [...tab.children].find((child) => child.localName !== 'label');
        if (!content || content.localName === 'tabs') continue;
        // In the content, so that a browser or a polyfill may hide the content in any way.
        const probe = content.appendChild(document.createElement('span'));
        const visible = probe.checkVisibility();
        probe.remove();
        assert_equals(visible, tab.open, `precondition: the content of the tab at ${[...tabs.tabs].indexOf(tab)} shows only if it is open (#layout)`);
      }
    }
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
    step.append(pass, fail);
    const note = document.createElement('p');
    note.className = 'precondition';
    if (precondition) {
      pass.disabled = fail.disabled = true;
      step.dataset.result = 'fail';
      note.textContent = `Failed before you could check it: ${precondition.message}`;
      step.append(note);
    } else if (step.dataset.opens) {
      const tab = document.getElementById(step.dataset.opens);
      let chosen = false;
      pass.disabled = true;
      note.textContent = 'Pass is enabled once the tab has opened.';
      note.setAttribute('role', 'status');
      step.append(note);
      step.addEventListener('change', (event) => { if (event.target.localName === 'tabs') chosen = true; });
      tab.addEventListener('toggle', (event) => {
        if (event.newState !== 'open') return;
        pass.disabled = chosen;
        note.textContent = chosen
          ? 'A change event fired at the tabs. If you clicked a tab, reload the page and start again. If not, press Fail: find-in-page must not fire it.'
          : 'The tab opened, and no change event fired.';
      });
    }
  });
  answer.catch(() => {});
  promise_test(() => (precondition ? Promise.reject(precondition) : answer), title);
}
