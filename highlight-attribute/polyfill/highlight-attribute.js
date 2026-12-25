// Polyfill for the highlight attribute and the ::token() pseudo-element. See ../spec/index.bs.
//
// It tokenizes each <code highlight="..."> element with a small tokenizer per language and paints the tokens with the
// CSS Custom Highlight API: one Highlight per token category, registered as "token-<category>", and one per category
// and language, registered as "token-<category>-in-<language>". It rewrites ::token(x) in <style> elements to
// ::highlight(token-x), and ::token(x, js) to ::highlight(token-x-in-javascript), so authors write the spec's CSS.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if (typeof CSS === 'undefined' || !CSS.highlights || CSS.supports('selector(::token(keyword))')) return;

  const CATEGORIES = ['comment', 'keyword', 'string', 'number', 'literal', 'function', 'type', 'property', 'operator',
    'punctuation', 'tag', 'attribute', 'selector'];

  // The UA theme from the spec. An anonymous layer, first in the document, is as close to the UA origin as a page gets.
  const THEME = {
    comment: ['#6a737d', '#8b949e'], keyword: ['#a626a4', '#c678dd'], string: ['#22863a', '#98c379'],
    number: ['#b15c00', '#d19a66'], literal: ['#b15c00', '#d19a66'], function: ['#005cc5', '#61afef'],
    type: ['#8a6100', '#e5c07b'], property: ['#c4271b', '#e06c75'], tag: ['#c4271b', '#e06c75'],
    attribute: ['#8a6100', '#d19a66'], selector: ['#8a6100', '#e5c07b'],
  };

  // TODO: arronei: the token-* names share CSS.highlights with the page, so an author highlight named token-keyword
  // would clash. A browser keeps tokens out of the registry.
  // TODO: arronei: a ::token(x, js) rule always paints above a ::token(x) rule, because its highlight is registered
  // later; in a browser the cascade decides, and getComputedStyle() with a language sees only the language's rules.
  const highlights = new Map();
  const names = [...CATEGORIES.map((category) => `token-${category}`),
    ...['css', 'html', 'javascript', 'json', 'typescript'].flatMap((language) =>
      CATEGORIES.map((category) => `token-${category}-in-${language}`))];
  for (const name of names) {
    const highlight = new Highlight();
    highlight.priority = -1; // Below the page's own highlights, as the spec paints tokens.
    highlights.set(name, highlight);
    CSS.highlights.set(name, highlight);
  }

  // ---- Tokenizers. Each returns [category, start, end] triples in order, offsets into `text` plus `offset`. ----

  const JS_KEYWORDS = new Set(('as async await break case catch class const continue debugger default delete do else ' +
    'enum export extends finally for from function get if import in instanceof let new of return set static super switch ' +
    'this throw try typeof var void while with yield').split(' '));
  const JS_LITERALS = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity']);
  const JS_TYPE_AFTER = new Set(['class', 'extends', 'new', 'instanceof']);
  const JS = new RegExp([
    /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))/, // 1 comment
    /('(?:\\[\s\S]|[^'\\\n])*'?|"(?:\\[\s\S]|[^"\\\n])*"?|`(?:\\[\s\S]|[^`\\])*`?)/, // 2 string
    /(\/(?![*/])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n])+\/[a-z]*)/, // 3 regular expression
    /(0[xob][\da-f_]+n?|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:e[+-]?\d+)?n?)/, // 4 number
    /([a-z_$\u00a0-\uffff][\w$\u00a0-\uffff]*)/, // 5 identifier
    /(=>|\.\.\.|(?:(?!\?\.\D)[+\-*/%=&|^!<>~?])+)/, // 6 operator, stopping before ?. (optional chaining)
    /(\?\.(?!\d)|[{}()[\];,.:])/, // 7 punctuation
    /\s+|[\s\S]/,
  ].map((part) => part.source).join('|'), 'giy');

  // TypeScript's additions; see the spec's TypeScript table.
  const TS_KEYWORDS = new Set(('abstract declare implements infer interface keyof namespace override private protected ' +
    'public readonly satisfies type').split(' '));
  const TS_TYPE_AFTER = new Set(['as', 'enum', 'implements', 'interface', 'keyof', 'satisfies', 'type']);
  const TS_TYPES = new Set('any bigint boolean never number object string symbol unknown'.split(' '));

  const tokenizeTypeScript = (text, offset = 0, tokens = []) => tokenizeJavaScript(text, offset, tokens, true);

  // TODO: arronei: a template literal is one string token; its ${} substitutions aren't tokenized as code.
  function tokenizeJavaScript(text, offset = 0, tokens = [], typescript = false) {
    let previous = ''; // The previous token that isn't a comment, for regular expressions, properties, and types.
    JS.lastIndex = 0;
    for (let match; JS.lastIndex < text.length && (match = JS.exec(text));) {
      const [token, comment, string, regexp, number, identifier, operator, punctuation] = match;
      const start = match.index;
      let category = null;
      if (comment) category = 'comment';
      else if (string) category = 'string';
      else if (regexp) {
        // A slash after a value divides; anywhere else it starts a regular expression.
        if (/^[\w$)\]]$|[\w$]$/.test(previous) && !JS_KEYWORDS.has(previous)) {
          JS.lastIndex = start + 1;
          category = 'operator';
        } else category = 'string';
      } else if (number) category = 'number';
      else if (identifier) category = classifyIdentifier(text, identifier, JS.lastIndex, previous, typescript);
      else if (operator) category = 'operator';
      else if (punctuation) category = 'punctuation';
      if (category) tokens.push([category, offset + start, offset + JS.lastIndex]);
      if (category && category !== 'comment') previous = text.slice(start, JS.lastIndex);
    }
    return tokens;
  }

  function classifyIdentifier(text, name, end, previous, typescript) {
    const next = (pattern) => {
      pattern.lastIndex = end;
      return pattern.test(text);
    };
    const isCall = next(/\s*\(/y);
    if (previous === '.' || previous === '?.') return isCall ? 'function' : 'property';
    if (JS_LITERALS.has(name)) return 'literal';
    if (JS_KEYWORDS.has(name)) return 'keyword';
    // A TypeScript keyword is one only before a name, so { type: 1 } and type = 1 keep type as a name.
    if (typescript && TS_KEYWORDS.has(name) && next(/\s*[a-z_$ -￿]/iy)) return 'keyword';
    if (JS_TYPE_AFTER.has(previous) || (typescript && TS_TYPE_AFTER.has(previous))) return 'type';
    if (typescript && TS_TYPES.has(name) && !next(/\s*:/y)) return 'type';
    return isCall ? 'function' : null;
  }

  const CSS_VALUE = new RegExp([
    /(\/\*[\s\S]*?(?:\*\/|$))/, // 1 comment
    /("(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?)/, // 2 string
    /(#[\da-f]{3,8}\b|[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?(?:%|[a-z]+)?)/, // 3 number, with its unit
    /(!\s*important\b)/, // 4 keyword
    /(-?[a-z_-][\w-]*)(?=\()/, // 5 function
    /(-?[a-z_-][\w-]*)/, // 6 other identifier
    /([(),/:{};])/, // 7 punctuation
    /\s+|[\s\S]/,
  ].map((part) => part.source).join('|'), 'giy');
  const CSS_VALUE_CATEGORIES = [null, 'comment', 'string', 'number', 'keyword', 'function', null, 'punctuation'];
  // Everything up to the next {, ;, or } that isn't in a string or a comment.
  const CSS_STATEMENT = /(?:"(?:\\[\s\S]|[^"\\])*"?|'(?:\\[\s\S]|[^'\\])*'?|\/\*[\s\S]*?(?:\*\/|$)|[^{};"'/]|\/)*/y;

  function tokenizeValue(text, start, end, offset, tokens) {
    CSS_VALUE.lastIndex = start;
    for (let match; CSS_VALUE.lastIndex < end && (match = CSS_VALUE.exec(text));) {
      const group = match.findIndex((value, index) => index > 0 && value !== undefined);
      const category = CSS_VALUE_CATEGORIES[group] ?? null;
      if (category) tokens.push([category, offset + match.index, offset + Math.min(CSS_VALUE.lastIndex, end)]);
    }
  }

  // Each statement is a rule, whose prelude is a selector list; an at-rule; or a declaration. Which one is decided by
  // whether a { comes before the next ; or }, which also handles nested rules.
  function tokenizeCSS(text, offset = 0, tokens = []) {
    let position = 0;
    while (position < text.length) {
      const space = /\s*/y;
      space.lastIndex = position;
      space.test(text);
      position = space.lastIndex;
      if (position >= text.length) break;
      if ('{};'.includes(text[position])) {
        tokens.push(['punctuation', offset + position, offset + ++position]);
        continue;
      }
      if (text.startsWith('/*', position)) {
        const close = text.indexOf('*/', position + 2);
        const end = close < 0 ? text.length : close + 2;
        tokens.push(['comment', offset + position, offset + end]);
        position = end;
        continue;
      }
      CSS_STATEMENT.lastIndex = position;
      CSS_STATEMENT.test(text);
      const end = CSS_STATEMENT.lastIndex;
      const atRule = /@[\w-]+/y;
      atRule.lastIndex = position;
      if (atRule.test(text)) {
        tokens.push(['keyword', offset + position, offset + atRule.lastIndex]);
        tokenizeValue(text, atRule.lastIndex, end, offset, tokens);
      } else if (text[end] === '{') {
        tokenizeSelectorList(text, position, end, offset, tokens);
      } else {
        const property = /(--[\w-]*|-?[a-z_][\w-]*)\s*:/iy;
        property.lastIndex = position;
        const match = property.exec(text);
        if (match) tokens.push(['property', offset + position, offset + position + match[1].length]);
        tokenizeValue(text, match ? position + match[1].length : position, end, offset, tokens);
      }
      position = end;
    }
    return tokens;
  }

  // TODO: arronei: each selector in the list is one token, so a comment inside a selector is colored as the selector,
  // and a comma inside :is() splits it.
  function tokenizeSelectorList(text, start, end, offset, tokens) {
    const part = /[^,]+|,/g;
    const list = text.slice(start, end);
    for (let match; (match = part.exec(list));) {
      const at = offset + start + match.index;
      if (match[0] === ',') tokens.push(['punctuation', at, at + 1]);
      else if (match[0].trim()) {
        const lead = match[0].search(/\S/);
        tokens.push(['selector', at + lead, at + lead + match[0].trim().length]);
      }
    }
  }

  const HTML = /(<!--[\s\S]*?(?:-->|$))|(<!doctype\b[^>]*>?)|(<\/?)([a-z][^\s/>]*)|[^<]+|[\s\S]/giy;
  const HTML_ATTRIBUTE = /\s+|(\/?>)|([^\s"'>/=]+)(?:(\s*=\s*)("[^"]*"?|'[^']*'?|[^\s>]+))?|[\s\S]/y;

  function tokenizeHTML(text, offset = 0, tokens = []) {
    let position = 0;
    while (position < text.length) {
      HTML.lastIndex = position;
      const [token, comment, doctype, open, name] = HTML.exec(text);
      const start = position;
      position = HTML.lastIndex;
      if (comment) tokens.push(['comment', offset + start, offset + position]);
      else if (doctype) tokens.push(['keyword', offset + start, offset + position]);
      if (!open) continue;

      tokens.push(['punctuation', offset + start, offset + start + open.length]);
      tokens.push(['tag', offset + start + open.length, offset + position]);
      let type = null;
      let closed = false;
      while (position < text.length && !closed) {
        HTML_ATTRIBUTE.lastIndex = position;
        const [, end, attribute, equals, value] = HTML_ATTRIBUTE.exec(text);
        if (end) {
          tokens.push(['punctuation', offset + position, offset + HTML_ATTRIBUTE.lastIndex]);
          closed = true;
        } else if (attribute) {
          tokens.push(['attribute', offset + position, offset + position + attribute.length]);
          if (value !== undefined) {
            const equalsAt = position + attribute.length + equals.indexOf('=');
            tokens.push(['punctuation', offset + equalsAt, offset + equalsAt + 1]);
            tokens.push(['string', offset + HTML_ATTRIBUTE.lastIndex - value.length, offset + HTML_ATTRIBUTE.lastIndex]);
            if (attribute.toLowerCase() === 'type') type = value.replace(/^["']|["']$/g, '').trim().toLowerCase();
          }
        }
        position = HTML_ATTRIBUTE.lastIndex;
      }

      // The contents of <script> and <style> are highlighted in their own language.
      const element = name.toLowerCase();
      if (open === '<' && closed && (element === 'script' || element === 'style')) {
        const close = text.slice(position).search(new RegExp(`</${element}[\\s/>]`, 'i'));
        const end = close < 0 ? text.length : position + close;
        const tokenize = element === 'style' ? tokenizeCSS : scriptLanguage(type);
        const first = tokens.length;
        tokenize?.(text.slice(position, end), offset + position, tokens);
        for (let i = first; i < tokens.length; i++) tokens[i][3] = MAIN_NAME.get(tokenize); // The token language.
        position = end;
      }
    }
    return tokens;
  }

  function scriptLanguage(type) {
    if (!type || type === 'module' || /^(text|application)\/(x-)?(java|ecma)script$/.test(type)) return tokenizeJavaScript;
    if (type === 'importmap' || type === 'speculationrules' || /[/+]json$/.test(type)) return tokenizeJSON;
    return null;
  }

  const JSON_TOKEN = /("(?:\\[\s\S]|[^"\\\n])*"?)|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|(true|false|null)\b|([{}[\]:,])|\s+|[\s\S]/y;

  function tokenizeJSON(text, offset = 0, tokens = []) {
    JSON_TOKEN.lastIndex = 0;
    for (let match; JSON_TOKEN.lastIndex < text.length && (match = JSON_TOKEN.exec(text));) {
      const [, string, number, literal, punctuation] = match;
      let category = null;
      if (string) category = /\s*:/y.test(text.slice(JSON_TOKEN.lastIndex)) ? 'property' : 'string';
      else if (number) category = 'number';
      else if (literal) category = 'literal';
      else if (punctuation) category = 'punctuation';
      if (category) tokens.push([category, offset + match.index, offset + JSON_TOKEN.lastIndex]);
    }
    return tokens;
  }

  const nativeGetComputedStyle = window.getComputedStyle;
  const LANGUAGES = new Map([
    ['css', tokenizeCSS], ['html', tokenizeHTML], ['javascript', tokenizeJavaScript], ['js', tokenizeJavaScript],
    ['json', tokenizeJSON], ['typescript', tokenizeTypeScript], ['ts', tokenizeTypeScript],
  ]);
  const MAIN_NAME = new Map([
    [tokenizeCSS, 'css'], [tokenizeHTML, 'html'], [tokenizeJavaScript, 'javascript'], [tokenizeJSON, 'json'],
    [tokenizeTypeScript, 'typescript'],
  ]);
  // A language name, in any case, to its main name; an unknown name is returned lowercased and matches nothing.
  const mainName = (name) => {
    const lower = name.replace(/[A-Z]/g, (c) => c.toLowerCase());
    return MAIN_NAME.get(LANGUAGES.get(lower)) ?? lower;
  };

  // ---- The spec's algorithms. ----

  // Returns the element's highlight language, or null when it has none.
  function highlightLanguage(element) {
    if (element.localName !== 'code' || element.namespaceURI !== 'http://www.w3.org/1999/xhtml') return null;
    const value = element.getAttribute('highlight')?.replace(/[A-Z]/g, (c) => c.toLowerCase());
    return LANGUAGES.has(value) ? value : null;
  }

  const tokenRanges = new Map(); // code element -> [[highlight names, Range], ...]

  function removeTokens(code) {
    for (const [names, range] of tokenRanges.get(code) ?? []) {
      for (const name of names) highlights.get(name).delete(range);
    }
    tokenRanges.delete(code);
  }

  function updateTokens(code) {
    removeTokens(code);
    const language = highlightLanguage(code);
    if (!language || !code.isConnected) return;

    // The code text is the element's descendant text, so tokens can cross child elements such as <mark>.
    const nodes = [];
    let text = '';
    const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
    for (let node; (node = walker.nextNode());) {
      nodes.push([node, text.length]);
      text += node.data;
    }
    const locate = (offset) => {
      let low = 0;
      let high = nodes.length - 1;
      while (low < high) {
        const middle = (low + high + 1) >> 1;
        if (nodes[middle][1] <= offset) low = middle;
        else high = middle - 1;
      }
      return [nodes[low][0], offset - nodes[low][1]];
    };

    const ranges = [];
    for (const [category, start, end, tokenLanguage = mainName(language)] of LANGUAGES.get(language)(text)) {
      if (start >= end) continue;
      const range = new Range();
      range.setStart(...locate(start));
      range.setEnd(...locate(end));
      const rangeNames = [`token-${category}`, `token-${category}-in-${tokenLanguage}`];
      for (const name of rangeNames) highlights.get(name).add(range);
      ranges.push([rangeNames, range]);
    }
    tokenRanges.set(code, ranges);
  }

  // ---- Copying: the rich-text copy carries the token colors; the plain-text copy is unchanged. ----

  // The colors a token is painted with, as inline styles, or '' when it looks like the code around it.
  // TODO: arronei: only color and background-color are copied, not text-decoration or text-shadow.
  function tokenStyle(code, names) {
    const base = nativeGetComputedStyle.call(window, code);
    const styles = [...names].reverse().map((name) => nativeGetComputedStyle.call(window, code, `::highlight(${name})`));
    const declarations = [];
    for (const [property, plain] of [['color', base.color], ['background-color', 'rgba(0, 0, 0, 0)']]) {
      const value = styles.map((style) => style.getPropertyValue(property)).find((v) => v && v !== plain);
      if (value) declarations.push(`${property}: ${value}`);
    }
    return declarations.join('; ');
  }

  // TODO: arronei: only the first range of the selection is copied, and the copied markup has none of the context
  // (fonts, the page's own colors) that a browser writes for copied text. Dragging isn't handled.
  function copyWithColors(event) {
    if (event.defaultPrevented || !event.clipboardData) return;
    const selection = document.getSelection();
    if (!selection || selection.isCollapsed) return;
    const range = selection.getRangeAt(0);
    const codes = [...tokenRanges.keys()].filter((code) => range.intersectsNode(code));
    if (!codes.length) return;

    // The text nodes in the selection and in a copy of it line up one to one, in order.
    const textNodes = (root, test = () => true) => {
      if (root.nodeType === Node.TEXT_NODE) return test(root) ? [root] : [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const nodes = [];
      for (let node; (node = walker.nextNode());) if (test(node)) nodes.push(node);
      return nodes;
    };
    const selected = (node) => {
      if (!range.intersectsNode(node)) return false;
      const start = node === range.startContainer ? range.startOffset : 0;
      const end = node === range.endContainer ? range.endOffset : node.length;
      return end > start;
    };
    const originals = textNodes(range.commonAncestorContainer, selected);
    const holder = document.createElement('div');
    holder.append(range.cloneContents());
    const copies = textNodes(holder, (node) => node.length > 0);
    if (originals.length !== copies.length) return;
    const index = new Map(originals.map((node, i) => [node, i]));
    const shift = (node) => (node === range.startContainer ? range.startOffset : 0);

    // For each copied text node, the pieces of it that are in a token: [start, end, style].
    const pieces = copies.map(() => []);
    for (const code of codes) {
      for (const [names, token] of tokenRanges.get(code)) {
        if (token.compareBoundaryPoints(Range.END_TO_START, range) >= 0 ||
            token.compareBoundaryPoints(Range.START_TO_END, range) <= 0) continue;
        const style = tokenStyle(code, names);
        if (!style) continue;
        for (const node of textNodes(token.commonAncestorContainer, (n) => token.intersectsNode(n) && index.has(n))) {
          const copy = copies[index.get(node)];
          const from = Math.max((node === token.startContainer ? token.startOffset : 0) - shift(node), 0);
          const to = Math.min((node === token.endContainer ? token.endOffset : node.length) - shift(node), copy.length);
          if (to > from) pieces[index.get(node)].push([from, to, style]);
        }
      }
    }
    copies.forEach((copy, i) => {
      for (const [from, to, style] of pieces[i].sort((a, b) => b[0] - a[0])) {
        const piece = copy.splitText(from);
        piece.splitText(to - from);
        const span = document.createElement('span');
        span.setAttribute('style', style);
        piece.replaceWith(span);
        span.append(piece);
      }
    });

    const inside = (name) => {
      const start = range.commonAncestorContainer;
      return (start.nodeType === Node.ELEMENT_NODE ? start : start.parentElement)?.closest(name);
    };
    let html = holder.innerHTML;
    if (inside('code')) html = `<code>${html}</code>`;
    if (inside('pre')) html = `<pre>${html}</pre>`;
    event.clipboardData.setData('text/plain', selection.toString());
    event.clipboardData.setData('text/html', html);
    event.preventDefault();
    if (event.type === 'cut') document.execCommand('delete');
  }
  // On window, in the bubbling phase, so that the page's own listeners run first.
  for (const type of ['copy', 'cut']) window.addEventListener(type, copyWithColors);

  // ---- ::token() in style sheets, CSS.supports(), and getComputedStyle(). ----

  const TOKEN = /::token\(\s*(-?[a-zA-Z_][\w-]*)\s*(?:,\s*(-?[a-zA-Z_][\w-]*)\s*)?\)/g;
  const toHighlight = (text) => String(text).replace(TOKEN, (_, category, language) =>
    `::highlight(token-${category}${language ? `-in-${mainName(language)}` : ''})`);

  // TODO: arronei: only <style> elements are rewritten. Linked style sheets, adopted style sheets, and insertRule()
  // drop ::token() rules, because the browser's parser doesn't know them.
  function rewriteStyle(style) {
    const css = style.textContent;
    const rewritten = toHighlight(css);
    if (rewritten !== css) style.textContent = rewritten;
  }

  const supports = CSS.supports;
  CSS.supports = function (...args) {
    return supports.apply(CSS, args.map(toHighlight));
  };
  const getComputedStyle = window.getComputedStyle;
  window.getComputedStyle = function (element, pseudo, ...rest) {
    return getComputedStyle.call(window, element, pseudo == null ? pseudo : toHighlight(pseudo), ...rest);
  };

  // ---- IDL. ----

  Object.defineProperty(HTMLElement.prototype, 'highlight', {
    get() {
      return this.getAttribute('highlight') ?? '';
    },
    set(value) {
      this.setAttribute('highlight', value);
    },
    enumerable: true,
    configurable: true,
  });
  const languageNames = Object.freeze([...LANGUAGES.keys()].sort());
  Object.defineProperty(CSS, 'highlightLanguages', { get: () => languageNames, enumerable: true, configurable: true });

  // ---- Keeping tokens up to date. ----

  function update(records) {
    const dirty = new Set();
    for (const record of records) {
      const target = record.target.nodeType === Node.ELEMENT_NODE ? record.target : record.target.parentElement;
      if (!target) continue;
      if (target.localName === 'style') rewriteStyle(target);
      if (record.type === 'attributes' && tokenRanges.has(target)) dirty.add(target);
      const code = target.closest('code[highlight]');
      if (code) dirty.add(code);
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (node.localName === 'style') rewriteStyle(node);
        if (node.matches('code[highlight]')) dirty.add(node);
        for (const style of node.querySelectorAll('style')) rewriteStyle(style);
        for (const added of node.querySelectorAll('code[highlight]')) dirty.add(added);
      }
    }
    for (const code of tokenRanges.keys()) if (!code.isConnected) removeTokens(code);
    for (const code of dirty) updateTokens(code);
  }

  // TODO: arronei: code in shadow trees isn't observed.
  new MutationObserver(update).observe(document, {
    subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['highlight'],
  });

  const theme = document.createElement('style');
  theme.textContent = `@layer {\n${Object.entries(THEME).map(([category, [light, dark]]) =>
    `  code::highlight(token-${category}) { color: light-dark(${light}, ${dark}); }`).join('\n')}\n}`;
  (document.head ?? document.documentElement).prepend(theme);

  for (const style of document.querySelectorAll('style')) rewriteStyle(style);
  for (const code of document.querySelectorAll('code[highlight]')) updateTokens(code);
})();
