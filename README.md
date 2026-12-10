# HTML Additions

Proposals for new HTML features. Each proposal has its own folder, with its spec in `spec/` and a polyfill with a
demo and self-checking tests in `polyfill/`. The polyfill's page says how to use it.

| Proposal | What it adds | Read and try |
| --- | --- | --- |
| [Linked form controls](linked-form-controls/) | A `link` attribute that chains text inputs and selects into one segmented field, such as a phone number or a one-time code. | [Spec](linked-form-controls/spec/) · [Polyfill](linked-form-controls/polyfill/) · [Demo](linked-form-controls/polyfill/demo.html) · [Tests](linked-form-controls/polyfill/test.html) |
| [Collector element](collector-element/) | A `<collector>` element that combines the inputs and selects inside it into one value through a `pattern` template, and validates that value as a whole. | [Spec](collector-element/spec/) · [Polyfill](collector-element/polyfill/) · [Demo](collector-element/polyfill/demo.html) · [Tests](collector-element/polyfill/test.html) |
| [Formatter attribute](formatter-attribute/) | A `formatter` attribute that applies a template, such as `({value})`, to an input's or select's value when the form is submitted. | [Spec](formatter-attribute/spec/) · [Polyfill](formatter-attribute/polyfill/) · [Demo](formatter-attribute/polyfill/demo.html) · [Tests](formatter-attribute/polyfill/test.html) |
| [Relation attribute](relation-attribute/) | A `relation` attribute that relates checkboxes sharing a name: `parent` makes one checkbox check the others and show whether none, some, or all are checked, and `linked` makes checkboxes change together. | [Spec](relation-attribute/spec/) · [Polyfill](relation-attribute/polyfill/) · [Demo](relation-attribute/polyfill/demo.html) · [Tests](relation-attribute/polyfill/test.html) |
| [Chart element](chart-element/) | A `<chart>` element that draws a pie, line, bar, or area chart from the `<data>` elements inside it, with `<series>`, `<axis>`, `<figcaption>`, and `<legend>` for series, axis names, the title, and the key. | [Spec](chart-element/spec/) · [Polyfill](chart-element/polyfill/) · [Demo](chart-element/polyfill/demo.html) · [Tests](chart-element/polyfill/test.html) |
| [JSON templates](json-templates/) | A `json` attribute that loads JSON data into a `<template>`, a `template` attribute that renders that template into any element once per item, and a `key` attribute that fills in each element's text and attributes. | [Spec](json-templates/spec/) · [Polyfill](json-templates/polyfill/) · [Demo](json-templates/polyfill/demo.html) · [Tests](json-templates/polyfill/test.html) |

Specs are written in [Bikeshed](https://speced.github.io/bikeshed/). To build one:

```sh
pip install bikeshed
bikeshed spec <proposal>/spec/index.bs <proposal>/spec/index.html
```

Scripts for maintaining the proposals, such as the one that regenerates the chart spec's images, are in
[tools/](tools/).

## License

This document and all associated files in the github project are licensed under [CC0](https://creativecommons.org/publicdomain/zero/1.0/) ![](https://licensebuttons.net/p/zero/1.0/80x15.png).
This means you can reuse, remix, or otherwise appropriate this project for your own use **without restriction**.
(The actual legal meaning can be found at the above link.)
Don't ask me for permission to use any part of this project, **just use it**.
I would appreciate attribution, but that is not required by the license.
