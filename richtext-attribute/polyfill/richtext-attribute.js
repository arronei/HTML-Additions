/**
 * Polyfill for the HTML `richtext` and `richtext-allow` attributes on <textarea>, and the `richText`,
 * `richTextAllow`, `format()`, `formats`, `formatOptions()`, and `valueText` members, as defined in ../spec/index.bs ("The Richtext Attribute").
 *
 * Load it once, anywhere in the page:  <script src="richtext-attribute.js"></script>
 *
 * How it works: the <textarea> stays the form control, hidden but focusable, and a contenteditable <div> is the
 * editor shown after it. The editor's DOM is the model. Every change is run through `clean()`, which is the
 * sanitizer, and then serialized, so `value` is always canonical. Where script can't do what a browser engine can,
 * the code approximates; those spots are marked `TODO: arronei:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('richText' in HTMLTextAreaElement.prototype) return; // Native support.

  const FORMATS = ['bold', 'italic', 'link', 'heading', 'list', 'quote', 'code', 'table'];
  // §2.2: `locked` is a token of richtext-allow, but never an editing action, so format() doesn't take it.
  const TOKENS = [...FORMATS, 'locked'];
  const TYPE_TOKEN = {
    formatBold: 'bold', formatItalic: 'italic', insertLink: 'link', formatHeading: 'heading',
    insertOrderedList: 'list', insertUnorderedList: 'list', formatIndent: 'list', formatOutdent: 'list', formatQuote: 'quote', formatCode: 'code', insertTable: 'table',
  };
  const SCHEMES = new Set(['https', 'http', 'mailto', 'tel']);
  const nativeValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
  const el = (name) => document.createElement(name);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // Not node.childNodes: a form's control named "childNodes" would hide it.
  const nodesOf = Function.prototype.call.bind(Object.getOwnPropertyDescriptor(Node.prototype, 'childNodes').get);
  const parse = (html) => new DOMParser().parseFromString(html, 'text/html').body; // Inert: no script, no loads.

  // §2.1 The richtext attribute: an enumerated attribute with no default.
  const modeOf = (ta) => /^(html|markdown)$/i.exec(ta.getAttribute('richtext') ?? '')?.[1].toLowerCase() ?? '';
  // §2.2 The richtext-allow attribute: absent is all formats, present is the listed tokens. Unknown tokens are ignored.
  const allowedOf = (ta) => {
    const value = ta.getAttribute('richtext-allow');
    return new Set(value === null ? TOKENS : value.split(/[ \t\n\f\r]+/).filter((t) => TOKENS.includes(t)));
  };

  // §3.4 Sanitizing: links keep only a relative URL or https:, http:, mailto:, tel:. Control characters are
  // stripped before the check, so "java\tscript:" can't get through.
  const safeHref = (href) => {
    if (href == null) return null;
    const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(href.replace(/[\u0000-\u001f\u007f\s]/g, ''));
    return !scheme || SCHEMES.has(scheme[1].toLowerCase()) ? href.trim() : null;
  };

  // §3.1.1 Locked pieces: content the field keeps but can't edit. A short list of elements, each with a short list
  // of attributes, so that nothing kept can run script, restyle the page, or clobber its names.
  const LOCKED = new Set(['del', 'ins', 's', 'strike', 'u', 'sub', 'sup', 'mark', 'small', 'kbd', 'samp', 'var', 'abbr',
    'cite', 'q', 'dfn', 'time', 'bdi', 'bdo', 'img', 'video', 'audio', 'hr']);
  const VOID_LOCKED = new Set(['img', 'video', 'audio', 'hr']);
  // §3.1.1 Locked blocks: a figure, a disclosure, or a description list, each kept whole. Their parts hold content.
  const LOCKED_BLOCK = new Set(['figure', 'details', 'dl']);
  const LOCKED_PARTS = 'figcaption, summary, dt';
  // §3.5 Lost content: set when sanitizing removes content or a format, and read by whoever called clean().
  let lost = false;
  const INVISIBLE = new Set(['script', 'style', 'template', 'head', 'title', 'noscript']);
  const dropped = (t) => { if (!INVISIBLE.has(t)) lost = true; };
  const VOID_SELECTOR = 'img, video, audio, hr';
  const KEPT = ['alt', 'cite', 'controls', 'datetime', 'dir', 'height', 'lang', 'src', 'title', 'width']; // In serialization order.
  const safeSrc = (url) => { const v = safeHref(url); return v != null && !/^(mailto|tel):/i.test(v.replace(/[\u0000-\u001f\u007f\s]/g, '')) ? v : null; };
  function lockedPiece(n) {
    const e = el(n.localName);
    if (n.localName === 'hr') return e; // A rule keeps no attributes.
    if (n.querySelector('source, track')) lost = true; // §3.5: a video's or audio's other addresses.
    for (const name of KEPT) {
      let v = n.getAttribute(name);
      if (v !== null && (name === 'src' || name === 'cite')) v = safeSrc(v);
      if (v !== null) e.setAttribute(name, v);
    }
    return e;
  }

  // ---- Sanitizer: any DOM in, the canonical content model out -------------------------------------------------
  // The model is a <div> holding only p, br, strong, em, a[href], h1-h6, ul/ol/li, blockquote, code, pre>code, and
  // table/thead/tbody/tr/th/td, and the locked elements. Disallowed formats are unwrapped, so their visible text stays.
  // TODO: arronei: a hand-written walker, not the Sanitizer API, which isn't in every browser yet.
  const DROP = new Set(['script', 'style', 'template', 'head', 'title', 'noscript', 'iframe', 'object', 'embed', 'svg',
    'math', 'textarea', 'select', 'option', 'canvas', 'input', 'button']);
  const SRC_BLOCK = new Set(['hr', 'p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote', 'pre',
    'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'section', 'article', 'header', 'footer', 'main', 'nav',
    'aside', 'address', 'hgroup', 'search', 'figure', 'figcaption', 'details', 'summary', 'dl', 'dt', 'dd', 'form', 'fieldset', 'center']);
  const BLOCK_SELECTOR = [...SRC_BLOCK].join(', '), NO_CONTENT = [...DROP, ...VOID_LOCKED].join(', ');
  const PIECES = ['a', ...[...LOCKED].filter((t) => !VOID_LOCKED.has(t))].join(', ');
  // The blocks in an element that are content. In what is removed, and in inline code, which holds text only, there are none.
  const blocksIn = (n) => [...n.querySelectorAll(BLOCK_SELECTOR)].filter((b) => !b.parentElement.closest(NO_CONTENT + ', code'));
  const holdsBlock = (n) => n.nodeType === 1 && blocksIn(n).length > 0;
  const isSpace = (text) => !/[^ \t\n\f\r\u00a0]/.test(text.data);
  const inert = () => document.implementation.createHTMLDocument('').body; // Content that isn't clean yet can't load or run in it.
  const INLINE = { strong: ['strong', 'bold'], b: ['strong', 'bold'], em: ['em', 'italic'], i: ['em', 'italic'], code: ['code', 'code'] };

  // §3.4, #style-formats: puts bold, italic, links, and locked pieces around the runs of inline content that they hold.
  // Returns a copy of the content in an inert document, where a link or a locked piece with blocks in it is around the runs
  // in it instead, and a strong or em is around each run of what a style or an element makes bold or italic, with no other
  // b, strong, i, or em. Content where the elements already say all that is returned as it is.
  // The getter is taken from the prototype, because a form's control named "style" would hide it.
  const styleOf = Function.prototype.call.bind(Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'style').get);
  const SETTINGS = [
    ['italic', 'em', new Set(['i', 'em']), (e) => ({ italic: true, oblique: true, normal: false })[styleOf(e).fontStyle.split(' ')[0]]],
    ['bold', 'strong', new Set(['b', 'strong']), (e) => {
      if (/^(h[1-6]|th)$/.test(e.localName)) return undefined; // Drawn bold anyway, so their own weight says nothing.
      const w = styleOf(e).fontWeight;
      return /^bold(er)?$/.test(w) ? true : /^(normal|lighter)$/.test(w) ? false : /^[\d.]+$/.test(w) ? +w >= 600 : undefined;
    }],
  ];
  function spanFormats(root, allowed) {
    if (!root.querySelector('[style]') && ![...root.querySelectorAll(`b, strong, i, em, ${PIECES}`)].some(holdsBlock)) return root;
    const holder = inert();
    for (const n of nodesOf(root)) holder.append(holder.ownerDocument.importNode(n, true));
    const none = new Set(holder.querySelectorAll(`:is(${NO_CONTENT}, code, pre), :is(${NO_CONTENT}, code, pre) *`));
    const blocks = blocksIn(holder);
    const holding = (elements) => { // The elements, and all that they are in.
      const all = new Set(elements);
      for (const x of elements) for (let e = x.parentElement; e && !all.has(e); e = e.parentElement) all.add(e);
      return all;
    };
    // Puts a new span around each run of the children of `e`, and of the ones in `split`, but not around the ones in `off`.
    const wrap = (e, span, split, off) => {
      let run = [];
      const end = () => {
        if (run.some((c) => c.nodeType === 1 || (c.nodeType === 3 && !isSpace(c)))) { const s = span(); run[0].before(s); s.append(...run); }
        run = [];
      };
      for (const c of [...nodesOf(e)]) {
        if (off?.has(c)) end();
        else if (split.has(c)) { end(); wrap(c, span, split, off); }
        else run.push(c);
      }
      end();
    };
    const holdBlocks = holding(blocks);
    for (const e of [...holder.querySelectorAll(PIECES)].reverse()) { // Innermost first.
      if (none.has(e) || !holdBlocks.has(e)) continue;
      wrap(e, () => { const piece = e.cloneNode(false); piece.removeAttribute('style'); return piece; }, holdBlocks);
      const rest = el('span'); // Its style still applies to all of it, also where a block in it has one of its own.
      rest.setAttribute('style', e.getAttribute('style') ?? '');
      e.replaceWith(rest);
      rest.append(...nodesOf(e));
      holdBlocks.add(rest);
    }
    const elements = [...holder.querySelectorAll('*')].filter((e) => !none.has(e) && e instanceof HTMLElement);
    for (const [token, name, own, setting] of SETTINGS) {
      const on = [], off = new Set();
      for (const e of elements) {
        const is = setting(e) ?? (own.has(e.localName) || undefined);
        if (is) on.push(e); else if (is === false) off.add(e);
      }
      const split = holding([...blocks, ...off]);
      if (on.length && !allowed.has(token)) lost = true;
      for (const e of on) wrap(e, () => el(name), split, off);
    }
    // What these made bold or italic is in the new spans now.
    for (const e of elements) if (SETTINGS.some(([, , own]) => own.has(e.localName))) e.replaceWith(...nodesOf(e));
    return holder;
  }

  // The text of inline code and code blocks: a line break is `br`, and what is removed with its content isn't text.
  const codeText = (n, br) => [...nodesOf(n)].map((c) => {
    if (c.nodeType !== 1) return c.nodeType === 3 ? c.data : '';
    if (DROP.has(c.localName)) { dropped(c.localName); return ''; }
    return c.localName === 'br' ? br : codeText(c, br);
  }).join('');

  function inlineNode(n, allowed, out) {
    if (n.nodeType === 3) { out.append(n.data.replace(/[ \t\n\f\r\u00a0]+/g, ' ')); return; }
    if (n.nodeType !== 1) return;
    const t = n.localName;
    if (DROP.has(t)) { dropped(t); return; }
    if (t === 'br') { out.append(el('br')); return; }
    if (t === 'hr') return; // A rule is a block; cleanBlocks() places it.
    if (LOCKED.has(t)) {
      const isVoid = VOID_LOCKED.has(t);
      if (!allowed.has('locked')) { lost = true; if (!isVoid) cleanInline(n, allowed, out); return; }
      const e = lockedPiece(n);
      if (!isVoid) cleanInline(n, allowed, e); // Its content is ordinary inline content.
      out.append(e);
      return;
    }
    const [name, token] = INLINE[t] ?? [];
    if (t === 'a') {
      const href = safeHref(n.getAttribute('href'));
      if (allowed.has('link') && href != null) {
        const a = el('a');
        a.setAttribute('href', href);
        cleanInline(n, allowed, a);
        out.append(a);
        return;
      }
      if (href != null) lost = true; // A link the field could have kept, but link isn't allowed.
    } else if (name === 'code') { // Inline code holds text only (§3.1).
      const text = codeText(n, ' ').replace(/[ \t\n\f\r\u00a0]+/g, ' ');
      if (allowed.has('code')) out.appendChild(el('code')).textContent = text; else { lost = true; out.append(text); }
      return;
    } else if (name && allowed.has(token)) {
      const e = el(name);
      cleanInline(n, allowed, e);
      out.append(e);
      return;
    }
    if (name) lost = true; // Bold or italic that isn't allowed.
    cleanInline(n, allowed, out); // Unwrap: keep the visible text.
  }
  const cleanInline = (src, allowed, out) => { for (const n of nodesOf(src)) inlineNode(n, allowed, out); };

  // §3.4: `mode` says where the content goes: 'blocks' (the top level or a quote), 'item' (a list item, which holds
  // inline content and then nested blocks), or 'cell' (a table cell, which holds inline content only).
  // §3.1 An ordered list's start number: a valid integer from 0 to 999,999,999, else 1. It is written only if not 1.
  const startOf = (ol) => { const v = ol.getAttribute('start') ?? ''; return /^-?\d+$/.test(v) && +v >= 0 && +v <= 999999999 ? +v : 1; };
  const setStart = (ol, n) => n === 1 ? ol.removeAttribute('start') : ol.setAttribute('start', n);

  // `nested` is true for a block whose content goes on in `out`, after what is there already.
  function cleanBlocks(src, allowed, out, mode = 'blocks', nested = false) {
    let run = null; // The paragraph that collects the current run of inline content.
    let apart = nested; // Whether the next inline content of an item or a cell comes after a block that became its content.
    const target = () => mode !== 'blocks' ? out : (run ??= out.appendChild(el('p')));
    // A block that becomes inline content is set off from what is before and after it by a line break.
    const separate = () => {
      while (out.lastChild?.nodeType === 3 && isSpace(out.lastChild)) out.lastChild.remove();
      const last = out.lastChild;
      if (last && !(last.nodeType === 1 && (last.localName === 'br' || BLOCKS.has(last.localName)))) out.append(el('br'));
      apart = true;
    };
    const lines = (text, into) => text.split('\n').forEach((l, i) => into.append(...(i ? [el('br'), l] : [l])));
    const rest = [...nodesOf(src)].reverse(); // The next one is last.
    while (rest.length) {
      const n = rest.pop(), t = n.nodeType === 1 ? n.localName : '';
      if (n.nodeType === 1 && DROP.has(t)) { dropped(t); continue; }
      if (holdsBlock(n) && !SRC_BLOCK.has(t)) { // It becomes its content, so what is next to it can join that.
        for (const c of [...nodesOf(n)].reverse()) rest.push(c);
        continue;
      }
      if (!(n.nodeType === 1 && SRC_BLOCK.has(t))) { // Inline content joins the current run.
        if (n.nodeType !== 1 && n.nodeType !== 3) continue;
        if (n.nodeType === 3 && isSpace(n) && (mode === 'blocks' ? !run : apart)) continue; // Space next to a block isn't content.
        if (mode !== 'blocks' && apart) { separate(); apart = false; }
        inlineNode(n, allowed, target());
        continue;
      }
      run = null;
      const blockKids = [...n.children].some((c) => SRC_BLOCK.has(c.localName) || holdsBlock(c));
      const pre = t === 'pre' ? codeText(n, '\n').replace(/\n+$/, '') : '';
      if (t === 'hr') { // A rule: a locked block. Not in a cell, which is one line of Markdown.
        if (allowed.has('locked') && mode !== 'cell') out.append(el('hr')); else lost = true;
      } else if (LOCKED_BLOCK.has(t) && allowed.has('locked') && mode !== 'cell') {
        const piece = lockedBlock(n, allowed);
        if (piece) out.append(piece);
      } else if (mode === 'cell') {
        if (LOCKED_BLOCK.has(t) || /^(ul|ol|blockquote|pre|table|h[1-6])$/.test(t)) lost = true; // Every block in a cell becomes inline content.
        if (t === 'pre') { separate(); lines(pre, out); }
        else if (blockKids) { cleanBlocks(n, allowed, out, mode, true); apart = true; }
        else { separate(); cleanInline(n, allowed, out); }
      } else if (t === 'ul' || t === 'ol') {
        if (!allowed.has('list')) { lost = true; cleanBlocks(n, allowed, out, mode, true); apart = true; continue; }
        strays(n, 'li');
        const list = out.appendChild(el(t));
        if (t === 'ol') setStart(list, startOf(n));
        for (const li of n.children) if (li.localName === 'li') {
          const item = list.appendChild(el('li'));
          cleanBlocks(li, allowed, item, 'item');
          gather(item);
        }
      } else if (t === 'blockquote') {
        if (allowed.has('quote')) cleanBlocks(n, allowed, out.appendChild(el('blockquote')));
        else { lost = true; cleanBlocks(n, allowed, out, mode, true); apart = true; }
      } else if (t === 'pre') {
        if (!allowed.has('code')) lost = true;
        if (allowed.has('code')) out.appendChild(el('pre')).appendChild(el('code')).textContent = pre;
        else if (mode === 'item') { separate(); lines(pre, out); }
        else lines(pre, out.appendChild(el('p')));
      } else if (t === 'table' && allowed.has('table')) {
        const rows = [...n.querySelectorAll('tr')].filter((r) => r.closest('table') === n);
        strays(n, 'thead, tbody, tfoot, tr, colgroup, col');
        if (!rows.length) continue;
        const table = out.appendChild(el('table'));
        const cols = [...rows[0].children].filter((c) => /^t[hd]$/.test(c.localName)).length || 1;
        rows.forEach((row, i) => {
          const section = i === 0 ? table.appendChild(el('thead')) : (table.tBodies[0] ?? table.appendChild(el('tbody')));
          const tr = section.appendChild(el('tr'));
          const cells = [...row.children].filter((c) => /^t[hd]$/.test(c.localName));
          for (let c = 0; c < cols; c++) { // Every row has as many cells as the header, as a pipe table needs.
            const cell = tr.appendChild(el(i === 0 ? 'th' : 'td'));
            if (cells[c]) cleanBlocks(cells[c], allowed, cell, 'cell');
          }
        });
      } else if (blockKids || /^(div|section|article|header|footer|main|nav|aside|address|hgroup|search|figure|details|dl|form|fieldset|center|table|thead|tbody|tfoot|tr)$/.test(t)) {
        if (t === 'table' || LOCKED_BLOCK.has(t)) lost = true; // A table or a locked block that isn't allowed.
        cleanBlocks(n, allowed, out, mode, true);
        apart = true;
      } else if (mode === 'item') { // A paragraph or heading in a list item becomes its inline content.
        separate();
        cleanInline(n, allowed, out);
      } else {
        if (/^h[1-6]$/.test(t) && !allowed.has('heading')) lost = true;
        const leaf = out.appendChild(el(/^h[1-6]$/.test(t) && allowed.has('heading') ? t : 'p'));
        cleanInline(n, allowed, leaf);
      }
    }
  }

  // §3.4, §3.5: what is directly in a list, a table, or a description list, and isn't one of its parts, is lost content.
  function strays(n, parts) {
    for (const c of nodesOf(n)) {
      if (c.nodeType === 3 ? !isSpace(c) : c.nodeType === 1 && !c.matches(parts) && !DROP.has(c.localName)
        && (!isSpace({ data: c.textContent }) || c.matches('br, ' + VOID_SELECTOR) || c.querySelector('br, ' + VOID_SELECTOR))) lost = true;
      else if (c.nodeType === 1 && DROP.has(c.localName)) dropped(c.localName);
    }
  }
  // §3.4: an item is its inline content and then its blocks, so inline content after a block joins the inline content.
  function gather(item) {
    const first = [...item.childNodes].find((n) => BLOCKS.has(n.localName));
    if (!first) return;
    let apart = true;
    for (let n = first.nextSibling, next; n; n = next) {
      next = n.nextSibling;
      if (BLOCKS.has(n.localName)) { apart = true; continue; }
      if (apart && n.nodeType === 3 && isSpace(n)) { n.remove(); continue; }
      if (apart && first.previousSibling) first.before(el('br'));
      apart = false;
      first.before(n);
    }
  }

  // §3.1.1 A locked block. A figure is its blocks and at most one caption, first or last. A disclosure is its summary
  // and then its blocks, and keeps `open`. A description list is its terms and descriptions in order. A term, a
  // caption, and a summary hold inline content; everything else holds blocks.
  function lockedBlock(n, allowed) {
    const t = n.localName, e = el(t);
    const inline = (src, name) => { const part = e.appendChild(el(name)); cleanBlocks(src, allowed, part, 'cell'); return part; };
    // The holder is in an inert document: these clones aren't clean yet, and in the page an <img onerror> would run.
    const blocks = (nodes, into = e) => { const holder = inert(); holder.append(...nodes.map((c) => c.cloneNode(true))); cleanBlocks(holder, allowed, into); };
    const kids = [...n.childNodes], elements = [...n.children];
    if (t === 'figure') {
      const caption = [elements[0], elements.at(-1)].find((c) => c?.localName === 'figcaption');
      const rest = kids.filter((c) => c !== caption);
      if (caption && caption === elements[0]) inline(caption, 'figcaption');
      blocks(rest);
      if (caption && caption !== elements[0]) inline(caption, 'figcaption');
    } else if (t === 'details') {
      const summary = elements.find((c) => c.localName === 'summary');
      if (n.hasAttribute('open')) e.setAttribute('open', '');
      if (summary) inline(summary, 'summary');
      blocks(kids.filter((c) => c !== summary));
    } else {
      for (const group of [n, ...n.querySelectorAll('div')]) if (group === n || group.parentElement.closest('dt, dd, dl') === n) strays(group, 'dt, dd, div');
      for (const part of n.querySelectorAll('dt, dd')) {
        if (part.parentElement.closest('dt, dd, dl') !== n) continue; // One in another part is content of that part.
        if ([...DROP].some((name) => n.contains(part.closest(name)) && part.closest(name) !== n)) continue; // Removed with its content.
        if (part.localName === 'dt') inline(part, 'dt'); else blocks([...part.childNodes], e.appendChild(el('dd')));
      }
    }
    return e;
  }

  // §3.4: the rules after the content is in place: spaces, what is left empty, and spans and lists next to each other.
  // One can make work for another, so they are repeated until they change nothing.
  function tidy(root) {
    for (let before; before !== root.innerHTML;) { before = root.innerHTML; tidyOnce(root); }
  }
  const SPANS = ['strong', 'em', 'a', 'code', ...[...LOCKED].filter((t) => !VOID_LOCKED.has(t))].join(', ');
  const isEmpty = (e) => !e.textContent && !e.querySelector('br, ' + VOID_SELECTOR);
  function tidyOnce(root) {
    // No spaces next to a line break, or next to a nested block in a list item.
    for (const b of root.querySelectorAll('br, li > :is(ul, ol, blockquote, pre, table, hr, figure, details, dl)')) {
      if (b.previousSibling?.nodeType === 3) b.previousSibling.data = b.previousSibling.data.replace(/ +$/, '');
      if (b.nextSibling?.nodeType === 3) b.nextSibling.data = b.nextSibling.data.replace(/^ +/, '');
    }
    // Spaces at the edges of bold, italic, links, and plain dels move outside them, innermost first.
    for (const e of [...root.querySelectorAll('strong, em, a, del:not([alt], [cite], [controls], [datetime], [dir], [height], [lang], [src], [title], [width])')].reverse()) {
      const head = e.firstChild, tail = e.lastChild;
      if (head?.nodeType === 3 && /^ /.test(head.data)) { head.data = head.data.replace(/^ +/, ''); e.before(' '); }
      if (tail?.nodeType === 3 && / $/.test(tail.data)) { tail.data = tail.data.replace(/ +$/, ''); e.after(' '); }
    }
    for (const e of [...root.querySelectorAll(SPANS)].reverse()) if (!e.closest('pre') && isEmpty(e)) e.remove(); // Innermost first.
    root.normalize();
    for (const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); w.nextNode();) {
      if (!w.currentNode.parentElement.closest('pre')) w.currentNode.data = w.currentNode.data.replace(/ {2,}/g, ' ');
    }
    for (const e of [...root.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, th, td, ' + LOCKED_PARTS)]) {
      // The inline content: all of it, or in a list item what is before its first block.
      const inline = [...e.childNodes], at = inline.findIndex((n) => BLOCKS.has(n.localName));
      if (at >= 0) inline.length = at;
      while (inline.at(-1)?.localName === 'br' || inline.at(-1)?.nodeType === 3 && !inline.at(-1).data) inline.pop().remove();
      let end = inline.at(-1); // A line break at the end can be in a span.
      while (/^(strong|em|a)$/.test(end?.localName)) end = end.lastChild;
      if (end?.localName === 'br') end.remove();
      // The first and last text, unless a void locked piece is before or after it: a space next to an image stays.
      let first, last, seen = false;
      const walk = (nodes) => nodes.forEach((n) => {
        if (n.nodeType === 3) { if (!seen) first ??= n; last = n; seen = true; }
        else if (n.localName === 'br' || VOID_LOCKED.has(n.localName)) { seen = true; last = null; }
        else walk(n.childNodes);
      });
      walk(inline);
      if (first) first.data = first.data.replace(/^ +/, '');
      if (last) last.data = last.data.replace(/ +$/, '');
      if (/^(p|h[1-6])$/.test(e.localName) && isEmpty(e)) e.remove();
    }
    // A quote with no blocks, a list with no items, and a locked block, or a part of one, with nothing in it, innermost first.
    for (const e of [...root.querySelectorAll('blockquote, ul, ol, figcaption, summary, dt, dd, figure, details, dl')].reverse()) {
      if (/^(blockquote|ul|ol)$/.test(e.localName) ? !e.children.length : isEmpty(e)) e.remove();
    }
    // A bold, italic, or inline code span, or a list, directly followed by another of the same kind becomes one with it.
    for (const e of [...root.querySelectorAll('strong, em, code, ul, ol')]) {
      while (e.parentNode && e.nextSibling?.nodeType === 1 && e.nextSibling.localName === e.localName) {
        const next = e.nextSibling;
        e.append(...next.childNodes);
        next.remove();
      }
    }
    // Bold in bold, italic in italic, and a link in a link go, and bold is outside italic.
    for (const e of [...root.querySelectorAll('strong strong, em em, a a')]) e.replaceWith(...e.childNodes);
    for (const e of [...root.querySelectorAll('em > strong:only-child')]) {
      const em = e.parentNode;
      if (em.childNodes.length > 1) continue;
      em.replaceWith(e);
      em.replaceChildren(...e.childNodes);
      e.append(em);
    }
    root.normalize();
  }

  function clean(root, allowed) {
    const out = el('div');
    cleanBlocks(spanFormats(root, allowed), allowed, out);
    tidy(out);
    return out;
  }

  // §3.3 Visible text: no tags, no markers. Runs of inline content, blocks, rows, and cells are joined by one newline.
  const BLOCKS = new Set(['hr', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote', 'pre', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
    'figure', 'figcaption', 'details', 'summary', 'dl', 'dt', 'dd']);
  function visibleText(n) {
    if (n.nodeType === 3) return n.data;
    if (n.localName === 'br') return '\n';
    if (VOID_LOCKED.has(n.localName)) return '\uFFFC'; // §3.3: a void locked piece is one object replacement character.
    if (n.localName === 'pre') return codeText(n, '\n'); // In the editor, the browser makes a typed newline a `br`.
    const parts = [];
    let run = -1;
    for (const c of n.childNodes) {
      if (c.nodeType === 1 && BLOCKS.has(c.localName)) { parts.push(visibleText(c)); run = -1; }
      else if (run < 0) run = parts.push(visibleText(c)) - 1;
      else parts[run] += visibleText(c);
    }
    return parts.join('\n');
  }

  // ---- Markdown: serializer (model to GFM) ---------------------------------------------------------------------
  // §3.2: at the start of each line of a paragraph or of a list item's text, what would start a block is escaped, and so
  // is a line that would make the one before it a heading or a table, or the item a rule.
  const lineStart = (t) => t.replace(/^(?=#{1,6}(?: |$)|>|[+-](?: |$)|(?:- *){3,}$|=+$|-+$|\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?$)/gm, '\\')
    .replace(/^(\d{1,9})([.)])(?= |$)/gm, '$1\\$2');
  const hex = (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0');

  // GFM's punctuation, and what is neither that nor whitespace, such as a letter.
  const PUNCT = /[!-\/:-@\[-`{-~\p{P}]/u, WORD = /[^\s!-\/:-@\[-`{-~\p{P}]/u;
  // §3.2: a & that a reader would take for a character reference is escaped.
  const ENTITY = /&(?=#\d{1,7};|#[xX][\da-fA-F]{1,6};|[A-Za-z][A-Za-z\d]{0,31};)/g;
  const mdText = (t) => t.replace(/[\\`*_\[\]<~]/g, '\\$&').replace(ENTITY, '\\&');
  const attribute = (v) => esc(v).replace(/\n/g, '&#10;'); // An empty line would end the paragraph.
  // Emphasis markers that GFM wouldn't read back: whitespace or, next to a letter outside, punctuation inside them.
  const stuck = (inner, before, after) => /^\s|\s$/.test(inner) || (PUNCT.test(inner[0]) && WORD.test(before)) || (PUNCT.test(inner.at(-1)) && WORD.test(after));
  // §3.2: a del with no attributes is ~~, a plain image is ![alt](src "title"), and any other locked piece is inline HTML.
  function mdLocked(n, before, after) {
    const t = n.localName, names = n.getAttributeNames();
    if (t === 'del' && !names.length && !n.parentElement.closest('del') && before !== '~') {
      const inner = mdInline(n.childNodes, '~', '~');
      if (!stuck(inner, before, after)) return `~~${inner}~~`;
    }
    if (t === 'img' && n.getAttribute('src') && n.hasAttribute('alt') && names.every((a) => a === 'src' || a === 'alt' || a === 'title')) {
      const title = n.getAttribute('title');
      if (title !== '') return `![${mdText(n.getAttribute('alt')).replace(/\n/g, '&#10;')}](${n.getAttribute('src').replace(/[()\s<>]/g, hex)}${title === null ? ''
        : ` "${title.replace(/[\\"]/g, '\\$&').replace(ENTITY, '&amp;').replace(/\n/g, '&#10;')}"`})`;
    }
    const tag = `<${t}${names.map((a) => ` ${a}="${attribute(n.getAttribute(a))}"`).join('')}>`;
    return t === 'img' ? tag : `${tag}${mdInline(n.childNodes, '>', '<')}</${t}>`; // With no end tag, a video would take in what follows it.
  }
  // The character after a node in the Markdown, if it has a next sibling; and the ones around a run of * markers.
  const nextChar = (n) => n.nextSibling && (n.nextSibling.nodeType === 3 ? mdText(n.nextSibling.data)[0] : '*');
  const afterRun = (n) => /^(strong|em)$/.test(n.nextSibling?.localName) && (n.nextSibling.localName === 'strong' || WORD.test(nextChar(n.nextSibling) ?? ''))
    ? n.nextSibling.textContent[0] ?? '' : nextChar(n);
  const beforeRun = (s) => { const [, text, slashes, run] = /^([^]*?)(\\*)(\**)$/.exec(s); return (text + slashes + (slashes.length % 2 ? run.slice(0, 1) : '')).at(-1); };
  // `before` and `after` are the characters next to the nodes in the Markdown.
  function mdInline(nodes, before = '', after = '') {
    let s = '';
    for (const n of nodes) {
      const left = s.at(-1) ?? before, right = nextChar(n) ?? after;
      if (n.nodeType === 3) s += mdText(n.data);
      else if (LOCKED.has(n.localName)) s += mdLocked(n, left, right);
      else if (n.localName === 'br') s += '\\\n';
      else if (n.localName === 'strong' || n.localName === 'em') {
        // §3.2: italic is * next to a letter or digit; emphasis GFM wouldn't read back is written as inline HTML.
        const inner = mdInline(n.childNodes, '*', '*');
        const d = n.localName === 'strong' ? '**' : WORD.test(left) || WORD.test(right) ? '*' : '_';
        // Markers next to each other are one run to GFM, so with * it is what is before and after the run that counts.
        const outer = d === '_' ? [left, right] : [beforeRun(s) ?? before, afterRun(n) ?? after];
        s += stuck(inner, ...outer) ? `<${n.localName}>${mdInline(n.childNodes, '>', '<')}</${n.localName}>` : d + inner + d;
      }
      else if (n.localName === 'a') s = s.replace(/!$/, '\\!') + '[' + mdInline(n.childNodes, '[', ']') + '](' + n.getAttribute('href').replace(/[()\s<>]/g, hex) + ')';
      else if (n.localName === 'code') {
        const t = n.textContent, f = '`'.repeat(Math.max(0, ...(t.match(/`+/g) ?? []).map((r) => r.length)) + 1);
        s += f + (/^`|`$|^ .*[^ ].* $/.test(t) ? ` ${t} ` : t) + f;
      }
    }
    return s;
  }
  // §3.2: a heading and a cell are one line, so they are written as they would be with a space for each line break.
  function mdLine(e) {
    const holder = inert();
    holder.append(holder.ownerDocument.importNode(e, true));
    holder.querySelectorAll('br').forEach((br) => br.replaceWith(' '));
    tidy(holder);
    return mdInline(holder.firstChild?.childNodes ?? []);
  }

  function mdList(list) {
    const ordered = list.localName === 'ol', start = ordered ? startOf(list) : 0;
    return [...list.children].map((li, i) => {
      const marker = ordered ? `${start + i}.` : '-', pad = ' '.repeat(marker.length + 1);
      const kids = [...li.childNodes], blocks = kids.filter((n) => BLOCKS.has(n.localName));
      const text = lineStart(mdInline(kids.filter((n) => !blocks.includes(n))));
      // Some blocks need an empty line to end the text before them.
      const first = blocks[0], apart = text && first && (/^<img[^>]*>$/.test(text) || first.localName === 'table' || (first.localName === 'ol' && startOf(first) !== 1)
        || (/^[uo]l$/.test(first.localName) && (!first.firstChild.firstChild || BLOCKS.has(first.firstChild.firstChild.localName))));
      const body = [text, mdBlocks(blocks).join('\n\n')].filter(Boolean).join(apart ? '\n\n' : '\n').replace(/\n(?=.)/g, '\n' + pad);
      return !body ? marker : text ? `${marker} ${body}` : `${marker}\n${pad}${body}`;
    }).join('\n');
  }

  function mdBlocks(blocks) {
    const out = [];
    for (const n of blocks) {
      const t = n.localName;
      if (t === 'p') out.push(lineStart(mdInline(n.childNodes)));
      else if (t === 'hr') out.push('***'); // Not ---, which after a line of text is a heading underline.
      else if (LOCKED_BLOCK.has(t)) out.push(n.outerHTML.replace(/\n/g, '&#10;')); // §3.2: an HTML block on one line.
      else if (/^h[1-6]$/.test(t)) { // Number signs at the end would be closing ones.
        const text = mdLine(n).replace(/(^| )(#+)$/, '$1\\$2');
        if (text) out.push('#'.repeat(+t[1]) + ' ' + text);
      }
      else if (t === 'ul' || t === 'ol') out.push(mdList(n));
      else if (t === 'blockquote') {
        const inner = mdBlocks(n.children).join('\n\n');
        if (inner) out.push(inner.replace(/^(.*)$/gm, (l) => l ? '> ' + l : '>'));
      }
      else if (t === 'pre') {
        const code = n.textContent, f = '`'.repeat(Math.max(2, ...(code.match(/`+/g) ?? []).map((r) => r.length)) + 1);
        out.push(`${f}\n${code}\n${f}`);
      } else if (t === 'table') {
        const row = (tr) => '| ' + [...tr.children].map((c) => mdLine(c).replace(/\|/g, '\\|')).join(' | ') + ' |';
        const rows = [...n.querySelectorAll('tr')];
        out.push([row(rows[0]), '| ' + [...rows[0].children].map(() => '---').join(' | ') + ' |', ...rows.slice(1).map(row)].join('\n'));
      }
    }
    return out;
  }
  const toMarkdown = (model) => mdBlocks(model.children).join('\n\n');

  // ---- Markdown: parser (GFM subset to HTML, which is then sanitized) ------------------------------------------
  // Raw inline HTML tags, except the ones GFM's tagfilter extension keeps as text.
  const INLINE_RE = /(<(?!\/?(?:title|textarea|style|xmp|iframe|noembed|noframes|script|plaintext)\b)\/?[A-Za-z][A-Za-z\d-]*(?:\s+[A-Za-z_:][\w.:-]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*\/?>)|\\([!-\/:-@\[-`{-~])|(`+)([\s\S]*?[^`])\3(?!`)|\*\*(?=\S)([\s\S]+?)\*\*|__(?=\S)([\s\S]+?)__|~~([\s\S]+?)~~|\*(?=\S)([\s\S]+?)\*|(?<![A-Za-z0-9])_(?=\S)([\s\S]+?)_(?![A-Za-z0-9])|\[((?:[^\]\\]|\\.)*)\]\(([^)\s]*)\)|!\[((?:[^\]\\]|\\.)*)\]\(([^)\s]*)(?:\s+"((?:[^"\\]|\\.)*)")?\)|\\\n| {2,}\n|\n|<(?<address>[A-Za-z][A-Za-z\d+.-]{1,31}:[^\s<>]*|[\w.!#$%&'*+\/=?^`{|}~-]+@[A-Za-z\d-]+(?:\.[A-Za-z\d-]+)*)>/g;
  // CommonMark's delimiter run rules: can this run of `len` characters at `i` open or close emphasis?
  function flanks(s, i, len) {
    const before = s[i - 1] ?? ' ', after = s[i + len] ?? ' ', ws = (c) => /\s/.test(c), p = (c) => PUNCT.test(c);
    const left = !ws(after) && (!p(after) || ws(before) || p(before));
    const right = !ws(before) && (!p(before) || ws(after) || p(after));
    return s[i] === '_' ? { open: left && (!right || p(before)), close: right && (!left || p(after)) } : { open: left, close: right };
  }
  const decode = (t) => t.replace(/&(#\d{1,7}|#[xX][\da-fA-F]{1,6}|[A-Za-z][A-Za-z\d]{0,31});/g, (m) => {
    const d = document.createElement('textarea');
    d.innerHTML = m;
    return d.value;
  });
  // TODO: arronei: regex inline parsing with a flanking check per match, not CommonMark's delimiter stack.
  function mdInlineHtml(s) {
    let out = '', last = 0;
    const re = new RegExp(INLINE_RE.source, 'g');
    for (let m; (m = re.exec(s));) {
      const bold = m[5] !== undefined || m[6] !== undefined, italic = m[8] !== undefined || m[9] !== undefined;
      if (bold || italic) {
        const len = bold ? 2 : 1, end = m.index + m[0].length - len;
        if (!flanks(s, m.index, len).open || !flanks(s, end, len).close) { // Not emphasis: skip the whole delimiter run.
          let j = m.index;
          while (s[j] === s[m.index]) j++;
          re.lastIndex = j;
          continue;
        }
      }
      out += esc(decode(s.slice(last, m.index)));
      last = m.index + m[0].length;
      if (m[1] !== undefined) out += m[1]; // Inline HTML: the sanitizer keeps only what it allows.
      else if (m[2] !== undefined) out += esc(m[2]);
      else if (m[3]) out += `<code>${esc(m[4].replace(/^ (?=.*[^ ])(.*) $/s, '$1'))}</code>`;
      else if (bold) out += `<strong>${mdInlineHtml(m[5] ?? m[6])}</strong>`;
      else if (m[7] !== undefined) out += `<del>${mdInlineHtml(m[7])}</del>`; // Strikethrough: a locked piece.
      else if (italic) out += `<em>${mdInlineHtml(m[8] ?? m[9])}</em>`;
      else if (m[10] !== undefined) out += `<a href="${esc(m[11])}">${mdInlineHtml(m[10])}</a>`;
      else if (m[12] !== undefined) { // An image: a locked piece.
        const plain = (t) => esc(decode(t.replace(/\\([!-\/:-@\[-`{-~])/g, '$1')));
        out += `<img alt="${plain(m[12])}" src="${esc(m[13])}"${m[14] === undefined ? '' : ` title="${plain(m[14])}"`}>`;
      }
      else if (m.groups.address) { // An address in angle brackets is a link. A bare one is text.
        const address = esc(m.groups.address);
        out += `<a href="${/^[A-Za-z][A-Za-z\d+.-]*:/.test(address) ? '' : 'mailto:'}${address}">${address}</a>`;
      }
      else out += m[0] === '\n' ? ' ' : '<br>';
    }
    return out + esc(decode(s.slice(last)));
  }

  const LIST_RE = /^( {0,3})([-*+]|\d{1,9}[.)])(?:[ \t]+(.*))?$/;
  const TABLE_SEP = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;
  const indent = (l) => /^ */.exec(l)[0].length;
  // A thematic break. After a line of text, only * and _ make one: --- there would be a heading underline.
  const RULE_RE = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
  const startsBlock = (l, next) => (RULE_RE.test(l) && !/^ {0,3}-/.test(l)) || /^ {0,3}(`{3,}|~{3,})/.test(l) || /^ {0,3}#{1,6}(\s|$)/.test(l) || /^ {0,3}>/.test(l)
    || LIST_RE.test(l) || (l.includes('|') && next !== undefined && next.includes('-') && TABLE_SEP.test(next));
  // An empty item, and an ordered list that doesn't start at 1, can't interrupt a paragraph.
  const interrupts = (l, next) => { const m = LIST_RE.exec(l); return m && !RULE_RE.test(l) ? !!m[3] && !/^(?!1[.)])\d/.test(m[2]) : startsBlock(l, next); };
  const cellsOf = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));

  function mdBlocksHtml(lines) {
    let html = '', i = 0, m;
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim()) { i++; continue; }
      if (RULE_RE.test(l)) { html += '<hr>'; i++; continue; }
      if (/^ {0,3}<(figure|details|dl)[\s>]/i.test(l)) { // An HTML block: raw HTML up to the next empty line.
        for (; i < lines.length && lines[i].trim(); i++) html += lines[i] + '\n';
        continue;
      }
      if ((m = /^ {0,3}(`{3,}|~{3,})[^`]*$/.exec(l))) {
        const close = new RegExp(`^ {0,3}${m[1][0]}{${m[1].length},}\\s*$`), body = [];
        for (i++; i < lines.length && !close.test(lines[i]); i++) body.push(lines[i]);
        i++;
        html += `<pre><code>${esc(body.join('\n'))}</code></pre>`;
      } else if ((m = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/.exec(l))) {
        html += `<h${m[1].length}>${mdInlineHtml(m[2] ?? '')}</h${m[1].length}>`;
        i++;
      } else if (/^ {0,3}>/.test(l)) {
        const inner = [];
        for (; i < lines.length && /^ {0,3}>/.test(lines[i]); i++) inner.push(lines[i].replace(/^ {0,3}> ?/, ''));
        html += `<blockquote>${mdBlocksHtml(inner)}</blockquote>`;
      } else if ((m = LIST_RE.exec(l))) {
        const ordered = /^\d/.test(m[2]), items = [];
        for (let mm; i < lines.length && (mm = LIST_RE.exec(lines[i])) && /^\d/.test(mm[2]) === ordered;) {
          const width = mm[1].length + mm[2].length + 1, content = [(mm[3] ?? '').replace(/^\[[ xX]\][ \t]+(?=\S)/, '')]; // A task list item keeps its text.
          for (i++; i < lines.length;) {
            const x = lines[i];
            if (!x.trim()) {
              let j = i;
              while (j < lines.length && !lines[j].trim()) j++;
              if (j < lines.length && indent(lines[j]) >= width) { content.push(''); i++; continue; }
              break;
            }
            if (indent(x) >= width) content.push(x.slice(width));
            else if (!startsBlock(x, lines[i + 1])) content.push(x); // A lazy continuation line.
            else break;
            i++;
          }
          items.push(content);
        }
        const tag = ordered ? 'ol' : 'ul', start = ordered ? parseInt(m[2], 10) : 1;
        html += `<${tag}${start !== 1 ? ` start="${start}"` : ''}>${items.map((c) => `<li>${mdBlocksHtml(c).replace(/^<p>([\s\S]*?)<\/p>/, '$1')}</li>`).join('')}</${tag}>`;
      } else if (l.includes('|') && lines[i + 1] !== undefined && lines[i + 1].includes('-') && TABLE_SEP.test(lines[i + 1])) {
        const head = cellsOf(l), rows = [];
        for (i += 2; i < lines.length && lines[i].trim() && lines[i].includes('|'); i++) rows.push(cellsOf(lines[i]));
        const cell = (tag) => (c) => `<${tag}>${mdInlineHtml(c)}</${tag}>`;
        html += `<table><thead><tr>${head.map(cell('th')).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map(cell('td')).join('')}</tr>`).join('')}</tbody></table>`;
      } else {
        const para = [l.replace(/^\s+/, '')];
        for (i++; i < lines.length && lines[i].trim() && !interrupts(lines[i], lines[i + 1]); i++) para.push(lines[i].replace(/^\s+/, ''));
        html += `<p>${mdInlineHtml(para.join('\n').replace(/\s+$/, ''))}</p>`;
      }
    }
    return html;
  }
  const mdToHtml = (md) => mdBlocksHtml(md.replace(/\r\n?/g, '\n').split('\n'));
  // TODO: arronei: a subset of GFM. No setext headings (so --- under a line of text stays text), indented code, or reference links.

  // ---- The fields ----------------------------------------------------------------------------------------------
  const fields = new WeakMap();   // textarea to field state
  const byEditor = new WeakMap(); // editor to field state
  const style = el('style');
  style.textContent = `
    .richtext-hidden { position: absolute !important; width: 1px !important; height: 1px !important; opacity: 0 !important;
      white-space: pre !important; /* #other-attributes: no soft wraps, so wrap="hard" adds no newlines to the submitted value. */
      pointer-events: none !important; overflow: hidden !important; resize: none !important; }
    .richtext-editor { box-sizing: border-box; position: relative; overflow: auto; padding: .5em; border: 1px solid #8886;
      border-radius: .25rem; block-size: calc(var(--richtext-rows, 2) * 1.5em + 1em); }
    .richtext-editor.richtext-grow { block-size: auto; min-block-size: calc(var(--richtext-rows, 2) * 1.5em + 1em); }
    .richtext-editor[data-empty]::before { content: attr(data-placeholder); position: absolute; inset: .5em .5em auto;
      color: GrayText; pointer-events: none; }
    .richtext-editor[contenteditable=false] { opacity: .7; }
    .richtext-editor > :first-child, .richtext-editor > p[data-gap=selection]:first-child + * { margin-block-start: 0; }
    .richtext-editor p[data-gap=selection] { position: absolute; margin: 0; }
    .richtext-editor blockquote { margin-inline: 0; padding-inline-start: 1em;
      border-inline-start: .2em solid color-mix(in srgb, currentColor 40%, transparent); }
    .richtext-editor pre { padding: .5em; background: color-mix(in srgb, currentColor 7%, transparent); overflow: auto; }
    .richtext-editor code { font-family: ui-monospace, monospace; }
    .richtext-editor table { border-collapse: collapse; }
    .richtext-editor :is(img, video) { max-inline-size: 100%; }
    .richtext-editor figure { margin-inline: 1em; }
    .richtext-editor [contenteditable=false] { cursor: default; border-radius: .15em; }
    .richtext-editor[contenteditable=true] [contenteditable=false]:hover { outline: 1px dashed color-mix(in srgb, currentColor 50%, transparent); outline-offset: 1px; }
    .richtext-editor th, .richtext-editor td { border: 1px solid color-mix(in srgb, currentColor 40%, transparent); padding: .25em .5em; min-inline-size: 3em; }`;
  document.head.prepend(style);

  const model = (f) => clean(f.editor, allowedOf(f.ta));
  const serialize = (f, m = model(f)) => f.mode === 'markdown' ? toMarkdown(m) : m.innerHTML;

  // Make the textarea's own value, its validity, and the editor's placeholder match the editor.
  function sync(f) {
    const m = model(f), { ta } = f, text = visibleText(m);
    nativeValue.set.call(ta, serialize(f, m));
    f.empty = !text.replace(/\n/g, '');
    f.editor.toggleAttribute('data-empty', f.empty);
    // #editing-locked: a locked piece is one unit that the user can move or delete, but not edit. clean() drops this attribute.
    for (const e of f.editor.querySelectorAll([...LOCKED, ...LOCKED_BLOCK].join(', '))) if (e.contentEditable !== 'false') e.contentEditable = 'false';
    for (const a of f.editor.querySelectorAll('a')) if (a.isContentEditable) a.removeAttribute('tabindex'); else a.tabIndex = -1; // #links: not a Tab stop.
    for (const c of f.editor.querySelectorAll('code, pre')) { // #other-attributes: code is never checked, corrected, or capitalized.
      c.spellcheck = false;
      c.setAttribute('autocorrect', 'off');
      c.setAttribute('autocapitalize', 'none');
    }
    // §3.3: required, minlength, and maxlength use the visible text.
    ta.setCustomValidity(ta.required && f.empty ? 'Please fill out this field.'
      : ta.maxLength >= 0 && text.length > ta.maxLength ? `Please shorten this text to ${ta.maxLength} characters or less.`
      : ta.minLength > 0 && !f.empty && text.length < ta.minLength ? `Please lengthen this text to ${ta.minLength} characters or more.` : '');
  }

  const render = (f, m) => {
    f.editor.replaceChildren(...m.childNodes);
    if (!f.editor.firstChild) f.editor.innerHTML = '<p><br></p>';
  };
  // §3.5 Lost content: the contentloss event, fired on a later task, says where the content came from.
  class ContentLossEvent extends Event {
    #source;
    constructor(type, init = {}) { super(type, init); this.#source = String(init.source ?? ''); }
    get source() { return this.#source; }
  }
  window.ContentLossEvent ??= ContentLossEvent;
  const reportLoss = (f, source) => setTimeout(() => f.ta.dispatchEvent(new ContentLossEvent('contentloss', { bubbles: true, source })));

  function setValue(f, value) {
    clearHistory(f); // As for a textarea, a script's value replaces the history.
    value = String(value);
    lost = false;
    render(f, clean(parse(f.mode === 'markdown' ? mdToHtml(value) : value), allowedOf(f.ta)));
    f.lossy = lost; // §3.5: the lossy attribute is about the last whole value.
    if (lost) reportLoss(f, 'value');
    sync(f);
    const end = lengthOf(f.editor);
    setOffsets(f, end, end); // As for a textarea, the caret moves to the end.
  }

  function refresh(f) {
    const { ta, editor } = f, off = ta.matches(':disabled') || ta.readOnly;
    editor.contentEditable = off ? 'false' : 'true';
    if (ta.readOnly && !ta.matches(':disabled')) editor.tabIndex = 0; else editor.removeAttribute('tabindex'); // A readonly field is focusable too.
    editor.toggleAttribute('aria-readonly', ta.readOnly);
    editor.toggleAttribute('aria-disabled', ta.disabled);
    editor.toggleAttribute('aria-required', ta.required);
    editor.dataset.placeholder = ta.placeholder;
    editor.style.setProperty('--richtext-rows', ta.rows);
    for (const name of ['spellcheck', 'autocorrect', 'autocapitalize']) { // #other-attributes: they apply to the text.
      const v = ta.getAttribute(name);
      if (v === null) editor.removeAttribute(name); else editor.setAttribute(name, v);
    }
    const labels = [...ta.labels].map((l) => l.id ||= `richtext-label-${Math.random().toString(36).slice(2)}`);
    if (labels.length) editor.setAttribute('aria-labelledby', labels.join(' '));
    else if (ta.hasAttribute('aria-label')) editor.setAttribute('aria-label', ta.getAttribute('aria-label'));
  }

  // As the spec has it, the textarea is the focused element, though the editor next to it has the focus.
  const nativeActive = Object.getOwnPropertyDescriptor(Document.prototype, 'activeElement');
  Object.defineProperty(Document.prototype, 'activeElement', {
    ...nativeActive, get() { const a = nativeActive.get.call(this); return byEditor.get(a)?.ta ?? a; },
  });

  // #links: opens a link in a new tab with no opener. The scheme is checked again, on the resolved URL.
  function openLink(link) {
    const url = URL.parse(link.getAttribute('href'), document.baseURI);
    if (!url || !SCHEMES.has(url.protocol.slice(0, -1))) return;
    const a = el('a');
    a.href = url.href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.click(); // It isn't in the document, so the page doesn't see this click.
  }

  // #exec-command: in a field, only the commands that work in a plain textarea do anything. The others would edit the
  // editor's elements behind the sanitizer's back, and format() is there for them.
  const nativeExec = Document.prototype.execCommand, nativeEnabled = Document.prototype.queryCommandEnabled;
  const exec = (...args) => nativeExec.apply(document, args); // For the polyfill itself.
  const TEXT_COMMANDS = new Set(['copy', 'cut', 'delete', 'forwarddelete', 'insertlinebreak', 'insertparagraph', 'inserttext', 'paste', 'redo', 'selectall', 'undo']);
  const DOCUMENT_COMMANDS = new Set(['defaultparagraphseparator', 'stylewithcss', 'usecss']); // They set how commands work, in no field.
  const focusedField = (doc) => byEditor.get(nativeActive.get.call(doc));
  Document.prototype.queryCommandEnabled = function queryCommandEnabled(command) {
    const f = focusedField(this), name = String(command).toLowerCase();
    if (!f || DOCUMENT_COMMANDS.has(name)) return nativeEnabled.apply(this, arguments);
    if (name === 'undo' || name === 'redo') return f[name].length > 0 && f.editor.isContentEditable;
    return TEXT_COMMANDS.has(name) && nativeEnabled.apply(this, arguments);
  };
  Document.prototype.execCommand = function execCommand(command, showUI, value) {
    const f = focusedField(this), name = String(command).toLowerCase();
    if (/^(forward)?delete$/.test(name)) { // It works on the selection, which a field keeps when a button takes the focus.
      const n = getSelection().anchorNode, field = f ?? byEditor.get((n?.nodeType === 1 ? n : n?.parentElement)?.closest('.richtext-editor'));
      if (field?.editor.isContentEditable && getSelection().rangeCount) {
        const before = snapshot(field);
        const between = deleteBetween(field);
        if (between) openGap(field);
        if (between || deleteBeside(field, name !== 'delete') || emptyOnlyCell(field)) {
          field.undo.push(before);
          field.redo.length = 0;
          field.lastType = 'execCommand';
          field.editor.dispatchEvent(new InputEvent('input', { inputType: name === 'delete' ? 'deleteContentBackward' : 'deleteContentForward', bubbles: false }));
          return true;
        }
      }
    }
    if (!f || DOCUMENT_COMMANDS.has(name)) return nativeExec.apply(this, arguments);
    if (!this.queryCommandEnabled(command)) return false;
    if (name === 'undo' || name === 'redo') { history(f, name === 'undo' ? 'historyUndo' : 'historyRedo'); return true; }
    if (name === 'cut') { // The browser runs no command inside another, so the delete comes after the copy.
      const copied = nativeExec.call(this, 'copy');
      if (copied) apply(f, 'deleteByCut', null, () => deleteSelection(f));
      return copied;
    }
    if (/^(copy|paste|selectall)$/.test(name)) return nativeExec.apply(this, arguments); // Their own events do the work.
    // The browser fires no beforeinput for a script's command, so the undo step is recorded here.
    record(f, 'execCommand');
    deleteBetween(f);
    if (/^insert(text|html|linebreak)$/.test(name)) {
      const place = leaveGap(f);
      if (place) getSelection().collapse(...roomBeside(...place));
    } else if (caretBeside(f)) {
      openGap(f);
      if (name === 'insertparagraph') { f.editor.dispatchEvent(new InputEvent('input', { inputType: 'insertParagraph', bubbles: false })); return true; }
    }
    f.scripted = true; // #typing-markdown: text that script inserts isn't typed.
    try { return nativeExec.call(this, command, false, value); } finally { f.scripted = false; }
  };

  // The selection is saved as it changes, so a toolbar button that takes focus doesn't lose it.
  document.addEventListener('selectionchange', () => {
    const sel = getSelection(), n = sel.anchorNode;
    const f = sel.rangeCount && byEditor.get((n?.nodeType === 1 ? n : n?.parentElement)?.closest('.richtext-editor'));
    if (!f) return;
    f.range = sel.getRangeAt(0).cloneRange();
    if (gapOf(n)) {
      for (const gap of f.editor.querySelectorAll('p[data-gap]')) if (isOpen(gap) && !gap.contains(n) && !gap.contains(sel.focusNode)) gap.remove();
      if (sel.isCollapsed) gapOf(n).dataset.gap = '';
      return;
    }
    dropGaps(f);
    showMoved(f);
  });
  function showMoved(f) {
    const place = caretBeside(f), moved = f.moved; // A key or a click put the caret there.
    f.moved = false;
    const next = place && [place[0].childNodes[place[1] - 1], place[0].childNodes[place[1]]].filter((b) => b?.nodeType === 1);
    // Next to a block with text the browser has a caret of its own.
    if (next && !next.some((b) => b.matches('p, h1, h2, h3, h4, h5, h6, pre, ul, ol, blockquote')) && (moved || next.some((b) => b.matches(APART)))) showCaret(f);
  }
  // #selection-offsets: offsets count visible text: the offset of a point is the length of the visible text before it.
  // #keyboard: the newlines at the end of a code block aren't content, so they don't count.
  const endNewlines = (pre) => /\n*$/.exec(codeText(pre, '\n'))[0].length;
  function newlinesBefore(pre, node, offset) { // How many of them are before the point.
    const count = endNewlines(pre);
    if (!count) return 0;
    const r = document.createRange();
    r.selectNodeContents(pre);
    const side = r.comparePoint(node, offset);
    if (side) return side < 0 ? 0 : count;
    const length = codeText(pre, '\n').length - count;
    r.setEnd(node, offset);
    return Math.max(0, codeText(r.cloneContents(), '\n').length - length);
  }
  // #empty-blocks: paragraphs and headings with no text are in the field, but not in the content.
  const OPEN = 'p, h1, h2, h3, h4, h5, h6, div', LEAF = `${OPEN}, li, th, td, pre, hr`, VOID = [...VOID_LOCKED].join(', ');
  const isOpen = (block) => !block.textContent && !block.querySelector(VOID);
  const openBlocks = (editor) => [...editor.querySelectorAll(OPEN)].filter(isOpen);
  // #empty-blocks: a place beside a rule, a table, or a locked block, which isn't in a block that can hold text. The point is directly in
  // the field, a quote, or a list item.
  const APART = ['hr', ...LOCKED_BLOCK].join(', ');
  // A browser has no caret between two blocks that can't be edited, so while the caret is at such a place the field has a gap there: an open
  // paragraph that stands for the place, and goes when the caret does.
  const gapOf = (node) => (node?.nodeType === 1 ? node : node?.parentElement)?.closest('p[data-gap]') ?? null;
  const placeOf = (gap) => [gap.parentNode, [...gap.parentNode.childNodes].indexOf(gap)];
  function dropGaps(f) { // One that has text is a paragraph like any other.
    for (const gap of f.editor.querySelectorAll('p[data-gap]')) if (isOpen(gap)) gap.remove(); else gap.removeAttribute('data-gap');
  }
  const gapFilled = (f) => { for (const gap of f.editor.querySelectorAll('p[data-gap]')) if (!isOpen(gap)) gap.removeAttribute('data-gap'); };
  const besideAt = (editor, node, offset) => {
    if (node !== editor && !/^(blockquote|li)$/.test(node.localName) || !editor.contains(node) || node !== editor && node.closest('[contenteditable=false]')) return null;
    let [before, after] = [node.childNodes[offset - 1], node.childNodes[offset]];
    if (after && gapOf(after) === after) after = after.nextSibling;
    const is = (n, selector) => n?.nodeType === 1 && n.matches(selector);
    return is(before, APART) ? 'end' : is(after, APART) ? 'start' : is(before, 'table') ? 'end' : is(after, 'table') ? 'start' : null;
  };
  const offsetOf = (editor, node, offset) => {
    if (gapOf(node)) [node, offset] = placeOf(gapOf(node));
    const r = document.createRange();
    r.setStart(editor, 0);
    r.setEnd(node, offset);
    let n = visibleText(r.cloneContents()).length;
    // #selection-offsets: before a figure that comes after a paragraph is the start of the figure, one after the paragraph's end.
    if (offset && besideAt(editor, node, offset) === 'start') n++;
    if (rawOffsets) return n;
    for (const pre of editor.querySelectorAll('pre')) n -= newlinesBefore(pre, node, offset);
    for (const block of openBlocks(editor)) { // Each one that begins before the point has a newline next to it.
      r.selectNodeContents(block);
      const side = r.comparePoint(node, offset);
      if (side < 0) break;
      if (!side) r.setEnd(node, offset);
      n -= visibleText(r.cloneContents()).length + 1;
    }
    return Math.max(0, n);
  };
  // Undo puts the caret back where it was in the field, not only in the content.
  let rawOffsets = false;
  const inField = (fn) => { rawOffsets = true; try { return fn(); } finally { rawOffsets = false; } };
  const lengthOf = (editor) => offsetOf(editor, editor, editor.childNodes.length);
  // The point at visible text offset n: in a text node, before a line break, or in an empty block.
  // TODO: arronei: one cloneContents per node makes this O(n²) in the content's size; walk once if it gets slow.
  function pointAt(editor, n) {
    const point = findPoint(editor, n), [node, offset] = point;
    const pre = (node.nodeType === 1 ? node : node.parentElement).closest('pre');
    // #selection-offsets: the end of a code block's text is after the newlines typed there. The last one only makes the empty line show.
    const typed = pre && !rawOffsets && editor.contains(pre) ? endNewlines(pre) - 1 : 0;
    if (typed < 1 || offsetOf(editor, node, offset) !== offsetOf(editor, pre, pre.childNodes.length)) return point;
    const w = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let last = null;
    while (w.nextNode()) if (w.currentNode.localName === 'br' || w.currentNode.data) last = w.currentNode;
    return last.nodeType === 3 ? [last, last.length - 1] : [last.parentNode, [...last.parentNode.childNodes].indexOf(last)];
  }
  function findPoint(editor, n) {
    const w = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    const all = openBlocks(editor), open = rawOffsets || all.length === editor.querySelectorAll(LEAF).length ? [] : all;
    for (let x; (x = w.nextNode());) {
      if (open.some((block) => block.contains(x))) continue;
      if (x.nodeType === 3) {
        const start = offsetOf(editor, x, 0);
        if (n >= start && n <= offsetOf(editor, x, x.length)) return [x, n - start];
        if (start > n) break;
      } else if (x.localName === 'br' || !x.firstChild) {
        const i = [...x.parentNode.childNodes].indexOf(x), at = offsetOf(editor, x.parentNode, i);
        if (at === n) return [x.parentNode, i];
        const after = x.localName === 'hr' ? offsetOf(editor, x, 0) : -1; // A rule is one character.
        if (after === n || after - 1 === n) return [x.parentNode, after === n ? i + 1 : i];
        if (at > n) break;
      }
    }
    const end = document.createRange(); // Past the last text: the end of the content.
    end.selectNodeContents(editor.lastElementChild ?? editor);
    end.collapse(false);
    return [end.endContainer, end.endOffset];
  }
  // The field's selection: the live one when it is in the editor, else the one saved when focus left.
  const savedRange = (f) => {
    const sel = getSelection();
    if (sel.rangeCount && f.editor.contains(sel.anchorNode)) return sel.getRangeAt(0);
    return f.range && f.editor.contains(f.range.startContainer) ? f.range : null;
  };
  function offsets(f) {
    const r = savedRange(f), length = lengthOf(f.editor);
    return r ? [offsetOf(f.editor, r.startContainer, r.startOffset), offsetOf(f.editor, r.endContainer, r.endOffset)] : [length, length];
  }
  // #selection-offsets: the selection can't end inside a locked piece. A start moves to just before the outermost piece that holds
  // it, and an end to just after it.
  const pieceOf = (editor, node, blocks = false) => {
    let found = null;
    for (let e = node.nodeType === 1 ? node : node.parentElement; e && e !== editor; e = e.parentElement) if (LOCKED.has(e.localName) || (blocks && LOCKED_BLOCK.has(e.localName))) found = e;
    return found;
  };
  function outward(editor, r) {
    // A point at the very start or end of a piece's text is the position before or after the piece, not inside it.
    const side = (piece, node, offset, inside) => {
      const at = offsetOf(editor, node, offset);
      if (at === offsetOf(editor, piece, 0)) return 'before';
      return at === offsetOf(editor, piece, piece.childNodes.length) ? 'after' : inside;
    };
    const a = pieceOf(editor, r.startContainer, true), b = pieceOf(editor, r.endContainer, true);
    const end = b && side(b, r.endContainer, r.endOffset, 'after');
    if (a) { if (side(a, r.startContainer, r.startOffset, 'before') === 'before') r.setStartBefore(a); else r.setStartAfter(a); }
    if (b) { if (end === 'before') r.setEndBefore(b); else r.setEndAfter(b); }
    return r;
  }
  // #empty-blocks: a caret in an open block, or in the gap beside a block, stays there when script sets the selection to its own offset.
  const openCaret = (f, start, end) => {
    const r = rawOffsets || start !== end ? null : savedRange(f), block = r?.collapsed && ancestor(f, r.startContainer, OPEN);
    return block && isOpen(block) && offsetOf(f.editor, r.startContainer, r.startOffset) === start ? r : null;
  };
  // #empty-blocks: where text goes that is typed beside a block: in a new paragraph, or, directly in a list item, at the end of the nearest
  // nested block before the place that can hold it, or of the item's own text. Returns the point, and makes the paragraph.
  function roomBeside(node, offset) {
    if (node.localName !== 'li') {
      const p = el('p');
      p.append(el('br'));
      node.insertBefore(p, node.childNodes[offset] ?? null);
      return [p, 0];
    }
    const [e, i] = textPlace(node, offset);
    if (e.nodeType === 1 && !i) e.prepend(el('br')); // So that the browser has a line to type in.
    return [e, i];
  }
  function textPlace(node, offset) { // Directly in a list item.
    const endOf = (e) => { // The end of the text of a paragraph, a heading, or an item.
      let i = e.childNodes.length;
      while (i && (BLOCKS.has(e.childNodes[i - 1].localName))) i--;
      let last = e.childNodes[i - 1];
      while (/^(strong|em|b|i)$/.test(last?.localName) && last.lastChild) last = last.lastChild; // A caret after bold text is in it.
      if (last?.nodeType === 3) return [last, last.length];
      return [e, i];
    };
    const within = (e, before) => { // The last place in e, before its child at `before`, that can hold text.
      for (let i = before; i--;) {
        const c = e.childNodes[i];
        if (/^(p|h[1-6])$/.test(c.localName)) return endOf(c);
        const found = /^(ul|ol|blockquote)$/.test(c.localName) && within(c, c.childNodes.length);
        if (found) return found;
        if (c.localName === 'li') return within(c, c.childNodes.length);
      }
      return e.localName === 'li' ? endOf(e) : null;
    };
    return within(node, offset);
  }
  // The place beside a block that the caret is at, if it is at one.
  const caretBeside = (f) => {
    const r = getSelection().rangeCount && getSelection().getRangeAt(0);
    if (!r?.collapsed || !f.editor.contains(r.startContainer)) return null;
    const gap = gapOf(r.startContainer);
    return gap && isOpen(gap) ? placeOf(gap) : besideAt(f.editor, r.startContainer, r.startOffset) ? [r.startContainer, r.startOffset] : null;
  };
  function leaveGap(f) { // Puts the caret at the place itself. Returns the place.
    const place = caretBeside(f);
    if (!place) return null;
    const [parent, offset] = place;
    let next = parent.childNodes[offset];
    while (next && gapOf(next) === next && isOpen(next)) next = next.nextSibling;
    dropGaps(f);
    getSelection().collapse(parent, next ? [...parent.childNodes].indexOf(next) : parent.childNodes.length);
    return [parent, getSelection().anchorOffset];
  }
  // #empty-blocks: the arrow keys stop at a place beside a block where there is no block that can hold text on that side. Up and Down are
  // only handled from such a place. Returns whether the caret was moved, or can't go on.
  function stepBeside(f, forward, vertical) {
    const { editor } = f, sel = getSelection(), gap = sel.isCollapsed && gapOf(sel.anchorNode);
    const block = gap || (!vertical && sel.isCollapsed && ancestor(f, sel.anchorNode, `${OPEN}, pre, li`));
    if (!block || pieceOf(editor, block, true)) return false;
    const side = (e) => forward ? e.nextElementSibling : e.previousElementSibling, edge = (e) => forward ? e.firstElementChild : e.lastElementChild;
    const at = offsetOf(editor, sel.anchorNode, sel.anchorOffset), nested = block.localName === 'li' && [...block.children].find((c) => BLOCKS.has(c.localName));
    const last = block.localName === 'li' && nested ? [...block.childNodes].indexOf(nested) : block.childNodes.length;
    if (!gap) {
      const r = document.createRange();
      r.selectNodeContents(block);
      r.setEnd(block, last);
      if (at !== (forward ? offsetOf(editor, block, 0) + visibleText(r.cloneContents()).length : offsetOf(editor, block, 0))) return false;
    }
    let over = forward && nested ? nested : side(block);
    const put = (node, offset) => { dropGaps(f); sel.collapse(node, offset); showCaret(f); return true; };
    const beside = (e, after) => { dropGaps(f); return put(e.parentNode, [...e.parentNode.childNodes].indexOf(e) + after); };
    if (!over) return !!gap && block.parentNode === editor; // The end of the field: the caret stays in it.
    if (!over.matches(APART)) {
      // The edge of a quote or a list whose first or last block holds no text is such a place too.
      while (over && /^(blockquote|ul|ol|li)$/.test(over.localName) && !(over.localName === 'li' && forward)) over = edge(over);
      if (over?.matches(APART)) return beside(over, forward ? 0 : 1);
      if (!gap || !over) return false;
      const cell = over.localName === 'table' ? [...over.querySelectorAll('th, td')].at(forward ? 0 : -1) : over;
      sel.selectAllChildren(cell);
      if (forward) sel.collapseToStart(); else sel.collapseToEnd();
      return true;
    }
    const next = side(over);
    if (next && !next.matches(`${APART}, table`)) return false;
    return beside(over, forward ? 1 : 0);
  }
  // #editing-locked: deleting backward just after a locked block, or forward just before it, removes it. An open block takes its place.
  // Beside another block it deletes nothing. Returns whether the caret was beside a block.
  function deleteBeside(f, forward) {
    if (!caretBeside(f)) return false;
    showCaret(f);
    const gap = gapOf(getSelection().anchorNode), block = forward ? gap.nextElementSibling : gap.previousElementSibling;
    if (block?.matches(APART)) { block.remove(); openGap(f); }
    else if (block && /^(p|h[1-6])$/.test(block.localName)) {
      getSelection().selectAllChildren(block);
      if (forward) getSelection().collapseToStart(); else getSelection().collapseToEnd();
      dropGaps(f);
    }
    return true;
  }
  // #empty-blocks: Backspace at the start of the first item of a list that is the first block in another item joins the two. The blocks nested
  // in it come before the ones that followed it. Returns whether it did.
  function joinItem(f) {
    const sel = getSelection(), li = sel.isCollapsed && ancestor(f, sel.anchorNode, 'li'), list = li?.parentNode, outer = list?.parentNode;
    if (!li || gapOf(sel.anchorNode) || outer.localName !== 'li' || li.previousElementSibling || [...outer.children].find((c) => BLOCKS.has(c.localName)) !== list) return false;
    const r = new Range();
    r.setStart(li, 0);
    r.setEnd(sel.anchorNode, sel.anchorOffset);
    if (r.toString() || r.cloneContents().querySelector('br, img, hr, video, audio')) return false;
    const nodes = [...li.childNodes], nested = nodes.findIndex((n) => BLOCKS.has(n.localName));
    const own = nested < 0 ? nodes : nodes.slice(0, nested), mark = document.createTextNode('');
    list.before(mark, ...own, ...(nested < 0 ? [] : nodes.slice(nested)));
    li.remove();
    if (!list.firstElementChild) list.remove();
    let [e, i] = [mark.parentNode, [...mark.parentNode.childNodes].indexOf(mark)];
    mark.remove();
    if (e.childNodes[i - 1]?.nodeType === 3) [e, i] = [e.childNodes[i - 1], e.childNodes[i - 1].length];
    sel.collapse(e, i);
    return true;
  }
  // The gap that the caret is in becomes an open block, or, in a list item, the caret goes where text goes.
  function openGap(f) {
    const gap = gapOf(getSelection().anchorNode);
    if (gap?.parentNode.localName === 'li') getSelection().collapse(...roomBeside(...leaveGap(f)));
    else gap?.removeAttribute('data-gap');
    dropGaps(f);
  }
  // A selection from one such place to another has a gap at each end. Deletes what is between them, and leaves the caret in the first.
  function deleteBetween(f) {
    const r = getSelection().rangeCount && getSelection().getRangeAt(0), [a, b] = r ? [gapOf(r.startContainer), gapOf(r.endContainer)] : [];
    if (!a || !b || a === b || a.parentNode !== b.parentNode) return false;
    while (a.nextSibling !== b) a.nextSibling.remove();
    b.remove();
    a.dataset.gap = '';
    getSelection().collapse(a, 0);
    return true;
  }
  const makeGap = (place) => {
    const gap = el('p');
    gap.dataset.gap = '';
    gap.append(el('br'));
    place[0].insertBefore(gap, place[0].childNodes[place[1]] ?? null);
    return gap;
  };
  function showCaret(f) {
    if (!f.editor.isContentEditable) return;
    const sel = getSelection(), r = sel.rangeCount && sel.getRangeAt(0), place = caretBeside(f);
    if (place && !gapOf(sel.anchorNode)) {
      sel.collapse(makeGap(place), 0);
    } else if (r && !r.collapsed && r.startContainer === r.endContainer && r.startContainer.nodeType === 1
      && besideAt(f.editor, r.startContainer, r.startOffset) && besideAt(f.editor, r.endContainer, r.endOffset)) {
      const backward = sel.focusNode === r.startContainer && sel.focusOffset === r.startOffset, node = r.startContainer;
      const [from, to] = [r.startOffset, r.endOffset], end = makeGap([node, to]), start = makeGap([node, from]);
      start.dataset.gap = end.dataset.gap = 'selection'; // Out of the flow, so nothing moves under the pointer.
      if (backward) sel.setBaseAndExtent(end, 0, start, 0); else sel.setBaseAndExtent(start, 0, end, 0);
    } else return;
    f.range = sel.getRangeAt(0).cloneRange();
  }
  function setOffsets(f, start, end, direction) {
    const length = lengthOf(f.editor);
    end = Math.min(Math.max(0, end), length);
    start = Math.min(Math.max(0, start), end);
    if (start === end && !rawOffsets && getSelection().isCollapsed && nativeActive.get.call(document) === f.editor) showMoved(f);
    if (openCaret(f, start, end)) return;
    dropGaps(f);
    const r = document.createRange();
    r.setStart(...pointAt(f.editor, start));
    r.setEnd(...pointAt(f.editor, end));
    outward(f.editor, r);
    f.range = r;
    if (nativeActive.get.call(document) === f.editor) {
      const sel = getSelection();
      if (direction === 'backward') sel.setBaseAndExtent(r.endContainer, r.endOffset, r.startContainer, r.startOffset);
      else { sel.removeAllRanges(); sel.addRange(r.cloneRange()); }
      showCaret(f);
    }
  }
  function setRangeText(f, replacement, start, end, mode = 'preserve') {
    const [oldStart, oldEnd] = offsets(f);
    if (start === undefined) [start, end] = [oldStart, oldEnd];
    if (start > end) throw new DOMException('The start is after the end.', 'IndexSizeError');
    const length = lengthOf(f.editor);
    start = Math.min(start, length);
    end = Math.min(end, length);
    const text = String(replacement).replace(/\r\n?/g, '\n');
    const open = openCaret(f, start, end), r = open?.cloneRange() ?? document.createRange();
    if (!open) {
      r.setStart(...pointAt(f.editor, start));
      r.setEnd(...pointAt(f.editor, end));
      outward(f.editor, r);
    }
    if (r.collapsed && gapOf(r.startContainer)) { r.setStart(...placeOf(gapOf(r.startContainer))); r.collapse(true); }
    dropGaps(f);
    [start, end] = [offsetOf(f.editor, r.startContainer, r.startOffset), offsetOf(f.editor, r.endContainer, r.endOffset)];
    const beside = text && r.collapsed && besideAt(f.editor, r.startContainer, r.startOffset);
    if (beside) { 
      const item = r.startContainer.localName === 'li';
      r.setStart(...roomBeside(r.startContainer, r.startOffset));
      r.collapse(true);
      if (item) start = end = offsetOf(f.editor, r.startContainer, r.startOffset); // In an item, text doesn't go at the place itself.
    }
    const block = (n) => (n.nodeType === 1 ? n : n.parentElement).closest('p, h1, h2, h3, h4, h5, h6, li, th, td, pre');
    const first = block(r.startContainer), last = block(r.endContainer), [node, offset] = [r.startContainer, r.startOffset];
    r.deleteContents();
    // Crossing blocks joins them. TODO: arronei: joins leaf blocks only; clean() repairs nested structure afterward.
    if (first && last && first !== last && last.isConnected && f.editor.contains(last)) { first.append(...last.childNodes); last.remove(); }
    // deleteContents() can leave the range between blocks; put it back where the removed content started.
    if (node.isConnected) { r.setStart(node, Math.min(offset, node.nodeType === 3 ? node.length : node.childNodes.length)); r.collapse(true); }
    const insert = document.createDocumentFragment();
    if (first?.localName === 'pre') insert.append(text);
    else text.split('\n').forEach((line, i) => insert.append(...(i ? [el('br'), line] : [line])));
    r.insertNode(insert);
    const from = offsetOf(f.editor, r.startContainer, r.startOffset); // Typed newlines before it count, now that text follows.
    render(f, clean(f.editor, allowedOf(f.ta)));
    f.dirty = true;
    sync(f);
    if (beside && lengthOf(f.editor) === length) { setOffsets(f, Math.min(oldStart, length), Math.min(oldEnd, length)); return; } // All of it was removed.
    const delta = beside ? lengthOf(f.editor) - length : from + text.length - end;
    const moved = (o, after) => o > end ? o + delta : o > start ? after : o === start ? from : o;
    const [s2, e2] = mode === 'select' ? [from, from + text.length] : mode === 'start' ? [from, from]
      : mode === 'end' ? [from + text.length, from + text.length] : [moved(oldStart, from), moved(oldEnd, from + text.length)];
    setOffsets(f, s2, e2);
  }

  // #undo: Some formats change the nodes directly, which the browser's own undo history doesn't see, so the
  // polyfill keeps its own: a snapshot of the content and selection before each step. Typing in a row is one step.
  // TODO: arronei: snapshots hold the whole content, so memory grows with content size times steps; diff if it matters.
  // #empty-blocks: text typed where a table was is plain. A header cell looks bold, so a browser would go on in bold.
  function plainAfterTable(f) {
    if (f.table && !f.table.isConnected) for (const c of ['bold', 'italic']) if (document.queryCommandState(c)) exec(c);
    f.table = null;
  }
  // #empty-blocks: a selection in a table's only cell leaves the cell, which a browser would remove. By offsets, because
  // select-all starts and ends outside the table.
  function onlyCell(f, range) {
    if (!range || range.collapsed) return null;
    const { editor } = f, start = offsetOf(editor, range.startContainer, range.startOffset), end = offsetOf(editor, range.endContainer, range.endOffset);
    for (const table of editor.querySelectorAll('table')) {
      const cells = table.querySelectorAll('th, td');
      if (cells.length === 1 && start >= offsetOf(editor, cells[0], 0) && end <= offsetOf(editor, cells[0], cells[0].childNodes.length)) return cells[0];
    }
    return null;
  }
  const inCell = (cell, range) => cell.contains(range.startContainer) && cell.contains(range.endContainer);
  function emptyOnlyCell(f, inputType) { // Returns whether the selection was all the text of one.
    const { editor } = f, range = getSelection().rangeCount && getSelection().getRangeAt(0), cell = onlyCell(f, range);
    if (!cell || offsetOf(editor, range.startContainer, range.startOffset) > offsetOf(editor, cell, 0)
      || offsetOf(editor, range.endContainer, range.endOffset) < offsetOf(editor, cell, cell.childNodes.length)) return false;
    // The text typed next is in the bold and italic spans that the deleted text began in, but not in those of a locked piece.
    const first = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT).nextNode(), spans = [];
    for (let e = first?.parentElement; e && e !== cell; e = e.parentElement) {
      if (LOCKED.has(e.localName)) spans.length = 0;
      else if (e.localName === 'strong' || e.localName === 'em') spans.push(e.localName);
    }
    if (!inCell(cell, range)) range.selectNodeContents(cell);
    range.deleteContents();
    if (!cell.textContent && !cell.querySelector(VOID_SELECTOR)) {
      const br = el('br');
      cell.replaceChildren(spans.reduce((inner, name) => { const span = el(name); span.append(inner); return span; }, br));
      getSelection().collapse(br.parentNode, 0);
    }
    if (inputType) editor.dispatchEvent(new InputEvent('input', { inputType, bubbles: false }));
    return true;
  }
  const deleteSelection = (f) => emptyOnlyCell(f) || exec('delete');
  const snapshot = (f) => {
    const at = inField(() => offsets(f)), copy = f.editor.cloneNode(true);
    for (const gap of copy.querySelectorAll('p[data-gap]')) if (isOpen(gap)) gap.remove(); else gap.removeAttribute('data-gap');
    return { html: copy.innerHTML, at };
  };
  function record(f, type) {
    if (type === 'insertText' && f.lastType === 'insertText') return;
    f.undo.push(snapshot(f));
    f.redo.length = 0;
    f.lastType = type;
  }
  const clearHistory = (f) => { f.undo = []; f.redo = []; f.lastType = null; };
  function history(f, type) {
    const [from, to] = type === 'historyUndo' ? [f.undo, f.redo] : [f.redo, f.undo];
    if (!from.length || !f.ta.dispatchEvent(inputEvent('beforeinput', type, null, true))) return;
    to.push(snapshot(f));
    const { html, at } = from.pop();
    f.editor.innerHTML = html;
    f.lastType = null;
    f.dirty = true;
    sync(f);
    inField(() => setOffsets(f, ...at));
    f.ta.dispatchEvent(inputEvent('input', type, null));
  }

  function restoreRange(f) {
    f.editor.focus({ preventScroll: true });
    const sel = getSelection();
    if (!f.editor.contains(sel.anchorNode)) {
      const r = f.range ?? (() => { const e = document.createRange(); e.selectNodeContents(f.editor); e.collapse(false); return e; })();
      sel.removeAllRanges();
      sel.addRange(r);
    }
    return sel.getRangeAt(0);
  }

  // Engines blank an inputType they don't know, such as this spec's formatHeading, so set it on the event.
  const inputEvent = (name, inputType, data, cancelable = false) => {
    const e = new InputEvent(name, { inputType, data, cancelable, bubbles: true, composed: true });
    if (e.inputType !== inputType) Object.defineProperty(e, 'inputType', { value: inputType });
    return e;
  };

  // Run `fn` as one editing action: a cancelable beforeinput on the textarea, the change, then input.
  function apply(f, type, data, fn) {
    const { ta } = f;
    if (!ta.dispatchEvent(inputEvent('beforeinput', type, data, true))) return false;
    record(f, type);
    f.applying = true;
    try {
      let range = restoreRange(f);
      if (/^(insertFrom|deleteBy)/.test(type)) { if (deleteBetween(f) && type === 'deleteByCut') { openGap(f); fn = () => {}; } }
      else if (gapOf(range.startContainer) && range.collapsed) openGap(f);
      else if (gapOf(range.startContainer) && gapOf(range.endContainer)) { // The blocks between, without the gaps.
        const [a, b] = [gapOf(range.startContainer), gapOf(range.endContainer)], r = document.createRange();
        r.setStartAfter(a);
        r.setEndBefore(b);
        dropGaps(f);
        getSelection().removeAllRanges();
        getSelection().addRange(r);
      }
      // A field that never had the focus has no gap at the caret, so a format has no block to change.
      if (/^format|^insert(Un)?[oO]rderedList$/.test(type) && caretBeside(f)) { showCaret(f); openGap(f); }
      range = getSelection().getRangeAt(0);
      exec('defaultParagraphSeparator', false, 'p');
      exec('styleWithCSS', false, false);
      fn(range);
      const allowed = allowedOf(ta);
      for (const a of f.editor.querySelectorAll('a')) if (!allowed.has('link') || safeHref(a.getAttribute('href')) == null) a.replaceWith(...a.childNodes);
    } finally { f.applying = false; }
    f.dirty = true;
    sync(f);
    ta.dispatchEvent(inputEvent('input', type, data));
    return true;
  }

  const ancestor = (f, node, selector) => {
    const x = (node?.nodeType === 1 ? node : node?.parentElement)?.closest(selector);
    return x && f.editor.contains(x) && x !== f.editor ? x : null;
  };
  // A selection that starts at an element boundary, such as select-all, starts in the first thing inside it. #format-method: one
  // that starts between two runs of text starts in the second. A caret there is where typed text would go: the first.
  const startNode = (range) => {
    let n = range.startContainer, o = range.startOffset;
    while (n.nodeType === 1 && n.childNodes[o]) { n = n.childNodes[o]; o = 0; }
    if (range.collapsed || n.nodeType !== 3 || o < n.length) return n;
    const block = n.parentElement.closest(BLOCK_SELECTOR), w = document.createTreeWalker(block, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    w.currentNode = n;
    while (w.nextNode()) {
      const x = w.currentNode;
      if (x.nodeType === 1 && SRC_BLOCK.has(x.localName)) break;
      if (x.nodeType === 3 ? x.data : !x.firstChild) return x;
    }
    return n;
  };
  const blocksOf = (f, range) => [...f.editor.children].filter((c) => range.intersectsNode(c));
  // Moving nodes resets a selection that is inside them, so put it back. A block that was replaced has its successor in `now`.
  const now = new WeakMap();
  function keep(fn) {
    const sel = getSelection(), r = sel.getRangeAt(0), s = [r.startContainer, r.startOffset, r.endContainer, r.endOffset];
    fn();
    const at = (x) => { while (now.has(x)) x = now.get(x); return x; };
    try { const n = new Range(); n.setStart(at(s[0]), s[1]); n.setEnd(at(s[2]), s[3]); sel.removeAllRanges(); sel.addRange(n); } catch { /* The boundary was removed. */ }
  }
  const retag = (b, name) => { const n = el(name); n.append(...b.childNodes); b.replaceWith(n); now.set(b, n); return n; };

  // #format-method: the selected items are the innermost list items that the selection touches, in document order.
  const itemsOf = (f, range) => {
    const all = [...f.editor.querySelectorAll('li')].filter((li) => range.intersectsNode(li) || li.contains(startNode(range)));
    return all.filter((li) => !all.some((x) => x !== li && li.contains(x)));
  };
  const outdent = (li) => {
    const list = li.parentElement, rest = [];
    for (let x = li.nextElementSibling; x; x = x.nextElementSibling) rest.push(x);
    if (rest.length) li.appendChild(el(list.localName)).append(...rest);
    list.parentElement.after(li);
    if (!list.children.length) list.remove();
  };
  // Splits an item's list around it, so that the item is alone in its own. The items after it keep their numbers.
  function alone(li) {
    const list = li.parentElement, items = [...list.children], i = items.indexOf(li);
    const part = (from, to) => {
      const n = el(list.localName);
      if (n.localName === 'ol') setStart(n, startOf(list) + from);
      n.append(...items.slice(from, to));
      return n;
    };
    if (i + 1 < items.length) list.after(part(i + 1));
    if (i) list.after(part(i, i + 1));
    return li.parentElement;
  }
  // Neighboring lists of one kind are one list (§3.4).
  function joinLists(list) {
    if (list.previousElementSibling?.localName === list.localName) { const before = list.previousElementSibling; before.append(...list.childNodes); list.remove(); list = before; }
    while (list.nextElementSibling?.localName === list.localName) { list.append(...list.nextElementSibling.childNodes); list.nextElementSibling.remove(); }
    return list;
  }
  function formatList(f, name, start, range, paragraph) {
    const items = paragraph ? [] : itemsOf(f, range), blocks = paragraph ? [paragraph] : blocksOf(f, range).filter((b) => /^(p|h[1-6])$/.test(b.localName));
    if (items.length && !blocks.length) {
      if (items.some((li) => li.parentElement.localName !== name)) { // The selected items change kind.
        for (const li of items) if (li.parentElement.localName !== name) { const list = retag(alone(li), name); list.removeAttribute('start'); joinLists(list); }
      } else if (name !== 'ol' || start === undefined || startOf(items[0].parentElement) === start) { // They leave the list.
        for (const li of items) {
          while (li.parentElement.parentElement.localName === 'li') outdent(li);
          const list = alone(li), p = el('p'), kids = [...li.childNodes], at = kids.findIndex((n) => BLOCKS.has(n.localName));
          p.append(...(at < 0 ? kids : kids.slice(0, at)));
          if (!p.firstChild) p.append(el('br'));
          list.replaceWith(p, ...li.childNodes);
          now.set(li, p);
        }
        return;
      }
      if (start !== undefined && name === 'ol') setStart(items[0].parentElement, start);
      return;
    }
    if (!blocks.length) return;
    let list = el(name);
    blocks[0].before(list);
    if (name === 'ol') setStart(list, start ?? 1);
    for (const b of blocks) list.append(retag(b, 'li'));
    joinLists(list);
  }
  // #format-method: a span can't hold blocks, so there is one inline code span in each block, item, or cell.
  function formatInlineCode(f, range) {
    const w = document.createTreeWalker(f.editor, NodeFilter.SHOW_TEXT), runs = new Map();
    while (w.nextNode()) {
      const n = w.currentNode;
      if (!range.intersectsNode(n) || n.parentElement.closest('pre') || pieceOf(f.editor, n, true)) continue;
      const from = n === range.startContainer ? range.startOffset : 0, to = n === range.endContainer ? range.endOffset : n.length;
      const block = n.parentElement.closest(BLOCK_SELECTOR);
      if (from < to && f.editor.contains(block)) runs.set(block, [...(runs.get(block) ?? []), [n, from, to]]);
    }
    const made = [];
    for (const [block, nodes] of runs) {
      const r = new Range(), code = el('code');
      r.setStart(nodes[0][0], nodes[0][1]);
      r.setEnd(nodes.at(-1)[0], nodes.at(-1)[2]);
      code.append(r.extractContents());
      r.insertNode(code);
      for (let span = code.parentElement; span !== block && !(span.textContent.length > code.textContent.length); span = code.parentElement) span.replaceWith(code);
      made.push(code);
    }
    if (made.length) getSelection().setBaseAndExtent(made[0], 0, made.at(-1), made.at(-1).childNodes.length);
  }

  // TODO: arronei: quotes, code, headings, and tables edit the DOM directly, so the browser's undo can't undo them.
  function run(f, type, o, range) {
    const sel = getSelection();
    switch (type) {
      case 'formatBold': exec('bold'); break;
      case 'formatItalic': exec('italic'); break;
      case 'insertOrderedList': case 'insertUnorderedList':
        keep(() => formatList(f, type === 'insertOrderedList' ? 'ol' : 'ul', o.start, range, o.paragraph));
        break;
      case 'insertLink': {
        if (o.href === undefined) { // No href: remove every link the selection touches, keeping the text.
          const hit = [...f.editor.querySelectorAll('a')].filter((a) => range.intersectsNode(a));
          keep(() => hit.forEach((a) => a.replaceWith(...a.childNodes)));
          break;
        }
        const href = String(o.href);
        if (sel.isCollapsed) exec('insertHTML', false, `<a href="${esc(href)}">${esc(href)}</a>`);
        else exec('createLink', false, href);
        break;
      }
      case 'formatHeading': {
        const name = 'h' + o.level, bs = blocksOf(f, range).filter((b) => /^(p|h[1-6])$/.test(b.localName));
        const same = bs.length && bs.every((b) => b.localName === name);
        keep(() => bs.forEach((b) => retag(b, same ? 'p' : name)));
        break;
      }
      case 'formatQuote': {
        const q = ancestor(f, startNode(range), 'blockquote');
        if (q) keep(() => q.replaceWith(...q.childNodes));
        else keep(() => { const bs = blocksOf(f, range), n = el('blockquote'); bs[0].before(n); n.append(...bs); });
        break;
      }
      case 'formatCode': {
        if (o.block) {
          const bs = blocksOf(f, range);
          if (bs[0].localName === 'pre') { const p = el('p'); bs[0].textContent.split('\n').forEach((l, i) => p.append(...(i ? [el('br'), l] : [l]))); bs[0].replaceWith(p); }
          else { const pre = el('pre'); pre.appendChild(el('code')).textContent = bs.map(visibleText).join('\n'); bs[0].before(pre); bs.forEach((b) => b.remove()); }
        } else {
          const c = ancestor(f, startNode(range), 'code');
          if (c && !c.closest('pre')) keep(() => c.replaceWith(...c.childNodes));
          else if (!range.collapsed) formatInlineCode(f, range);
        }
        break;
      }
      case 'formatIndent': case 'formatOutdent': {
        const items = itemsOf(f, range);
        keep(() => {
          for (const li of items) {
            const list = li.parentElement;
            if (type === 'formatIndent') {
              const prev = li.previousElementSibling;
              if (!prev) continue;
              const last = prev.lastElementChild;
              const nested = last && /^(ul|ol)$/.test(last.localName) && !last.nextSibling ? last : prev.appendChild(el(list.localName));
              nested.append(li);
            } else if (list.parentElement.localName === 'li') outdent(li);
          }
        });
        break;
      }
      case 'insertTable': {
        const table = el('table'), cell = (t) => { const c = el(t); c.append(el('br')); return c; };
        const head = table.appendChild(el('thead')).appendChild(el('tr'));
        for (let c = 0; c < o.columns; c++) head.append(cell('th'));
        const body = o.rows > 1 ? table.appendChild(el('tbody')) : null;
        for (let r = 1; r < o.rows; r++) { const tr = body.appendChild(el('tr')); for (let c = 0; c < o.columns; c++) tr.append(cell('td')); }
        const last = blocksOf(f, range).at(-1) ?? f.editor.lastElementChild;
        if (last) last.after(table); else f.editor.append(table);
        if (!table.nextSibling) { const p = el('p'); p.append(el('br')); table.after(p); }
        break;
      }
    }
  }

  // #typing-markdown: After the typed character's own input event, text that the user has just finished typing
  // as Markdown becomes the format, as an editing action of its own: beforeinput, one undo step, input.
  // TODO: arronei: the opening marker has to be in the same text node as the caret, so `**a _b_ c**` isn't seen.
  function typedMarkdown(f, inputType) {
    const sel = getSelection(), allowed = allowedOf(f.ta);
    if (!sel.isCollapsed || !f.editor.contains(sel.anchorNode)) return;
    const node = sel.anchorNode;
    if (ancestor(f, node, 'code, pre, [contenteditable=false]')) return;
    const block = ancestor(f, node, 'p');
    const top = block && (block.parentNode === f.editor || block.parentNode.localName === 'blockquote');
    if (inputType === 'insertParagraph') { // Three backticks and Enter: a code block.
      const prev = block?.previousElementSibling;
      if (!top || !allowed.has('code') || prev?.localName !== 'p' || prev.textContent !== '```' || block.textContent) return;
      apply(f, 'formatCode', null, () => {
        block.remove();
        prev.replaceChildren(el('br'));
        sel.collapse(prev, 0);
        run(f, 'formatCode', { block: true }, sel.getRangeAt(0));
        const code = f.editor.querySelector('pre:not(:has(code:not(:empty)))') ?? prev;
        sel.collapse(code.firstChild ?? code, 0);
      });
      return;
    }
    if (node.nodeType !== 3) return;
    const at = sel.anchorOffset, before = node.data.slice(0, at).replace(/\u00a0/g, ' ');
    let m;
    // Block markers: the marker and a space are all the text of a paragraph so far.
    if (top && / $/.test(before) && !node.previousSibling && node.parentNode === block) {
      const [type, o, token] = (m = /^(#{1,6}) $/.exec(before)) ? ['formatHeading', { level: m[1].length }, 'heading']
        : /^[-*+] $/.test(before) ? ['insertUnorderedList', {}, 'list']
        : (m = /^(\d{1,9})[.)] $/.exec(before)) ? ['insertOrderedList', { start: +m[1] }, 'list']
        : /^> $/.test(before) ? ['formatQuote', {}, 'quote'] : [];
      if (!type || !allowed.has(token)) return;
      apply(f, type, null, () => {
        node.deleteData(0, at);
        if (!block.textContent && !block.querySelector('br')) block.append(el('br'));
        sel.collapse(block, 0);
        run(f, type, { ...o, paragraph: block }, sel.getRangeAt(0));
      });
      return;
    }
    // Inline markers: the closing marker was just typed.
    const found = (m = /(?:^|[^*])(\*\*([^\s*](?:[^*]*[^\s*])?)\*\*)$/.exec(before)) ? ['formatBold', 'bold', 'strong']
      : (m = /(?:^|[^*])(\*([^\s*](?:[^*]*[^\s*])?)\*)$/.exec(before)) ? ['formatItalic', 'italic', 'em']
      : (m = /(?:^|[^\p{L}\p{N}_])(_([^\s_](?:[^_]*[^\s_])?)_)$/u.exec(before)) ? ['formatItalic', 'italic', 'em']
      : (m = /(?:^|[^`])(`([^`]+)`)$/.exec(before)) ? ['formatCode', 'code', 'code']
      : (m = /(\[([^\[\]]+)\]\(([^()\s]+)\))$/.exec(before)) ? ['insertLink', 'link', 'a'] : null;
    if (!found || !allowed.has(found[1])) return;
    const [type, , name] = found, href = name === 'a' ? safeHref(m[3]) : null;
    if (name === 'a' && href == null) return;
    apply(f, type, href, () => {
      const range = new Range();
      range.setStart(node, at - m[1].length);
      range.setEnd(node, at);
      range.deleteContents();
      const span = el(name);
      span.textContent = m[2];
      if (href != null) span.setAttribute('href', href);
      range.insertNode(span);
      // The caret goes after the span. The browser would put the next typed character inside the span, so the
      // beforeinput listener inserts it after the span itself.
      sel.collapse(span.parentNode, [...span.parentNode.childNodes].indexOf(span) + 1);
      f.outside = span;
    });
  }

  function insertData(f, dt, type) {
    const html = dt.getData('text/html'), text = dt.getData('text/plain');
    let h;
    if (html) {
      const source = parse(html);
      // #clipboard: pasted and dropped content loses its images and media, so it can't make the field fetch anything,
      // unless it was cut, copied, or dragged from this same field.
      lost = false;
      if (html !== f.lastPut) for (const media of source.querySelectorAll('img, video, audio')) { media.remove(); lost = true; }
      const m = clean(source, allowedOf(f.ta));
      if (lost) reportLoss(f, type === 'insertFromDrop' ? 'drop' : 'paste');
      h = m.children.length === 1 && m.firstChild.localName === 'p' ? m.firstChild.innerHTML : m.innerHTML;
    } else h = esc(text).replace(/\r?\n/g, '<br>');
    if (h) apply(f, type, text || null, () => { if (!pasteBeside(f, h)) exec('insertHTML', false, h); });
  }
  // #empty-blocks: beside a block, pasted blocks go at that place, and text goes where typed text would.
  function pasteBeside(f, h) {
    const place = leaveGap(f);
    if (!place) return false;
    const sel = getSelection(), [node, offset] = place, holder = inert(), next = node.childNodes[offset] ?? null;
    holder.innerHTML = h;
    const blocks = [...holder.childNodes].filter((n) => BLOCKS.has(n.localName));
    const own = node.localName === 'li' ? blocks.filter((n) => !/^(p|h[1-6])$/.test(n.localName)) : blocks;
    const inline = blocks.length ? blocks.filter((n) => !own.includes(n)).map((n) => n.innerHTML).join('<br>') : h;
    if (inline) {
      sel.collapse(...roomBeside(node, offset));
      exec('insertHTML', false, inline);
    }
    for (const n of own) node.insertBefore(n, next);
    if (own.length) {
      const last = own.at(-1);
      if (last.matches(`${APART}, table`)) sel.collapse(node, [...node.childNodes].indexOf(last) + 1);
      else { sel.selectAllChildren(last); sel.collapseToEnd(); }
      showCaret(f);
    }
    return true;
  }
  // TODO: arronei: maxlength stops typing, but isn't enforced on paste or drop, only reported as a validity error.

  function create(ta) {
    const editor = el('div');
    const f = { ta, editor, mode: modeOf(ta), range: null, applying: false, empty: true, dirty: false, undo: [], redo: [], lastType: null, tabindex: ta.getAttribute('tabindex') };
    fields.set(ta, f);
    byEditor.set(editor, f);
    editor.className = `richtext-editor ${ta.className}`;
    editor.style.cssText = ta.style.cssText;
    // §5 Rendering: sized like the textarea. It scrolls, unless field-sizing: content makes it grow.
    const computed = getComputedStyle(ta);
    editor.style.resize = computed.resize;
    // §5: the content inherits the textarea's font, color, and line height.
    // TODO: arronei: copied once at setup, so later style changes to the textarea don't reach the editor.
    for (const p of ['font', 'color', 'line-height']) editor.style.setProperty(p, computed.getPropertyValue(p));
    editor.classList.toggle('richtext-grow', computed.fieldSizing === 'content');
    editor.setAttribute('role', 'textbox');
    editor.setAttribute('aria-multiline', 'true');
    ta.classList.add('richtext-hidden');
    ta.tabIndex = -1;
    ta.after(editor);

    // The value of a rich text field is its serialization, canonical and sanitized (§3).
    Object.defineProperty(ta, 'value', { configurable: true, get: () => serialize(f), set: (v) => { f.dirty = true; setValue(f, v); } });
    Object.defineProperty(ta, 'textLength', { configurable: true, get: () => visibleText(model(f)).length });
    Object.defineProperty(ta, 'blur', { configurable: true, writable: true, value: () => editor.blur() });
    Object.defineProperty(ta, 'focus', { configurable: true, writable: true, value: (o) => { // Focus keeps the selection.
      const r = f.range;
      editor.focus(o);
      if (r && editor.contains(r.startContainer)) { getSelection().removeAllRanges(); getSelection().addRange(r); showCaret(f); }
    } });
    Object.defineProperty(ta, 'select', { configurable: true, writable: true, value: () => { // Select all of the content.
      editor.focus();
      getSelection().selectAllChildren(editor);
    } });
    // #selection-offsets: the selection members count visible text.
    Object.defineProperties(ta, {
      selectionStart: { configurable: true, get: () => offsets(f)[0], set: (v) => setOffsets(f, v, Math.max(v, offsets(f)[1])) },
      selectionEnd: { configurable: true, get: () => offsets(f)[1], set: (v) => setOffsets(f, offsets(f)[0], v) },
      setSelectionRange: { configurable: true, writable: true, value: (start, end, direction) => setOffsets(f, start >>> 0, end >>> 0, direction) },
      setRangeText: { configurable: true, writable: true, value: (text, ...rest) => setRangeText(f, text, ...rest) },
    });

    // #other-attributes: with dir=auto, dirname's direction comes from the visible text, not the source in the hidden textarea.
    f.onFormData = (e) => {
      const name = ta.dirName;
      if (!name || ta.disabled || ta.dir !== 'auto') return;
      const strong = /[A-Za-z\u00C0-\u02B8\u0370-\u03FF\u0400-\u04FF]|([\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFC])/.exec(visibleText(model(f)));
      e.formData.set(name, strong?.[1] ? 'rtl' : 'ltr');
    };
    ta.form?.addEventListener('formdata', f.onFormData);
    f.onFocus = () => editor.focus();
    f.onReset = () => setTimeout(() => { f.dirty = false; setValue(f, ta.defaultValue); });
    ta.addEventListener('focus', f.onFocus);
    ta.form?.addEventListener('reset', f.onReset);

    editor.addEventListener('keydown', (e) => { // The platform's undo and redo shortcuts.
      if (getSelection().isCollapsed) showMoved(f); // The last key may have moved the caret just now, before selectionchange fires.
      if (/^Arrow/.test(e.key)) {
        f.moved = true;
        const vertical = /Up|Down/.test(e.key), forward = vertical ? e.key === 'ArrowDown' : (e.key === 'ArrowRight') === (getComputedStyle(editor).direction === 'ltr');
        if (!(e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) && stepBeside(f, forward, vertical)) { e.preventDefault(); return; }
      }
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      const type = key === 'z' ? (e.shiftKey ? 'historyRedo' : 'historyUndo') : key === 'y' && !e.shiftKey ? 'historyRedo' : null;
      if (type) { e.preventDefault(); history(f, type); return; }
      const nest = { ']': 'indent', '[': 'outdent' }[e.key]; // #keyboard: the indent and outdent shortcuts.
      if (nest) { e.preventDefault(); ta.format(nest); }
    });
    editor.addEventListener('beforeinput', (e) => {
      if (f.applying) return;
      if (/^history(Undo|Redo)$/.test(e.inputType)) { e.preventDefault(); history(f, e.inputType); return; } // A menu's undo.
      const token = TYPE_TOKEN[e.inputType];
      if (token && !allowedOf(ta).has(token)) return e.preventDefault(); // #restricting-formats: a disallowed format isn't an action.
      // §3.3: like a textarea, stop typing at maxlength, counted in visible text.
      // Newlines typed before the caret at the end of a code block count once text follows them.
      if (/^insert(Text|Paragraph|LineBreak)$/.test(e.inputType) && ta.maxLength >= 0 && getSelection().isCollapsed) {
        const { anchorNode, anchorOffset } = getSelection(), pre = ancestor(f, anchorNode, 'pre');
        const block = ancestor(f, anchorNode, OPEN); // An open block brings the newline next to it.
        const place = caretBeside(f), opens = place ? place[0].localName !== 'li' : block && isOpen(block); // So does a paragraph made beside a block.
        const typed = pre ? newlinesBefore(pre, anchorNode, anchorOffset) : opens && e.inputType !== 'insertParagraph' && lengthOf(editor) ? 1 : 0;
        if (visibleText(model(f)).length + typed + (e.data?.length ?? 1) > ta.maxLength) return e.preventDefault();
      }
      const outside = f.outside;
      f.outside = null;
      const range = getSelection().rangeCount && getSelection().getRangeAt(0);
      const only = onlyCell(f, range);
      f.table = range && !range.collapsed && ancestor(f, range.startContainer, 'table'); // For the input event below.
      if (!ta.dispatchEvent(new InputEvent('beforeinput', { inputType: e.inputType, data: e.data, cancelable: true, bubbles: true, composed: true }))) return e.preventDefault();
      const inserts = /^insert(Text|Paragraph|LineBreak|CompositionText)$/.test(e.inputType);
      const between = [range?.startContainer, range?.endContainer].every((n) => n && gapOf(n)) && !range.collapsed && !f.scripted;
      const place = inserts && (between ? true : caretBeside(f));
      if (place) f.lastType = null; // Its own undo step, so that undo takes the paragraph away.
      record(f, e.inputType);
      if (between && (inserts || /^delete/.test(e.inputType))) { deleteBetween(f); if (!inserts) openGap(f); }
      if ((between && !inserts && /^delete/.test(e.inputType)) || (/^delete.*(Backward|Forward)$/.test(e.inputType) && deleteBeside(f, /Forward$/.test(e.inputType)))
        || (e.inputType === 'deleteContentBackward' && range?.collapsed && joinItem(f))) {
        e.preventDefault();
        editor.dispatchEvent(new InputEvent('input', { inputType: e.inputType, bubbles: false }));
        return;
      }
      const at = leaveGap(f);
      if (place && at) {
        getSelection().collapse(...roomBeside(...at));
        if (e.inputType === 'insertParagraph') { // The open block is what Enter makes.
          e.preventDefault();
          editor.dispatchEvent(new InputEvent('input', { inputType: e.inputType, bubbles: false }));
          return;
        }
      }
      if (only && /^delete/.test(e.inputType) && emptyOnlyCell(f, e.inputType)) return e.preventDefault();
      // Typing over a whole link, inline code, or table is deleting it and then typing. A browser would type in it.
      if (range && !range.collapsed && e.inputType === 'insertText' && ((only && !inCell(only, range)) || [...editor.querySelectorAll('a, :not(pre) > code, table')].some((x) => {
        if (only && x.contains(only)) return false;
        const text = (n) => offsetOf(editor, x, n);
        return offsetOf(editor, range.startContainer, range.startOffset) <= text(0) && offsetOf(editor, range.endContainer, range.endOffset) >= text(x.childNodes.length);
      }))) {
        f.applying = true;
        try { deleteSelection(f); plainAfterTable(f); } finally { f.applying = false; }
      }
      // Text typed right after a span that typed Markdown just made goes after the span, not in it.
      const sel = getSelection();
      if (outside?.isConnected && e.inputType === 'insertText' && e.data && sel.isCollapsed
        && sel.anchorNode === outside.parentNode && sel.anchorNode.childNodes[sel.anchorOffset - 1] === outside) {
        e.preventDefault();
        const next = outside.nextSibling, data = e.data === ' ' && !(next?.nodeType === 3 && next.data) ? '\u00a0' : e.data;
        if (next?.nodeType === 3) { next.insertData(0, data); sel.collapse(next, data.length); }
        else { const t = document.createTextNode(data); outside.after(t); sel.collapse(t, data.length); }
        f.dirty = true;
        sync(f);
        ta.dispatchEvent(new InputEvent('input', { inputType: e.inputType, data: e.data, bubbles: true, composed: true }));
        typedMarkdown(f, e.inputType);
      }
    });
    editor.addEventListener('input', (e) => {
      if (f.applying) return;
      gapFilled(f);
      f.applying = true;
      try { plainAfterTable(f); } finally { f.applying = false; }
      f.dirty = true;
      sync(f);
      ta.dispatchEvent(new InputEvent('input', { inputType: e.inputType, data: e.data, bubbles: true, composed: true }));
      if (!f.scripted && (e.inputType === 'insertText' || e.inputType === 'insertParagraph')) typedMarkdown(f, e.inputType);
    });
    // #links: a click in the editor is a click at the textarea. If it isn't canceled, it may open the link it is on.
    let pressed = null, from = null; // `from` is where a press on a link in a readonly field was.
    const pointOf = (e) => { const p = document.caretPositionFromPoint?.(e.clientX, e.clientY); return p && editor.contains(p.offsetNode) ? [p.offsetNode, p.offset] : null; };
    editor.addEventListener('mousedown', (e) => { pressed = e; from = ta.readOnly && !ta.matches(':disabled') && e.target.closest('a') ? pointOf(e) : null; });
    // Where the content isn't editable, a browser drags a link instead of selecting its text, so that is done here.
    editor.addEventListener('dragstart', (e) => { if (from && getSelection().isCollapsed) e.preventDefault(); });
    editor.addEventListener('mousemove', (e) => {
      const to = from && e.buttons & 1 ? pointOf(e) : null;
      if (to) getSelection().setBaseAndExtent(...from, ...to);
    });
    editor.addEventListener('focusin', (e) => { if (e.target.localName === 'a') editor.focus({ preventScroll: true }); });
    editor.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (editor.isContentEditable && e.target.closest('summary')) e.preventDefault(); // #editing-locked: it doesn't toggle there.
      if (link) e.preventDefault(); // The browser would follow it in this tab where the content isn't editable.
      e.stopPropagation();
      if (ta.matches(':disabled')) return;
      if (!ta.dispatchEvent(new PointerEvent('click', e))) { e.preventDefault(); return; }
      const piece = editor.isContentEditable && e.target.closest(APART) && (pieceOf(editor, e.target, true) ?? e.target.closest('hr'));
      if (piece && getSelection().isCollapsed) { // #editing-locked: a rule or a locked block is selected as a block.
        dropGaps(f);
        const r = document.createRange();
        r.selectNode(piece);
        getSelection().removeAllRanges();
        getSelection().addRange(r);
        showCaret(f);
      }
      if (!link || !e.isTrusted || !e.detail) return; // A script, or a key.
      const key = navigator.platform.startsWith('Mac') ? e.metaKey : e.ctrlKey;
      const dragged = pressed && Math.hypot(e.clientX - pressed.clientX, e.clientY - pressed.clientY) > 3 && !getSelection().isCollapsed;
      if (ta.readOnly ? !dragged : key) openLink(link);
    });
    // The browser would open a link in content that isn't editable for the middle button. Only a readonly field opens links that way.
    editor.addEventListener('auxclick', (e) => { if (e.target.closest('a') && (!ta.readOnly || ta.matches(':disabled'))) e.preventDefault(); });
    // #clipboard: copy, cut, and drag out put sanitized HTML on the clipboard, and as plain text the visible text, or the
    // Markdown in a Markdown field.
    const putSelection = (data) => {
      const sel = getSelection();
      if (!sel.rangeCount || sel.isCollapsed || !editor.contains(sel.anchorNode)) return false;
      const holder = el('div');
      holder.append(sel.getRangeAt(0).cloneContents());
      const m = clean(holder, allowedOf(ta));
      data.setData('text/html', m.innerHTML);
      f.lastPut = m.innerHTML;
      data.setData('text/plain', f.mode === 'markdown' ? toMarkdown(m) : visibleText(m)); // Markdown keeps its markers.
      return true;
    };
    editor.addEventListener('copy', (e) => { if (putSelection(e.clipboardData)) e.preventDefault(); });
    editor.addEventListener('cut', (e) => {
      if (!putSelection(e.clipboardData)) return;
      e.preventDefault();
      if (editor.isContentEditable) apply(f, 'deleteByCut', null, () => deleteSelection(f));
    });
    editor.addEventListener('dragstart', (e) => putSelection(e.dataTransfer));
    editor.addEventListener('paste', (e) => { e.preventDefault(); insertData(f, e.clipboardData, 'insertFromPaste'); });
    editor.addEventListener('drop', (e) => {
      e.preventDefault();
      let r = document.caretRangeFromPoint?.(e.clientX, e.clientY);
      if (!r) {
        const p = document.caretPositionFromPoint?.(e.clientX, e.clientY);
        if (p) { r = new Range(); r.setStart(p.offsetNode, p.offset); r.collapse(true); }
      }
      if (r) { getSelection().removeAllRanges(); getSelection().addRange(r); }
      insertData(f, e.dataTransfer, 'insertFromDrop');
    });
    editor.addEventListener('focus', () => { f.valueAtFocus = serialize(f); });
    editor.addEventListener('blur', () => { // Like a textarea, fire change when focus leaves after an edit.
      if (f.valueAtFocus !== undefined && serialize(f) !== f.valueAtFocus) ta.dispatchEvent(new Event('change', { bubbles: true }));
    });

    refresh(f);
    setValue(f, nativeValue.get.call(ta));
  }

  // §3.5: removing richtext leaves a plain text field holding the serialized source.
  function destroy(f) {
    const { ta } = f;
    delete ta.value;
    delete ta.textLength;
    delete ta.select;
    delete ta.focus;
    delete ta.blur;
    for (const name of ['selectionStart', 'selectionEnd', 'setSelectionRange', 'setRangeText']) delete ta[name];
    ta.removeEventListener('focus', f.onFocus);
    ta.form?.removeEventListener('reset', f.onReset);
    ta.form?.removeEventListener('formdata', f.onFormData);
    ta.classList.remove('richtext-hidden');
    ta.setCustomValidity('');
    f.tabindex === null ? ta.removeAttribute('tabindex') : ta.setAttribute('tabindex', f.tabindex);
    f.editor.remove();
    fields.delete(ta);
  }

  const lists = new WeakMap(); // textarea to the span whose classList stands in for a DOMTokenList

  function upgrade(ta, attribute) {
    const mode = modeOf(ta), f = fields.get(ta);
    if (mode && !f) create(ta);
    else if (!mode && f) destroy(f);
    else if (f) {
      f.mode = mode; // html to markdown converts, because the editor's DOM is the model.
      refresh(f);
      if (attribute === 'richtext-allow') { // Sanitize again against the new list.
        lost = false;
        render(f, model(f));
        if (lost) reportLoss(f, 'allow');
      }
      clearHistory(f);
      sync(f);
    }
    // Copy the attribute to the list, unless the list has a change that hasn't reached the attribute yet.
    const list = lists.get(ta), value = ta.getAttribute('richtext-allow') ?? '';
    if (list && list.span.className === list.seen && list.span.className !== value) list.span.className = list.seen = value;
  }

  const scan = (node) => {
    if (node.nodeType !== 1) return;
    for (const ta of node.localName === 'textarea' ? [node] : node.querySelectorAll('textarea')) {
      const f = fields.get(ta);
      if (f) ta.after(f.editor);
      else if (modeOf(ta)) create(ta);
    }
  };

  const observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'attributes') { if (r.target.localName === 'textarea') upgrade(r.target, r.attributeName); continue; }
      // A textarea's child text is its default value. Until the user or a script sets a value, a change to it
      // changes the value, as it does natively. This also covers a parser that is still reading the textarea.
      const owner = r.target.nodeType === 1 ? r.target : r.target.parentNode;
      const owned = owner?.localName === 'textarea' && fields.get(owner);
      if (owned) { if (!owned.dirty) setValue(owned, owner.defaultValue); continue; }
      for (const n of r.removedNodes) for (const ta of n.nodeType === 1 ? (n.localName === 'textarea' ? [n] : n.querySelectorAll('textarea')) : []) fields.get(ta)?.editor.remove();
      r.addedNodes.forEach(scan);
    }
  });
  scan(document.documentElement);
  observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true,
    attributeFilter: ['richtext', 'richtext-allow', 'disabled', 'readonly', 'required', 'placeholder', 'rows', 'maxlength', 'minlength',
      'spellcheck', 'autocorrect', 'autocapitalize'] });

  // ---- The IDL members (#the-idl-attributes, #format-method) ----------------------------------------------------------------------------
  // Where the selection starts. In a locked piece, that is where the outermost piece sits.
  const formatNode = (f) => {
    const range = savedRange(f), gap = range?.collapsed && gapOf(range.startContainer);
    const [parent, offset] = gap ? placeOf(gap) : range ? [range.startContainer, range.startOffset] : [];
    if (range?.collapsed && parent.localName === 'li' && besideAt(f.editor, parent, offset)) { // #empty-blocks: as at the place where text goes.
      let [e, i] = textPlace(parent, offset);
      while (e.nodeType === 1 && e.childNodes[i - 1]) { e = e.childNodes[i - 1]; i = e.childNodes.length; }
      return e;
    }
    const n = range && startNode(range);
    return n && (pieceOf(f.editor, n, true)?.parentNode ?? n);
  };
  const formatNames = [['strong, b', 'bold'], ['em, i', 'italic'], ['a', 'link'], ['h1, h2, h3, h4, h5, h6', 'heading'],
    ['ol, ul', 'list'], ['blockquote', 'quote'], ['code', 'code'], ['table', 'table']];
  Object.defineProperties(HTMLTextAreaElement.prototype, {
    richText: {
      configurable: true, enumerable: true,
      get() { return modeOf(this); },
      set(value) { this.setAttribute('richtext', value); },
    },
    richTextAllow: {
      configurable: true, enumerable: true,
      get() {
        let list = lists.get(this);
        if (!list) {
          const span = el('span');
          lists.set(this, list = { span, seen: span.className = this.getAttribute('richtext-allow') ?? '' });
          new MutationObserver(() => { // The list changed: copy it to the attribute.
            list.seen = span.className;
            if (this.getAttribute('richtext-allow') !== span.className) this.setAttribute('richtext-allow', span.className);
          }).observe(span, { attributes: true, attributeFilter: ['class'] });
        }
        return list.span.classList;
      },
    },
    format: {
      configurable: true, writable: true, enumerable: true,
      value(name, options = {}) {
        const f = fields.get(this);
        if (!f || this.matches(':disabled') || this.readOnly) return false; // #format-method: only a mutable field.
        const nest = name === 'indent' || name === 'outdent'; // #format-method: they nest list items, so they need list.
        if (!(nest || FORMATS.includes(name)) || !allowedOf(this).has(nest ? 'list' : name)) return false;
        const { href, level, rows, columns, block, ordered, start } = options;
        if (name === 'list' && start > 999999999) throw new TypeError('start is at most 999,999,999');
        if (name === 'heading' && !(level >= 1 && level <= 6)) throw new TypeError('heading needs a level from 1 to 6');
        if (name === 'table' && !(rows >= 1 && rows <= 200 && columns >= 1 && columns <= 200)) throw new TypeError('table needs rows and columns, each from 1 to 200');
        // The beforeinput and input events still carry the Input Events type.
        const type = nest ? (name === 'indent' ? 'formatIndent' : 'formatOutdent')
          : name === 'list' ? (ordered ? 'insertOrderedList' : 'insertUnorderedList')
          : Object.keys(TYPE_TOKEN).find((t) => TYPE_TOKEN[t] === name);
        return apply(f, type, name === 'link' && href !== undefined ? String(href) : null, (range) => run(f, type, { href, level, rows, columns, block, start: start === undefined ? undefined : start >>> 0 }, range));
      },
    },
    formats: {
      configurable: true, enumerable: true,
      get() {
        const f = fields.get(this), n = f && formatNode(f);
        if (!n) return Object.freeze([]);
        const allowed = allowedOf(this), sel = getSelection();
        // With a caret, bold and italic are what the text typed next would have, which format() can have changed.
        const typed = sel.isCollapsed && !gapOf(sel.anchorNode) && nativeActive.get.call(document) === f.editor && !f.outside;
        return Object.freeze(formatNames.filter(([selector, name]) => allowed.has(name)
          && (typed && /^(bold|italic)$/.test(name) && !/^h/.test(ancestor(f, n, 'h1, h2, h3, h4, h5, h6, th')?.localName ?? '') ? document.queryCommandState(name) : ancestor(f, n, selector)))
          .map(([, name]) => name));
      },
    },
    lossy: { // §3.5: whether the last whole value lost content when it was sanitized.
      configurable: true, enumerable: true,
      get() { return fields.get(this)?.lossy ?? false; },
    },
    valueText: { // #selection-offsets: the visible text, which the offsets count; a plain textarea's value.
      configurable: true, enumerable: true,
      get() { const f = fields.get(this); return f ? visibleText(model(f)) : this.value; },
    },
    formatOptions: { // #format-method: the details of a format at the selection, in the shape format() takes.
      configurable: true, writable: true, enumerable: true,
      value(name) {
        if (!this.formats.includes(name)) return null;
        const f = fields.get(this), e = ancestor(f, formatNode(f), formatNames.find(([, x]) => x === name)[0]);
        switch (name) {
          case 'link': return { href: e.getAttribute('href') };
          case 'heading': return { level: +e.localName[1] };
          case 'list': return e.localName === 'ol' ? { ordered: true, start: startOf(e) } : { ordered: false };
          case 'code': return { block: !!e.closest('pre') };
          default: return {};
        }
      },
    },
  });
})();
