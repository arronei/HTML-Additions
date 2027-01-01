'use strict';

window.pwned = 0;

// The test for one state: each state has its own file, because of the many drags.
function testHostileDrops(state) {
  promise_test(async (t) => {
    const ta = await field(t, `richtext="${state}"`);
    for (const markup of [
      '<img src=x onerror=pwned++>',
      '<svg><style><img src=x onerror=pwned++></style></svg>',
      '<math><mtext><table><mglyph><style><!--</style><img title="--&gt;&lt;img src=1 onerror=pwned++&gt;">',
      '<iframe srcdoc="<script>parent.pwned++</script>"></iframe>',
      '<p style="background: url(x)" onclick="pwned++" id="a" class="b"><a href="java\nscript:pwned++">c</a></p>',
      '<button autofocus onfocus="pwned++">x</button><input autofocus onfocus="pwned++">',
      '<del onclick="pwned++" style="position: fixed" id="a">d</del>',
      '<details open ontoggle="pwned++"><summary>a</summary><img src=x onerror=pwned++>b</details>',
    ]) {
      ta.richText = 'html';
      await settle();
      ta.value = '<p>abcd</p>';
      ta.richText = state;
      await settle();
      await drop(t, ta, 2, { 'text/html': `<p>in <b>it</b></p>${markup}`, 'text/plain': 'no' });
      ta.richText = 'html';
      await settle();
      assert_true(ta.valueText.includes('in it'), `precondition: ${markup} was dropped: ${ta.value}`);
      const body = new DOMParser().parseFromString(ta.value, 'text/html').body;
      assert_equals(body.querySelector('img, video, audio, iframe, svg, math, script, style, form, button, input'), null, `none of it survives (#clipboard): ${ta.value}`);
      for (const element of body.querySelectorAll('*')) {
        assert_array_equals(element.getAttributeNames().filter((name) => !(name === 'open' && element.localName === 'details')), [], `no attribute survives (#sanitizing): ${ta.value}`);
      }
    }
    assert_equals(window.pwned, 0, 'nothing ran (#security-privacy)');
  }, `${state}: dropping hostile markup`);
}
