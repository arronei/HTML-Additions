// Polyfill for the linkareafor attribute. See ../spec/ and README.md.
(() => {
  'use strict';
  if ('linkAreaForElement' in HTMLElement.prototype) return;

  const ATTRIBUTE = 'linkareafor';

  // Interactive content except <details>, and links with no href. A summary is added in isBuiltInControl().
  const CONTROL = `a, audio[controls], button, embed, iframe, img:is([usemap], [controls]),
    input:not([type=hidden i]), label, select, textarea, video[controls]`;

  const isSummary = (el) => el.localName === 'summary' && el.parentElement?.localName === 'details' &&
    el === el.parentElement.querySelector(':scope > summary');
  const isBuiltInControl = (el) => el instanceof HTMLElement && (el.matches(CONTROL) || isSummary(el));

  // The parent in the flat tree, or null.
  const flatParent = (node) => node.assignedSlot ?? node.parentElement ?? node.getRootNode().host ?? null;

  function isLinkArea(el) {
    if (!(el instanceof HTMLElement) || !el.hasAttribute(ATTRIBUTE) || el.isContentEditable) return false;
    for (let node = el; node; node = flatParent(node)) {
      if (isBuiltInControl(node)) return false;
    }
    return true;
  }

  // ---- The delegated link ----

  const explicit = new WeakMap();

  // Whether el is a descendant of any of area's shadow-including ancestors.
  function inScope(el, area) {
    const root = el.getRootNode();
    for (let scope = area.getRootNode(); scope; scope = scope.host?.getRootNode()) {
      if (scope === root) return true;
    }
    return false;
  }

  function associatedElement(area) {
    const id = area.getAttribute(ATTRIBUTE);
    if (id === null) return null;
    const set = explicit.get(area)?.deref();
    if (set && id === '') return inScope(set, area) ? set : null;
    if (id === '') return null;
    return [...area.getRootNode().querySelectorAll?.(`a[id="${CSS.escape(id)}"]`) ?? []]
      .find((el) => el instanceof HTMLAnchorElement) ?? null;
  }

  function delegatedLink(area) {
    const link = associatedElement(area);
    if (!link?.hasAttribute('href')) return null;
    if (!link.checkVisibility({ visibilityProperty: true })) return null;
    for (let node = link; node; node = flatParent(node)) {
      if (node.inert) return null;
    }
    return link;
  }

  // ---- Which area a click belongs to ----

  function findLinkArea(node) {
    if (node instanceof Node && node.nodeType !== Node.ELEMENT_NODE) node = flatParent(node);
    for (; node instanceof Element; node = flatParent(node)) {
      if (isLinkArea(node)) return node;
      if (isBuiltInControl(node) || node.hasAttribute('tabindex')) return null;
      if (node.isContentEditable || node.matches(':popover-open, :modal, :fullscreen')) return null;
    }
    return null;
  }

  // ---- Activation ----

  function selection() {
    const current = getSelection();
    if (!current || current.type !== 'Range') return null;
    return [current.anchorNode, current.anchorOffset, current.focusNode, current.focusOffset];
  }

  let press = null;
  window.addEventListener('pointerdown', (event) => {
    press = {
      area: findLinkArea(event.composedPath()[0]),
      x: event.clientX, y: event.clientY,
      selection: selection(),
    };
    mark('active', press.area);
  }, true);

  // Whether the user selected text by moving the pointer between the press and the release.
  function selectedText(event) {
    if (event.clientX === press.x && event.clientY === press.y) return false;
    const now = selection();
    return now !== null && !now.every((part, i) => part === press.selection?.[i]);
  }

  // The link to send an event to, or null.
  function linkFor(event) {
    if (event.defaultPrevented) return null;
    const area = findLinkArea(event.composedPath()[0]);
    if (!area) return null;
    // A click from click(), a script, or a keyboard has no press.
    if (event.isTrusted && event.pointerType && press) {
      if (press.area !== area || selectedText(event)) return null;
    }
    return delegatedLink(area);
  }

  // Returns false if a listener canceled the event.
  function fireDelegated(event, link) {
    return link.dispatchEvent(new PointerEvent(event.type, {
      bubbles: true, cancelable: true, composed: true, view: window, detail: event.detail,
      ctrlKey: event.ctrlKey, shiftKey: event.shiftKey, altKey: event.altKey, metaKey: event.metaKey,
      button: event.button, buttons: event.buttons,
      screenX: event.screenX, screenY: event.screenY, clientX: event.clientX, clientY: event.clientY,
      pointerId: event.pointerId, pointerType: event.pointerType,
    }));
  }

  // Activation behavior runs after the event has been dispatched. The last listener a click reaches is as close as
  // script can get. The delegated click comes back here too: it is on a link, so findLinkArea() returns null.
  window.addEventListener('click', (event) => {
    if (!(event instanceof MouseEvent)) return;
    const link = linkFor(event);
    if (link) fireDelegated(event, link);
  });

  window.addEventListener('auxclick', (event) => {
    if (event.button !== 1) return;
    const link = linkFor(event);
    if (link && fireDelegated(event, link)) open(link.href, '_blank', 'noopener');
  });

  // ---- :link-delegate-hover and :link-delegate-active, as attributes ----

  const marked = { hover: null, active: null };
  function mark(state, area) {
    const link = area && delegatedLink(area);
    if (marked[state] === link) return;
    marked[state]?.removeAttribute(`data-link-delegate-${state}`);
    link?.setAttribute(`data-link-delegate-${state}`, '');
    marked[state] = link;
  }

  window.addEventListener('pointerover', (event) => mark('hover', findLinkArea(event.composedPath()[0])), true);
  document.addEventListener('pointerleave', () => mark('hover', null));
  for (const type of ['pointerup', 'pointercancel', 'dragstart']) {
    window.addEventListener(type, () => mark('active', null), true);
  }

  // ---- The IDL attribute ----

  Object.defineProperty(HTMLElement.prototype, 'linkAreaForElement', {
    get() { return associatedElement(this); },
    set(value) {
      if (value === null || value === undefined) {
        explicit.delete(this);
        this.removeAttribute(ATTRIBUTE);
        return;
      }
      if (!(value instanceof HTMLAnchorElement)) {
        throw new TypeError("Failed to set the 'linkAreaForElement' property: the value is not an HTMLAnchorElement.");
      }
      this.setAttribute(ATTRIBUTE, '');
      explicit.set(this, new WeakRef(value));
    },
    enumerable: true, configurable: true,
  });

  // ---- The default style sheet ----

  const style = document.createElement('style');
  style.textContent = `
    @layer link-delegation-polyfill {
      :where([linkareafor]) { cursor: pointer; }
      :where([linkareafor=""]) { cursor: auto; }
      :where([linkareafor] :is([tabindex], [contenteditable], :popover-open, :modal):not([linkareafor])) { cursor: auto; }
    }`;
  (document.head ?? document.documentElement).prepend(style);
})();
