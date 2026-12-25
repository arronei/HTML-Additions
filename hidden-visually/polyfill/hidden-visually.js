/**
 * Polyfill for hidden="visual" and hidden="until-focus", as defined in ../spec/index.bs
 * ("Visually Hidden Content").
 *
 * Load it once, in the <head>:  <script src="hidden-visually.js"></script>
 *
 * Names follow the spec's section names, so the two can be read side by side. Where script can't do what a
 * browser engine can, the code approximates; those spots are marked `TODO: arronei:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  const probe = document.createElement('span');
  probe.hidden = 'visual';
  if (probe.hidden === 'visual') return; // Native support.

  // §2.1 The content attribute: the two new states. Keywords match ASCII case-insensitively.
  const STATES = ['visual', 'until-focus'];
  const visuallyHiddenState = (el) => STATES.find((k) => k === el.getAttribute('hidden')?.toLowerCase()) ?? null;

  // §2.3 The IDL attribute: the getter returns the keyword, and the setter accepts it.
  const native = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'hidden');
  Object.defineProperty(HTMLElement.prototype, 'hidden', {
    ...native,
    get() { return visuallyHiddenState(this) ?? native.get.call(this); },
    set(value) {
      const keyword = typeof value === 'string' && STATES.find((k) => k === value.toLowerCase());
      if (keyword) this.setAttribute('hidden', keyword);
      else native.set.call(this, value);
    },
  });

  // §2.2 Rendering. The browser's own [hidden] { display: none } rule still matches, so this style sheet has to set
  // display back. An author rule can't revert to the element's natural display without reverting to that rule too,
  // so the polyfill lists the elements that HTML's user agent style sheet doesn't render inline.
  // TODO: arronei: this list misses custom elements styled as blocks and author display values set in the user agent
  // origin; a visually hidden element is blockified anyway, so this only matters for until-focus once shown.
  const VH = ':is([hidden=visual i], [hidden=until-focus i]):not(embed)';
  const DISPLAY = {
    block: 'address, article, aside, blockquote, body, center, dd, details, dialog, dir, div, dl, dt, fieldset, figcaption, figure, footer, form, h1, h2, h3, h4, h5, h6, header, hgroup, hr, html, legend, listing, main, menu, nav, ol, p, plaintext, pre, search, section, summary, ul, xmp',
    'list-item': 'li',
    table: 'table',
    'table-caption': 'caption',
    'table-column-group': 'colgroup',
    'table-column': 'col',
    'table-header-group': 'thead',
    'table-row-group': 'tbody',
    'table-footer-group': 'tfoot',
    'table-row': 'tr',
    'table-cell': 'td, th',
    'inline-block': 'button, input, select, textarea, meter, progress',
  };
  // Everything sits in a layer declared before the page's own styles, with no specificity, so any author rule wins,
  // as it does over the user agent style sheet.
  const css = `@layer hidden-visually {
  :where(${VH}) { display: inline; }
  ${Object.entries(DISPLAY).map(([display, tags]) => `:where(:is(${tags}):is(${VH})) { display: ${display}; }`).join('\n  ')}
  :where(:is([hidden=visual i], [hidden=until-focus i]:not(:focus-within, :target, :has(:target), [data-popover-open])):not(embed)) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}`;
  // TODO: arronei: the style sheet doesn't reach into shadow trees; adopt it into each shadow root to support them.
  const style = document.createElement('style');
  style.textContent = css;
  (document.head ?? document.documentElement).prepend(style);

  // §2.1 revealed: no selector matches an element that opened a showing popover, so mark it while the popover shows.
  // ToggleEvent.source names the trigger where browsers support it; otherwise the trigger is the focused element.
  // TODO: arronei: one mark per element, so two popovers opened from one element clear it when the first closes.
  const holders = new WeakMap();
  document.addEventListener('beforetoggle', (e) => {
    if (e.newState === 'open') {
      const holder = (e.source ?? document.activeElement)?.closest?.('[hidden=until-focus i]');
      holder?.setAttribute('data-popover-open', '');
      holders.set(e.target, holder);
    } else {
      holders.get(e.target)?.removeAttribute('data-popover-open');
      holders.delete(e.target);
    }
  }, true);

  // §2.1 :revealed. Script can't add a pseudo-class, so the polyfill sets a data-revealed attribute on each revealed
  // element instead, for author styles to use. The style sheet above doesn't depend on it.
  // TODO: arronei: the attribute is set a moment after the state changes, not in the same instant as :revealed would.
  const REVEALED = ':focus-within, :target, :has(:target), [data-popover-open]';
  let queued = false;
  function updateRevealed() {
    if (queued) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      for (const el of document.querySelectorAll('[hidden=until-focus i], [data-revealed]')) {
        el.toggleAttribute('data-revealed', visuallyHiddenState(el) === 'until-focus' && el.matches(REVEALED));
      }
    });
  }
  for (const type of ['focusin', 'focusout', 'toggle']) document.addEventListener(type, updateRevealed, true);
  for (const type of ['hashchange', 'popstate']) addEventListener(type, updateRevealed);

  // §3.1 Find-in-page
  // TODO: arronei: script can't keep the browser's find-in-page from matching visually hidden text.
})();
