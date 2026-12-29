# Trial compile of the patches without a flag

For the thread "Set up Linux machine for builds". Written 2026-12-29. Nothing here is to be published or sent anywhere.

What it checks: `<proposal>-no-flag.patch` is a new download, made by a script from today's patch. The runtime feature is
gone and the change is always on. It has never been compiled.

One patch on plain Chromium (`git apply --index`). The same 67 proposals, made for two revisions: use the one the checkout has.

| Order | File (here with .xz) | Chromium | sha256, unpacked |
|---|---|---|---|
| A | no-flag-stack-82d80ef58c.patch | 82d80ef58c5649e3c0adce480df0e1e476d55c7e | 72abd31b5c5a6f2d819bcc311123bf16f597f81a90462e31cb4fce5af3100991 |
| A | no-flag-stack-dc3b9634bb.patch | dc3b9634bb4664b52211370ae928274251ffc280 | d1330d2ca47f343e13b982adbb7492ec5f669ac93101a7f2c7af0d87f60f11eb |
| B, only if there is time | no-flag-stack-b.patch | richtext-attribute, range-multiple, tabs-element | cb9540f9578fdc9b03a2939c837b2f59067849bb5ae9ba7c4e3bdde2f944d72b |

In A: hidden-visually matchvalue-attribute visibility-visually-hidden outline-radius image-fallback native-picker-size enabledby-attribute relation-attribute formatter-attribute confirm-attribute reveal-attribute autocurrent-attribute builtin-commands format-attribute json-enctype iframe-poster image-placeholder-attribute image-rendering truncated-text-copy pointer-anchor selection z-index date-media-queries astronomy-holiday-media-queries system-media-queries linked-form-controls collector-element rating-input clearable-attribute filterable-select autosave-attribute include-element note-element json-templates tooltip-pseudo tooltip-template scrollsync-attribute scroll-sync line-numbers tree-element highlight-attribute chart-element external-queries toggle-button event-state line-count-queries obstacles fielderror-element hit-area note-presentations tabs-element-v2 fit-priority pending-forms grid-decoration toasts connectors switch-element link-delegation select-multiple openable-attribute toolbar-element form-objects expiring-storage calmer-events watch-selector selector-observer range-multiple-v2. The single patches are in `no-flag/`.

A and B are separate: B goes on plain Chromium, not on A.

## Steps

1. Make the tree in a scratch worktree or a branch off 82d80ef58c, so that the checkout moves straight from the stack it has
   to A and only files that really differ are written. Keep the branch it has now, to go back to.
2. `autoninja -k 0 -C out/Default content_shell`, so that one run shows every error. Then `blink_unittests` if it costs
   less than half an hour more.
3. Send back every distinct compiler error and warning-as-error with its file and line. Don't fix them there: the fix goes in
   the script. If only a few files fail, keep the tree: a new A will change only those files.
4. When it builds, run with the features Chromium ships by default only. That shows that the changes are on with no flag:

```
third_party/blink/tools/run_web_tests.py -t Default --additional-driver-flag=--stable-release-mode wpt_internal
third_party/blink/tools/run_web_tests.py -t Default virtual/stable/webexposed webexposed
```

   Only folders of `wpt_internal` that our patches add count. Send the list of failing tests with their text diffs, not a
   verdict: some tests check the behavior with the feature off, or were written for one proposal alone.

It changes widely used generated headers, so expect close to a full Blink rebuild. Your order stands: this comes after
scroll-sync's round and batch 7. If A would hold up batch 7 or later rounds for more than about 3 hours, say so first.
