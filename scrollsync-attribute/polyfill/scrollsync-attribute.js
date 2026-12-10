/**
 * Polyfill for the HTML `scrollsync`, `scrollsyncmode`, and `scrollsyncaxis` attributes, as defined in
 * ../spec/index.bs ("The Scrollsync Attribute").
 *
 * Load it once, anywhere in the page:  <script src="scrollsync-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't do what a browser engine can, the code approximates; those spots are
 * marked `TODO: arronei:` and listed in README.md.
 */
(() => {
  'use strict';
  if ('scrollSync' in HTMLElement.prototype) return; // Native support.

  // §2.2 and §2.3: enumerated attributes. A regex without the u flag matches ASCII case-insensitively.
  const modeState = (el) => /^(offset|proportional)$/i.exec(el.getAttribute('scrollsyncmode') ?? '')?.[1].toLowerCase() ?? 'offset';
  const axisState = (el) => /^(both|block|inline)$/i.exec(el.getAttribute('scrollsyncaxis') ?? '')?.[1].toLowerCase() ?? 'both';

  // §2.5 The IDL attributes. scrollSyncMode and scrollSyncAxis are limited to only known values.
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

  // §2.1 Scroll sync groups: the same non-empty name, in the same tree.
  function scrollSyncGroup(el) {
    const name = el.getAttribute('scrollsync');
    if (!name) return [el];
    return [...el.getRootNode().querySelectorAll('[scrollsync]')].filter((other) => other.getAttribute('scrollsync') === name);
  }

  // §2.3 Synced axes, and §2.4: an axis is kept in step between two elements only if both sync it.
  const syncs = (el, axis) => axisState(el) === 'both' || axisState(el) === axis;

  // §3.1 Scroll offsets, measured from the start edge of each logical axis. Right-to-left and vertical-rl boxes have
  // negative scrollLeft (and bottom-to-top ones negative scrollTop), so each axis carries a sign.
  const X = { property: 'scrollLeft', option: 'left', size: 'Width' };
  const Y = { property: 'scrollTop', option: 'top', size: 'Height' };

  function axes(el) {
    const { writingMode, direction } = getComputedStyle(el);
    const inlineSign = (direction === 'rtl') !== (writingMode === 'sideways-lr') ? -1 : 1;
    return writingMode === 'horizontal-tb'
      ? { block: [Y, 1], inline: [X, inlineSign] }
      : { block: [X, writingMode.endsWith('-rl') ? -1 : 1], inline: [Y, inlineSign] };
  }

  // The synced box: the viewport for the root element.
  const syncedBox = (el) => (el === document.documentElement ? document.scrollingElement : el);

  function scrollOffsets(el) {
    const box = syncedBox(el);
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

  // §3.2 Synchronize the scroll sync group
  function synchronizeTheScrollSyncGroup(source) {
    const from = scrollOffsets(source);
    const before = lastSeen.get(source) ?? START;
    lastSeen.set(source, from);
    // Only the axes that moved. This also skips the scroll events that this function's own scrolls fire.
    const moved = ['block', 'inline'].filter((axis) => from[axis].offset !== before[axis].offset && syncs(source, axis));
    if (!moved.length) return;

    for (const target of scrollSyncGroup(source)) {
      if (target === source) continue;
      const to = scrollOffsets(target);
      const options = {};
      for (const axis of moved) {
        if (!syncs(target, axis)) continue;
        const { offset, max } = from[axis];
        const value = modeState(source) === 'proportional' && modeState(target) === 'proportional'
          ? (max ? offset / max : 0) * to[axis].max
          : Math.min(offset, to[axis].max);
        options[to[axis].physical.option] = value * to[axis].sign;
      }
      if (!Object.keys(options).length) continue;
      // TODO: arronei: a target with scroll-snap-type still snaps after this scroll; the spec says it must not.
      syncedBox(target).scrollTo({ ...options, behavior: 'instant' });
      lastSeen.set(target, scrollOffsets(target));
    }
  }

  // §3.3 When to synchronize. Scroll events don't bubble, but a capturing listener on the document sees each one
  // outside shadow trees. The viewport's is fired at the document itself.
  // TODO: arronei: this runs when the scroll event fires, at the next frame, not while the source is scrolled. In
  // browsers that scroll on a separate thread, the targets are drawn a frame behind. Doesn't see into shadow roots.
  document.addEventListener('scroll', (event) => {
    const source = event.target === document ? document.documentElement : event.target;
    if (source.getAttribute?.('scrollsync')) synchronizeTheScrollSyncGroup(source);
  }, { capture: true, passive: true });
})();
