// Polyfill for the tree selection proposal (level 2 of the tree element). See ../spec/index.bs.
//
// Load it with a plain <script> in place of the tree element's polyfill. Selection and the current item are built
// into ../../tree-element/polyfill/tree-element.js behind a switch, so that one script holds the focus, keyboard,
// and pointer handling for both levels. This file turns the switch on and loads that script.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('HTMLTreeElement' in window && 'selectable' in HTMLElement.prototype) return;
  window.treeSelectionPolyfill = true;
  const own = document.currentScript;
  const url = new URL('../../tree-element/polyfill/tree-element.js', own.src).href;
  if (document.readyState === 'loading') {
    // Written into the page, so that it runs before the scripts after this one, as this one does.
    const nonce = own.nonce ? ` nonce="${own.nonce}"` : '';
    document.write(`<script src="${url}"${nonce}><\/script>`);
  } else {
    const script = document.createElement('script');
    script.src = url;
    own.after(script);
  }
})();
