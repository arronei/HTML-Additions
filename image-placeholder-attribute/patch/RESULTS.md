# Image placeholders patch: test results

Every test and check behind the [patch page](README.md)'s Checks table. For anything that didn't pass or didn't run, it says why when that's known, with an excerpt of the test's log.

## Works

**Passed**: 171/171 proposal tests; web_tests: All 24 tests ran as expected.

The proposal's own tests in Chrome with only this feature on, then the patch's web_tests in `wpt_internal/image-placeholder-attribute`.

Ran 2027-01-01 05:43 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

52 tests: 47 passed, 5 skipped.

### Didn't pass or didn't run

- `wpt_internal/image-placeholder-attribute/manual/forced-colors-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/indicators-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/reduced-motion-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/assistive-technology-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/fade-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>47 passed</summary>

- `image-placeholder-attribute/tests/accessibility.html` (2/2 subtests)
- `image-placeholder-attribute/tests/csp.html` (3/3 subtests)
- `image-placeholder-attribute/tests/fetching-held.https.html` (2/2 subtests)
- `image-placeholder-attribute/tests/fetching.html` (3/3 subtests)
- `image-placeholder-attribute/tests/idl.html` (12/12 subtests)
- `image-placeholder-attribute/tests/loading-held.https.html` (7/7 subtests)
- `image-placeholder-attribute/tests/loading-state.html` (28/28 subtests)
- `image-placeholder-attribute/tests/placeholder-shown.https.html` (5/5 subtests)
- `image-placeholder-attribute/tests/presentational-hint.html` (62/62 subtests)
- `image-placeholder-attribute/tests/property.html` (12/12 subtests)
- `image-placeholder-attribute/tests/pseudo-element.html` (15/15 subtests)
- `image-placeholder-attribute/tests/security.html` (2/2 subtests)
- `image-placeholder-attribute/tests/showing-held.https.html` (8/8 subtests)
- `image-placeholder-attribute/tests/reftests/above-content.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/background-placeholder.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/color-fills-content-box.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/gone-when-loaded-or-failed.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/image-not-loaded.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/image-object-fit.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/shimmer-painted.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/spinner-centered.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/spinner-painted.https.html` (1/1 subtests)
- `image-placeholder-attribute/tests/reftests/spinner-pseudo-color.https.html` (1/1 subtests)
- `wpt_internal/image-placeholder-attribute/property.html`
- `wpt_internal/image-placeholder-attribute/accessibility.html`
- `wpt_internal/image-placeholder-attribute/reftests/above-content.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/gone-when-loaded-or-failed.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-not-loaded.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/color-fills-content-box.html`
- `wpt_internal/image-placeholder-attribute/reftests/background-placeholder.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-object-fit.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-centered.https.html`
- `wpt_internal/image-placeholder-attribute/placeholder-shown.https.html`
- `wpt_internal/image-placeholder-attribute/idl.html`
- `wpt_internal/image-placeholder-attribute/security.html`
- `wpt_internal/image-placeholder-attribute/pseudo-element.html`
- `wpt_internal/image-placeholder-attribute/edge-cases.html`
- `wpt_internal/image-placeholder-attribute/fetching.html`
- `wpt_internal/image-placeholder-attribute/loading-state.html`
- `wpt_internal/image-placeholder-attribute/loading-held.https.html`
- `wpt_internal/image-placeholder-attribute/fetching-held.https.html`
- `wpt_internal/image-placeholder-attribute/showing-held.https.html`
- `wpt_internal/image-placeholder-attribute/presentational-hint.html`
- `wpt_internal/image-placeholder-attribute/csp.html`

</details>

## Memory safety

**Passed**: 385 tests ran as expected (379 passed, 6 didn't), 4 didn't: 3 of them also fail without the feature. invisible-image.html, which kept this check red before, passed here. In 300 repeats each it failed 274 times with the feature on, 286 with it off, and 261 in plain Chromium.

The patch's web_tests and the regression folders below, in an AddressSanitizer build with leak detection. A crash, memory error or leak fails a test, even if it passes when run again. A leak doesn't count only if it's as common with the feature off and Chromium's own leak tests show it too.

Ran 2026-12-31 22:44 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), in 49.8 minutes.

396 tests: 379 passed, 7 skipped, 1 unexpected pass, 6 expected failures, 3 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-shown-after-play-before-first-frame.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  CONSOLE ERROR: Uncaught (in promise) NotSupportedError: Failed to execute &#39;addSourceBuffer&#39; on &#39;MediaSource&#39;: The type provided (&#39;video/mp4; codecs=&quot;avc1.4d001e&quot;&#39;) is unsupported.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video-solid-color-frames.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [976533:976801:1231/214229.858310:ERROR:media/filters/ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [976533:976801:1231/214229.859351:ERROR:media/filters/ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [976533:976801:1231/214229.859672:ERROR:media/filters/ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [976533:976533:1231/214229.859792:WARNING:media/filters/ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [976533:976533:1231/214229.860008:ERROR:third_party/blink/renderer/core/html/media/html_media_element.cc:5854] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [976533:976801:1231/214229.860382:ERROR:media/filters/ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [976533:976801:1231/214229.860617:ERROR:media/filters/ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [976533:976533:1231/214229.860645:WARNING:media/filters/ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [976533:976533:1231/214229.860801:ERROR:third_party/blink/renderer/core/html/media/html_media_element.cc:5854] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [976533:976801:1231/214229.861099:ERROR:media/filters/ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [976533:976533:1231/214229.861901:WARNING:media/filters/ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [976533:976533:1231/214229.862049:ERROR:third_party/blink/renderer/core/html/media/html_media_element.cc:5854] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [976533:976533:1231/214229.862476:WARNING:media/filters/ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [976533:976533:1231/214229.862644:ERROR:third_party/blink/renderer/core/html/media/html_media_element.cc:5854] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [976533:976533:1231/214229.863573:WARNING:media/filters/ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/resize-during-playback.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] mp4 video
  +  assert_equals: Expected resize event, but got error event instead expected &quot;resize&quot; but got &quot;error&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video_timeupdate_on_seek.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [968873:969273:1231/214121.384244:ERROR:media/filters/ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [968873:968873:1231/214121.390729:WARNING:media/filters/ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [968873:968873:1231/214121.391023:ERROR:third_party/blink/renderer/core/html/media/html_media_element.cc:5854] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video_initially_paused.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  ALSA lib confmisc.c:855:(parse_card) cannot find card &#39;0&#39;
  ALSA lib conf.c:5208:(_snd_config_evaluate) function snd_func_card_inum returned error: No such file or directory
  ALSA lib confmisc.c:422:(snd_func_concat) error evaluating strings
  ALSA lib conf.c:5208:(_snd_config_evaluate) function snd_func_concat returned error: No such file or directory
  ALSA lib confmisc.c:1342:(snd_func_refer) error evaluating name
  ALSA lib conf.c:5208:(_snd_config_evaluate) function snd_func_refer returned error: No such file or directory
  ALSA lib conf.c:5731:(snd_config_expand) Evaluate error: No such file or directory
  ALSA lib pcm.c:2721:(snd_pcm_open_noupdate) Unknown PCM default
  [969423:969423:1231/214114.112257:ERROR:media/audio/alsa/alsa_util.cc:204] PcmOpen: default,No such file or directory
  ALSA lib confmisc.c:855:(parse_card) cannot find card &#39;0&#39;
  ALSA lib conf.c:5208:(_snd_config_evaluate) function snd_func_card_inum returned error: No such file or directory
  ALSA lib confmisc.c:422:(snd_func_concat) error evaluating strings
  ALSA lib conf.c:5208:(_snd_config_evaluate) function snd_func_concat returned error: No such file or directory
  ALSA lib confmisc.c:1342:(snd_func_refer) error evaluating name
  ALSA lib conf.c:5208:(_snd_config_evaluate) function snd_func_refer returned error: No such file or directory</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-webp-update.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0x7e8c026723e8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-not-fully-active.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-iframe.html`: **expected failure** (TIMEOUT). Chromium's test expectations already expect it to fail: PASS CRASH TIMEOUT FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  Warning: maxDynamicUniformBuffersPerPipelineLayout artificially reduced from 500000 to 16 to fit dynamic offset allocation limit.
  Warning: maxDynamicStorageBuffersPerPipelineLayout artificially reduced from 500000 to 16 to fit dynamic offset allocation limit.
  Warning: maxDynamicUniformBuffersPerPipelineLayout artificially reduced from 72 to 16 to fit dynamic offset allocation limit.
  Warning: maxDynamicStorageBuffersPerPipelineLayout artificially reduced from 64 to 16 to fit dynamic offset allocation limit.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Differences from the expected output (- expected, + actual):
  +This is a testharness.js-based test.
  +[FAIL] Current request microtask handling with multiple tasks.
  +  assert_equals: currentSrc should be http://web-platform.test:8001/images/green.png?0.29389784125626384 expected &quot;http://web-platform.test:8001/images/green.png?0.29389784125626384&quot; but got &quot;&quot;
  +Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations-lazy.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (FAIL TIMEOUT).
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html`: **skipped**. Chromium's TestExpectations skips it ('crbug.com/375209498 crbug.com/568811068 external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html [ Skip Timeout ]')
- `wpt_internal/image-placeholder-attribute/manual/indicators-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `external/wpt/html/semantics/embedded-content/the-img-element/ismap/img-ismap-coordinates-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/assistive-technology-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/fade-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/forced-colors-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.
- `wpt_internal/image-placeholder-attribute/manual/reduced-motion-manual.https.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>379 passed</summary>

- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/404-response-with-actual-image-data.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/Image-constructor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adopt-from-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adoption.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/already-loaded-image-sync-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-image-update.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/attr-img-fetchpriority.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images-onload.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/below-viewport-image-loading-lazy-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/content-type-with-parameters.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/error.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/pixel-density-lifecycle.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/currentSrc-blob-cache.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/data-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-picture.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-settlement-timing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-detached.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-until-move-to-empty-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/dimension-getter-transform.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/disconnected-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-adopt-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-destroyed-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/empty-src-no-current-request.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/picture-resize-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/viewport-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/historical-progress-event.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-alternate-no-store.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-large-scale-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-available.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-below-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-clip-path.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-crossorigin-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-data-url-to-https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-different-crossorigin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-empty-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-001.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-002.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-4.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-5.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-into-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multicol.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multiple-times.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-negative-margin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-referrerpolicy-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow-aspect-ratio.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-srcset.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-subframe-detached-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-use-list-of-available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-zero-intersection-area.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-subpixel-clip.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-srcdoc-relative-uri-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-after-error.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-invalid-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-created-in-active-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-picture-ancestor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-encoding-parse.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-in-synthetic-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-with-containment-and-size.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invalid-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invisible-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-copied-between-controlled-documents.https.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-does-not-coalesce-in-flight-requests.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-matching.https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/many-same-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/move-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/natural-size-orientation.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/naturalWidth-naturalHeight-width-height.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/non-active-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/nonexistent-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-below-viewport-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-dimension-getter.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/null-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/picture-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-attribute-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/responsive-image-select-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/reuse-img.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/scrolling-below-viewport-image-lazy-loading-in-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/implicit-sizes-ignores-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-display-none.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-quirks-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-standards-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-width-1000px.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-dynamic-attributes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-many-commas-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-resize-observer-removes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-unrendered.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-001.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-002.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-media-outside-doc.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset-natural-size-in-dynamic-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/avoid-reload-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/parse-a-srcset-attribute.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d-cached.tentative.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-cached.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom-change.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-media-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-w-reselect-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-image-subpixel-size-loads.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-density-vs-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-with-external-stylesheet.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-zero-height-with-viewbox.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-media.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-src-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/fail-to-resolve.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/lazy-out-of-band-load.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/not-broken-while-load-task-scheduled.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-source-set.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/usemap-casing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/width-height-attribute-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/intrinsic_sizes.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-import-to-inactive-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-autoplay-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-autoplay-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-below-viewport-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-disconnected.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-in-viewport.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-load-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-not-rendered.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-poster-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-resume-on-loading-attribute-change.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-source-inserted-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-source-poster-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-window-onload.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-preload-auto-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-preload-metadata-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-poster-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-clone-template.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-shown-preload-auto.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-tabindex.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-transparent-controls.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_content_image.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_content_text.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_crash_empty_src.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_dynamic_poster_absolute.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_dynamic_poster_relative.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_size_preserved_after_ended.html`
- `wpt_internal/image-placeholder-attribute/accessibility.html`
- `wpt_internal/image-placeholder-attribute/csp.html`
- `wpt_internal/image-placeholder-attribute/edge-cases.html`
- `wpt_internal/image-placeholder-attribute/fetching-held.https.html`
- `wpt_internal/image-placeholder-attribute/fetching.html`
- `wpt_internal/image-placeholder-attribute/idl.html`
- `wpt_internal/image-placeholder-attribute/loading-held.https.html`
- `wpt_internal/image-placeholder-attribute/loading-state.html`
- `wpt_internal/image-placeholder-attribute/placeholder-shown.https.html`
- `wpt_internal/image-placeholder-attribute/presentational-hint.html`
- `wpt_internal/image-placeholder-attribute/property.html`
- `wpt_internal/image-placeholder-attribute/pseudo-element.html`
- `wpt_internal/image-placeholder-attribute/reftests/above-content.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/background-placeholder.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/color-fills-content-box.html`
- `wpt_internal/image-placeholder-attribute/reftests/gone-when-loaded-or-failed.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-not-loaded.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/image-object-fit.html`
- `wpt_internal/image-placeholder-attribute/reftests/shimmer-painted.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-centered.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-painted.https.html`
- `wpt_internal/image-placeholder-attribute/reftests/spinner-pseudo-color.https.html`
- `wpt_internal/image-placeholder-attribute/security.html`
- `wpt_internal/image-placeholder-attribute/showing-held.https.html`

</details>

## Regressions

**Passed**: 361 tests ran as expected, 4 didn't: 3 of them also fail without the feature.

Chromium's existing web_tests in the folders patch.json lists, with the feature on. A test counts if it fails with the patch and not without it, or if it only passes some of the time and that isn't shown to happen without the patch too.

Ran 2026-12-30 05:56 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259).

367 tests: 355 passed, 2 skipped, 1 unexpected pass, 6 expected failures, 3 known failures.

### Didn't pass or didn't run

- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-shown-after-play-before-first-frame.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [49932:42028:1229/202607.744:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [49932:42028:1229/202607.744:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  CONSOLE ERROR: Uncaught (in promise) NotSupportedError: Failed to execute &#39;addSourceBuffer&#39; on &#39;MediaSource&#39;: The type provided (&#39;video/mp4; codecs=&quot;avc1.4d001e&quot;&#39;) is unsupported.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/resize-during-playback.html`: **known failure** (FAIL FAIL FAIL FAIL). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] mp4 video
    assert_equals: Expected resize event, but got error event instead expected &quot;resize&quot; but got &quot;error&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video-solid-color-frames.html`: **known failure** (TIMEOUT TIMEOUT TIMEOUT TIMEOUT). Also fails with every proposal feature turned off in this build, four times out of four, so no proposal caused it.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [40536:17976:1229/202717.804:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [40536:16292:1229/202717.804:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [40536:16292:1229/202717.804:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5882] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [40536:17976:1229/202717.815:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [40536:16292:1229/202717.816:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [40536:17976:1229/202717.816:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [40536:16292:1229/202717.816:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5882] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [40536:17976:1229/202717.816:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [40536:16292:1229/202717.816:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [40536:16292:1229/202717.816:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5882] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [40536:16292:1229/202717.817:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [40536:16292:1229/202717.817:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5882] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}
  [40536:17976:1229/202717.825:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [40536:16292:1229/202717.825:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [40536:16292:1229/202717.825:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5882] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask-002.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Test output:
  This is a testharness.js-based test.
  [FAIL] Current request microtask handling with multiple tasks.
    assert_equals: currentSrc should be http://web-platform.test:8001/images/green.png?0.3692207910648888 expected &quot;http://web-platform.test:8001/images/green.png?0.3692207910648888&quot; but got &quot;&quot;
  Harness: the test ran to completion.</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-iframe.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: CRASH PASS FAIL TIMEOUT.
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-not-fully-active.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-webp-update.tentative.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 000023CC02107530 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video_initially_paused.html`: **expected failure** (FAIL). Chromium's test expectations already expect it to fail: FAIL.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  There are 1 documents currently alive:
  - Document 0000353C0210EAD8 URL: about:blank?reset-web-test</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-video-element/video_timeupdate_on_seek.html`: **expected failure** (TIMEOUT (alone: TIMEOUT)). Chromium's test expectations already expect it to fail: TIMEOUT.
  <details><summary>Log excerpt</summary>

  <pre>Error output:
  [43660:49524:1229/203534.574:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:139] Failed to enum adapter by LUID
  [43660:49524:1229/203534.574:ERROR:media\gpu\gpu_video_encode_accelerator_factory.cc:161] Failed to get an adapter by LUID
  [26400:7864:1229/203534.584:ERROR:media\filters\ffmpeg_demuxer.cc:1702] FFmpegDemuxer: no supported streams
  [26400:53480:1229/203534.590:WARNING:media\filters\ffmpeg_demuxer.cc:1704] PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS
  [26400:53480:1229/203534.590:ERROR:third_party\blink\renderer\core\html\media\html_media_element.cc:5882] SetError: {code=4, message=&quot;PipelineStatus::DEMUXER_ERROR_NO_SUPPORTED_STREAMS: FFmpegDemuxer: no supported streams&quot;}</pre>

  </details>
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations-lazy.html`: **unexpected pass** (PASS). Passes with the patch; Chromium's test expectations say it fails (TIMEOUT FAIL).
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html`: **skipped**. Chromium's TestExpectations skips it (`crbug.com/375209498 crbug.com/568811068 external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/src-then-lazy-load.html [ Skip Timeout ]`)
- `external/wpt/html/semantics/embedded-content/the-img-element/ismap/img-ismap-coordinates-manual.html`: **skipped**. A manual test: it needs a person, so run_web_tests never runs it.

<details markdown="1"><summary>355 passed</summary>

- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/current-request-microtask.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/not-broken-while-load-task-scheduled.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/lazy-out-of-band-load.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-image-data/fail-to-resolve.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-srcdoc-relative-uri-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/basic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/pixel-density-lifecycle.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/current-pixel-density/error.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-srcset.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-001.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images-onload.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-with-external-stylesheet.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-path-changes-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-picture.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-with-quick-attach.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-settlement-timing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode-svg.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/decode/image-decode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-dynamic-attributes.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-002.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-display-none.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-unrendered.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-resize-observer-removes-auto.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-many-commas-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-dynamic-001.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-quirks-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-width-1000px.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/implicit-sizes-ignores-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/sizes-auto-rendering-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/sizes/parse-a-sizes-attribute-standards-mode.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/viewport-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/environment-changes/picture-resize-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/avoid-reload-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-zoom-change.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/parse-a-srcset-attribute.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-media-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/srcset-w-reselect-on-resize.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-2d-cached.tentative.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset/select-an-image-source-cached.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/already-loaded-image-sync-width.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-created-in-active-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-zero-intersection-area.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-different-crossorigin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/empty-src-no-current-request.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-negative-margin.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-into-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/remove-attribute-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-the-source-set.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-clip-path.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-media-outside-doc.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-density-vs-zoom.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/picture-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal-far.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-picture-ancestor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-crossorigin-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/dimension-getter-transform.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-invalid-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-in-synthetic-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/below-viewport-image-loading-lazy-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-media.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/responsive-image-select-print.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-adopt-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/move-element-and-scroll.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-subframe-detached-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/null-image-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-complete-after-error.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/content-type-with-parameters.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-src-encoding-parse.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-available.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multiple-times.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/many-same-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-move-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/source-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-multicol.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invalid-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adoption.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/usemap-casing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/nonexistent-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/data-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/disconnected-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-cross-origin-iframe-002.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-until-move-to-empty-source.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/attr-img-fetchpriority.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/naturalWidth-naturalHeight-width-height.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-horizontal.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-matching.https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img-with-containment-and-size.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/srcset-natural-size-in-dynamic-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/animated-image-update.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/update-src-complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-data-url-to-https.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/404-response-with-actual-image-data.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/natural-size-orientation.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-script-disabled-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-subpixel-clip.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-image-subpixel-size-loads.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/historical-progress-event.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/scrolling-below-viewport-image-lazy-loading-in-iframe.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/img.complete.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-5.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-slow-aspect-ratio.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-copied-between-controlled-documents.https.optional.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-3.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-base-url-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/reuse-img.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-2.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested-4.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-empty-src.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/non-active-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-below-viewport-image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/document-destroyed-crash.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/not-rendered-dimension-getter.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/svg-img-zero-height-with-viewbox.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-alternate-no-store.window.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/invisible-image.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/width-height-attribute-parsing.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/Image-constructor.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-below-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-compositing-large-scale-change.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-scroller-nested.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-in-viewport-dynamic.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/adopt-from-image-document.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/delay-load-event-detached.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-base-url.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/currentSrc-blob-cache.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-use-list-of-available-images.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-relevant-mutations.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/image-loading-lazy-referrerpolicy-change.sub.html`
- `external/wpt/html/semantics/embedded-content/the-img-element/list-of-available-images-does-not-coalesce-in-flight-requests.sub.tentative.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_content_text.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-clone-template.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-autoplay-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-source-poster-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-source-inserted-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-resume-on-loading-attribute-change.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_content_image.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-in-viewport.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-window-onload.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_size_preserved_after_ended.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-preload-metadata-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_crash_empty_src.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_dynamic_poster_absolute.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video_dynamic_poster_relative.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-in-scroller.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-poster-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-poster-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-poster-shown-preload-auto.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-disconnected.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-autoplay-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-deferred.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-import-to-inactive-document-crash.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-eager.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-transparent-controls.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-load-when-visible.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/intrinsic_sizes.htm`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-tabindex.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-not-rendered.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-to-eager.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-lazy-below-viewport-load-event.html`
- `external/wpt/html/semantics/embedded-content/the-video-element/video-loading-load-preload-auto-deferred.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos-search-text.tentative.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties-in-animation.html`
- `external/wpt/css/css-pseudo/parsing/tree-abiding-pseudo-elements.html`
- `external/wpt/css/css-pseudo/parsing/highlight-pseudos.html`
- `external/wpt/css/css-pseudo/parsing/marker-supported-properties.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/defined.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/crashtests/nth-child-of-attribute-crash.html`
- `external/wpt/css/selectors/invalidation/crashtests/has-pseudoclass-only-crash.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-003.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/negated-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/host-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr-largedom.html`
- `external/wpt/css/selectors/invalidation/negated-has-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/dir-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/negated-last-of-type-invalidation.html`
- `external/wpt/css/selectors/invalidation/has-in-parent-position.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute-xml.xhtml`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/defined-in-has.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-002.html`
- `external/wpt/css/selectors/invalidation/attribute-or-elemental-selectors-in-has.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-first-in-sibling-chain.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/any-link-attribute-removal.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-document-element.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-004.html`
- `external/wpt/css/selectors/invalidation/attribute-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/any-link-pseudo.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class.html`
- `external/wpt/css/selectors/invalidation/is.html`
- `external/wpt/css/selectors/invalidation/child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/not-002.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-with-not.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-multiple-document-elements.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/sheet-attribute-selector.html`
- `external/wpt/css/selectors/invalidation/has-maybe-featureless.html`
- `external/wpt/css/selectors/invalidation/nth-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/sibling.html`
- `external/wpt/css/selectors/invalidation/has-pseudoclass-only.html`
- `external/wpt/css/selectors/invalidation/negated-nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/part-dir.html`
- `external/wpt/css/selectors/invalidation/has-in-adjacent-position.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has-xhtml.xhtml`
- `external/wpt/css/selectors/invalidation/has-css-nesting-shared.html`
- `external/wpt/css/selectors/invalidation/class-id-attr.html`
- `external/wpt/css/selectors/invalidation/has-with-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has-display-none.html`
- `external/wpt/css/selectors/invalidation/input-in-range-disabled-crash.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child.html`
- `external/wpt/css/selectors/invalidation/sheet-going-away-001.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-id-prefix.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/has-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/enabled-disabled.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element-subject-child-mutation.html`
- `external/wpt/css/selectors/invalidation/placeholder-shown.html`
- `external/wpt/css/selectors/invalidation/focus-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/part-lang.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-is.html`
- `external/wpt/css/selectors/invalidation/first-child-last-child.html`
- `external/wpt/css/selectors/invalidation/has-complexity.html`
- `external/wpt/css/selectors/invalidation/input-in-range-with-disabled.html`
- `external/wpt/css/selectors/invalidation/is-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/state-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-is.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-attr.html`
- `external/wpt/css/selectors/invalidation/negated-nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree-002.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-headingoffset.html`
- `external/wpt/css/selectors/invalidation/is-where-pseudo-containing-hard-pseudo-and-never-matching.html`
- `external/wpt/css/selectors/invalidation/nth-child-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/location-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-is.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-001-crash.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-complex-in-has.html`
- `external/wpt/css/selectors/invalidation/option-disabled-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/has-sibling-propagation.html`
- `external/wpt/css/selectors/invalidation/has-in-sibling-position.html`
- `external/wpt/css/selectors/invalidation/attribute.html`
- `external/wpt/css/selectors/invalidation/input-in-range-in-has-with-readonly.html`
- `external/wpt/css/selectors/invalidation/nth-child-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-class.html`
- `external/wpt/css/selectors/invalidation/user-action-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nth-child-sibling-remove.html`
- `external/wpt/css/selectors/invalidation/typed-child-indexed-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-complex.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/input-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/fullscreen-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/nth-of-namespace-class-invalidation-crash.html`
- `external/wpt/css/selectors/invalidation/not-001.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-001.html`
- `external/wpt/css/selectors/invalidation/has-append-first-node.html`
- `external/wpt/css/selectors/invalidation/media-pseudo-classes-in-has.html`
- `external/wpt/css/selectors/invalidation/hover-active-pseudo-classes-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/negated-is-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-003-crash.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-after-removing-non-first-element.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-when-sibling-changes.html`
- `external/wpt/css/selectors/invalidation/user-valid-user-invalid.html`
- `external/wpt/css/selectors/invalidation/negated-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-has.html`
- `external/wpt/css/selectors/invalidation/negated-never-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/has-shared-argument-multiple-rules.html`
- `external/wpt/css/selectors/invalidation/part-pseudo.html`
- `external/wpt/css/selectors/invalidation/has-in-ancestor-position.html`
- `external/wpt/css/selectors/invalidation/has-custom-state-crash.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-has.html`
- `external/wpt/css/selectors/invalidation/insert-sibling-002.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-ids.html`
- `external/wpt/css/selectors/invalidation/negated-first-of-type-in-nonsubject-position.html`
- `external/wpt/css/selectors/invalidation/has-non-identifying-compound-insertion.html`
- `external/wpt/css/selectors/invalidation/subject-has-invalidation-with-display-none-anchor-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-whole-subtree.html`
- `external/wpt/css/selectors/invalidation/has-in-is-non-subject-compound.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-in-shadow-root.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-in-ancestor.html`
- `external/wpt/css/selectors/invalidation/negated-is-always-matches-negated-last-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/selectorText-dynamic-001.html`
- `external/wpt/css/selectors/invalidation/empty-pseudo-child-changes.html`
- `external/wpt/css/selectors/invalidation/has-with-nesting-parent-containing-hover.html`
- `external/wpt/css/selectors/invalidation/has-invalidation-for-wiping-an-element.html`
- `external/wpt/css/selectors/invalidation/host-has-shadow-tree-element-at-subject-position.html`
- `external/wpt/css/selectors/invalidation/modal-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/lang-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-containing-ancestor.html`
- `external/wpt/css/selectors/invalidation/open-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/nth-last-child-of-class-prefix.html`
- `external/wpt/css/selectors/invalidation/where.html`
- `external/wpt/css/selectors/invalidation/has-sibling-insertion-removal.html`
- `external/wpt/css/selectors/invalidation/target-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/not-pseudo-containing-sibling-relationship-in-has.html`
- `external/wpt/css/selectors/invalidation/host-context-pseudo-class-in-has.html`
- `external/wpt/css/selectors/invalidation/id-added-and-removed.html`
- `external/wpt/css/selectors/invalidation/has-unstyled.html`
- `external/wpt/css/selectors/invalidation/quirks-mode-stylesheet-dynamic-add-001.html`
- `external/wpt/css/selectors/invalidation/has-with-is-child-combinator.html`
- `external/wpt/css/selectors/invalidation/media-loading-pseudo-classes-in-has.sub.html`
- `external/wpt/css/selectors/invalidation/heading-pseudo-class-in-has-with-slot-reassignment.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-sibling.html`
- `external/wpt/css/selectors/invalidation/link-pseudo-in-has.html`
- `external/wpt/css/selectors/invalidation/input-children-changed.html`
- `external/wpt/css/selectors/invalidation/negated-always-matches-negated-first-of-type-when-ancestor-changes.html`
- `external/wpt/css/selectors/invalidation/svg-mixed-case-attribute.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-checked.html`
- `external/wpt/css/selectors/invalidation/has-pseudo-element.html`
- `external/wpt/css/selectors/invalidation/nth-child-of-pseudo-class.html`
- `external/wpt/css/selectors/invalidation/has-side-effect.html`
- `external/wpt/css/selectors/invalidation/has-nested-pseudo-002-crash.html`

