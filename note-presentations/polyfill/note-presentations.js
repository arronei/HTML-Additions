// Polyfill for the note presentations proposal (level 2 of the note element). See ../spec/index.bs.
//
// Load it with a plain <script> in place of the note element's polyfill. Sidenotes and popover notes are built
// into ../../note-element/polyfill/note-element.js behind a switch, so that one script holds the numbering, calls,
// and placement for both documents. This file turns the switch on and loads that script.
(() => {
  'use strict';
  if (CSS.supports('float', 'sidenote')) return;
  window.notePresentationsPolyfill = true;
  const own = document.currentScript;
  const url = new URL('../../note-element/polyfill/note-element.js', own.src).href;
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
