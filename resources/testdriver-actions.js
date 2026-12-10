// Stand-in for web-platform-tests' /resources/testdriver-actions.js, so the tests run outside a WPT checkout. It loads
// the real file from wpt.live. In WPT, the real file is served at this path instead.
document.write('<script src="https://wpt.live/resources/testdriver-actions.js"><\/script>');
