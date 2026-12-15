# Highlight language registry

This registry lists the language names that the [`highlight` attribute](spec/index.html) accepts. A browser supports
a language only under the names listed for it here, and a browser that supports a language must accept every name
listed for it. This way, the same markup highlights the same way in every browser that supports the language.

See [The content attribute](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#the-content-attribute)
in the specification.

## Rules

- **Names** are in ASCII lowercase and contain no spaces. The first name in an entry is the language's main name; the
  others are aliases. Each name belongs to one language only.
- **New entries** are added when a browser ships, or plans to ship, a language. Open a pull request that adds a row.
  If [GitHub Linguist](https://github.com/github-linguist/linguist/blob/main/lib/linguist/languages.yml) lists the
  language, use Linguist's name in lowercase and the aliases authors commonly type, so that names match the ones used
  after code fences in Markdown, such as ` ```python `.
- **Entries are never removed or renamed**, and a name never moves to another language. Aliases can be added.
- **Required** languages are the ones every browser must support. Only the specification can change which they are.

## Languages

| Names | Language | Grammar | Required |
| --- | --- | --- | --- |
| `css` | CSS | [CSS Syntax: tokenization](https://drafts.csswg.org/css-syntax-3/#tokenization) | Yes |
| `html` | HTML | [HTML: tokenization](https://html.spec.whatwg.org/multipage/parsing.html#tokenization) | Yes |
| `javascript`, `js` | JavaScript | [ECMAScript: lexical grammar](https://tc39.es/ecma262/#sec-ecmascript-language-lexical-grammar) | Yes |
| `json` | JSON | [RFC 8259: JSON grammar](https://www.rfc-editor.org/rfc/rfc8259#section-2) | Yes |
| `typescript`, `ts` | TypeScript | JavaScript's, with the [TypeScript additions](https://arronei.github.io/HTML-Additions/highlight-attribute/spec/#typescript-tokens) | Yes |