</details>

## Performance

**Passed**: blink_perf.css -0.4% overall (slowest story LoadBootstrapBlog_html_1 12.7%); blink_perf.dom -0.3% overall (slowest story select_open_picker_html_1 1.9%). Medians of 3 rounds on a shared PC; fails above 10%.

Chromium's blink_perf suites, with the feature on and off in the same build, alternating, medians of 3 rounds. A suite fails if it's more than 10% slower overall. Each story's change is listed. A side measurement that's 0 ms in most samples is compared by the time it adds to its story; it runs on a PC that's also in use, so single stories are noisy. A story that gives a number only with the feature off fails its suite.

Ran 2027-01-01 12:48 UTC on Chromium [`37b5b9c89f`](https://chromium.googlesource.com/chromium/src/+/37b5b9c89f40f48dfe28fd1b0fdc83cf9303f259), on Windows, in 123.1 minutes.

175 stories: 174 passed, 1 slower.

### Didn't pass or didn't run

- `blink_perf.css/LoadBootstrapBlog_html_1 (CSSParserImpl::parseStyleSheet.parse)`: **slower** (12.7%). More than 10% slower with the feature on.

<details markdown="1"><summary>174 passed</summary>

- `blink_perf.css/AtScopeAncestor_html_1 (AtScopeAncestor)` (0.5%)
- `blink_perf.css/AtScopeInsertion_html_1 (AtScopeInsertion)` (0.3%)
- `blink_perf.css/AtScope_html_1 (AtScope)` (0.5%)
- `blink_perf.css/AttributeDescendantSelector_html_1 (AttributeDescendantSelector)` (-0.2%)
- `blink_perf.css/BigContainerQuery_html_1 (BigContainerQuery)` (0.6%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (ChangeStyleChildClassSelector)` (-2.1%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::updateStyle)` (-1.5%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::recalcStyle)` (-1.4%)
- `blink_perf.css/ChangeStyleChildClassSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (ChangeStyleChildElementSelectors)` (0.4%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::updateStyle)` (0%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::recalcStyle)` (-0%)
- `blink_perf.css/ChangeStyleChildElementSelectors_html_1 (Document::rebuildLayoutTree)` (0.006 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleCSSVariableRecalc_html_1 (ChangeStyleCSSVariableRecalc)` (-0.5%)
- `blink_perf.css/ChangeStyleCustomPropertyDeclaration_html_1 (ChangeStyleCustomPropertyDeclaration)` (0.9%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (ChangeStyleElementSelector)` (1.3%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::updateStyle)` (9.8%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::recalcStyle)` (9.2%)
- `blink_perf.css/ChangeStyleElementSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (ChangeStyleGrandChildElementSelector)` (-1.3%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::updateStyle)` (1.2%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::recalcStyle)` (1.3%)
- `blink_perf.css/ChangeStyleGrandChildElementSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (ChangeStyleMultipleClassSelector)` (0%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::updateStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleMultipleClassSelector_html_1 (Document::recalcStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector)` (-0.6%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::updateStyle)` (0.6%)
- `blink_perf.css/ChangeStyleMultipleQualifiedDataAttributesWithValuesSelector_html_1 (Document::recalcStyle)` (0.7%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (ChangeStyleNestedPseudoSelector)` (-1.6%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::recalcStyle)` (0.4%)
- `blink_perf.css/ChangeStyleNestedPseudoSelector_html_1 (Document::rebuildLayoutTree)` (-6.8%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (ChangeStyleNewRuleInExistingStylesheet)` (0.6%)
- `blink_perf.css/ChangeStyleNewRuleInExistingStylesheet_html_1 (Document::updateStyle)` (4.1%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (ChangeStylePairOfNthChildSelector)` (3.1%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::updateStyle)` (4%)
- `blink_perf.css/ChangeStylePairOfNthChildSelector_html_1 (Document::recalcStyle)` (3%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (ChangeStylePartialAttributeMatchingSelector)` (0.5%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::updateStyle)` (0.7%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::recalcStyle)` (0.6%)
- `blink_perf.css/ChangeStylePartialAttributeMatchingSelector_html_1 (Document::rebuildLayoutTree)` (0 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (ChangeStyleQualifiedDataAttributeSelector)` (-0%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (-0.7%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (-0.7%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleQualifiedDataAttributeWithValueSelector)` (0.4%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (2.3%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (2.3%)
- `blink_perf.css/ChangeStyleQualifiedDataAttributeWithValueSelector_html_1 (Document::rebuildLayoutTree)` (0.007 ms with it off, 0.006 ms on)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (ChangeStyleShallowTree)` (0.2%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::updateStyle)` (0.6%)
- `blink_perf.css/ChangeStyleShallowTree_html_1 (Document::recalcStyle)` (-0.2%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (ChangeStyleSingleClassSelector)` (-2.5%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::updateStyle)` (-1.1%)
- `blink_perf.css/ChangeStyleSingleClassSelector_html_1 (Document::recalcStyle)` (-0.9%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (ChangeStyleSingleNthChildSelector)` (1.6%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::updateStyle)` (0.2%)
- `blink_perf.css/ChangeStyleSingleNthChildSelector_html_1 (Document::recalcStyle)` (0.4%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (ChangeStyleSinglePseudoSelector)` (1.3%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::updateStyle)` (0.4%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::recalcStyle)` (2.5%)
- `blink_perf.css/ChangeStyleSinglePseudoSelector_html_1 (Document::rebuildLayoutTree)` (-0.4%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (ChangeStyleUniversalSelector)` (0.4%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::updateStyle)` (-0.4%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::recalcStyle)` (-0.5%)
- `blink_perf.css/ChangeStyleUniversalSelector_html_1 (Document::rebuildLayoutTree)` (0.006 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (ChangeStyleUnqualifiedDataAttributeSelector)` (1.2%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::updateStyle)` (0.6%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeSelector_html_1 (Document::recalcStyle)` (0.5%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (ChangeStyleUnqualifiedDataAttributeWithValueSelector)` (-0.4%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::updateStyle)` (-2.3%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::recalcStyle)` (-2.2%)
- `blink_perf.css/ChangeStyleUnqualifiedDataAttributeWithValueSelector_html_1 (Document::rebuildLayoutTree)` (0.006 ms with it off, 0 ms on)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (ChangeStyleUnrelatedAttributeSelector)` (0.4%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::updateStyle)` (1.9%)
- `blink_perf.css/ChangeStyleUnrelatedAttributeSelector_html_1 (Document::recalcStyle)` (3.6%)
- `blink_perf.css/ClassDescendantSelector_html_1 (ClassDescendantSelector)` (0.3%)
- `blink_perf.css/ClassInvalidation_html_1 (ClassInvalidation)` (-0.1%)
- `blink_perf.css/CSSCountersCreate_html_1 (CSSCountersCreate)` (-0%)
- `blink_perf.css/CSSCountersReversedCreate1_html_1 (CSSCountersReversedCreate1)` (-0.9%)
- `blink_perf.css/CSSCountersReversedCreate2_html_1 (CSSCountersReversedCreate2)` (-0.3%)
- `blink_perf.css/CSSCountersReversedCreate3_html_1 (CSSCountersReversedCreate3)` (0.1%)
- `blink_perf.css/CSSLogicalDirection_html_1 (CSSLogicalDirection)` (-0.1%)
- `blink_perf.css/CSSPropertySetterGetterMethods_html_1 (CSSPropertySetterGetterMethods)` (0.1%)
- `blink_perf.css/CSSPropertySetterGetter_html_1 (CSSPropertySetterGetter)` (-0.1%)
- `blink_perf.css/CSSPropertyUpdateValue_html_1 (CSSPropertyUpdateValue)` (-0.3%)
- `blink_perf.css/CSSQuotesCreate_html_1 (CSSQuotesCreate)` (-0.3%)
- `blink_perf.css/CustomPropertiesCascade_html_1 (CustomPropertiesCascade)` (0.5%)
- `blink_perf.css/CustomPropertiesDependency_html_1 (CustomPropertiesDependency)` (0.1%)
- `blink_perf.css/CustomPropertiesIdenticalSets_html_1 (CustomPropertiesIdenticalSets)` (1.5%)
- `blink_perf.css/CustomPropertiesLargeRootSet_html_1 (CustomPropertiesLargeRootSet)` (0.6%)
- `blink_perf.css/CustomPropertiesNonRootInheritance_html_1 (CustomPropertiesNonRootInheritance)` (0%)
- `blink_perf.css/CustomPropertiesPendingSubstitution_html_1 (CustomPropertiesPendingSubstitution)` (-0.2%)
- `blink_perf.css/CustomPropertiesRootInheritance_html_1 (CustomPropertiesRootInheritance)` (0%)
- `blink_perf.css/CustomPropertiesVarAlias_html_1 (CustomPropertiesVarAlias)` (-0.3%)
- `blink_perf.css/ExplicitInheritance_html_1 (ExplicitInheritance)` (-0.3%)
- `blink_perf.css/FocusUpdate_html_1 (FocusUpdate)` (-0.5%)
- `blink_perf.css/HasDescendantInAncestorPositionInvalidation_html_1 (HasDescendantInAncestorPositionInvalidation)` (0%)
- `blink_perf.css/HasDescendantInvalidationAllSubjects_html_1 (HasDescendantInvalidationAllSubjects)` (0%)
- `blink_perf.css/HasDescendantInvalidationMultipleSubjects_html_1 (HasDescendantInvalidationMultipleSubjects)` (0.1%)
- `blink_perf.css/HasDescendantInvalidationWith1NonMatchingHasRule_html_1 (HasDescendantInvalidationWith1NonMatchingHasRule)` (0.1%)
- `blink_perf.css/HasDescendantInvalidationWithMultipleNonMatchingHasRules_html_1 (HasDescendantInvalidationWithMultipleNonMatchingHasRules)` (-0.3%)
- `blink_perf.css/HasDescendantInvalidationWithoutNonMatchingHasRule_html_1 (HasDescendantInvalidationWithoutNonMatchingHasRule)` (0.2%)
- `blink_perf.css/HasDescendantInvalidation_html_1 (HasDescendantInvalidation)` (-0.1%)
- `blink_perf.css/HasInvalidationFiltering_html_1 (HasInvalidationFiltering)` (0.1%)
- `blink_perf.css/HasSiblingDescendantInvalidationAllSubjects_html_1 (HasSiblingDescendantInvalidationAllSubjects)` (0%)
- `blink_perf.css/HasSiblingDescendantInvalidation_html_1 (HasSiblingDescendantInvalidation)` (0.1%)
- `blink_perf.css/HasSiblingInvalidationAllSubjects_html_1 (HasSiblingInvalidationAllSubjects)` (0.7%)
- `blink_perf.css/HasSiblingInvalidation_html_1 (HasSiblingInvalidation)` (0.2%)
- `blink_perf.css/HighlightInheritanceRecalc_html_1 (HighlightInheritanceRecalc)` (-1.1%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (HighlightInheritanceSelected)` (0.1%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::updateStyle)` (0.1%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (Document::recalcStyle)` (0.1%)
- `blink_perf.css/HighlightInheritanceSelected_html_1 (LocalFrameView::RunPaintLifecyclePhase)` (0.1%)
- `blink_perf.css/ImplicitAtScopeInsertion_html_1 (ImplicitAtScopeInsertion)` (0.4%)
- `blink_perf.css/ImplicitAtScopeMatching_html_1 (ImplicitAtScopeMatching)` (-17%)
- `blink_perf.css/ImplicitAtScope_html_1 (ImplicitAtScope)` (-19.5%)
- `blink_perf.css/ImplicitScopeShared_html_1 (ImplicitScopeShared)` (-1.1%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (LoadBootstrapBlog)` (0.4%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::updateStyle)` (7%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::recalcStyle)` (7.6%)
- `blink_perf.css/LoadBootstrapBlog_html_1 (Document::rebuildLayoutTree)` (2.2%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (LoadMaterializeStarterPage)` (0.8%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (CSSParserImpl::parseStyleSheet.parse)` (0.2%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::updateStyle)` (1%)
- `blink_perf.css/LoadMaterializeStarterPage_html_1 (Document::recalcStyle)` (0.9%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (LoadSemanticPageExample)` (0.2%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (CSSParserImpl::parseStyleSheet.parse)` (0.4%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::updateStyle)` (1.1%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::recalcStyle)` (1.6%)
- `blink_perf.css/LoadSemanticPageExample_html_1 (Document::rebuildLayoutTree)` (0.5%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (MixinInvalidationManyShadows)` (0.6%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetCollection::updateMixins)` (0.7%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (-58.7%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (-1%)
- `blink_perf.css/MixinInvalidationManyShadows_html_1 (Document::recalcStyle)` (0.3%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (MixinInvalidationOneShadow)` (0.2%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetCollection::updateMixins)` (2.1%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleEngine::invalidateMixinDependentTreeScopes)` (1.5%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (StyleSheetContents::rebuildRuleSetForMixins)` (0.4%)
- `blink_perf.css/MixinInvalidationOneShadow_html_1 (Document::recalcStyle)` (-0.2%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (MixinUnrelatedStyleChange)` (-0.8%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (StyleSheetCollection::updateMixins)` (-2.8%)
- `blink_perf.css/MixinUnrelatedStyleChange_html_1 (Document::recalcStyle)` (0.036 ms with it off, 0 ms on)
- `blink_perf.css/ModifySelectorText_html_1 (ModifySelectorText)` (0.7%)
- `blink_perf.css/NamedContainerLookup_html_1 (NamedContainerLookup)` (0.8%)
- `blink_perf.css/NestingIdentInvalidValue_html_1 (NestingIdentInvalidValue)` (0.2%)
- `blink_perf.css/NestingIdentKnownProperty_html_1 (NestingIdentKnownProperty)` (-0.3%)
- `blink_perf.css/NestingIdentLeadingBraces_html_1 (NestingIdentLeadingBraces)` (-0.4%)
- `blink_perf.css/NestingIdentNonProperty_html_1 (NestingIdentNonProperty)` (0%)
- `blink_perf.css/PseudoClassSelectors_html_1 (PseudoClassSelectors)` (-0.2%)
- `blink_perf.css/ScrollbarPseudoSelector_html_1 (ScrollbarPseudoSelector)` (1%)
- `blink_perf.css/SelectorCountScaling_html_1 (SelectorCountScaling)` (-0.4%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_connected_html_1 (child-list-mutation-with-unrelated-observer-connected)` (0.4%)
- `blink_perf.dom/child_list_mutation_with_unrelated_observer_html_1 (child-list-mutation-with-unrelated-observer)` (0%)
- `blink_perf.dom/clone_node_containing_form_elements_inserted_into_collection_html_1 (clone-node-containing-form-elements-inserted-into-collection)` (0.1%)
- `blink_perf.dom/customizable_select_single_add_html_1 (customizable-select-single-add)` (-0.4%)
- `blink_perf.dom/customizable_select_single_remove_html_1 (customizable-select-single-remove)` (-0.2%)
- `blink_perf.dom/custom_element_default_style_html_1 (custom-element-default-style)` (-0.1%)
- `blink_perf.dom/custom_element_default_style_with_shadow_html_1 (custom-element-default-style-with-shadow)` (-0.6%)
- `blink_perf.dom/deep_tree_clonenode_html_1 (deep-tree-clonenode)` (-4.2%)
- `blink_perf.dom/insert_text_with_dir_auto_html_1 (insert-text-with-dir-auto)` (0.1%)
- `blink_perf.dom/long_sibling_list_html_1 (long-sibling-list)` (-0.7%)
- `blink_perf.dom/modify_element_classname_html_1 (modify-element-classname)` (-0.2%)
- `blink_perf.dom/modify_element_id_html_1 (modify-element-id)` (-0.6%)
- `blink_perf.dom/modify_element_title_html_1 (modify-element-title)` (1.2%)
- `blink_perf.dom/range_get_client_rects_deep_tree_html_1 (range-get-client-rects-deep-tree)` (-1.4%)
- `blink_perf.dom/range_select_node_html_1 (range-select-node)` (-0.3%)
- `blink_perf.dom/remove_text_nodes_under_subtree_observer_html_1 (remove-text-nodes-under-subtree-observer)` (-1.2%)
- `blink_perf.dom/replace_text_with_dir_auto_html_1 (replace-text-with-dir-auto)` (0.2%)
- `blink_perf.dom/select_multiple_add_html_1 (select-multiple-add)` (-0.9%)
- `blink_perf.dom/select_open_picker_html_1 (select-open-picker)` (1.9%)
- `blink_perf.dom/select_single_add_html_1 (select-single-add)` (-0.4%)
- `blink_perf.dom/select_single_remove_html_1 (select-single-remove)` (-0.1%)

</details>

## Security review

**Passed**

The patch writer's review against Chromium's security guidelines.

The attribute value is parsed with the existing CSS color parser and KURL; no new parsing code, buffers or arithmetic on untrusted input. A placeholder url() is fetched through the standard CSS image path (StylePendingImage, ElementStyleResources), so CSP img-src, CORS mode, referrer policy and the memory cache apply as for background-image, and the image is only painted, never exposed to drawImage(), createImageBitmap() or naturalWidth. The painter draws only into the element's own display items with fixed geometry clamped to its box. :stalled exposes nothing that load and progress timing don't already. New Oilpan members (StyleImagePlaceholder::image_, PseudoElementData::image_placeholder_) are traced; the repaint and stall timers are TaskHandles bound with WrapWeakPersistent and cancelled on Dispose and state changes. Restyles requested from image callbacks are skipped during style recalc, so no script or DOM mutation runs during style, layout or paint.

The last change adds `:image-placeholder-shown`. It matches while an image's placeholder is shown, which a page can already tell from the image's load and error events. It had an independent review, and what that found is fixed.

Config: [confirmed flaky tests](https://github.com/arronei/web-platform-incubator/blob/main/config/flaky-confirmed.json) · [how the checks work](https://github.com/arronei/web-platform-incubator#quality-gates)
