// Stand-in for web-platform-tests' /resources/testharnessreport.js, the hook where a test runner collects results.
// In WPT, the runner's own file is served at this path instead.
//
// With ?polyfill in the URL, it loads the proposal's polyfill before the test runs. It also hands the results to
// tools/run-tests.mjs.
if (new URLSearchParams(location.search).has('polyfill')) {
  const proposal = location.pathname.split('/').at(-3);
  const file = { 'linked-form-controls': 'link-attribute.js' }[proposal] ?? `${proposal}.js`;
  // The polyfill gets this script's nonce, so a test with a Content Security Policy can still load it.
  const nonce = document.currentScript?.nonce ? ` nonce="${document.currentScript.nonce}"` : '';
  document.write(`<script src="../polyfill/${file}"${nonce}><\/script>`);
}

window.__testResults = new Promise((resolve) => add_completion_callback((tests, status) => resolve({
  status: status.status,
  message: status.message,
  tests: tests.map(({ name, status, message }) => ({ name, status, message })),
})));
