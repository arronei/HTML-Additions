# Pending forms: requirements and tests

Every testable requirement in the [Pending Forms spec](https://arronei.github.io/HTML-Additions/pending-forms/spec/),
section by section, with the subtests that check it. It covers explicit "must" statements and the requirements that
the spec states as plain declaratives: definitions, algorithm steps, the IDL, and the notes that follow from them.

Rows marked "Derived" follow from the definitions and the HTML Standard. The introduction (but for its double click),
"When to use the attribute", the comparison with `:navigation-source`, "Changes to HTML", "For later", and "Alternate
proposals" are not normative and have no rows.

"Interaction with other features" isn't either, but what it says follows from the rest, so it has two. The open issues
have none: the tests check what the normative text says today, and a row that an open issue could change says so. IDs
from PF-91 on were added later, so they aren't in order.

How it's checked:

- **automated** (testharness.js, no input)
- **testdriver** (real mouse and keyboard input)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 99 requirements.

- **81 covered**
- **0 proxy**
- **15 partly** (the user's Stop button, `beforeunload`, `mailto:`, the message, the computer's clock, and what
  assistive technology is told need a person)
- **0 gaps**
- **3 untestable** (advice and requirements for authors, and another proposal)

Before this work there were 28 subtests in 4 files, none of which passed in a browser without the feature. Now there are 194 in 18 files, and
still none does.

How the tests tell that a navigation is over: except in the older subtests, no time is guessed. In `*.https.html`
files a service worker ([resources/server-sw.js](resources/server-sw.js)) holds each response until the test lets it
go, and in the others a `navigate` listener or a promise does the same.

"The form is still submitting" is checked after a pause, which a correct browser passes however long it takes. "The
form has stopped submitting" is polled for up to ten seconds, which only a browser that fails uses up; after the first
such failure in a file, for up to three.

Subtest names are quoted exactly. A `\n` in one is a line feed.

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| PF-1 | [#pending-submissions](https://arronei.github.io/HTML-Additions/pending-forms/spec/#pending-submissions) | A pending submission has a submitter: the submit button that submitted the form, or null. | selector.html: "only the form and the submit button that was pressed match", "the default button matches after Enter in a field"; submitting.html: "forms submitted by script are submitting too, with no button"; blocking.html: "Enter in the only field of a form without a button is ignored" | automated, testdriver | covered |
| PF-2 | [#pending-submissions](https://arronei.github.io/HTML-Additions/pending-forms/spec/#pending-submissions) | Its holds are its navigation and each promise given to `waitUntil()`. The submission lasts until none is left, in whatever order they end. What ends a navigation doesn't end a submission that has none. | wait-until.html: "waitUntil() doesn't cancel the submission, and both must be over", "a canceled submission lasts until every promise is fulfilled or rejected", "stopping the page and history.pushState() don't end a submission that only waits for promises"; intercept.html: "a submission whose promises are settled first lasts until its navigation is over"; navigation-over.https.html: "a 204 response doesn't end a submission that waits for a promise too" | automated, testdriver | covered |
| PF-3 | [#pending-submissions](https://arronei.github.io/HTML-Additions/pending-forms/spec/#pending-submissions) | Each form has its own list, initially empty, which can have several pending submissions. Each ends by itself. | algorithm.html: "each form has its own pending submissions"; selector.html: "every submitter of a pending submission matches, until its own submissions are over"; wait-until.html: "overlapping submissions end independently, in any order"; targets.https.html: "submissions of one form to two frames go on beside each other"; blocking.html: "a clone of a form that is submitting isn't submitting" | automated | covered |
| PF-4 | [#pending-submissions](https://arronei.github.io/HTML-Additions/pending-forms/spec/#pending-submissions) | A form is submitting exactly while its list is not empty. | submitting.html: "a form without the attribute is submitting from its submission until the navigation is over"; every subtest that compares `form.submitting` with what matches `:submitting` | automated | covered |
| PF-5 | [#pending-submissions](https://arronei.github.io/HTML-Additions/pending-forms/spec/#pending-submissions) | "When a Document stops being fully active, the user agent must empty the pending submissions of every form" in it: its frame is removed or navigates, or the page around the frame does. Promises that are settled later change nothing. | fully-active.html: "removing a frame ends the submissions of the forms in it", "navigating away ends the submissions of the page's forms, whatever they wait for", "navigating the page around a frame ends the submissions of the forms in the frame", "a formdata listener that removes its own frame ends the submission, whatever it waits for" | automated | covered |
| PF-6 | [#pending-submissions](https://arronei.github.io/HTML-Additions/pending-forms/spec/#pending-submissions) | Note: a page that comes back from the back/forward cache has no form that is submitting, and its buttons work. | fully-active.html: "a page that comes back from the back/forward cache has no form that is submitting"; manual/over-manual.https.html step 2; native demo | testdriver, manual | covered (optional: needs a browser that keeps the page in its back/forward cache) |
| PF-7 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | The form is submitting until its navigation is over, with or without `singlesubmit`, and "the state itself has no time limit". | submitting.html: "a form without the attribute is submitting from its submission until the navigation is over"; navigation-over.https.html: "a POST is submitting until its response arrives too", "a submission lasts for as long as the response takes"; targets-tab.https.html: "a form that opens a new tab is submitting for as long as the response takes"; time-limit-start.html: "after the time limit the first submission goes on beside the second" | automated | covered (that there is no limit at all can't be shown; the tests wait up to 1.5 seconds) |
| PF-8 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: script stopped it. | real-navigations.https.html: "stopping the navigation ends the submission"; replaced.https.html: "stopping the page while the server hasn't answered ends the submission"; intercept.html: "stopping an intercepted navigation ends the submission" | automated | covered |
| PF-9 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: the user stopped it. | manual/over-manual.https.html step 1; native demo | manual | partly: WebDriver has no command for the Stop button; `window.stop()` above is the nearest that a script can do |
| PF-10 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: another navigation of the same navigable replaced it, from script or a link, another form, or the same form. The replacing one goes on. One of another navigable replaces nothing. | replaced.https.html: "a link or script that navigates the page elsewhere ends the submission", "another form's submission ends this one's", "a second submission of the same form replaces the first one's navigation, and only the first one ends"; intercept.html: "a navigation that replaces an intercepted one ends the submission"; targets.https.html: "submissions of one form to two frames go on beside each other"; real-navigations.https.html: "without the attribute, a second submission replaces the first" | automated | covered |
| PF-11 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Note: `pushState()`, `replaceState()`, and a move to a fragment that no `navigate` listener intercepts don't stop a navigation that is waiting for its response, though they abort its `NavigateEvent`'s `signal`. | replaced.https.html: "history.replaceState() during a submission doesn't end it", "history.pushState() during a submission doesn't end it", "a move to a fragment during a submission doesn't end it" | automated | covered |
| PF-91 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Note: going back or forward stops a navigation that is waiting for its response, also within the document. | replaced.https.html: "going back within the document ends the submission"; native demo | automated | covered (forward is the same step of HTML, and has no subtest) |
| PF-92 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Derived from the same note and HTML: a move to a fragment that a `navigate` listener does intercept replaces the navigation, and ends the submission. | replaced.https.html: "a move to a fragment that a navigate listener takes over ends the submission" | automated | covered (stock Chromium goes on with the navigation: see ambiguity 2) |
| PF-12 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: sandboxing refused it. | refused.https.html: "a navigation that sandboxing refuses ends the submission" | automated | covered |
| PF-13 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: Content Security Policy refused it. | refused.https.html: "a navigation that Content Security Policy refuses ends the submission" | automated | covered (whether the form's page stays differs, and isn't checked: see ambiguity 1) |
| PF-14 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: a `navigate` listener canceled it. | submitting.html: "a canceled navigate event ends the submission"; intercept.html: "a form whose navigate event is canceled can be submitted again" | automated | covered |
| PF-15 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: the user chose to stay when `beforeunload` asked. | manual/over-manual.https.html step 3; native demo | manual | partly: the local runner can't answer that dialog, and web-platform-tests has no command for it |
| PF-16 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: the navigable was already moving through its history. | refused.https.html: "a navigation that is refused because the page is moving through its history ends the submission" | automated | covered |
| PF-17 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: the response was a download. It ends "once the download starts" (#example-download), not when it is complete. | real-navigations.https.html: "a response that is a download ends the submission"; navigation-over.https.html: "a download ends the submission, and the form can be submitted again", "a download ends the submission when it starts, not when it is complete"; native demo | automated | covered (open issue; tested as written) |
| PF-18 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: the response had the status 204 or 205. | real-navigations.https.html: "a 204 response ends the submission"; navigation-over.https.html: "a 204 response ends the submission, and the form can be submitted again", "a 205 response ends the submission, and the form can be submitted again", "a POST is submitting until its response arrives too"; native demo | automated | covered |
| PF-19 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: the URL was handed to other software, as with `mailto:`. | refused.https.html: "a URL for other software that sandboxing refuses to open ends the submission"; manual/over-manual.https.html step 4 | automated, manual | partly: the automated subtest covers only a URL whose hand-off is refused, because the real one can open a program or a dialog that stops the test run |
| PF-20 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: a `javascript:` URL whose script didn't produce a document. | refused.https.html: "a javascript: URL that produces no document ends the submission" | automated | covered |
| PF-21 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: it only moved to a fragment. | submitting.html: "a submission that only moves to a fragment is over at once"; targets.https.html: "a submission that only moves the target frame to a fragment is over at once" | automated | covered |
| PF-22 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: a `navigate` listener intercepted it, and every handler has finished (at once if there is none), or one has failed. This holds for a fragment too. | intercept.html: "an intercepted navigation is over when every handler has finished", "an intercepted navigation is over when one handler has failed, though another hasn't finished", "an intercepted navigation with no handler is over at once", "an intercepted move to a fragment lasts until its handler has finished"; submitting.html: "a navigation whose handler fails is over" | automated | covered |
| PF-23 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: a new document became active in the form's own navigable. It doesn't have to be loaded. | navigation-over.https.html: "the submission is over when the next page replaces the form's, before it has loaded" | automated | covered |
| PF-24 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Derived from HTML: a redirect is part of the navigation, so it doesn't end the submission. | navigation-over.https.html: "a submission lasts through a redirect" | automated | covered |
| PF-25 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | If the target is a frame, the form is submitting until the frame has its new document, which may be an error page, and "can be used again". Navigations of other frames don't count. | real-navigations.https.html: "a form whose target is a frame is submitting until the frame has its new document"; targets.https.html: "a form that targets a frame can be used again when the new document is active, before it has loaded", "an error page in the target frame ends the submission", "a navigation of another frame doesn't end the submission", "a button's formtarget is the target that counts"; native demo | automated | covered |
| PF-26 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | The same if the frame, or the new document, is of another origin. | targets.https.html: "a document from another origin in the target frame ends the submission", "a 204 response in a target frame of another origin ends the submission", "a download in a target frame of another origin ends the submission" | automated | covered |
| PF-27 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | The other ways to end apply in the target navigable too: 204, 205, a download, a stop, a replacement, an interception by its own page, and the parent as the target. | targets.https.html: "a 204 response in the target frame ends the submission", "a 205 response in the target frame ends the submission", "a download in the target frame ends the submission", "stopping the target frame ends the submission", "another navigation of the target frame ends the submission", "a navigation that the target frame's page takes over lasts until its handler has finished", "a form that targets its parent is submitting until the parent's navigation is over" | automated | covered |
| PF-28 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: its navigable went away because the target frame was removed. | targets.https.html: "removing the target frame ends the submission" | automated | covered |
| PF-93 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over: its navigable went away because the tab was closed. | targets-tab.https.html: "closing the tab ends the submission"; native demo | testdriver | covered (closed by script; the browser's own Close button is a step in the native demo) |
| PF-29 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | If the target is a new tab, the form is submitting until the tab has the response. "The initial `about:blank` document of a new navigable doesn't count." | targets-tab.https.html: "a form that opens a new tab is submitting until the new tab has the response", "a form that opens a new tab is submitting for as long as the response takes", "a 204 response in another tab ends the submission" | testdriver | covered (whether the page may learn when the response came is an open issue: see ambiguity 3) |
| PF-99 | [#submission-over](https://arronei.github.io/HTML-Additions/pending-forms/spec/#submission-over) | Over as soon as the navigation begins, if its navigable is "hidden from the form": it shows another origin, and is neither the form's own or an ancestor, nor in an element of a same origin document. The page must not learn when it gets a new document. | targets-tab.https.html: "a form whose target is a tab that shows another origin stops submitting when the navigation begins", "a form moved into a document with no navigable does not tell when a tab of another origin gets its response"; targets.https.html, for a frame of another origin in the form's page, which isn't hidden | testdriver | covered (a frame nested in a frame of another origin follows the same rule, and has no subtest) |
| PF-30 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | Step 1: a form that cannot navigate, is constructing its entry list, or is in a document sandboxed against forms returns before anything starts. | algorithm.html: "a form in a document sandboxed against submitting forms never starts submitting", "submissions that start inside submit and formdata are not counted"; fully-active.html: "a form whose document isn't fully active never starts submitting" | automated | covered |
| PF-31 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | A submission inside the form's own `submit` event returns, except one from `submit()`. | algorithm.html: "submissions that start inside submit and formdata are not counted", "submit() in a submit listener that doesn't cancel leaves nothing behind" | automated | covered |
| PF-32 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | The check for `singlesubmit` comes before user validity, constraint validation, and the `submit` event. The button's `click` event still fires. | singlesubmit.html: "the check comes before constraint validation", "a second press is ignored until the submission is over"; blocking.html: "an ignored submission fires no event, validates nothing, and moves no focus" | automated, testdriver | covered |
| PF-33 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | The check is made in the submit algorithm, after the click's listeners, however the click was made and whether or not it propagates. | blocking.html: "a click listener that removes or adds the attribute decides about its own press", "a press is ignored when a listener stops the click's propagation, and when script dispatches the click" | automated | covered |
| PF-34 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | A submission that fails validation doesn't start; a button with `formnovalidate` skips validation, and its submission starts. | submitting.html: "a form that is invalid, canceled, or method=dialog never starts submitting"; algorithm.html: "a submission that fails validation never starts, and one that skips it does"; blocking.html: "submissions that never start, or are over at once, block nothing" | automated | covered |
| PF-35 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | If `submit` is canceled, only the promises are held; with none, the submission never starts. | submitting.html: "a form that is invalid, canceled, or method=dialog never starts submitting"; wait-until.html: "a canceled submission lasts until every promise is fulfilled or rejected"; blocking.html: "submissions that never start, or are over at once, block nothing" | automated, testdriver | covered |
| PF-94 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | If the form's document isn't fully active after the `submit` event, for example because a listener removed its frame, return: no submission starts, whatever was passed to `waitUntil()`. | fully-active.html: "a submit listener that removes its own frame leaves no submission behind, whatever promise it gave" | automated | covered |
| PF-36 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | The form isn't submitting yet when `submit` fires, is when `formdata` does, and stays so when the call returns, however it is submitted. | algorithm.html: "the form starts submitting between submit and formdata when it is submitted with a click", "the form starts submitting between submit and formdata when it is submitted with requestSubmit()", "the form starts submitting between submit and formdata when it is submitted with requestSubmit(button)", "the form starts submitting between submit and formdata when it is submitted with submit()" | automated | covered |
| PF-37 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | Constructing an entry list from script (`new FormData(form)`) is no submission. | algorithm.html: "new FormData(form) starts no submission and ends none" | automated | covered |
| PF-38 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | "When promise is fulfilled or rejected, release a hold": one hold for each time a promise was given, settled or not, and not before the call returns. | wait-until.html: "settled promises, repeated promises, and values that aren't promises", "a canceled submission lasts until every promise is fulfilled or rejected" | automated, testdriver | covered |
| PF-39 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | No navigation planned: the form cannot navigate any more, because a listener removed it. The hold is released at once, and promises are still waited for. | algorithm.html: "a form that a formdata listener removes stops submitting at once", "a form that a submit listener removes waits only for its promises" | automated | covered |
| PF-40 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | No navigation planned: the method is `dialog`, also from `formmethod`, and outside a dialog. | algorithm.html: "a form with method=dialog has stopped submitting once the dialog is closed", "a form with method=dialog waits for the promises of its submit event"; submitting.html: "a form that is invalid, canceled, or method=dialog never starts submitting" | automated | covered (see ambiguity 2) |
| PF-41 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | No navigation planned: the action isn't a valid URL. | algorithm.html: "a form whose action isn't a valid URL stops submitting at once" | automated | covered (see ambiguity 2) |
| PF-42 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | No navigation planned: no navigable can be chosen for the target, such as a blocked popup. | algorithm.html: "a form whose target gets no navigable, because a sandbox blocks the popup, stops submitting at once"; manual/over-manual.https.html step 5 | automated, manual | covered (a popup blocked by the browser's own setting is a manual step: whether it blocks one differs) |
| PF-43 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | A planned navigation that is removed from its task queue "without having run", because of a later submission, releases its hold. | algorithm.html: "submissions whose planned navigation is replaced before it starts are over", "submit() in a submit listener that doesn't cancel leaves nothing behind" | automated | covered (see ambiguity 2) |
| PF-44 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | `form.submit()` skips the check, and its submission counts like any other. `form.requestSubmit()` is checked, after its argument is. | singlesubmit.html: "form.submit() isn't blocked", "every way to submit the form is blocked"; replaced.https.html: "form.submit() submits a form that blocks new submissions, and replaces its navigation"; time-limit-start.html: "form.submit() starts the time limit over"; blocking.html: "a submission that form.submit() started blocks the next press", "only the form that is submitting ignores new submissions" | automated | covered |
| PF-45 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | Authors: the value must be empty or a valid duration string for a duration longer than zero. | — | — | untestable: a requirement for authors, for a conformance checker |
| PF-46 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | A form with `singlesubmit` that is submitting ignores every new submission, whichever submit button is used (button, `input` of type submit or image, or one outside the form), also with Enter in a field and `requestSubmit()`. | singlesubmit.html: "a second press is ignored until the submission is over", "every way to submit the form is blocked"; blocking.html: "a press on one submit button blocks them all: button", "a press on one submit button blocks them all: submit", "a press on one submit button blocks them all: image", "a press on one submit button blocks them all: outside", "Enter in the only field of a form without a button is ignored", "a form in a shadow tree works the same"; native demo | automated, testdriver | covered |
| PF-47 | [#example-intro](https://arronei.github.io/HTML-Additions/pending-forms/spec/#example-intro) | A double click submits the form once. | blocking.html: "a double click submits the form once"; native demo | testdriver | covered |
| PF-48 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | Without the attribute nothing is ignored, and another form isn't affected. | singlesubmit.html: "without the attribute nothing is blocked"; blocking.html: "only the form that is submitting ignores new submissions" | automated | covered |
| PF-49 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | "When the submission ends and the page is still there, the form can be submitted again." | singlesubmit.html: "a second press is ignored until the submission is over"; real-navigations.https.html: "a form that really navigates is blocked, and unblocked when the page stays"; navigation-over.https.html: "a download ends the submission, and the form can be submitted again" | automated, testdriver | covered |
| PF-50 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | The attribute is checked at each submission: adding it blocks the next one, and removing it lets the next one through. | singlesubmit.html: "the attribute is checked at each submission" | automated | covered |
| PF-51 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | Nothing is disabled: submit buttons keep focus, don't match `:disabled`, and are in the submission as usual. | singlesubmit.html: "a second press is ignored until the submission is over"; blocking.html: "a press on one submit button blocks them all: button"; navigation-over.https.html: "a POST is submitting until its response arrives too" | automated, testdriver | covered |
| PF-52 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | Other controls can be edited, and later edits aren't part of the submission. | navigation-over.https.html: "the data is the form's from when it was submitted, and edits and a reset change nothing about the submission" | automated | covered |
| PF-53 | [#time-limit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#time-limit) | The time limit is what HTML's rules to parse a duration string give. They accept more than a valid duration string: an uppercase unit, a repeated one, `T` with no `P`, and white space around the parts. | time-limit.html: "singlesubmit="0.05s" has a short limit", "singlesubmit=".05s" has a short limit", "singlesubmit="0.0001s" has a short limit", "singlesubmit=" 0.05s" has a short limit", "singlesubmit="0.05 S\n" has a short limit", "singlesubmit="0m 0.05s" has a short limit", "singlesubmit="0.01s0.04s" has a short limit", "singlesubmit="PT0.05S" has a short limit", "singlesubmit="PT0.05s" has a short limit", "singlesubmit="P0DT0H0M0.05S" has a short limit", "singlesubmit="T0.05S" has a short limit"; singlesubmit.html: "a time limit lets the form be submitted again" | automated | covered |
| PF-54 | [#time-limit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#time-limit) | The limit is as long as the value says, in weeks, days, hours, minutes, and seconds, which add up. | time-limit.html: "singlesubmit="3600s" has no limit, or a long one", "singlesubmit="1m" has no limit, or a long one", "singlesubmit="1m 0.05s" has no limit, or a long one", "singlesubmit="PT1M" has no limit, or a long one", "singlesubmit="1h" has no limit, or a long one", "singlesubmit="1D" has no limit, or a long one", "singlesubmit="2w" has no limit, or a long one", "singlesubmit="99999999999999999999s" has no limit, or a long one" | automated | covered (the tests can't wait a minute, so they show that the longer limits haven't passed, not when they do) |
| PF-55 | [#time-limit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#time-limit) | The limit is null, so there is none, for an empty value, a duration of zero, and a value that isn't a duration. | time-limit.html: "singlesubmit="" has no limit, or a long one", "singlesubmit="0s" has no limit, or a long one", "singlesubmit="PT0S" has no limit, or a long one", "singlesubmit="P" has no limit, or a long one", "singlesubmit="0.05" has no limit, or a long one", "singlesubmit="50" has no limit, or a long one", "singlesubmit="50ms" has no limit, or a long one", "singlesubmit="0.05ms" has no limit, or a long one", "singlesubmit="0.0005m" has no limit, or a long one", "singlesubmit="0.05sec" has no limit, or a long one", "singlesubmit="0.05s." has no limit, or a long one", "singlesubmit="0,05s" has no limit, or a long one", "singlesubmit="5e-2s" has no limit, or a long one", "singlesubmit="-0.05s" has no limit, or a long one", "singlesubmit="+0.05s" has no limit, or a long one", "singlesubmit="pt0.05s" has no limit, or a long one", "singlesubmit="P1MT0.05S" has no limit, or a long one", "singlesubmit="1y 0.05s" has no limit, or a long one", "singlesubmit="0.05s " has no limit, or a long one", "singlesubmit="٠.05s" has no limit, or a long one", "singlesubmit="soon" has no limit, or a long one"; singlesubmit.html: "no value, zero, and values that aren't durations mean no limit" | automated | covered |
| PF-56 | [#time-limit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#time-limit) | When the limit passes, the form accepts a new submission. The first one isn't stopped, and the form still matches `:submitting`. | time-limit-start.html: "after the time limit the first submission goes on beside the second"; singlesubmit.html: "a time limit lets the form be submitted again"; native demo | automated | covered |
| PF-57 | [#time-limit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#time-limit) | If the form is submitted again, the new navigation replaces the old one, and the limit starts over. | replaced.https.html: "after the time limit a new submission replaces the navigation of the first"; time-limit-start.html: "form.submit() starts the time limit over"; singlesubmit.html: "a time limit lets the form be submitted again" | automated | covered |
| PF-95 | [#time-limit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#time-limit) | Note: if script cancels `submit` and uses `waitUntil()`, there is nothing to replace. Both submissions are pending after the limit, and both buttons match `:submitting`. | time-limit-start.html: "after the time limit the first submission goes on beside the second"; native demo | automated | covered |
| PF-58 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | The limit counts from the start of the last item in the pending submissions. If that one has ended, the one before it is the last. | time-limit-start.html: "the time limit counts from the start of the last submission that is still pending" | automated | covered |
| PF-59 | [#patch-submit](https://arronei.github.io/HTML-Additions/pending-forms/spec/#patch-submit) | The start is the moment after the `submit` event and before `formdata`, not that of the press. | time-limit-start.html: "the time limit counts from after the submit event", "the time limit counts from before the formdata event" | automated | covered |
| PF-96 | [#pending-submissions](https://arronei.github.io/HTML-Additions/pending-forms/spec/#pending-submissions) | The start and the limit use the current high resolution time, which doesn't jump when the time of day is set. | manual/message-manual.html step 13 | manual | partly: WebDriver can't set the computer's clock |
| PF-60 | [#the-singlesubmit-attribute](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-singlesubmit-attribute) | The limit is read from the attribute at each submission. | time-limit-start.html: "the time limit is read from the attribute at each submission" | automated | covered |
| PF-61 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | Step 1: no message for a press from script (`click()`, `requestSubmit()`). | manual/message-manual.html step 10 | manual | partly: script can't see the message |
| PF-62 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | Step 2: no message if the press continues an earlier one: a click whose `detail` is greater than 1, or a key that is held down and repeats, at every kind of submit button and for implicit submission, with or without a button. | manual/message-manual.html steps 1, 7, and 12 | manual | partly, as above |
| PF-63 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | Step 3: otherwise the browser shows a message that says that the form is still being sent, in its own language, beside the submit button if that is being rendered, and else beside the focused control or the form. | manual/message-manual.html steps 2, 8, and 9; native demo | manual | partly, as above; a form with nothing rendered but itself has no step |
| PF-64 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | "It isn't in the DOM, and the page can't read or style it." | message.html: "the message isn't in the page, moves no focus, and doesn't get in the way" | testdriver | covered |
| PF-65 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | The user agent "must not move focus to the message, or make the user close it". | message.html: "the message isn't in the page, moves no focus, and doesn't get in the way"; blocking.html: "an ignored submission fires no event, validates nothing, and moves no focus"; manual/message-manual.html step 3 | testdriver, manual | covered |
| PF-66 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | It must be exposed to assistive technologies as a status message, announced without interrupting. | manual/assistive-technology-manual.html step 4; native demo | manual | partly: WebDriver doesn't hear announcements |
| PF-67 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | It must be removed when the form no longer blocks new submissions: when the submission is over, and when the time limit passes. | manual/message-manual.html steps 5 and 6 | manual | partly, as above |
| PF-97 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | It must also be removed when the element it is shown beside is no longer being rendered. | manual/message-manual.html step 11; native demo | manual | partly, as above |
| PF-68 | [#message](https://arronei.github.io/HTML-Additions/pending-forms/spec/#message) | "Must show at most one for a form at a time." | manual/message-manual.html step 4 | manual | partly, as above |
| PF-69 | [#the-submitting-pseudo-class](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-submitting-pseudo-class) | `:submitting` is a pseudo-class with no arguments, in selectors from script and in style sheets, and has the specificity of one. | selector.html: ":submitting is a pseudo-class without arguments", ":submitting has the specificity of a pseudo-class"; submitting.html: "style sheets can use :submitting" | automated | covered |
| PF-70 | [#the-submitting-pseudo-class](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-submitting-pseudo-class) | It matches a form that is submitting, and a submit button that is the submitter of one of its form owner's pending submissions. No other element matches. | selector.html: "only the form and the submit button that was pressed match", "every submitter of a pending submission matches, until its own submissions are over" | automated | covered |
| PF-71 | [#the-submitting-pseudo-class](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-submitting-pseudo-class) | Whether a button matches follows its form owner, and whether it is a submit button. | selector.html: "whether a button matches follows its form owner and its type", "a button that moves into another form that is submitting doesn't match there" | automated | covered |
| PF-72 | [#the-submitting-pseudo-class](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-submitting-pseudo-class) | It doesn't depend on `singlesubmit`. | submitting.html: "a form without the attribute is submitting from its submission until the navigation is over"; selector.html: "only the form and the submit button that was pressed match" | automated | covered |
| PF-73 | [#the-submitting-pseudo-class](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-submitting-pseudo-class) | Derived from CSS: style is updated when the state changes, also on descendants, siblings, `:has()` ancestors, and pseudo-elements. | selector.html: "style is updated when the state changes, for the form, the button, and the elements around them" | automated | covered |
| PF-74 | [#the-submitting-pseudo-class](https://arronei.github.io/HTML-Additions/pending-forms/spec/#the-submitting-pseudo-class) | The user agent style sheet has no rule for it: "nothing looks different until the page styles it". | selector.html: "nothing looks different until the page styles it"; native demo | automated | covered |
| PF-75 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | `singleSubmit` and the read-only `submitting` are attributes of `HTMLFormElement`. | idl.html: "singleSubmit and submitting are accessors on HTMLFormElement only", "submitting is a read-only boolean on HTMLFormElement" | automated | covered |
| PF-76 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | `singleSubmit` must reflect `singlesubmit`: null without the attribute, the value as written otherwise; null removes the attribute. | idl.html: "singleSubmit reflects singlesubmit", "singleSubmit converts values and returns them as they are" | automated | covered |
| PF-77 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | `[CEReactions]`: the setter runs custom element reactions before it returns. | idl.html: "the singleSubmit setter runs custom element reactions" | automated | covered (optional: needs customized built-in elements) |
| PF-78 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | `submitting` returns whether the form is submitting. | submitting.html: "a form without the attribute is submitting from its submission until the navigation is over", "forms submitted by script are submitting too, with no button"; selector.html: "controls named "submitting" or "singleSubmit" don't change how the form works" | automated | covered |
| PF-79 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | `waitUntil()` is a method of `SubmitEvent` that takes one `Promise<any>`, so other values are converted, and returns undefined. | idl.html: "waitUntil() is an operation of SubmitEvent with one required argument", "waitUntil() returns undefined, and throws once formdata fires"; wait-until.html: "a value that isn't a promise is converted to one", "settled promises, repeated promises, and values that aren't promises" | automated | covered |
| PF-80 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | It throws an InvalidStateError if the event isn't trusted, or isn't being dispatched. | idl.html: "waitUntil() throws for events the browser isn't dispatching", "waitUntil() throws after the submit event has been dispatched", "waitUntil() returns undefined, and throws once formdata fires" | automated | covered |
| PF-81 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | It works for as long as the event is being dispatched, in every listener, wherever that is, and also after an `await` that ends before the dispatch does. | wait-until.html: "promises from listeners in different places all count", "waitUntil() can be called later in the dispatch of the event" | automated, testdriver | covered |
| PF-82 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | "Each SubmitEvent has submission promises" of its own. | wait-until.html: "each submit event has its own promises, also when one is dispatched inside another" | automated | covered |
| PF-83 | [#script](https://arronei.github.io/HTML-Additions/pending-forms/spec/#script) | "The method doesn't cancel the event." | wait-until.html: "waitUntil() doesn't cancel the submission, and both must be over"; algorithm.html: "a form with method=dialog waits for the promises of its submit event" | automated | covered |
| PF-84 | [#interaction](https://arronei.github.io/HTML-Additions/pending-forms/spec/#interaction) | Derived (the section is non-normative): resetting, moving, or removing a form doesn't end its submission. One that is put back is still submitting, and one that is out of the document when its navigation is over stops. | blocking.html: "removing, putting back, or resetting a form doesn't end its submission"; refused.https.html: "a form that is removed and put back is still submitting", "a submission ends while its form is out of the document"; navigation-over.https.html: "the data is the form's from when it was submitted, and edits and a reset change nothing about the submission" | automated | covered |
| PF-85 | [#interaction](https://arronei.github.io/HTML-Additions/pending-forms/spec/#interaction) | With the Confirm attribute: a repeat is ignored before the prompt, and the form isn't submitting while the prompt is open. | — | — | untestable here: it needs a second proposal, and follows from the order in PF-32 and PF-36 |
| PF-86 | [#a11y](https://arronei.github.io/HTML-Additions/pending-forms/spec/#a11y) | Submit buttons stay focusable while the form ignores submissions. | singlesubmit.html: "a second press is ignored until the submission is over"; blocking.html: "an ignored submission fires no event, validates nothing, and moves no focus" | testdriver | covered |
| PF-87 | [#a11y](https://arronei.github.io/HTML-Additions/pending-forms/spec/#a11y) | While the form blocks new submissions, user agents should expose its submit buttons as unavailable, and as available again as soon as it no longer does, also when only the time limit has passed. | manual/assistive-technology-manual.html steps 1 and 2; native demo | manual | partly: WebDriver reads an element's role and name, but not its state |
| PF-98 | [#a11y](https://arronei.github.io/HTML-Additions/pending-forms/spec/#a11y) | An author's `aria-disabled` doesn't change that. | manual/assistive-technology-manual.html step 5; native demo | manual | partly, as the row above |
| PF-88 | [#a11y](https://arronei.github.io/HTML-Additions/pending-forms/spec/#a11y) | User agents should not expose the form as busy. | manual/assistive-technology-manual.html step 3 | manual | partly, as the row above |
| PF-89 | [#a11y](https://arronei.github.io/HTML-Additions/pending-forms/spec/#a11y) | Authors: report the result in text. | — | — | untestable: advice to authors |
| PF-90 | [#security-privacy](https://arronei.github.io/HTML-Additions/pending-forms/spec/#security-privacy) | The message "must not look like a permission prompt or name the site as if vouching for it". | manual/message-manual.html step 2 | manual | partly: a person judges it |

## Subtests that pass in a browser without the feature

None. [baseline-passes.json](baseline-passes.json) is empty, so `node tools/run-tests.mjs --baseline pending-forms` fails as soon as a subtest passes in a
stock browser. Every subtest that checks that something is ignored, unchanged, or over first shows that the form was submitting, or that the browser has the
feature.

## Changes to existing subtests (needs owner approval)

No existing subtest was renamed, and no assertion was changed, loosened, or removed. Six moved to a new file, real-navigations.https.html. New cases are in new subtests.

| What | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| submitting.html "a form whose target is a frame is submitting until the frame has its new document", "a 204 response ends the submission", and "a response that is a download ends the submission"; singlesubmit.html "a form that really navigates is blocked, and unblocked when the page stays" | The server answers after 0.3 or 0.4 seconds, and the subtest looks after 0.1 seconds whether the form is still submitting. | The server answers after 1.5 seconds. The assertions are the same. | On a busy machine the answer could come before the look, and a correct browser would fail. |
| The same four, and submitting.html "stopping the navigation ends the submission" and "without the attribute, a second submission replaces the first" | They asked for a slow response with the `trickle()` pipe, and looked after 0.1 seconds. | They are in real-navigations.https.html, and the tests' own server answers once they have looked. The assertions are the same. | A web-platform-tests server sends the headers at once and delays only the body. The navigation is over when the headers arrive, so a correct browser failed there. This repository's runner delayed the whole response, which hid it. |
| wait-until.html "a canceled submission lasts until every promise is fulfilled or rejected" | The rejected promise has no handler. | It has one, that does nothing. The assertions are the same. | Whether the rejection is still reported as unhandled is an open issue. If it is, testharness.js reports an error for the whole file, and a browser that follows either answer has to pass. |
| submitting.html, singlesubmit.html, wait-until.html (files) | The normal timeout. | `<meta name="timeout" content="long">`. | More subtests, and slower answers. |
| resources/helpers.js `fixture()`, `hold_navigations()` | The first removed its HTML after a subtest. The second stopped listening, then finished the navigations it held. | The first also cancels navigations for 20 ms after that. The second finishes the navigations first, and stops listening 20 ms later. | After a failed subtest, a form's navigation could still start. It took the test page away and ended the run, and hid the failure. Nothing changes for a subtest that passes. |
| resources/helpers.js (rest) | — | New functions at the end. | For the new subtests. |
| manual/message-manual.html | One page with four forms and two notes for a screen reader, with no Pass and Fail. | Thirteen steps with a Pass and Fail button each, which check first that the browser has the feature.<br><br>Every check of the old page is still there: the double click, focus, the time limit, and the held key here, the Back button in over-manual.https.html, and the screen reader in assistive-technology-manual.html. | A manual page has to be able to report a result, and mustn't let a tester pass a browser that doesn't have the feature. |

## Expected failures with the polyfill

134 of 194 subtests pass with the polyfill, among them 25 of the 28 that were here before. 53 fail and are in [expected-failures.json](../polyfill/expected-failures.json). Another 7 depend
on timing, and are in [varying-results.json](../polyfill/varying-results.json), which the runner never writes.

**Limit of script** (0). The [reference model](#mutation-check), which is a script, passes every subtest. For some
responses the tests' own server tells it what a browser would know, so for those this proves less.

But each of them asks only that the state ends within a few seconds, and a guess is enough for that: a set time, which
the polyfill already uses for new tabs.

What really is impossible for a script, to know that another origin's response was a download, no subtest can tell
from a good guess.

**Polyfill gap** (27, and the 7 that vary): script could do it, and the polyfill doesn't.

- targets.https.html, 12 subtests.

  It watches a target frame only for its `load` event, and another target only with a timer: "a form that targets a
  frame can be used again when the new document is active, before it has loaded", "a 204 response in the target frame
  ends the submission", "a 205 response in the target frame ends the submission", "a download in the target frame ends
  the submission", "stopping the target frame ends the submission", "another navigation of the target frame ends the
  submission", "removing the target frame ends the submission", "a submission that only moves the target frame to a
  fragment is over at once", "a navigation that the target frame's page takes over lasts until its handler has
  finished", "a form that targets its parent is submitting until the parent's navigation is over", "a 204 response in
  a target frame of another origin ends the submission", and "a download in a target frame of another origin ends the
  submission".

  In a frame of the same origin it could watch the document and the Navigation API, and for the others it could use a
  timer, as for a new tab.
- targets-tab.https.html "a form that opens a new tab is submitting for as long as the response takes": it guesses that a new tab has its response after one second. A script can't know, but a longer guess would pass.
- refused.https.html "a navigation that sandboxing refuses ends the submission": the target is `_top`, which it doesn't watch at all.
- refused.https.html "a submission ends while its form is out of the document": `:navigation-source` can't match there, so it can't see the end. A timer could.
- algorithm.html "a form that a formdata listener removes stops submitting at once" and "a form whose target gets no navigable, because a sandbox blocks the popup, stops submitting at once":
  they stop after 0.2 seconds and 1 second. It could check when the call returns.
- algorithm.html "a form whose action isn't a valid URL stops submitting at once": Chromium starts a navigation to an error page, which the polyfill would have to prevent.
- algorithm.html "a form that a submit listener removes waits only for its promises", "a form with method=dialog has stopped submitting once the dialog is closed", and "a form with method=dialog waits for the promises of its submit event":
  a submission starts when `formdata` fires, which Chromium doesn't do here, so the promises are lost.
- selector.html "only the form and the submit button that was pressed match": a canceled submission that a user or `dispatchEvent()` started begins in a task of its own, a moment late. It could begin as the last
  listener returns. With `dispatchEvent()`, as here, the test always looks too early.
- blocking.html "a press on one submit button blocks them all: button", "a press on one submit button blocks them all:
  submit", "a press on one submit button blocks them all: image", "a press on one submit button blocks them all:
  outside", and "Enter in the only field of a form without a button is ignored"; selector.html "the default button
  matches after Enter in a field"; and wait-until.html "waitUntil() can be called later in the dispatch of the event":
  the same, after a real press, so whether the test looks too early depends on the machine.

  These are the seven that vary. In 22 runs, "the default button matches after Enter in a field" and "Enter in the
  only field of a form without a button is ignored" passed 9 times each, and the one in wait-until.html passed twice,
  on a busy machine.

  The four on a press on one submit button lose the same race and haven't passed yet, but on another machine they
  could.
- selector.html ":submitting is a pseudo-class without arguments": it translates neither `CSS.supports()` nor constructed style sheets.
- selector.html "whether a button matches follows its form owner and its type" and "a button that moves into another form that is submitting doesn't match there": it doesn't watch either.
- blocking.html "a form in a shadow tree works the same": it doesn't listen there.
- message.html "the message isn't in the page, moves no focus, and doesn't get in the way": the message is a popover in the page. A native validation bubble, or generated content, would leave the DOM alone.

**Polyfill bug** (26): the polyfill does something the spec rules out.

- A navigation that ends quickly leaves the form submitting forever (13).

  The polyfill looks every 50 ms whether the button matches `:navigation-source`, and if it never sees it match, it
  never sees it stop: navigation-over.https.html "a 204 response ends the submission, and the form can be submitted
  again", "a 205 response ends the submission, and the form can be submitted again", "a download ends the submission,
  and the form can be submitted again", "a download ends the submission when it starts, not when it is complete", "a
  POST is submitting until its response arrives too", and "a 204 response doesn't end a submission that waits for a
  promise too"; real-navigations.https.html "a 204 response ends the submission", "a response that is a download ends
  the submission", and "a form that really navigates is blocked, and unblocked when the page stays"; replaced.https.html "another form's submission ends this one's" and "form.submit() submits a form that
  blocks new submissions, and replaces its navigation"; refused.https.html "a navigation that Content Security Policy
  refuses ends the submission" and "a navigation that is refused because the page is moving through its history ends
  the submission".
- An aborted `signal` counts as the end of the navigation (3): replaced.https.html "history.replaceState() during a submission doesn't end it", "history.pushState() during a submission doesn't end it", and
  "a move to a fragment during a submission doesn't end it".
- intercept.html "an intercepted move to a fragment lasts until its handler has finished": every move to a fragment counts as over at once.
- fully-active.html "a submit listener that removes its own frame leaves no submission behind, whatever promise it gave": the submission starts though the form's document is gone, and lasts until the promise is settled.
- wait-until.html "each submit event has its own promises, also when one is dispatched inside another": only the latest `submit` event is remembered, so an outer one loses its promises.
- time-limit.html "singlesubmit=".05s" has a short limit", "singlesubmit="0.0001s" has a short limit", "singlesubmit="PT0.05s" has a short limit", "singlesubmit="T0.05S" has a short limit", and "singlesubmit="0.05s " has no limit, or a long one":
  it parses with the syntax of a valid duration string, not with HTML's more lenient rules, and it takes a no-break space for white space.
- blocking.html "a clone of a form that is submitting isn't submitting": a clone copies the `data-submitting` attribute.
- idl.html "singleSubmit and submitting are accessors on HTMLFormElement only": the getters accept any element.

## Mutation check

The polyfill fails too many subtests to be a starting point, so the wrong implementations were made from a reference
model instead: a separate script, outside this repository, that does what the tests can see of the spec and passes all
194 subtests.

It isn't a whole implementation: it shows no message, tells assistive technology nothing, and tracks only the kinds of
navigation that the tests start. Where a script can't know what a browser does, such as that a response is a download,
the tests' server tells it.

So the model shows that the tests can be passed and agree with each other, not that they are right, nor that a script
could do all of this: a mistake that the model and the tests share goes unseen. The independent review found one (a
second submission to another target ended the first), and both are fixed. Each row is one tempting mistake, run
against every test:

| Wrong implementation | Subtests that fail | For example |
| --- | --- | --- |
| The form starts submitting only after `formdata` | 13 | algorithm.html "the form starts submitting between submit and formdata when it is submitted with a click" |
| A form has at most one pending submission; a new one replaces it | 5 | selector.html "every submitter of a pending submission matches, until its own submissions are over" |
| The time limit counts from the first pending submission | 3 | singlesubmit.html "a time limit lets the form be submitted again" |
| The time limit ends the submitting state too | 3 | replaced.https.html "after the time limit a new submission replaces the navigation of the first" |
| The time limit is read when the submission starts | 6 | replaced.https.html "after the time limit a new submission replaces the navigation of the first" |
| The time limit counts from the press, not from after `submit` | 1 | time-limit-start.html "the time limit counts from after the submit event" |
| A navigation is over when its `NavigateEvent`'s signal is aborted | 3 | replaced.https.html "history.replaceState() during a submission doesn't end it" |
| A target frame's navigation is over at its `load` event | 1 | targets.https.html "a form that targets a frame can be used again when the new document is active, before it has loaded" |
| A 204 response doesn't end the state | 13 | navigation-over.https.html "a 204 response ends the submission, and the form can be submitted again" |
| A 205 response doesn't end the state | 2 | navigation-over.https.html "a 205 response ends the submission, and the form can be submitted again" |
| A download doesn't end the state | 3 | navigation-over.https.html "a download ends the submission, and the form can be submitted again" |
| A download ends the state when it is complete | 1 | navigation-over.https.html "a download ends the submission when it starts, not when it is complete" |
| A navigation that another one replaces isn't over | 1 | replaced.https.html "a link or script that navigates the page elsewhere ends the submission" |
| A form that a `formdata` listener removes stays submitting | 1 | algorithm.html "a form that a formdata listener removes stops submitting at once" |
| A blocked popup leaves the form submitting | 1 | algorithm.html "a form whose target gets no navigable, because a sandbox blocks the popup, stops submitting at once" |
| An invalid action URL leaves the form submitting | 1 | algorithm.html "a form whose action isn't a valid URL stops submitting at once" |
| `method=dialog` leaves the form submitting | 4 | algorithm.html "a form with method=dialog has stopped submitting once the dialog is closed" |
| A planned navigation that is replaced leaves its hold behind | 4 | algorithm.html "submissions whose planned navigation is replaced before it starts are over" |
| `form.submit()` is blocked too | 6 | replaced.https.html "form.submit() submits a form that blocks new submissions, and replaces its navigation" |
| `form.requestSubmit()` is not blocked | 7 | singlesubmit.html "every way to submit the form is blocked" |
| The check comes after validation, just before `submit` | 2 | blocking.html "an ignored submission fires no event, validates nothing, and moves no focus" |
| The submit buttons are really disabled meanwhile | 74 | blocking.html "a press on one submit button blocks them all: button" |
| Every submit button of the form matches `:submitting` | 18 | algorithm.html "a submission that fails validation never starts, and one that skips it does" |
| Only the last submitter matches | 3 | selector.html "every submitter of a pending submission matches, until its own submissions are over" |
| `:submitting` needs the `singlesubmit` attribute | 25 | algorithm.html "a submission that fails validation never starts, and one that skips it does" |
| `waitUntil()` adds its promise to the submission that started last | 1 | wait-until.html "each submit event has its own promises, also when one is dispatched inside another" |
| `waitUntil()` cancels the event | 13 | algorithm.html "a form with method=dialog waits for the promises of its submit event" |
| A rejected promise doesn't end the submission | 10 | intercept.html "a submission whose promises are settled first lasts until its navigation is over" |
| The first promise that settles ends the submission | 2 | wait-until.html "a canceled submission lasts until every promise is fulfilled or rejected" |
| The state survives when the document stops being fully active | 9 | fully-active.html "removing a frame ends the submissions of the forms in it" |
| The state survives in the back/forward cache | 1 | fully-active.html "a page that comes back from the back/forward cache has no form that is submitting" |
| Removing the target frame leaves the form submitting | 1 | targets.https.html "removing the target frame ends the submission" |
| An intercepted move to a fragment is over at once | 1 | intercept.html "an intercepted move to a fragment lasts until its handler has finished" |
| An intercepted navigation is over when the first handler finishes | 1 | intercept.html "an intercepted navigation is over when every handler has finished" |
| A handler that fails leaves the form submitting | 12 | intercept.html "an intercepted navigation is over when one handler has failed, though another hasn't finished" |
| A number without a unit is in milliseconds | 3 | singlesubmit.html "no value, zero, and values that aren't durations mean no limit" |
| An invalid value is a limit of zero, so nothing is blocked | 21 | singlesubmit.html "no value, zero, and values that aren't durations mean no limit" |
| Only valid duration strings are parsed | 4 | time-limit.html "singlesubmit=".05s" has a short limit" |
| A navigation that a traversal refuses leaves the form submitting | 3 | refused.https.html "a navigation that is refused because the page is moving through its history ends the submission" |
| A navigation that Content Security Policy refuses leaves the form submitting | 1 | refused.https.html "a navigation that Content Security Policy refuses ends the submission" |
| A navigation that a sandbox refuses leaves the form submitting | 1 | refused.https.html "a navigation that sandboxing refuses ends the submission" |
| Removing the form ends its submissions | 2 | algorithm.html "a form that a submit listener removes waits only for its promises" |
| Resetting the form ends its submissions | 2 | blocking.html "removing, putting back, or resetting a form doesn't end its submission" |
| A clone copies the state | 1 | blocking.html "a clone of a form that is submitting isn't submitting" |
| The button matches whatever its form owner or type is now | 2 | selector.html "whether a button matches follows its form owner and its type" |
| The user agent style sheet fades the pressed button | 1 | selector.html "nothing looks different until the page styles it" |
| An ignored press takes focus away from the button | 3 | blocking.html "an ignored submission fires no event, validates nothing, and moves no focus" |
| Only the user's clicks are blocked, not those of script | 58 | blocking.html "a press is ignored when a listener stops the click's propagation, and when script dispatches the click" |
| A navigation in a target frame is over as soon as it starts | 12 | real-navigations.https.html "a form whose target is a frame is submitting until the frame has its new document" |
| A new tab's submission is over as soon as the tab opens | 2 | targets-tab.https.html "a form that opens a new tab is submitting until the new tab has the response" |
| A 204 response or a download counts only in the form's own navigable | 5 | targets.https.html "a 204 response in the target frame ends the submission" |
| A redirect ends the submission | 1 | navigation-over.https.html "a submission lasts through a redirect" |
| The end of the navigation ends the submission, whatever the promises do | 2 | navigation-over.https.html "a 204 response doesn't end a submission that waits for a promise too" |
| `singleSubmit = undefined` sets "undefined" | 1 | idl.html "singleSubmit converts values and returns them as they are" |
| One submitting form blocks every form with the attribute | 48 | blocking.html "only the form that is submitting ignores new submissions" |
| A submission from `form.submit()` isn't tracked | 7 | algorithm.html "the form starts submitting between submit and formdata when it is submitted with submit()" |
| A form that is out of the document isn't told that its navigation ended | 1 | refused.https.html "a submission ends while its form is out of the document" |
| A 204 response or a download in another process isn't reported to the form's | 2 | targets.https.html "a 204 response in a target frame of another origin ends the submission" |
| The attribute is checked at the start of the click, before the page's listeners | 1 | blocking.html "a click listener that removes or adds the attribute decides about its own press" |
| A canceled submission without promises counts for a while | 3 | algorithm.html "a form with method=dialog has stopped submitting once the dialog is closed" |
| `waitUntil()` throws after an `await`, though the event is still being dispatched | 1 | wait-until.html "waitUntil() can be called later in the dispatch of the event" |
| Only the end of the next page's load clears the state, not its start | 2 | fully-active.html "a page that comes back from the back/forward cache has no form that is submitting" |
| A navigation that is stopped isn't over | 11 | replaced.https.html "stopping the page while the server hasn't answered ends the submission" |
| A `javascript:` URL leaves the form submitting | 2 | refused.https.html "a javascript: URL that produces no document ends the submission" |
| A duration of zero is a limit that has always passed | 3 | singlesubmit.html "no value, zero, and values that aren't durations mean no limit" |
| The message is an element in the page | 1 | message.html "the message isn't in the page, moves no focus, and doesn't get in the way" |
| The form is submitting already when `submit` fires | 7 | algorithm.html "the form starts submitting between submit and formdata when it is submitted with a click" |
| A `submit` listener that removes its own frame leaves a submission behind | 1 | fully-active.html "a submit listener that removes its own frame leaves no submission behind, whatever promise it gave" |
| While `submit` is being dispatched, a document that goes away keeps its forms' other submissions | 2 | fully-active.html "a submit listener that removes its own frame leaves no submission behind, whatever promise it gave" |
| When the document goes away, a submission that also waits for a promise is kept | 1 | fully-active.html "a formdata listener that removes its own frame ends the submission, whatever it waits for" |
| A button matches when it submitted any form, and its form owner is submitting | 1 | selector.html "a button that moves into another form that is submitting doesn't match there" |
| A second submission of a form ends the first, though its target is another navigable | 1 | targets.https.html "submissions of one form to two frames go on beside each other" |
| Stop also ends submissions that only wait for promises | 1 | wait-until.html "stopping the page and history.pushState() don't end a submission that only waits for promises" |
| So does any navigation | 1 | wait-until.html "stopping the page and history.pushState() don't end a submission that only waits for promises" |
| `form.submit()` doesn't start the limit over | 1 | time-limit-start.html "form.submit() starts the time limit over" |
| The time limit counts from after `formdata` | 1 | time-limit-start.html "the time limit counts from before the formdata event" |
| Going back within the document doesn't end the state | 1 | replaced.https.html "going back within the document ends the submission" |
| A move to a fragment that a listener intercepts doesn't end the state | 1 | replaced.https.html "a move to a fragment that a navigate listener takes over ends the submission" |
| Any move within the document ends the state | 4 | intercept.html "an intercepted move to a fragment lasts until its handler has finished" |
| A navigation counts as over after a second | 2 | navigation-over.https.html "a submission lasts for as long as the response takes" |
| A new tab's navigation counts as over after a second | 1 | targets-tab.https.html "a form that opens a new tab is submitting for as long as the response takes" |
| A new tab's first `about:blank` counts as the new document | 2 | targets-tab.https.html "a form that opens a new tab is submitting until the new tab has the response" |
| A closed tab leaves the form submitting | 1 | targets-tab.https.html "closing the tab ends the submission" |
| A new submission after the limit ends the older one, also when both only wait for promises | 2 | time-limit-start.html "the time limit counts from the start of the last submission that is still pending" |

84 wrong implementations, all caught. A correct one that differs from the model, in which a form that Content Security
Policy refuses gets an error page, as in HTML, passes everything.

A few navigated the test page away at first, which stopped the run instead of failing: that is why the helpers now
keep the page (see [the changes](#changes-to-existing-subtests-needs-owner-approval)).

The model passed every subtest in three runs: one as usual, one in the 800 by 600 viewport of Chromium's own test
runner, and one with all processor cores busy.

## Ambiguities

Where the spec contradicts itself, is silent, or leaves something to the implementer. "Tested as written" means that a
subtest follows the literal text and changes if the text does.

**Owner** marks a question about what the feature should do, which only the spec owner can settle. The others have an
answer that follows from the rest of the spec or from HTML, and need only wording.

The spec has settled the earlier ones: when the target goes away, what `pushState()`, `replaceState()`, fragments, and going back do, a new tab's first document, a press that
continues an earlier one, the life of the message, a document that goes away during `submit`, two submissions after the limit, the clock, what an author's `aria-disabled` does, a planned navigation that
never runs, and how the submit algorithm learns that a press continues an earlier one.

1. **A refusal by Content Security Policy.** #submission-over lists it with the refusals that leave the page. In HTML,
   a navigation that `form-action` blocks is treated as a network error, which shows an error document.

   Browsers block it and stay. The submission is over either way, and the test checks only that, and that no request
   was made. Recommended: no change here; the difference is HTML's to fix.
2. **Where Chromium doesn't follow HTML.** No change to the spec is needed.
   - HTML returns when the action isn't a valid URL; Chromium navigates to `about:blank#blocked`. Tested as in HTML, because the spec lists it ("when the action isn't a valid URL").
   - HTML constructs the entry list, which fires `formdata`, before it looks whether the method is `dialog`; Chromium fires none there. The test accepts both: if `formdata` fires, the form must be submitting.
   - HTML gives each *form* one planned navigation. Chromium keeps one for each *frame* that is navigated, so when two
     forms are submitted in one task, the first navigation never starts, though no submission of the same form removed
     it.

     In HTML both start, and the second replaces the first. The end is the same, and the test accepts both. Chromium
     also stops the frame's current navigation when the new one is planned, not when it starts, and the tests accept
     that too.
   - In HTML, a move to a fragment that a `navigate` listener intercepts becomes the ongoing navigation, which stops the form's. Chromium 159 goes on with the form's navigation, and its document arrives. Tested as in HTML
     (PF-92). A Chromium that implements this feature fails that subtest until its navigation follows HTML.
3. **What the page learns from a new tab** (**Owner**; an open issue). Whether a page may learn when a new tab got its response at all. Tested as written: the form is submitting until then.
4. **Rejected promises** (**Owner**; an open issue). "When *promise* is fulfilled or rejected" doesn't say whether a
   rejection that nothing else handles is still reported. The tests handle every rejection, so either answer passes.

   Recommended: "react to *promise*" as `ExtendableEvent.waitUntil()` does with its own copy, which leaves the
   reporting to the page's promise. A page would otherwise lose the only sign of a bug in its listener.
5. **Left to the owner** (**Owner**; open issues in the spec): whether a download is over when it starts or when it is complete (tested as written: when it starts), and whether a page needs a selector for
   "accepts submissions again" once the limit has passed.
