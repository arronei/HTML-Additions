/**
 * Polyfill for the HTML `scrollsync`, `scrollsyncmode`, and `scrollsyncaxis` attributes, and for `name` on the panes
 * of a scroll sync group, as defined in ../spec/index.bs ("The Scrollsync Attribute").
 *
 * Load it once, anywhere in the page:  <script src="scrollsync-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't do what a browser engine can, the code approximates; those spots are
 * marked `TODO: arronei:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('scrollSync' in HTMLElement.prototype) return; // Native support.

  // §2.3 and §2.4: enumerated attributes, read from the wrapper. A regex without the u flag matches ASCII
  // case-insensitively.
  const modeState = (el) => /^(offset|proportional)$/i.exec(el.getAttribute('scrollsyncmode') ?? '')?.[1].toLowerCase() ?? 'offset';
  const axisState = (el) => /^(both|block|inline)$/i.exec(el.getAttribute('scrollsyncaxis') ?? '')?.[1].toLowerCase() ?? 'both';

  // §2.6 The IDL attributes. scrollSyncMode and scrollSyncAxis are limited to only known values.
  for (const [name, attribute, get] of [
    ['scrollSync', 'scrollsync', (el) => el.getAttribute('scrollsync') ?? ''],
    ['scrollSyncMode', 'scrollsyncmode', modeState],
    ['scrollSyncAxis', 'scrollsyncaxis', axisState],
  ]) {
    Object.defineProperty(HTMLElement.prototype, name, {
      configurable: true,
      enumerable: true,
      get() { return get(this); },
      set(value) { this.setAttribute(attribute, value); },
    });
  }

  // §2.1 and §2.2: a pane's wrapper is its nearest inclusive ancestor whose scrollsync is the pane's name.
  const isWrapper = (el) => el instanceof HTMLElement && !!el.getAttribute('scrollsync');

  function scrollSyncWrapperOf(pane) {
    if (!(pane instanceof HTMLElement)) return null;
    const name = pane.getAttribute('name');
    if (!name) return null;
    for (let el = pane; el; el = el.parentElement) {
      if (isWrapper(el) && el.getAttribute('scrollsync') === name) return el;
    }
    return null;
  }

  function scrollSyncGroup(wrapper) {
    const selector = `[name="${CSS.escape(wrapper.getAttribute('scrollsync'))}"]`;
    return [...(wrapper.matches(selector) ? [wrapper] : []), ...wrapper.querySelectorAll(selector)]
      .filter((el) => scrollSyncWrapperOf(el) === wrapper);
  }

  // §2.3 Synced axes: the wrapper's, for the whole group.
  const syncs = (wrapper, axis) => axisState(wrapper) === 'both' || axisState(wrapper) === axis;

  // §2.5 Panes in other documents: a same-origin iframe's page. contentDocument is null across origins.
  const framedDocument = (el) => {
    if (!(el instanceof HTMLIFrameElement)) return null;
    try { return el.contentDocument; } catch { return null; }
  };

  // The synced box, as the element whose scrollTop and scrollLeft move it, or null for none.
  function syncedBox(el) {
    if (el === document.documentElement) return document.scrollingElement;
    if (el instanceof HTMLIFrameElement) return framedDocument(el)?.scrollingElement ?? null;
    if (!el.getClientRects().length) return null; // Not rendered.
    const { overflowX, overflowY } = getComputedStyle(el);
    return [overflowX, overflowY].every((value) => value === 'visible' || value === 'clip') ? null : el;
  }

  // §3.1 Scroll offsets, measured from the start edge of each logical axis. Right-to-left and vertical-rl boxes have
  // negative scrollLeft (and bottom-to-top ones negative scrollTop), so each axis carries a sign.
  const X = { property: 'scrollLeft', option: 'left', size: 'Width' };
  const Y = { property: 'scrollTop', option: 'top', size: 'Height' };

  function axes(el) {
    const styled = framedDocument(el)?.documentElement ?? el; // A framed page's writing mode is its own root's.
    const { writingMode, direction } = getComputedStyle(styled);
    const inlineSign = (direction === 'rtl') !== (writingMode === 'sideways-lr') ? -1 : 1;
    return writingMode === 'horizontal-tb'
      ? { block: [Y, 1], inline: [X, inlineSign] }
      : { block: [X, writingMode.endsWith('-rl') ? -1 : 1], inline: [Y, inlineSign] };
  }

  function scrollOffsets(el, box = syncedBox(el)) {
    const result = {};
    for (const [axis, [physical, sign]] of Object.entries(axes(el))) {
      const max = box[`scroll${physical.size}`] - box[`client${physical.size}`];
      result[axis] = { offset: box[physical.property] * sign, max: Math.max(0, max), physical, sign };
    }
    return result;
  }

  // TODO: arronei: an event doesn't say which axes moved, so each element's offsets are kept from the last time the
  // polyfill saw them. Before that, an axis counts as moved if it isn't at its start.
  const START = { block: { offset: 0 }, inline: { offset: 0 } };
  const lastSeen = new WeakMap();
  const lastScrolledPane = new WeakMap(); // wrapper to pane

  // §3.2 Move a pane to match another
  function moveAPane(target, from, wrapper, moved) {
    const box = syncedBox(target);
    if (!box) return;
    const to = scrollOffsets(target, box);
    const options = {};
    for (const axis of moved) {
      if (!syncs(wrapper, axis)) continue;
      const { offset, max } = from[axis];
      const value = modeState(wrapper) === 'proportional' ? (max ? offset / max : 0) * to[axis].max : Math.min(offset, to[axis].max);
      options[to[axis].physical.option] = value * to[axis].sign;
    }
    if (!Object.keys(options).length) return;
    // TODO: arronei: a target with scroll-snap-type still snaps after this scroll; the spec says it must not.
    box.scrollTo({ ...options, behavior: 'instant' });
    lastSeen.set(target, scrollOffsets(target, box));
  }

  // §3.2 Synchronize the scroll sync group
  function synchronizeTheScrollSyncGroup(source) {
    const wrapper = scrollSyncWrapperOf(source);
    const sourceBox = wrapper && syncedBox(source);
    if (!sourceBox) return;
    const from = scrollOffsets(source, sourceBox);
    const before = lastSeen.get(source) ?? START;
    lastSeen.set(source, from);
    // Only the axes that moved. This also skips the scroll events that this function's own scrolls fire.
    const moved = ['block', 'inline'].filter((axis) => from[axis].offset !== before[axis].offset);
    if (!moved.length) return;
    lastScrolledPane.set(wrapper, source);
    for (const target of scrollSyncGroup(wrapper)) {
      if (target !== source) moveAPane(target, from, wrapper, moved);
    }
  }

  // §3.4 Joining a group. A pane that joins lines up with the pane scrolled last, else the first settled pane.
  // TODO: arronei: the polyfill learns of a new pane from DOM changes and from the style, class, and hidden attributes,
  // so a pane that gets a box from a style sheet change alone is lined up only at the next scroll.
  const settledIn = new WeakMap(); // pane to the wrapper it has been lined up in
  let checkQueued = false;

  function lineUpPanesThatJoined() {
    checkQueued = false;
    watchFrames();
    for (const wrapper of document.querySelectorAll('[scrollsync]')) {
      if (!isWrapper(wrapper)) continue;
      const panes = scrollSyncGroup(wrapper).filter((pane) => syncedBox(pane));
      const settled = panes.filter((pane) => settledIn.get(pane) === wrapper);
      const last = lastScrolledPane.get(wrapper);
      const reference = settled.includes(last) ? last : settled[0];
      for (const pane of panes) {
        if (settledIn.get(pane) === wrapper) continue;
        settledIn.set(pane, wrapper);
        if (!reference || pane === last) continue;
        moveAPane(pane, scrollOffsets(reference), wrapper, ['block', 'inline']);
      }
    }
    // A pane that left its group, or lost its box, joins afresh the next time.
    for (const pane of document.querySelectorAll('[name]')) {
      const wrapper = settledIn.get(pane);
      if (wrapper && (scrollSyncWrapperOf(pane) !== wrapper || !syncedBox(pane))) settledIn.delete(pane);
    }
  }

  function queueCheck() {
    if (checkQueued) return;
    checkQueued = true;
    requestAnimationFrame(lineUpPanesThatJoined);
  }

  // §3.3 When to synchronize. Scroll events don't bubble, but a capturing listener on the document sees each one
  // outside shadow trees. The viewport's is fired at the document itself.
  // TODO: arronei: this runs when the scroll event fires, at the next frame, not while the source is scrolled. In
  // browsers that scroll on a separate thread, the targets are drawn a frame behind. Doesn't see into shadow roots.
  document.addEventListener('scroll', (event) => {
    synchronizeTheScrollSyncGroup(event.target === document ? document.documentElement : event.target);
  }, { capture: true, passive: true });

  // A framed page's viewport scroll is fired at its own document, so listen there, once for each document.
  const watchedDocuments = new WeakSet();
  function watchFrames() {
    for (const frame of document.querySelectorAll('iframe[name]')) {
      const framed = framedDocument(frame);
      if (!framed || watchedDocuments.has(framed)) continue;
      watchedDocuments.add(framed);
      settledIn.delete(frame); // A new page in the frame joins afresh.
      lastSeen.delete(frame);
      framed.addEventListener('scroll', (event) => {
        if (event.target === framed && framedDocument(frame) === framed) synchronizeTheScrollSyncGroup(frame);
      }, { capture: true, passive: true });
    }
  }
  document.addEventListener('load', (event) => {
    if (event.target instanceof HTMLIFrameElement) queueCheck();
  }, true);

  new MutationObserver(queueCheck).observe(document, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['name', 'scrollsync', 'style', 'class', 'hidden'],
  });
  queueCheck();
})();
