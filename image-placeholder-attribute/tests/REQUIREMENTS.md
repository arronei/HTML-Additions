# Image placeholders: requirements and tests

Every testable requirement in the [Image Placeholders
spec](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/), section by section, with the
subtests that check it.

It covers the explicit "must" statements (three: the values an author may write, the IDL attribute reflects, and no
animation under reduced motion) and the requirements the spec states as plain declaratives: the parsing steps, the
property definition, the definitions of "waiting for its image" and "showing its placeholder", painting, the
pseudo-element, the pseudo-classes, and the user agent style sheet.

Rows marked "derived" follow from the normative text together with a section that says what is *not* in the
specification ("For later", "Alternate proposals"): an implementation that kept an earlier draft's behavior, or
shipped an alternative, fails them.

How it's checked:

- **automated** (testharness.js, no input)
- **automated (service worker)** (the same, in a `.https.html` file, with [held-worker.js](held-worker.js) holding a
  response back or sending it in pieces, so that an image can be kept half loaded)
- **testdriver** (testdriver.js, for the computed accessibility role and label)
- **reftest** (a screenshot compared with a reference page; `rel=mismatch` where the drawing is the user agent's own)
- **manual** (a person, with a page in [manual/](manual/) or the [native demo](../demo/))

Summary: 104 requirements.

- **88 covered** (9 of them derived, as described above)
- **8 partly** (the rest of each is manual: the spinner's size, what the spinner and shimmer look like and that they
  move, that they stop under reduced motion, the fade under reduced motion, the busy state, forced colors, and "shown
  at once")
- **0 gaps**
- **7 untestable** (authoring requirements and advice, editorial integration, an optional optimization, a design
  claim, open issues)
- **1 n/a** (browsers without the feature)

The spec's "must not animate `spinner` or `shimmer`" under reduced motion (IP-54) has no automated test and can't
have one: the indicator is the user agent's own drawing with no script-visible state. It is manual only, in
[manual/reduced-motion-manual.https.html](manual/reduced-motion-manual.https.html) and the native demo.

There are 171 subtests in 23 files: 161 testharness subtests in 13 files and 10 reftests. Before this work there were
45 in 5 files. There are also 5 manual pages with 17 steps, and the native demo's 39 automated checks and 11 checks by
eye.

Subtest names are quoted exactly. Six subtests of presentational-hint.html have the test server's origin in their
name (`placeholder="thumbs/a.jpg" gives url("http://…/thumbs/a.jpg")`); they are written here with `url(…)`.
"(guard)" marks the subtest in [baseline-passes.json](baseline-passes.json).

| ID | Section | Requirement | Test and subtest | How | Status |
| --- | --- | --- | --- | --- | --- |
| IP-1 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | The attribute "can be specified on `img` and `video` elements", and is a hint on those two only: on `div`, `audio`, `source`, `picture`, `input type=image`, `iframe`, `object`, `embed`, SVG `image` it sets nothing (derived, with #later-elements). | presentational-hint.html: "the attribute applies to video", "a video parses the attribute as an img does: keyword, color, URL, nothing", "the attribute is a hint on img and video only" | automated | covered |
| IP-2 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute), [#example-picture](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-picture), [#later-source](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#later-source) | "An `img` in a `picture` element uses its own `placeholder` attribute, whichever `source` is chosen." A `placeholder` on a `source` is not used (#later-source is "not part of this specification"). | presentational-hint.html: "an img in a picture uses its own attribute, and a source's attribute is ignored"; native demo | automated | covered |
| IP-3 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | "If present, the attribute's value must be one of" a keyword, a CSS `<color>`, or a valid non-empty URL potentially surrounded by spaces. |  |  | untestable: an authoring requirement, for conformance checkers. What a user agent does with any value is IP-4 to IP-11. |
| IP-4 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | Parse step 1: "leading and trailing ASCII whitespace stripped". Only ASCII whitespace (tab, line feed, form feed, carriage return, space): U+00A0, U+2003, and U+000B are not stripped, so such a value is a URL. | presentational-hint.html: "placeholder=" \n none \t" gives none", "parsing "\tspinner\n"", "parsing "\f\r ShImMeR \r\f"", "parsing "\u00a0spinner"", "parsing "spinner\u2003"", "parsing "\u000bspinner"", "parsing "  hsl(120 100% 25%)  "", "parsing "  thumbs/a b.jpg?x=1#f  "" | automated | covered |
| IP-5 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | Parse step 2: "If value is the empty string, return nothing": no hint, so `image-placeholder` stays `none`. Also with no attribute. | presentational-hint.html: "placeholder=null gives none", "placeholder="" gives none", "placeholder="   " gives none"; native demo | automated | covered (nothing and the keyword `none` can't be told apart: Ambiguity 9) |
| IP-6 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | Parse step 3: an "ASCII case-insensitive match for `none`, `spinner`, or `shimmer`" returns the keyword "in ASCII lowercase".<br><br>The whole value must match (`spinners`, `spinner shimmer` are URLs), and only ASCII case folds (`ſpinner`, `ſhimmer`, `spınner` are URLs). | presentational-hint.html: "placeholder="spinner" gives spinner", "placeholder="SHIMMER" gives shimmer", "parsing "None"", "parsing "\u017fpinner"", "parsing "\u017fhimmer"", "parsing "sp\u0131nner"", "parsing "spinner shimmer"", "parsing "spinners"" | automated | covered |
| IP-7 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | Parse step 4: the value is parsed "as a CSS `<color>` value" (the CSS grammar, not HTML's legacy color rules): hex with `#`, named colors in any case, color functions, `transparent`, `currentcolor`, system colors.<br><br>`ff0000`, `7a8b9c`, `#12`, `red blue` are not colors; CSS-wide keywords (`initial`, `unset`, `inherit`) and `var()` are not `<color>` values. All of those are URLs. | presentational-hint.html: "placeholder="#7a8b9c" gives rgb(122, 139, 156)", "placeholder="transparent" gives rgba(0, 0, 0, 0)", "placeholder="rgb(0 0 255 / 50%)" gives rgba(0, 0, 255, 0.5)", "parsing "RED"", "parsing "#7A8"", "parsing "#7a8b9c80"", "parsing "oklch(60% 0.1 250)"", "parsing "ff0000"", "parsing "7a8b9c"", "parsing "#12"", "parsing "red blue"", "parsing "initial"", "parsing "unset"", "parsing "var(--placeholder)"", "system colors and currentcolor are colors", and `placeholder="inherit" gives url(…)` | automated | covered |
| IP-8 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute), [#example-parsing](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-parsing) | "Keywords win over colors, and colors win over URLs": `./spinner` and `blur` are URLs, and every row of the parsing example's table gives what the table says. | presentational-hint.html: `placeholder="./spinner" gives url(…)`, `placeholder="blur" gives url(…)`, `placeholder="auto" gives url(…)`, and the rows of IP-6, IP-7, IP-9; native demo (the eight rows of the table and the empty row) | automated | covered |
| IP-9 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | Parse steps 5 to 7: the URL is the result of "encoding-parsing a URL given value, relative to element's node document": resolved against the document's base URL (also a `<base>`), its query encoded in the document's encoding, serialized by the URL serializer (scheme and host lowercased, spaces percent-encoded). "If url is failure, return nothing." | presentational-hint.html: `placeholder="data:image/png;base64,iVBORw0KGgo=" gives url(…)`, `placeholder="thumbs/a.jpg" gives url(…)`, "placeholder="http://[" gives none", "a relative URL is resolved against the document's base URL", "parsing "  thumbs/a b.jpg?x=1#f  "", "parsing "/root.png"", "parsing "HTTPS://EXAMPLE.TEST/A.png"", "parsing "?v=\u00e9"", "parsing "https://example.test:port/"", "parsing "https://:80/"", "a URL's query is encoded in the document's encoding" | automated | covered |
| IP-10 | [#alt-css-syntax](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-css-syntax), [#alt-blur](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-blur), [#alt-hashes](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-hashes), [#alt-auto-color](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-auto-color), [#later-keywords](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#later-keywords), [#alt-split-attributes](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-split-attributes) | Derived from the parse steps and the sections that say what is *not* in the specification: `url(thumb.png)` and `linear-gradient(red, blue)` in the attribute are URLs, not CSS images; `blur data:…` is one URL, not a keyword and a URL; `thumbhash(…)` is a URL, not a hash to decode; `dominant` and `auto` are URLs; `pulse` is a URL in the attribute and not a value of the property. | presentational-hint.html: "parsing "url(thumb.png)"", "parsing "linear-gradient(red, blue)"", "parsing "blur data:image/png;base64,iVBORw0KGgo="", "parsing "thumbhash(1QcSHQRnh493V4dIh4eXh1h4kJUI)"", "parsing "dominant"", "parsing "pulse"", `placeholder="auto" gives url(…)`; property.html: "image-placeholder takes exactly one keyword, color, or image, in any case" (`pulse`, `blur`) | automated | covered (derived) |
| IP-11 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | The hint sets `image-placeholder` to "the keyword", "the color", or "`url(u)`, where u is the result, serialized". Read as the computed value of the property on the element. | presentational-hint.html: every `placeholder=… gives …` and `parsing …` subtest (51), on `img`; "a video parses the attribute as an img does: keyword, color, URL, nothing" | automated | covered |
| IP-12 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute) | The hint follows the attribute: set, changed, emptied, removed, through `setAttribute()` and the IDL attribute, on `img` and `video`. | presentational-hint.html: "the hint follows changes to the attribute", "the hint follows every change of the attribute, on img and video" | automated | covered |
| IP-13 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute), [#example-site-default](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-site-default), [#alt-attribute-wins](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-attribute-wins) | "the attribute loses to any author style sheet that sets `image-placeholder` on the element", whatever the rule's specificity (also `:where()`, which has none, and the universal selector).<br><br>"On a site with `img { image-placeholder: shimmer; }`, an image with `placeholder="none"` still shimmers", and `img[placeholder=none] { image-placeholder: none; }` exempts it. | presentational-hint.html: "the hint loses to every author rule, whatever its specificity"; property.html: "an author rule wins over the placeholder attribute"; native demo | automated | covered |
| IP-14 | [#the-content-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-content-attribute), [#alt-attribute-wins](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-attribute-wins) | The attribute is a presentational hint, "like every other HTML attribute that maps to a CSS property", not an inline style: it is author-level with zero specificity, so `revert` in an author rule removes it, the `style` attribute wins over it, and it never appears in the element's `style` attribute. | presentational-hint.html: "the hint is author-level and not an inline style: revert removes it, and the style attribute wins" | automated | covered |
| IP-15 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-idl-attribute), [#example-idl](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-idl) | "`HTMLImageElement includes ImagePlaceholder`; `HTMLVideoElement includes ImagePlaceholder`": each prototype has its own `placeholder` attribute, the mixin has no interface object, and the feature detection of the example reports support. | idl.html: "HTMLImageElement.prototype has a placeholder attribute", "HTMLVideoElement.prototype has a placeholder attribute", "placeholder is on HTMLImageElement and HTMLVideoElement only, not on their ancestors or on other elements"; native demo | automated | covered |
| IP-16 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-idl-attribute), [#later-elements](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#later-elements) | Only those two interfaces include the mixin: not `Element`, `HTMLElement`, `HTMLMediaElement`, nor `audio`, `source`, `picture`, `iframe`, `object`, `embed`, `canvas`, `div`. | idl.html: "placeholder is not added to other elements", "placeholder is on HTMLImageElement and HTMLVideoElement only, not on their ancestors or on other elements" | automated | covered |
| IP-17 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-idl-attribute) | "The `placeholder` IDL attribute must reflect the `placeholder` content attribute", as a `DOMString`: the getter returns the attribute as written (no parsing, trimming, lowercasing, or URL resolving) and `""` when it is missing; the setter stores the string (`null` becomes `"null"`). | idl.html: "img.placeholder reflects the placeholder content attribute", "video.placeholder reflects the placeholder content attribute", "img.placeholder is a reflected DOMString: any value is stored and returned as written", "video.placeholder is a reflected DOMString: any value is stored and returned as written", "img.placeholder is on the prototype and follows the content attribute, whatever case its name is written in", "video.placeholder is on the prototype and follows the content attribute, whatever case its name is written in"; native demo | automated | covered |
| IP-18 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-idl-attribute) | `[CEReactions]`: setting the attribute runs custom element reactions before the setter returns. | idl.html: "setting placeholder runs custom element reactions before the setter returns" | automated | covered |
| IP-19 | [#the-idl-attribute](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-idl-attribute), [#alt-placeholder-shown](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-placeholder-shown) | Derived: the `placeholder` of `input` and `textarea` is a different attribute and is unchanged (no hint, no `image-placeholder`, still reflects, `:placeholder-shown` still matches). | idl.html: "the placeholder attribute of input and textarea is unchanged"; loading-state.html: "other elements are unaffected", ":placeholder-shown does not match a waiting video, and still matches an input"; native demo (UNCHANGED row) | automated | covered (derived) |
| IP-20 | [#the-image-placeholder-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-property) | Value: `none`, `spinner`, `shimmer`, `<color>`, or `<image>`: exactly one of them, keywords in any ASCII case; any `<image>` (`url()`, linear, radial, and repeating gradients); everything else is invalid and dropped. | property.html: "image-placeholder takes none, spinner, shimmer, a color, or an image", "image-placeholder takes exactly one keyword, color, or image, in any case", "image-placeholder serializes its specified value, and invalid values are dropped"; native demo | automated | covered |
| IP-21 | [#the-image-placeholder-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-property) | "Initial: none". | property.html: "the initial value is none", "image-placeholder is none by default and can be set on any element" | automated | covered |
| IP-22 | [#the-image-placeholder-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-property) | "Inherited: no" (and `inherit` takes the parent's value). | property.html: "image-placeholder is not inherited", "image-placeholder is not inherited, but inherit takes the parent's value"; native demo | automated | covered |
| IP-23 | [#the-image-placeholder-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-property) | "Computed value: as specified, with colors computed and URLs made absolute", also the colors and URLs inside an `<image>`. | property.html: "a URL computes to an absolute URL", "the computed value is the keyword, the computed color, or the image with absolute URLs and computed colors"; native demo | automated | covered |
| IP-24 | [#the-image-placeholder-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-property) | "Animation type: discrete", also between two colors. | property.html: "image-placeholder animates discretely, also between two colors" | automated | covered |
| IP-25 | [#the-image-placeholder-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-property) | "Applies to: replaced elements, and elements with a `background-image`": the property can be set on any element, and paints for `img`, `video`, and an element whose background image is loading. | property.html: "image-placeholder is none by default and can be set on any element"; showing-held.https.html: "an element with image-placeholder shows it while any of its background images is still arriving"; reftests/background-placeholder.https.html, reftests/color-fills-content-box.html (the property on a `video`) | automated + reftest | covered |
| IP-26 | [#the-image-placeholder-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-property) | "The value `none` paints nothing", and generates no pseudo-element that could fade. | reftests/color-fills-content-box.html (the `placeholder="none"` box); pseudo-element.html: "when the image arrives, the placeholder fades out over 0.2 seconds, and with image-placeholder: none nothing fades" | reftest + automated | covered |
| IP-27 | [#alt-transition-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-transition-property), [#the-image-placeholder-property](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-property) | Derived: `image-placeholder` is the only property added. There is no `image-placeholder-transition`, `image-placeholder-color`, or other longhand ("Properties only" is an alternate proposal). | property.html: "image-placeholder is the only property this specification adds" | automated | covered (derived) |
| IP-28 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting) | An `img` is waiting when its current request is "unavailable or partially available" and "`src` or `srcset` selected a source": from insertion (not lazy), with `srcset`, with a source from `picture`, and until the image is completely available, also once its size is known. | loading-state.html: "an img matches until its image has loaded", "an img that isn't lazy matches :loading from the start until it has loaded", "an img whose source comes from srcset matches :loading while it waits", "an img whose source comes from a picture matches while it waits"; loading-held.https.html: "an img matches :loading until its image has arrived completely, also once its size is known" | automated | covered |
| IP-29 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting), [#alt-lazy-loading](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-lazy-loading) | "An `img` with `loading="lazy"` is waiting for its image from the start, although nothing has been requested yet", and shows its placeholder all that time. | loading-state.html: "an img matches until its image has loaded", "an img matches whether or not it has a placeholder"; pseudo-element.html: "the user agent styles while waiting"; native demo | automated | covered |
| IP-30 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting) | An `img` with no `src` or `srcset` selected no source, so it is not waiting; removing `src` from a waiting `img` stops it. | loading-state.html: "an img that failed, or has nothing to load, does not match", "an img with no src matches neither, with an empty src it matches :failed, and removing src stops :loading"; pseudo-element.html: "the placeholder has opacity 0 on an img that failed or has nothing to load" | automated | covered |
| IP-31 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting), [#example-video](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-video) | A `video` with a poster frame URL is waiting while "the poster image hasn't finished loading and hasn't failed", and only the poster counts: not its `networkState` or `readyState`. An empty `poster` attribute gives no poster frame URL. | loading-state.html: "a video with a poster matches until the poster has loaded", "a video with a poster waits for the poster only, and stops when the poster loads or fails"; loading-held.https.html: "a video matches :loading while its poster is still arriving, and stops when the poster loads or fails"; showing-held.https.html: "a video with a poster shows its spinner while the poster is still arriving" | automated | covered |
| IP-32 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting), [#example-video](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-video) | A `video` with no poster is waiting when "its error is null, its networkState is `NETWORK_IDLE` or `NETWORK_LOADING`, and its readyState is less than `HAVE_CURRENT_DATA`": checked against those three in every state a video goes through (no source, idle, loading, metadata with no frame yet, first frame, playing, failed). | loading-state.html: "a video with no poster matches :loading and :failed exactly as its error, networkState, and readyState say", "a video with no source, or one that failed, does not match"; showing-held.https.html: "on a video with preload="none", spinner and shimmer show only from the moment it fetches until its first frame, and a color from the start"; native demo | automated | covered |
| IP-33 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting), [#later-elements](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#later-elements) | "other replaced elements: Never, for now": an image button, an SVG `image`, `object`, `embed`, `iframe`, `canvas`, and `audio` never wait and never show a placeholder, with the attribute or the property, while their own resource is still arriving. | loading-state.html: ":loading matches only img and video: not audio, image buttons, object, embed, iframe, SVG images, picture, source, or backgrounds"; showing-held.https.html: "an image button, an SVG image, object, embed, iframe, canvas, and audio never show a placeholder" | automated | covered |
| IP-34 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting), [#example-background](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-background) | "any element, for its backgrounds: Any of the element's `background-image` layers is a loading image": one loading layer of several is enough, and it ends when the last one has loaded or failed. | showing-held.https.html: "an element with image-placeholder shows it while any of its background images is still arriving"; reftests/background-placeholder.https.html | automated + reftest | covered |
| IP-35 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting), [#a11y](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#a11y) | An element whose load failed "shows what it would show without a placeholder: for example, its `alt` text or a broken-image icon. A spinner never spins forever over an image that has failed": at the start (bad URL, 404, undecodable) or in the middle of the transfer. | pseudo-element.html: "the placeholder has opacity 0 on an img that failed or has nothing to load"; showing-held.https.html: "the placeholder goes away when the fetch fails, at the start or in the middle"; reftests/gone-when-loaded-or-failed.html; native demo (by eye); manual/assistive-technology-manual.https.html step 3 | automated + reftest | covered |
| IP-36 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting) | "When an `img` that has loaded gets a new `src` … The current request is still completely available, so the placeholder doesn't come back", and `:loading` doesn't match again. | loading-held.https.html: "an img that has loaded does not match :loading again while a new src loads" | automated (service worker) | covered |
| IP-37 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting) | Derived from the definition: a failed `img` that gets a new `src` has an unavailable current request again, so it waits (and stops matching `:failed`) until the new image loads. | loading-state.html: "a failed img that gets a new src matches :loading instead of :failed while it waits", ":failed stops matching when a new image loads" | automated | covered (derived) |
| IP-38 | [#waiting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#waiting), [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | Derived: waiting is defined by the request and the media element, not by rendering. An `img` with `display: none`, in a `display: none` subtree, or not in a document matches `:loading` and `:failed` as its request says. | loading-held.https.html: "an img that is not rendered, or not in a document, matches :loading and :failed as its request says"; loading-state.html: "style sheets, :has(), and querySelectorAll() follow :loading and :failed as the state changes" | automated (service worker) | covered (derived) |
| IP-39 | [#showing](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#showing) | An element is showing its placeholder "when it is waiting for its image and neither" exception is true: a waiting `img` (lazy, or with no data yet) shows it, and so does a waiting element whose background is loading. | pseudo-element.html: "the user agent styles while waiting", "the user agent styles apply to the placeholder of img, video, and any other element"; showing-held.https.html: every subtest starts from a showing placeholder | automated | covered |
| IP-40 | [#showing](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#showing), [#alt-progressive](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-progressive) | First pass: an `img` that is partially available, of which "the user agent can already paint a version of the whole image", is not showing its placeholder, and still matches `:loading`.<br><br>With only its header and the start of its first scan there is no such version, and the placeholder still shows. | showing-held.https.html: "the placeholder leaves at the first pass of a progressive image, while the img still matches :loading"; manual/fade-manual.https.html step 4 | automated (service worker) | covered (when a first pass exists is left to the user agent: the test sends a progressive JPEG up to the end of its first scan. Ambiguity 6) |
| IP-41 | [#showing](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#showing) | "An image that only has its top rows so far has no first pass": a baseline JPEG with half its bytes keeps showing its placeholder. | showing-held.https.html: "an img with only the top rows of its image keeps showing its placeholder"; reftests/above-content.https.html | automated (service worker) + reftest | covered |
| IP-42 | [#showing](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#showing), [#example-video-preload](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-video-preload), [#alt-video-idle](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-video-idle) | Nothing is fetched: when "the used value of `image-placeholder` is `spinner` or `shimmer`, the element is a `video` with no poster frame URL, and its networkState is not `NETWORK_LOADING`", the placeholder isn't shown; it is shown from the moment the video fetches until its first frame, also when the video is played and still has `preload="none"`: the rule is about `networkState`, not the attribute. The used value counts, from the attribute or a style sheet. | pseudo-element.html: "a loading indicator waits until a video with preload="none" starts fetching", "on a video that is not fetching, spinner and shimmer wait, from the attribute or a style sheet, and colors and images show"; showing-held.https.html: "on a video with preload="none", spinner and shimmer show only from the moment it fetches until its first frame, and a color from the start"; native demo; manual/fade-manual.https.html step 5 | automated | covered |
| IP-43 | [#showing](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#showing), [#example-video-preload](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-video-preload) | "A color or an image placeholder is not a claim about loading, so it shows throughout", and the video still matches `:loading` while idle. | the three subtests of the row above | automated | covered |
| IP-44 | [#showing](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#showing) | Derived: the second exception is only for a `video` with no poster. A lazy `img` that has not been requested, and a `video` waiting for its poster, show a spinner or shimmer. | pseudo-element.html: "the user agent styles while waiting" (a lazy `img` with `spinner`); showing-held.https.html: "a video with a poster shows its spinner while the poster is still arriving" | automated | covered (derived) |
| IP-45 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting) | "While an element is showing its placeholder and its `image-placeholder` isn't `none`, the user agent paints its `::image-placeholder` pseudo-element": something is painted in the box, and nothing once it stops showing. | reftests/color-fills-content-box.html, reftests/spinner-painted.https.html, reftests/shimmer-painted.https.html, reftests/gone-when-loaded-or-failed.html | reftest | covered |
| IP-46 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting) | `<color>`: "The box is filled with the color." `transparent` is a color and paints nothing visible. | reftests/color-fills-content-box.html, reftests/background-placeholder.https.html; native demo (by eye) | reftest | covered |
| IP-47 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting), [#example-object-fit](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-object-fit) | `<image>`, replaced element: "the image is sized and positioned in the box as the element's `object-fit` and `object-position` say, as if it were the element's own content" (`fill`, `contain`, `cover`, `none`, `scale-down`, and positions). | reftests/image-object-fit.html; native demo (by eye) | reftest | covered |
| IP-48 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting), [#example-background](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-background) | `<image>`, backgrounds: "it is sized to cover the box and centered." | reftests/background-placeholder.https.html | reftest | covered |
| IP-49 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting) | "Until the placeholder image itself has loaded, nothing is painted": a placeholder image that is still arriving, undecodable, or missing leaves the box as it is, with no broken-image icon. | reftests/image-not-loaded.https.html | reftest | covered |
| IP-50 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting) | `spinner`: a user-agent-defined indicator is painted, "drawn in the pseudo-element's `color`" (not the element's). | reftests/spinner-painted.https.html (mismatch with an empty box; the element's color is transparent), reftests/spinner-pseudo-color.https.html; manual/indicators-manual.https.html step 3; native demo (by eye) | reftest | covered |
| IP-51 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting) | `spinner`: "centered in the box … It should be about 2em across, and never larger than the box." | reftests/spinner-centered.https.html; manual/indicators-manual.https.html steps 1 and 2; native demo (by eye) | reftest + manual | partly: the reftest shows that the spinner is centered, inside a centered 4em square, and not outside a box smaller than 2em.<br><br>That it is about 2em across (and follows the font size), and is drawn whole in a smaller box and not cut off, is by eye: a spinner of a fixed 32 pixels, or one of 2em that is clipped by a smaller box, passes the reftest ("about 2em" has no bound: Ambiguity 4) |
| IP-52 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting) | `spinner`: the indicator "turns continuously". | manual/indicators-manual.https.html step 1; native demo (by eye) | manual | partly: manual only. Motion that the user agent draws itself has no script-visible state, and the runner compares one screenshot. |
| IP-53 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting) | `shimmer`: "The box is filled with the pseudo-element's `color` at low opacity, with a lighter band that sweeps across it repeatedly in the inline direction." | reftests/shimmer-painted.https.html (something is painted, not in the element's color), reftests/spinner-pseudo-color.https.html (it takes the pseudo-element's `opacity`); manual/indicators-manual.https.html steps 3 and 4; native demo (by eye) | reftest + manual | partly: the reftests show that a shimmer is painted and whose color it uses; "low opacity", the lighter band, and the sweep are checked by eye (Ambiguity 5) |
| IP-54 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting), [#a11y](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#a11y) | "When the user prefers reduced motion … the user agent **must not** animate `spinner` or `shimmer`. It draws them still instead." | manual/reduced-motion-manual.https.html steps 1 and 2; native demo (by eye, enabled only with the preference on) | manual | partly: manual only.<br><br>This is the spec's only "must" about what the user agent draws, and it has no automated test: the indicator's motion is the user agent's own drawing, with no script-visible state, and the runner can't turn the preference on. The fade under reduced motion is IP-83. |
| IP-55 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting), [#alt-sizing](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-sizing) | "The placeholder never changes the element's size or its natural dimensions … An image placeholder's own aspect ratio is not used to size the element": an `img` with no size, showing a 160×80 preview, has the box it has without one, `naturalWidth` 0, and isn't `complete`. | pseudo-element.html: "a placeholder never changes the element's size or its natural dimensions"; showing-held.https.html: "a showing placeholder takes no part in hit testing or layout, on an img, a video, and an element with a background image"; native demo | automated | covered |
| IP-56 | [#painting](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#painting) | "authors should give images `width` and `height` attributes, or an `aspect-ratio`". |  |  | untestable: advice to authors |
| IP-57 | [#fetching](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#fetching), [#security-privacy](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#security-privacy) | "A placeholder URL is fetched like any other CSS image, when the element is rendered", from the attribute and from the property. | fetching.html: "a placeholder URL is fetched when the element is rendered, and loading=lazy does not delay it", "a URL in the image-placeholder property is fetched when the element is rendered"; fetching-held.https.html: both subtests | automated | covered |
| IP-58 | [#fetching](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#fetching) | "It is not delayed by `loading="lazy"`": the placeholder of a lazy `img` far below the viewport is fetched while the `img` itself is not. | fetching.html: "a placeholder URL is fetched when the element is rendered, and loading=lazy does not delay it" | automated | covered |
| IP-59 | [#fetching](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#fetching) | Derived from "when the element is rendered": a placeholder URL is not fetched for an element with `display: none` or outside a document, and is fetched when it becomes rendered. | fetching.html: "a placeholder URL is not fetched while the element is not rendered" | automated | covered (derived) |
| IP-60 | [#fetching](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#fetching) | "A `data:` URL needs no fetch, so it is shown at once". | csp.html: "a data: URL placeholder is allowed where img-src allows data:"; reftests/image-object-fit.html and reftests/background-placeholder.https.html (their previews are `data:` URLs) | automated + reftest | partly: that a `data:` URL placeholder is decoded and painted is covered; "at once" (on the first frame, before any task) isn't observable by a reftest or by script |
| IP-61 | [#the-pseudo-element](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-pseudo-element) | `::image-placeholder` is a pseudo-element: valid after any compound selector and after a pseudo-class such as `:loading`; takes no argument; nothing but a pseudo-class may follow it; no element matches it. | pseudo-element.html: "::image-placeholder is a valid selector", "::image-placeholder is a pseudo-element: it takes no argument, and no element matches it"; native demo | automated | covered |
| IP-62 | [#the-pseudo-element](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-pseudo-element) | It "represents the placeholder of an element whose `image-placeholder` is not `none`. It is generated whether or not the element is showing its placeholder, so that it can fade out": it has a computed style after the image has loaded, and with `none` there is none to fade. | pseudo-element.html: "the placeholder has opacity 0 once the image has loaded", "the user agent styles apply to the placeholder of img, video, and any other element", "when the image arrives, the placeholder fades out over 0.2 seconds, and with image-placeholder: none nothing fades" | automated | covered |
| IP-63 | [#the-pseudo-element](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-pseudo-element) | "Its box covers the element's content box for a replaced element, and its padding box otherwise." | reftests/color-fills-content-box.html (padding, border), reftests/spinner-centered.https.html (the padded box), reftests/background-placeholder.https.html (padding box); manual/indicators-manual.https.html step 5; native demo (by eye) | reftest | covered |
| IP-64 | [#the-pseudo-element](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-pseudo-element) | "It is painted above the element's content and below its outline, or, for a placeholder of background images, directly above the element's backgrounds." | reftests/above-content.https.html (above the rows of the image that have arrived; under the outline), reftests/color-fills-content-box.html (above the element's background, under its outline), reftests/background-placeholder.https.html (above the backgrounds, under the content) | reftest | covered |
| IP-65 | [#the-pseudo-element](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-pseudo-element) | "It doesn't take part in layout or hit testing": `elementFromPoint()` at the middle of a showing placeholder returns the element (or, for backgrounds, the content inside it), the box keeps its size, and the placeholder is no child, sibling, or shadow tree of the element. | showing-held.https.html: "a showing placeholder takes no part in hit testing or layout, on an img, a video, and an element with a background image" | automated (service worker) | covered |
| IP-66 | [#the-pseudo-element](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-pseudo-element), [#example-pseudo-element](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-pseudo-element) | "These properties apply to it: `color`, `opacity`, `filter`, `mix-blend-mode`, `border-radius`, the `transition` properties, and the `animation` properties. Other properties are ignored." | pseudo-element.html: "authors can style ::image-placeholder", "only color, opacity, filter, mix-blend-mode, border-radius, transitions, and animations apply to ::image-placeholder"; reftests/spinner-pseudo-color.https.html (`color` and `opacity` are used when painting); manual/indicators-manual.https.html step 5 (`border-radius`); native demo (by eye: color, `filter: blur()`) | automated + reftest | covered (computed values of all of them; what `filter`, `mix-blend-mode`, and `border-radius` look like is by eye) |
| IP-67 | [#alt-placeholder-pseudo](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-placeholder-pseudo), [#the-pseudo-element](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-pseudo-element) | Derived: `::placeholder` is not reused. A bare `::placeholder` rule written for text fields doesn't style an image's placeholder. | pseudo-element.html: "author rules win over the user agent rules, and ::placeholder rules don't reach ::image-placeholder" | automated | covered (derived) |
| IP-68 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | "The `:loading` pseudo-class matches an `img` or `video` element that is waiting for its image", "whether or not the element has a placeholder", and no other element. | loading-state.html: "an img matches whether or not it has a placeholder", ":loading matches only img and video: not audio, image buttons, object, embed, iframe, SVG images, picture, source, or backgrounds", "other elements are unaffected" and every subtest of IP-28 to IP-38 | automated | covered |
| IP-69 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state), [#example-loading-states](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-loading-states) | `:failed` matches "an `img` element whose current request's state is broken": an undecodable file, a 404, a network error before or after the first bytes, `src=""`, and a `srcset` that selects no source. | loading-state.html: ":failed matches an img that could not load, including one with an empty src", "an img moves from :loading to :failed when its image fails, by a decoding error or a 404", ":failed matches an img whose srcset selects no source", "an img with no src matches neither, with an empty src it matches :failed, and removing src stops :loading"; loading-held.https.html: "an img moves from :loading to :failed when its fetch ends in a 404 or a network error, before or after the first bytes"; native demo | automated | covered |
| IP-70 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state), [#example-loading-states](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-loading-states) | "An `img` with no `src` at all has nothing to load and has not failed, so it matches none of the three." | loading-state.html: "an img with no src matches neither, with an empty src it matches :failed, and removing src stops :loading", "an img that failed, or has nothing to load, does not match", ":stalled does not match an img that failed, has nothing to load, has loaded, or has not started" (guard); native demo | automated | covered (the example and the normative sentence disagree: Ambiguity 1) |
| IP-71 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | `:failed` matches "a `video` element whose error is not null, or whose networkState is `NETWORK_NO_SOURCE`": a bad `src`, and `source` children that all failed. | loading-state.html: ":failed matches a video whose source failed", ":failed matches a video whose source elements all failed", "a video with no poster matches :loading and :failed exactly as its error, networkState, and readyState say"; native demo | automated | covered |
| IP-72 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | `:failed` matches only `img` and `video`: not `audio` (a media element with the same error state), image buttons, `object`, SVG images, or an element whose background image failed. | loading-state.html: ":failed matches only img and video: not audio, image buttons, object, SVG images, or backgrounds" | automated | covered |
| IP-73 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state), [#alt-failed-alt](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-failed-alt) | "`:failed` is about the load and not about what is shown in its place": it matches with `alt` text, with `alt=""`, and with no `alt`, and `img:failed:not([alt])` narrows it. | loading-state.html: ":failed matches a failed img whatever its alt text" | automated | covered |
| IP-74 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | `:failed` stops matching when the element loads something else. | loading-state.html: ":failed stops matching when a new image loads", "a failed img that gets a new src matches :loading instead of :failed while it waits" | automated | covered |
| IP-75 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | `:stalled` "also matches an `img` element that matches `:loading`, has started fetching its image, and has received no data for that same amount of time. It stops matching when data arrives, or when the element stops matching `:loading`" (loads, fails, loses its `src`). | loading-held.https.html: ":stalled matches an img that has received no data for the stall timeout, until data arrives or it stops loading", "style sheets follow :stalled on an img, as in the spec's example" | automated (service worker) | covered (the timeout is the user agent's, "about three seconds" in HTML: the test waits up to 15 seconds. Open issue in the spec) |
| IP-76 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | `:stalled` needs a fetch that has started and a waiting `img`: an `img` that failed, has no `src`, has loaded, or is lazy and not yet requested never matches. | loading-state.html: ":stalled does not match an img that failed, has nothing to load, has loaded, or has not started" (guard); loading-held.https.html: ":stalled matches an img that has received no data for the stall timeout, until data arrives or it stops loading" (a lazy `img` beside the stalled one) | automated | covered |
| IP-77 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state), [#example-loading-states](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#example-loading-states) | `:loading` and `:failed` are pseudo-classes: no argument, usable in style sheets, `:has()`, `:not()`, `matches()`, `closest()`, and `querySelectorAll()`, and styles are updated when the state changes. | loading-state.html: ":loading and :failed are pseudo-classes with no argument", "style sheets, :has(), and querySelectorAll() follow :loading and :failed as the state changes"; native demo | automated | covered |
| IP-78 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | "For backgrounds, which depend on style, none of the three ever matches." | loading-state.html: ":loading matches only img and video: not audio, image buttons, object, embed, iframe, SVG images, picture, source, or backgrounds", ":failed matches only img and video: not audio, image buttons, object, SVG images, or backgrounds"; showing-held.https.html: "an element with image-placeholder shows it while any of its background images is still arriving" | automated | covered |
| IP-79 | [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | "An element never matches both `:loading` and `:failed`." | loading-state.html: "no element matches :loading and :failed at once, in any state" | automated | covered for `img` and for `video` without a poster (a `video` with a poster can match both by the two definitions: Ambiguity 2) |
| IP-80 | [#alt-placeholder-shown](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-placeholder-shown), [#loading-state](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#loading-state) | Derived: `:placeholder-shown` is not extended. It doesn't match a waiting `img` or `video`, and still matches a text field showing its placeholder. | loading-state.html: ":placeholder-shown does not match a loading img", ":placeholder-shown does not match a waiting video, and still matches an input"; native demo | automated | covered (derived) |
| IP-100 | [#the-image-placeholder-shown-pseudo-class](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-shown-pseudo-class) | `:image-placeholder-shown` matches an `img` that is waiting for its image, with or without a placeholder, and stops when it loads or fails. | placeholder-shown.https.html: "an img matches while it is waiting, with or without a placeholder, and not once it has loaded or failed"; native demo | automated | covered |
| IP-101 | [#the-image-placeholder-shown-pseudo-class](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-shown-pseudo-class) | It stops matching an `img` "unless the image has a first pass to show": at the first pass of a progressive image, while `:loading` still matches. With only the top rows it still matches. | placeholder-shown.https.html: "an img stops matching at the first pass of a progressive image, while it still matches :loading, and styles follow" | automated (service worker) | covered |
| IP-102 | [#the-image-placeholder-shown-pseudo-class](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-shown-pseudo-class) | It matches a `video` that is waiting for its image, also one that isn't fetching and whose `spinner` or `shimmer` isn't shown. | placeholder-shown.https.html: "a video matches while it waits for its poster or first frame, also when nothing is being fetched"; native demo | automated (service worker) | covered |
| IP-103 | [#the-image-placeholder-shown-pseudo-class](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-shown-pseudo-class) | It matches no other element, and "never matches an element for its background images". | placeholder-shown.https.html: "only img and video match, not an element whose background image is arriving"; native demo | automated (service worker) | covered |
| IP-104 | [#the-image-placeholder-shown-pseudo-class](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#the-image-placeholder-shown-pseudo-class) | It is a pseudo-class with no argument, usable in style sheets, `:has()`, and `querySelectorAll()`, and styles are updated when the state changes. | placeholder-shown.https.html: ":image-placeholder-shown is a pseudo-class with no argument", "an img stops matching at the first pass of a progressive image, while it still matches :loading, and styles follow" | automated | covered |
| IP-81 | [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles) | `::image-placeholder { color: GrayText; transition: opacity 0.2s; }`, for the placeholder of every element (`img`, `video`, an element with `image-placeholder` set), whatever the element's own color. | pseudo-element.html: "the user agent styles while waiting", "the user agent styles apply to the placeholder of img, video, and any other element"; native demo | automated | covered |
| IP-82 | [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles) | `opacity: 0` applies to the placeholder of every element that is not showing its placeholder, by the rule with `:image-placeholder-shown` and the two cases that no selector covers: loaded, failed, nothing to load, an idle video with an indicator, an image with a first pass, an element whose backgrounds aren't loading. Opacity is 1 while showing. | pseudo-element.html: "the user agent styles while waiting", "the placeholder has opacity 0 once the image has loaded", "the placeholder has opacity 0 on an img that failed or has nothing to load", "the user agent styles apply to the placeholder of img, video, and any other element", "on a video that is not fetching, spinner and shimmer wait, from the attribute or a style sheet, and colors and images show"; every subtest of showing-held.https.html; native demo | automated | covered |
| IP-83 | [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles), [#a11y](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#a11y) | `@media (prefers-reduced-motion: reduce) { ::image-placeholder { transition: none; } }`: "Animated placeholders stop under prefers-reduced-motion, and so does the fade." | pseudo-element.html: "the user agent styles while waiting", "the user agent styles apply to the placeholder of img, video, and any other element", "when the image arrives, the placeholder fades out over 0.2 seconds, and with image-placeholder: none nothing fades", "authors change the fade with transition, or remove it with transition: none" (each has a branch for the preference); manual/reduced-motion-manual.https.html step 3; native demo | automated + manual | partly: the subtests expect `transition: none` and no fade when the browser reports the preference, but `tools/run-tests.mjs` can't turn it on, so its runs take the other branch.<br><br>The reduced branch was run by hand under emulation (see "Mutation check"). Otherwise the manual page. |
| IP-84 | [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles) | The rules are in the user agent style sheet: any author rule on `::image-placeholder` wins, including `opacity: 1` on an element that is not showing its placeholder. | pseudo-element.html: "author rules win over the user agent rules, and ::placeholder rules don't reach ::image-placeholder", "authors can style ::image-placeholder" | automated | covered (what is painted then is Ambiguity 3) |
| IP-85 | [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles) | "When the image arrives, or its first pass does, the element stops showing its placeholder, and the placeholder fades out over 0.2 seconds above the image": an opacity transition from 1 to 0 of 200ms runs on the pseudo-element. | pseudo-element.html: "when the image arrives, the placeholder fades out over 0.2 seconds, and with image-placeholder: none nothing fades"; manual/fade-manual.https.html steps 1, 2, and 4; native demo (automated and by eye) | automated + manual | covered (the transition; that the image is seen through the fading placeholder is by eye) |
| IP-86 | [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles) | "An image that is already available, for example from the cache, never shows its placeholder": opacity 0 from the start and no fade. | pseudo-element.html: "an image that is already available never shows its placeholder"; native demo | automated | covered |
| IP-87 | [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles) | "Authors change the fade with `transition`, or remove it with `transition: none`." | pseudo-element.html: "authors change the fade with transition, or remove it with transition: none"; manual/fade-manual.https.html steps 2 and 3; native demo (by eye) | automated | covered |
| IP-88 | [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles) | "A user agent can stop painting, and stop animating, a placeholder whose opacity has reached 0." |  |  | untestable: an optional optimization with no observable effect |
| IP-89 | [#changes-to-html](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#changes-to-html) | The five edits to the HTML Standard, and where the CSS parts go. |  |  | untestable: editorial integration. Their observable content is the rows above. |
| IP-90 | [#a11y](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#a11y) | "The placeholder is decoration. It has no text alternative of its own, and it changes nothing in the accessibility tree: an `img` is still named by its `alt` attribute while it waits." | accessibility.html: "a waiting img with a placeholder keeps the role and name it has without one", "a placeholder adds no name: decorative images, links, buttons, and videos are exposed as they are without one"; manual/assistive-technology-manual.https.html step 1 | testdriver (computed role and label) | covered |
| IP-91 | [#a11y](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#a11y), [#alt-busy](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#alt-busy) | A spinner or shimmer "isn't announced, and the element is not exposed as busy". | accessibility.html: both subtests (role and name are unchanged); manual/assistive-technology-manual.https.html steps 1 and 2; native demo (by eye, with a screen reader) | testdriver + manual | partly: role and name are automated; the busy state and what a screen reader says have no testdriver API, so they are manual (Ambiguity 8) |
| IP-92 | [#a11y](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#a11y) | "The default color, `GrayText`, follows the user's colors in forced colors mode." | pseudo-element.html: "the user agent styles while waiting" (the color is the system color `GrayText`, whatever it is); manual/forced-colors-manual.https.html | automated + manual | partly: the computed color is automated; that the drawn indicator follows a forced-colors theme is manual (the runner can't turn forced colors on) |
| IP-93 | [#a11y](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#a11y) | "Authors who set `color` on `::image-placeholder` should keep enough contrast with the background." |  |  | untestable: advice to authors |
| IP-94 | [#security-privacy](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#security-privacy), [#fetching](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#fetching) | "A placeholder URL is fetched like a CSS background image, with the same referrer policy, Content Security Policy (`img-src`), and cross-origin rules": the request has the destination, mode, credentials, and referrer of a background image, whatever the element's `crossorigin` and `referrerpolicy`; `img-src` blocks it and reports it. | csp.html: "a placeholder URL that img-src does not allow is blocked", "a URL in the image-placeholder property that img-src does not allow is blocked", "a data: URL placeholder is allowed where img-src allows data:"; fetching-held.https.html: "a placeholder URL in the attribute is requested as a CSS background image is, whatever the element's crossorigin and referrerpolicy", "a URL in the image-placeholder property is requested as a CSS background image is" | automated (service worker) | covered |
| IP-95 | [#security-privacy](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#security-privacy) | "Painting it doesn't expose its pixels to script. `drawImage()` and other APIs that read an image's content never see the placeholder": drawing a waiting `img` or `video` with a color or image placeholder into a canvas paints nothing, and `createImageBitmap()` rejects as it does for an image with no data. | security.html: "drawImage() and createImageBitmap() never see the placeholder"; native demo | automated | covered |
| IP-96 | [#security-privacy](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#security-privacy) | "A `data:` URL in the attribute is never treated as a navigation or a document. It is only decoded as an image": `data:text/html` and SVG with script never run. | security.html: "a data: URL placeholder is only decoded as an image: its markup and scripts never run" | automated | covered |
| IP-97 | [#security-privacy](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#security-privacy) | The three pseudo-classes expose "nothing new". |  |  | untestable: a design claim |
| IP-98 | [#intro](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#intro) | "User agents that don't support this specification ignore the attribute and the property." |  |  | n/a: describes browsers without the feature (the stock baseline below shows what they do) |
| IP-99 | [#open-issues](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#open-issues) | Existing `[placeholder]` selectors; Largest Contentful Paint and Element Timing. |  |  | untestable: open questions, with no requirement yet |

## Subtests that pass in a browser without the feature

`node tools/run-tests.mjs --baseline image-placeholder-attribute`, run in a stock Chromium, fails if any subtest passes that
isn't in [baseline-passes.json](baseline-passes.json), or a listed one fails. Before this work, two subtests passed in
stock Chromium (2 of 45). Now one passes (1 of 171), and it is the one listed, a deliberate no-regression guard:

| Subtest | Why it passes without the feature |
| --- | --- |
| loading-state.html: ":stalled does not match an img that failed, has nothing to load, has loaded, or has not started" | Guard (existing, unchanged). `:stalled` is already a selector for media elements, so it parses without the feature, and these four images must not match it with or without the feature.<br><br>The subtest that needs the feature is loading-held.https.html: ":stalled matches an img that has received no data for the stall timeout, until data arrives or it stops loading". |

The other subtest that used to pass in stock Chromium, idl.html: "placeholder is not added to other elements", passed
because nothing has the attribute there. It now starts with a precondition (see the next section).

Every negative assertion in the new subtests is preceded by a positive one that needs the feature: "doesn't match
`:loading`" comes after an element that does, "no placeholder" after `assert_waiting_with_placeholder()` or a showing
control, "not fetched" after a control that is fetched, and each reftest has a first box that shows that placeholders
are painted at all.

## Changes to existing subtests (needs owner approval)

The 45 subtests that existed before this work keep their names, and no assertion was removed or weakened. New cases
are in new subtests. Three existing subtests and one shared helper changed:

| Subtest | Old behavior | New behavior | Why |
| --- | --- | --- | --- |
| idl.html: "placeholder is not added to other elements" | Asserted only that `HTMLAudioElement` and `HTMLIFrameElement` have no `placeholder`. | First asserts that `HTMLImageElement.prototype` has `placeholder`; the two assertions are unchanged. | Vacuous on stock: it passed in a browser with no `placeholder` attribute at all. |
| pseudo-element.html: "the user agent styles while waiting" | Expected `transition-property: opacity` and `transition-duration: 0.2s` always. | Expects `none` and `0s` when the browser reports `prefers-reduced-motion: reduce`; unchanged otherwise. | Wrong per the spec for that case: [#ua-styles](https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/#ua-styles) has `@media (prefers-reduced-motion: reduce) { ::image-placeholder { transition: none; } }`, so a conforming browser set to reduce motion failed it. |
| pseudo-element.html: "the placeholder has opacity 0 once the image has loaded" | Read the pseudo-element's opacity right after the `load` event and expected `0`. | Waits for the opacity transitions running on the pseudo-element to finish, then expects `0`. | Wrong per the spec: "the placeholder fades out over 0.2 seconds" (#ua-styles), so right after `load` the computed opacity of a conforming implementation is still close to 1. The old assertion passed only without a fade. |
| resources/fixture.js: `freshImage()`, used by most existing subtests | A new `data:` URL for each call, unique in the page: the path and a counter. | Also unique across loads of the page: `performance.timeOrigin` is added. | Not an assertion. On a reload, or a second run in the same browser, the old URLs repeated, so an image could already be in the list of available images and never wait, which made `:loading` subtests fail for the wrong reason. |

fixture.js also gained helpers that only the new subtests use (`placeholderStyle()`, `settledOpacity()`,
`assert_waiting_with_placeholder()`, `holdRequests()`, `within()`, and others).

## With the polyfill: expected failures

`node tools/run-tests.mjs --polyfill image-placeholder-attribute` passes 112 of 171 subtests. The other 59 are in
[../polyfill/expected-failures.json](../polyfill/expected-failures.json), regenerated with `--update-expectations`
(before: 9 of 45). No test was dropped or loosened because the polyfill fails it.

Each expected failure has one of three labels: **limit of script** (impossible in JavaScript), **polyfill gap**
(possible, not done), **polyfill bug** (the polyfill does the wrong thing). The polyfill's JavaScript was not changed;
the bugs are reported here and in the [polyfill README](../polyfill/#where-the-polyfill-differs-from-the-spec).

**Limit of script, 51.** A script can't add a property, a pseudo-element, or a pseudo-class to the CSS engine, and
can't see when an image stops receiving data.

- property.html, 11 of 12 (all but "image-placeholder is not inherited"): the `image-placeholder` property in style
  sheets, `style`, `CSS.supports()`, and animations.
- pseudo-element.html, 14 of 15 (all but "a placeholder never changes the element's size or its natural dimensions"):
  `::image-placeholder` as a selector and its computed style, which is how these subtests see "showing".
- showing-held.https.html, all 8: each reads the opacity of `::image-placeholder`.
- placeholder-shown.https.html, 4 of 5 (all but the `img` that loads or fails, which reads `matches()` only): the
  selector in style sheets and `CSS.supports()`, and the opacity of `::image-placeholder`.
- loading-state.html: ":loading and :failed are pseudo-classes with no argument", ":failed matches a failed img
  whatever its alt text" (its `querySelectorAll('img:failed:not([alt])')`), and "style sheets, :has(), and
  querySelectorAll() follow :loading and :failed as the state changes". The polyfill patches `matches()` only.
- loading-held.https.html: ":stalled matches an img that has received no data for the stall timeout, until data
  arrives or it stops loading" and "style sheets follow :stalled on an img, as in the spec's example".
- presentational-hint.html: "the hint loses to every author rule, whatever its specificity" and "the hint is
  author-level and not an inline style: revert removes it, and the style attribute wins" (author rules for the
  property).
- csp.html: "a URL in the image-placeholder property that img-src does not allow is blocked"; fetching.html: "a URL in
  the image-placeholder property is fetched when the element is rendered"; fetching-held.https.html: "a URL in the
  image-placeholder property is requested as a CSS background image is".
- reftests/background-placeholder.https.html and reftests/spinner-pseudo-color.https.html (the property on an element
  with a background image; author rules on the pseudo-element).
- reftests/color-fills-content-box.html and reftests/image-object-fit.html: one box in each sets the property in
  `style`. They would still fail without that box, from a polyfill gap: the placeholder replaces the element's own
  background while it shows (polyfill README, difference 2), and both pages have boxes with a background.

**Polyfill gap, 4.**

- presentational-hint.html: "the attribute is a hint on img and video only" and "an img in a picture uses its own
  attribute, and a source's attribute is ignored". The patched `getComputedStyle()` answers for `img` and `video`
  only: for a `div` or a `source` it returns `""` where the spec's initial value is `none`.
- presentational-hint.html: "a URL's query is encoded in the document's encoding". The polyfill parses with
  `new URL()`, which always uses UTF-8 (difference 6). An `<a>` element's `href` would give the document's encoding.
- reftests/above-content.https.html: the placeholder is the element's background, painted under the image's rows that
  have arrived, not above them (difference 2).

**Polyfill bug, 4.**

- loading-held.https.html: "an img matches :loading until its image has arrived completely, also once its size is
  known" and "an img moves from :loading to :failed when its fetch ends in a 404 or a network error, before or after
  the first bytes".

  The polyfill stops matching `:loading` as soon as the image's size is known; the spec keeps it until the request is
  completely available (difference 5 says so, and `img.complete` would tell).
- loading-held.https.html: "an img that has loaded does not match :loading again while a new src loads". The polyfill
  matches `:loading` again as soon as a loaded `img` gets a new `src`; HTML keeps the old image as the current request
  until the new one is ready.
- loading-state.html: "a video with a poster waits for the poster only, and stops when the poster loads or fails". An
  empty `poster=""` is treated as a poster that has finished, so the video stops waiting; an empty attribute gives no
  poster frame URL, and the video's own state should decide.

Because the polyfill can't run most of the pseudo-element and property subtests, the mutation check below also uses a
reference model: a script that stands in for an implementation, with the property, the pseudo-element's computed
style, and the selectors faked by rewriting same-origin style sheets and patching `getComputedStyle()`, `matches()`,
`querySelectorAll()`, and `CSS.supports()`.

It passes 166 of the 166 subtests there were before `:image-placeholder-shown` was added; the 5 in
placeholder-shown.https.html haven't been run with it, or in the mutation check. It is test scaffolding and isn't in the repository: a polyfill should not ship those patches,
which is why the rows above are limits and not gaps.

## Mutation check

Each mutant is a copy of the polyfill or of the reference model with one plausible mistake.

It is run in a copy of the repository, in place of the polyfill, with no expected-failures list; the polyfill file in
the repository is never swapped.

A mutant is caught when a subtest fails that passes with the implementation it was made from. All 73 are caught, each
by at least one subtest:

- 21 from the polyfill:

  - trimming with `trim()` (U+00A0)
  - Unicode case folding of keywords
  - legacy colors without `#`
  - the IDL attribute reflecting as a URL
  - the attribute on `HTMLMediaElement` (so on `audio`)
  - an `img` with no `src` as `:failed`
  - a video ignoring its poster, and one waiting forever when its poster fails
  - a lazy `img` that isn't `:loading`
  - CSS image syntax in the attribute
  - an idle video that isn't waiting
  - CSS-wide keywords and `var()` as colors
  - `null` stored as `""`
  - `:failed` from the error object only
  - a spinner in the corner, one that fills the box, indicators in the element's own color
  - a `blur` keyword before the URL
  - `thumbhash()` not treated as a URL
  - no spinner painted
  - no shimmer painted.
- 52 from the reference model, among them:

  - no idle-video rule, and an idle-video rule that is too wide (colors too, the attribute instead of the used value,
    videos with a poster, lazy images)
  - no first-pass rule, and a placeholder that leaves at the first byte
  - `:loading` ending at the first pass or when the size is known
  - the attribute winning over author rules, or having the specificity of an attribute selector
  - an inherited property
  - every property applying to the pseudo-element
  - no user agent color
  - no pseudo-element box
  - a pseudo-element with `none`
  - `:stalled` not extended, matching lazy images, or never stopping
  - a loaded `img` waiting again for a new `src`
  - placeholder URLs never fetched, fetched when not rendered, delayed by `loading="lazy"`, or requested with the
    element's `crossorigin` and `referrerpolicy`
  - `:loading` for backgrounds
  - no waiting for backgrounds, or only when every layer loads
  - user agent rules for `img` and `video` only
  - `:loading` and `:failed` on `audio`
  - a placeholder that stays on a failed image
  - a fade for an image that was already available
  - an empty `poster` as a poster
  - `pulse` as a keyword
  - `:placeholder-shown` and `::placeholder` extended
  - a text alternative for the spinner
  - a preview sizing the element
  - the padding box instead of the content box
  - a preview always stretched
  - the hint on any element and on `source`
  - the hint written into `style`
  - painting under the content
  - a backdrop before the preview has loaded
  - author `color` and `opacity` not used when painting
  - an overlay that takes the pointer
  - an `image-placeholder-transition` property
  - an image button that waits
  - `:loading` worked out from layout.

One more mutant, a model whose user agent style sheet has no reduced-motion rule, can only fail with the preference
on, which the runner can't set. Run by hand in Chromium with `prefers-reduced-motion: reduce` emulated,
pseudo-element.html catches it with 3 subtests, and the unmutated model passes all 15 there (and all of
showing-held.https.html and loading-state.html).

Three mutants were missed at first. Two, "never fetched" and "delayed by lazy", were not really broken: the mutation
left a second place in the model that still fetched the URL, and with both places changed they are caught.

The third, "a pseudo-element with `none`", showed a weak subtest: the fade subtest now reads the style of the `none`
control before the image arrives, so a fade that starts there is seen.

An independent review then made 19 more mutants, 17 from the reference model and 2 from the polyfill.

Twelve were caught as the tests stood:

- `:failed` only for `src`, not for a `srcset` that selects nothing
- a failed background image that counts as loading forever
- the user agent's `opacity: 0` as `!important`
- `transition: all`
- a failed poster making the video `:failed`
- a failed `img` staying `:failed` while its new `src` loads
- a background placeholder image at the top left instead of centered
- `object-position` ignored
- the IDL attribute on `HTMLElement`
- `<base>` ignored
- a video at `NETWORK_NO_SOURCE` waiting
- a video's placeholder URL never fetched.

Four were missed and are caught now, by one new subtest and three subtests that gained assertions:

| Mutant | Caught by |
| --- | --- |
| U+000B stripped as whitespace, as C's `isspace()` does | presentational-hint.html: "parsing "\u000bspinner"" (new) |
| The idle-video rule reads the `preload="none"` attribute instead of `networkState` | showing-held.https.html: "on a video with preload="none", spinner and shimmer show only from the moment it fetches until its first frame, and a color from the start" (the spinner video is now played, and keeps its attribute) |
| A video stops waiting at `HAVE_METADATA` | loading-state.html: "a video with no poster matches :loading and :failed exactly as its error, networkState, and readyState say" (a `MediaSource` given only the initialization segment holds a video there) |
| The placeholder leaves a progressive image as soon as its size is known | showing-held.https.html: "the placeholder leaves at the first pass of a progressive image, while the img still matches :loading" (checked with the header and part of the first scan) |

Three are still not caught by an automated test.

A spinner of a fixed 32 pixels (not 2em), and a spinner that is not made smaller for a small box but clipped by it,
pass reftests/spinner-centered.https.html; manual/indicators-manual.https.html step 2 checks both by eye (IP-51).

A pseudo-element that also takes `outline`, `width`, `height`, or `pointer-events` passes: "Other properties are
ignored" is checked for a sample of eleven properties (IP-66).

## Ambiguities and possible problems in the spec

Listed for the editor; the spec is unchanged.

1. **An `img` with no `src`: broken or not?** `:failed` matches an `img` "whose current request's state is broken".

   In HTML, an `img` with no `src` and no `srcset` gets a broken current request too (update the image data, "if
   selected source is null … set the current request's state to broken"), without an `error` event.

   By the normative sentence it matches `:failed`; the example table says "No", and the text under it says it "has not
   failed". The tests follow the example. They treat `srcset=""` (the attribute is there, HTML fires `error`) as
   failed, like `src=""`.

   The definition could say "broken, and the element has a `src` or `srcset` attribute", or use the `error` event's
   condition.
2. **"An element never matches both `:loading` and `:failed`"** is not true of the two definitions for a `video` with
   a poster: it is waiting while its poster loads, whatever its own state, and it matches `:failed` if its source has
   failed or its `networkState` is `NETWORK_NO_SOURCE`.

   Also, a `video` with a `src` is `NETWORK_NO_SOURCE` for a moment right after insertion, before resource selection
   runs, so by the letter it matches `:failed` then. The tests assert "never both" for `img` and for `video` without a
   poster, after one task. Should a poster's loading hide the failure, or the failure end the waiting?
3. **Author `opacity: 1` on an element that isn't showing.** The pseudo-element "is generated whether or not the
   element is showing", and the only thing that hides it is the user agent's `opacity: 0`, which any author rule
   beats.

   But #painting says the placeholder is painted "while an element is showing its placeholder". With
   `::image-placeholder { opacity: 1 }`, is a spinner painted over a loaded image? The tests check the computed
   opacity only.
4. **"About 2em across"** has no bound, and "never larger than the box" doesn't say what happens in a box smaller than
   2em (scaled down, or clipped). The reftest accepts a spinner inside a centered square of 4em, or inside the box.
5. **Shimmer.** "A lighter band" than what, in which color, and "in the inline direction" from start to end? For
   right-to-left and vertical writing modes the direction of the sweep isn't said. Checked by eye only.
6. **First pass** is left to the user agent (an open issue in the spec). The test assumes a progressive JPEG has one
   when its first scan has arrived, and that a baseline JPEG with half its bytes has none. A browser whose decoder
   never paints partial data would fail the first and should not.
7. **`::image-placeholder` on an element the property doesn't apply to.** The property "applies to" replaced elements
   and elements with a `background-image`, but the pseudo-element is generated for "an element whose
   `image-placeholder` is not `none`".

   For a `div` with `image-placeholder: red` and no background image, the tests expect a computed style with the user
   agent rules and opacity 0 (never showing). If no pseudo-element should exist there, that assertion in "the user
   agent styles apply to the placeholder of img, video, and any other element" changes.
8. **Not exposed as busy** can't be tested: testdriver has no way to read a state such as busy. Manual only.
9. **"Nothing" and `none`.** An empty attribute gives no hint and `placeholder="none"` gives a hint of `none`. Since a
   hint loses to every author rule and the initial value is `none`, no test can tell them apart. That is fine, and
   the distinction could be dropped from the algorithm.
10. **Reduced motion** is the spec's one behavioral "must", and it is about the user agent's own drawing, so it can
    only be checked by eye. The spec could require something observable, for example that the indicator is a CSS
    animation on the pseudo-element that `getAnimations()` returns.
11. **An `img` or `video` with a loading background image.** "Waiting for its image" has a case for "any element, for
    its backgrounds", and `:loading` matches "an `img` or `video` element that is waiting for its image".

    So an `img` whose own image has loaded, with a `background-image` that is still loading, matches `:loading` by the
    letter, though the note says that for backgrounds none of the three ever matches. Its placeholder box is also
    unclear: the content box (replaced element) or the padding box (backgrounds)? No test asserts either way.
12. **The stall timeout** for images (an open issue in the spec). The test waits up to 15 seconds for `:stalled`.
13. **A placeholder URL that is the document's own URL, or empty after resolving.** `placeholder="#top"` or `"?"`
    parse as URLs that name the document itself. CSS has the same case for `url()`; the spec could say the same thing
    CSS does. Not tested.
