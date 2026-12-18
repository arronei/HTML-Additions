// Stand-in for web-platform-tests' /resources/testharnessreport.js, the hook where a test runner collects results.
// In WPT, the runner's own file is served at this path instead.
//
// With ?polyfill in the URL, it loads the proposal's polyfill before the test runs. It also hands the results to
// tools/run-tests.mjs.
if (new URLSearchParams(location.search).has('polyfill')) {
  // The test is somewhere under <proposal>/tests/, such as tests/manual/, so the proposal is the folder above tests/.
  const parts = location.pathname.split('/');
  const at = parts.lastIndexOf('tests');
  const proposal = parts[at - 1];
  const file = { 'linked-form-controls': 'link-attribute.js' }[proposal] ?? `${proposal}.js`;
  // The polyfill gets this script's nonce, so a test with a Content Security Policy can still load it.
  const nonce = document.currentScript?.nonce ? ` nonce="${document.currentScript.nonce}"` : '';
  document.write(`<script src="${parts.slice(0, at).join('/')}/polyfill/${file}"${nonce}><\/script>`);
}

window.__testResults = new Promise((resolve) => add_completion_callback((tests, status) => resolve({
  status: status.status,
  message: status.message,
  tests: tests.map(({ name, status, message }) => ({ name, status, message })),
})));
