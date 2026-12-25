// Polyfill for the linenumbers, linestart, and marklines attributes, the ::line-number and ::marked-line
// pseudo-elements, and links to lines such as #example:L12. See ../spec/index.bs.
//
// The numbers are generated content in the element's ::before box, floated to the inline-start side, so they are not
// text: they aren't selected, copied, or found. The marks are background layers on the element, placed by measuring
// each marked line. The only change to the document is a data-ln-id attribute on each numbered or marked element.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if (typeof document === 'undefined' || 'lineNumbers' in HTMLElement.prototype) return;

  const CONTAINERS = 'pre, code';
  const isContainer = (element) => element.localName === 'pre' || element.localName === 'code';

  // ---- Lines (spec: Lines). ----

  // The element's source lines, each as the boundary points of its text: { start: [node, offset], end: [node, offset] }.
  function sourceLines(element) {
    const lines = [];
    let line = null;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: (node) => (node.nodeType === Node.TEXT_NODE || node.localName === 'br'
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP),
    });
    const open = (node, offset) => (line ??= { start: [node, offset], end: [node, offset] });
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.data;
        for (let from = 0; ;) {
          const at = text.indexOf('\n', from);
          if (at === -1) {
            if (from < text.length) open(node, from).end = [node, text.length];
            break;
          }
          open(node, from).end = [node, at];
          lines.push(line);
          line = null;
          from = at + 1;
        }
      } else {
        const index = [...node.parentNode.childNodes].indexOf(node);
        open(node.parentNode, index).end = [node.parentNode, index];
        lines.push(line);
        line = null;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  // The rules for parsing integers, or null.
  function parseInteger(value) {
    const match = /^[ \t\n\f\r]*([+-]?\d+)/.exec(value ?? '');
    return match ? Number(match[1]) : null;
  }
  const firstLineNumber = (element) => parseInteger(element.getAttribute('linestart')) ?? 1;

  // ---- The marklines attribute (spec: The marklines attribute). ----

  const KIND = /^[A-Za-z][A-Za-z0-9_-]*$/;

  // The attribute's groups: [{ kind: string or null, ranges: [[first, last], …] }, …].
  function parseMarkLines(value) {
    const groups = [];
    if (value == null) return groups;
    for (let group of value.split(';')) {
      let kind = null;
      const colon = group.indexOf(':');
      if (colon !== -1) {
        kind = group.slice(0, colon).replace(/^[ \t\n\f\r]+|[ \t\n\f\r]+$/g, '');
        if (!KIND.test(kind)) continue;
        group = group.slice(colon + 1);
      }
      const ranges = [];
      for (const token of group.split(/[ \t\n\f\r]+/)) {
        let match;
        if (/^-?\d+$/.test(token)) ranges.push([Number(token), Number(token)]);
        else if ((match = /^(\d+)-(\d+)$/.exec(token))) ranges.push([Number(match[1]), Number(match[2])]);
      }
      groups.push({ kind, ranges });
    }
    return groups;
  }

  // ---- Links to lines (spec: Links to lines). ----

  let lineTarget = null; // { element, first, last }

  function parseLineFragment(fragment) {
    const position = fragment.lastIndexOf(':L');
    if (position < 1) return null;
    const match = /^(\d+)(?:-L(\d+))?$/.exec(fragment.slice(position + 2));
    if (!match) return null;
    const first = Number(match[1]);
    const last = Number(match[2] ?? match[1]);
    if (last < first) return null;
    const id = fragment.slice(0, position);
    const element = document.getElementById(id) ?? document.querySelector(`a[name="${CSS.escape(id)}"]`);
    return element && isContainer(element) ? { element, first, last } : null;
  }

  function readFragment() {
    lineTarget = null;
    let fragment = location.hash.slice(1).split(':~:')[0];
    if (!fragment || document.getElementById(fragment)) return;
    try {
      fragment = decodeURIComponent(fragment);
    } catch {
      return;
    }
    if (document.getElementById(fragment)) return;
    lineTarget = parseLineFragment(fragment);
  }

  // The marks of the line with this number: null, or the line's kinds, in order.
  function findMarks(element, groups, number) {
    let marked = false;
    const kinds = [];
    for (const { kind, ranges } of groups) {
      if (!ranges.some(([first, last]) => first <= number && number <= last)) continue;
      marked = true;
      if (kind !== null && !kinds.includes(kind)) kinds.push(kind);
    }
    if (lineTarget?.element === element && lineTarget.first <= number && number <= lineTarget.last) {
      marked = true;
      if (!kinds.includes('target')) kinds.push('target');
    }
    return marked ? kinds : null;
  }

  // ---- Rendering (spec: Rendering). ----

  // TODO: arronei: the gutter scrolls sideways with the text. The spec keeps it in place, which needs a background
  // on the gutter that would hide the marks behind it.
  // TODO: arronei: the polyfill's sheet is adopted by the document only, so elements in shadow trees aren't drawn.
  const sheet = new CSSStyleSheet();
  const BASE = `@layer {
  :where(code):where([linenumbers], [marklines]) { display: block; white-space: pre; }
  :where(:is(pre, code)[linenumbers], [data-ln-id])::before {
    float: inline-start; white-space: pre; text-align: end;
    color: color-mix(in srgb, currentcolor 70%, transparent); font-variant-numeric: tabular-nums; padding-inline-end: 1ch;
    -webkit-user-select: none; user-select: none; pointer-events: none;
    text-decoration: none; font-weight: normal; font-style: normal;
  }
  ::highlight(ln-mark) { background-color: color-mix(in srgb, Highlight 25%, transparent); }
  ::highlight(ln-mark-added) { background-color: color-mix(in srgb, green 20%, transparent); }
  ::highlight(ln-mark-removed) { background-color: color-mix(in srgb, red 15%, transparent); }
  ::highlight(ln-mark-target) { background-color: color-mix(in srgb, Mark 25%, transparent); }
}
`;
  let sheetText = '';
  sheet.replaceSync(BASE);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

  const ids = new WeakMap();
  let nextId = 1;
  const hosts = new Set();
  const resizes = new ResizeObserver(() => schedule());

  const shows = (element) => element.hasAttribute('linenumbers') &&
    !element.parentElement?.closest(':is(pre, code)[linenumbers]');

  // Where each source line is drawn: its top and bottom, from the top of the element's padding box, and how many
  // line boxes it has.
  function measure(element, lines) {
    const style = getComputedStyle(element);
    const box = element.getBoundingClientRect();
    const origin = box.top + element.clientTop - element.scrollTop;
    const range = document.createRange();
    const rows = lines.map((line) => {
      range.setStart(...line.start);
      range.setEnd(...line.end);
      const centers = [];
      let size = 0;
      for (const rect of range.getClientRects()) {
        if (!rect.height) continue;
        const center = (rect.top + rect.bottom) / 2 - origin;
        size = Math.max(size, rect.height);
        // Pieces of one line box share a center, give or take a font change.
        if (!centers.length || center - centers[centers.length - 1] > rect.height / 2) centers.push(center);
      }
      return { centers, size };
    });
    // The height of a line box: the computed line-height, or with "normal", what the text shows.
    let height = parseFloat(style.lineHeight);
    if (!(height > 0)) {
      const wrapped = rows.find((row) => row.centers.length > 1);
      const pair = rows.findIndex((row, index) => row.centers.length && rows[index + 1]?.centers.length);
      if (wrapped) height = wrapped.centers[1] - wrapped.centers[0];
      else if (pair !== -1) height = rows[pair + 1].centers[0] - rows[pair].centers.at(-1);
      else height = rows.find((row) => row.size)?.size ?? parseFloat(style.fontSize) * 1.2;
    }
    const placed = rows.map((row) => (row.centers.length
      ? { top: row.centers[0] - height / 2, bottom: row.centers.at(-1) + height / 2, boxes: row.centers.length }
      : null));
    // An empty line has no boxes to measure: it sits under the line before it, or above the line after it.
    for (let index = 0; index < placed.length; index++) {
      if (!placed[index] && placed[index - 1]) {
        placed[index] = { top: placed[index - 1].bottom, bottom: placed[index - 1].bottom + height, boxes: 1 };
      }
    }
    for (let index = placed.length - 1; index >= 0; index--) {
      if (placed[index]) continue;
      const below = placed[index + 1];
      const bottom = below ? below.top : parseFloat(style.paddingTop) + height * (index + 1);
      placed[index] = { top: bottom - height, bottom, boxes: 1 };
    }
    return placed;
  }

  const cssString = (text) => `"${text.replace(/["\\]/g, '\\$&').replace(/\n/g, '\\a ')}"`;

  // The color a rule gives a mark, or null if no rule gives it one.
  function markColor(element, name) {
    const color = getComputedStyle(element, `::highlight(${name})`).backgroundColor;
    return !color || color === 'rgba(0, 0, 0, 0)' || color === 'transparent' ? null : color;
  }

  // The CSS rules that draw one element's numbers and marks, given how many line boxes each line had last time.
  function draw(element, boxes) {
    const id = ids.get(element);
    const lines = sourceLines(element);
    const start = firstLineNumber(element);
    const groups = parseMarkLines(element.getAttribute('marklines'));
    const marks = lines.map((_, index) => findMarks(element, groups, start + index));
    const gutter = shows(element) && lines.length > 0;
    const block = getComputedStyle(element).display !== 'inline';
    const anyMark = block && marks.some(Boolean);
    let css = '';
    if (gutter) {
      const numbers = lines.map((_, index) => String(start + index) + '\n'.repeat((boxes?.[index] ?? 1) - 1));
      css += `[data-ln-id="${id}"]::before { content: ${cssString(numbers.join('\n'))}; }\n`;
    }
    return { css, lines, marks, anyMark, id };
  }

  function markRules(element, { lines, marks, id }, placed) {
    // TODO: arronei: a mark is a background layer, so of a ::marked-line rule only its background color is drawn, a
    // rule with a kind always wins over one without, and the element's own background image is replaced.
    const plain = markColor(element, 'ln-mark');
    const layers = [];
    let run = null;
    marks.forEach((kinds, index) => {
      if (!kinds) return void (run = null);
      let color = plain;
      for (const kind of kinds) color = markColor(element, `ln-mark-${CSS.escape(kind)}`) ?? color;
      const { top, bottom } = placed[index];
      if (run && run.color === color && Math.abs(run.bottom - top) < 0.5) {
        run.bottom = bottom;
      } else {
        run = { color, top, bottom };
        layers.push(run);
      }
    });
    const drawn = layers.filter((layer) => layer.color);
    if (!drawn.length) return '';
    // The text's boxes are measured, not the line boxes, and their centers can be half a pixel off: marks sit on
    // whole pixels.
    const px = (value) => `${Math.round(value)}px`;
    return `[data-ln-id="${id}"] {
  background-image: ${drawn.map(({ color }) => `linear-gradient(${color}, ${color})`).join(', ')} !important;
  background-position: ${drawn.map(({ top }) => `0 ${px(top)}`).join(', ')} !important;
  background-size: ${drawn.map(({ top, bottom }) => `100% ${px(Math.round(bottom) - Math.round(top))}`).join(', ')} !important;
  background-repeat: no-repeat !important;
  background-attachment: local !important;
}\n`;
  }

  function setSheet(text) {
    if (text === sheetText) return;
    sheetText = text;
    sheet.replaceSync(BASE + text);
  }

  function refresh() {
    scheduled = false;
    const found = new Set(document.querySelectorAll(':is(pre, code):is([linenumbers], [marklines])'));
    if (lineTarget?.element.isConnected) found.add(lineTarget.element);
    for (const element of hosts) {
      if (found.has(element)) continue;
      hosts.delete(element);
      resizes.unobserve(element);
      element.removeAttribute('data-ln-id');
    }
    for (const element of found) {
      if (hosts.has(element)) continue;
      hosts.add(element);
      if (!ids.has(element)) ids.set(element, nextId++);
      resizes.observe(element);
    }
    for (const element of hosts) {
      const id = String(ids.get(element));
      if (element.getAttribute('data-ln-id') !== id) element.setAttribute('data-ln-id', id);
    }
    // A wrapped line's number is followed by an empty row for each further line box, and adding rows to the gutter
    // can change the wrapping, so the gutter is laid out and measured again until it stops changing.
    const boxes = new Map();
    for (let pass = 0; pass < 4; pass++) {
      const drawn = [...hosts].map((element) => [element, draw(element, boxes.get(element))]);
      setSheet(drawn.map(([, { css }]) => css).join(''));
      let changed = false;
      let rules = '';
      for (const [element, drawing] of drawn) {
        if (!drawing.lines.length) continue;
        const wraps = getComputedStyle(element).textWrapMode !== 'nowrap';
        if (!drawing.anyMark && !(drawing.css && wraps)) continue;
        const placed = measure(element, drawing.lines);
        const counts = placed.map((line) => line.boxes);
        if (drawing.css && counts.join() !== (boxes.get(element) ?? counts.map(() => 1)).join()) changed = true;
        boxes.set(element, counts);
        if (drawing.anyMark) rules += markRules(element, drawing, placed);
      }
      if (!changed || pass === 3) {
        setSheet(drawn.map(([, { css }]) => css).join('') + rules);
        break;
      }
    }
  }

  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(refresh);
  }

  // Scrolls the first target line to the top of the viewport, and into view in the element's own scroll box.
  function scrollToTarget() {
    if (!lineTarget) return;
    const { element, first } = lineTarget;
    const lines = sourceLines(element);
    const index = first - firstLineNumber(element);
    element.scrollIntoView();
    if (index < 0 || index >= lines.length) return;
    let { top } = measure(element, lines)[index];
    if (element.scrollHeight > element.clientHeight && getComputedStyle(element).overflowY !== 'visible') {
      element.scrollTop = top - parseFloat(getComputedStyle(element).paddingTop);
    }
    top = measure(element, lines)[index].top;
    const box = element.getBoundingClientRect();
    window.scrollBy(0, box.top + element.clientTop - element.scrollTop + top);
  }

  // ---- ::line-number and ::marked-line in style sheets, CSS.supports(), and getComputedStyle(). ----

  const MARKED = /::marked-line(?:\(\s*((?:-?[a-zA-Z_]|\\.)(?:[\w-]|\\.)*)\s*\))?(?![\w(-])/g;
  const NUMBER = /::line-number(?![\w(-])/g;
  const toNative = (text) => String(text)
    .replace(NUMBER, '::before')
    .replace(MARKED, (_, kind) => `::highlight(ln-mark${kind ? `-${kind}` : ''})`);

  // TODO: arronei: only <style> elements are rewritten. Linked style sheets, adopted style sheets, and insertRule()
  // drop ::line-number and ::marked-line rules, because the browser's parser doesn't know them.
  function rewriteStyle(style) {
    const css = style.textContent;
    // A highlight pseudo-element takes background-color and not the background shorthand.
    const rewritten = css.replace(/([^{}]*::marked-line[^{}]*)\{([^{}]*)\}/g, (_, selector, block) =>
      `${toNative(selector)}{${block.replace(/(^|[;\s])background\s*:/g, '$1background-color:')}}`)
      .replace(NUMBER, '::before');
    if (rewritten !== css) style.textContent = rewritten;
  }

  const supports = CSS.supports;
  CSS.supports = function (...args) {
    return supports.apply(CSS, args.map(toNative));
  };
  const nativeGetComputedStyle = window.getComputedStyle;
  window.getComputedStyle = function (element, pseudo, ...rest) {
    return nativeGetComputedStyle.call(window, element, pseudo == null ? pseudo : toNative(pseudo), ...rest);
  };
  const getComputedStyle = nativeGetComputedStyle.bind(window);

  // ---- IDL (spec: The IDL attributes). ----

  Object.defineProperties(HTMLElement.prototype, {
    lineNumbers: {
      get() {
        return this.hasAttribute('linenumbers');
      },
      set(value) {
        this.toggleAttribute('linenumbers', Boolean(value));
      },
      enumerable: true,
      configurable: true,
    },
    lineStart: {
      get() {
        const value = parseInteger(this.getAttribute('linestart'));
        return value === null || value < -2147483648 || value > 2147483647 ? 1 : value;
      },
      set(value) {
        this.setAttribute('linestart', String(value | 0));
      },
      enumerable: true,
      configurable: true,
    },
    markLines: {
      get() {
        return this.getAttribute('marklines') ?? '';
      },
      set(value) {
        this.setAttribute('marklines', value);
      },
      enumerable: true,
      configurable: true,
    },
  });

  // ---- Keeping the numbers and marks up to date. ----

  new MutationObserver((records) => {
    for (const record of records) {
      const target = record.target.nodeType === Node.ELEMENT_NODE ? record.target : record.target.parentElement;
      if (target?.localName === 'style') rewriteStyle(target);
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (node.localName === 'style') rewriteStyle(node);
        for (const style of node.querySelectorAll('style')) rewriteStyle(style);
      }
    }
    schedule();
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true });

  function followFragment() {
    readFragment();
    refresh();
    scrollToTarget();
  }
  window.addEventListener('hashchange', followFragment);
  document.fonts?.ready.then(schedule);
  window.addEventListener('load', schedule);

  for (const style of document.querySelectorAll('style')) rewriteStyle(style);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', followFragment);
  } else {
    followFragment();
  }
  schedule();
})();
