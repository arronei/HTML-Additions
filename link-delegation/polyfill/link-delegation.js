// Polyfill for the activates attribute. See ../spec/ and README.md.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('activatesElement' in HTMLElement.prototype) return;

  const ATTRIBUTE = 'activates';

  // Interactive content except <details>, links with no href, and areas of image maps. isBuiltInControl() adds summaries
  // and SVG links.
  const CONTROL = `a, area, audio[controls], button, embed, iframe, img:is([usemap], [controls]),
    input:not([type=hidden i]), label, select, textarea, video[controls]`;

  const isSummary = (el) => el.localName === 'summary' && el.parentElement?.localName === 'details' &&
    el === el.parentElement.querySelector(':scope > summary');
  const isBuiltInControl = (el) => el instanceof SVGAElement ||
    el instanceof HTMLElement && (el.matches(CONTROL) || isSummary(el));

  // The parent in the flat tree, or null.
  const flatParent = (node) => node.assignedSlot ?? node.parentElement ?? node.getRootNode().host ?? null;

  function flatContains(ancestor, node) {
    while (node && node !== ancestor) node = flatParent(node);
    return node !== null;
  }

  function isClickArea(el) {
    if (!(el instanceof HTMLElement) || !el.hasAttribute(ATTRIBUTE) || el.isContentEditable) return false;
    for (let node = el; node; node = flatParent(node)) {
      if (isBuiltInControl(node)) return false;
    }
    return true;
  }

  // ---- The delegation target, a link or a button ----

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
    return [...area.getRootNode().querySelectorAll?.(`[id="${CSS.escape(id)}"]`) ?? []]
      .find((el) => el instanceof HTMLElement) ?? null;
  }

  function delegationTarget(area) {
    const target = associatedElement(area);
    if (!target?.matches('a[href], button:enabled')) return null;
    if (!target.checkVisibility({ visibilityProperty: true })) return null;
    for (let node = target; node; node = flatParent(node)) {
      if (node.inert) return null;
    }
    // The last modal dialog that was opened makes everything outside it inert. This takes the last one in the document for it.
    const dialog = [...document.querySelectorAll('dialog:modal')].pop();
    if (dialog && !flatContains(dialog, target)) return null;
    return target;
  }

  // ---- Which area a click belongs to ----

  function findClickArea(node) {
    if (node instanceof Node && node.nodeType !== Node.ELEMENT_NODE) node = flatParent(node);
    for (; node instanceof Element; node = flatParent(node)) {
      if (isClickArea(node)) return node;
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

  // The popover that a click on the button would close, or null. The browser closes it when the area is pressed, because it
  // only knows to leave it to the button when the button itself is pressed.
  function openPopoverOf(button) {
    if (!(button instanceof HTMLButtonElement)) return null;
    const popover = button.popoverTargetAction === 'toggle' && button.popoverTargetElement ||
      button.command === 'toggle-popover' && button.commandForElement;
    return popover && popover.matches(':popover-open') ? popover : null;
  }

  let press = null;
  window.addEventListener('pointerdown', (event) => {
    const area = findClickArea(event.composedPath()[0]);
    press = {
      area,
      popover: area && openPopoverOf(delegationTarget(area)),
      x: event.clientX, y: event.clientY,
      selection: selection(),
    };
    mark('active', press.area);
  }, true);

  window.addEventListener('pointerup', (event) => {
    if (press) press.releaseArea = findClickArea(event.composedPath()[0]);
  }, true);

  // Whether the user selected text by moving the pointer between the press and the release.
  function selectedText(event) {
    if (event.clientX === press.x && event.clientY === press.y) return false;
    const now = selection();
    return now !== null && !now.every((part, i) => part === press.selection?.[i]);
  }

  // The link or button to send an event to, or null.
  function targetFor(event) {
    if (event.defaultPrevented) return null;
    const area = findClickArea(event.composedPath()[0]);
    if (!area) return null;
    // A click from click(), a script, or a keyboard has no press.
    if (event.isTrusted && event.pointerType && press) {
      if (press.area !== area || press.releaseArea !== area || selectedText(event)) return null;
      // The press has closed the button's popover already, and the button would open it again.
      if (press.popover && !press.popover.matches(':popover-open')) return null;
    }
    return delegationTarget(area);
  }

  // Returns false if a listener canceled the event.
  function fireDelegated(event, target) {
    return target.dispatchEvent(new PointerEvent(event.type, {
      bubbles: true, cancelable: true, composed: true, view: window, detail: event.detail,
      ctrlKey: event.ctrlKey, shiftKey: event.shiftKey, altKey: event.altKey, metaKey: event.metaKey,
      button: event.button, buttons: event.buttons,
      screenX: event.screenX, screenY: event.screenY, clientX: event.clientX, clientY: event.clientY,
      pointerId: event.pointerId, pointerType: event.pointerType,
    }));
  }

  // Activation behavior runs after the event has been dispatched. The last listener a click reaches is as close as
  // script can get. The delegated click comes back here too: it is on a link or a button, so findClickArea() returns null.
  window.addEventListener('click', (event) => {
    if (!(event instanceof MouseEvent)) return;
    const target = targetFor(event);
    if (target) fireDelegated(event, target);
  });

  window.addEventListener('auxclick', (event) => {
    if (event.button !== 1) return;
    const link = targetFor(event);
    if (link instanceof HTMLAnchorElement && fireDelegated(event, link)) open(link.href, '_blank', 'noopener');
  });

  // ---- :delegate-hover and :delegate-active, as attributes ----

  const marked = { hover: null, active: null };
  function mark(state, area) {
    const target = area && delegationTarget(area);
    if (marked[state] === target) return;
    marked[state]?.removeAttribute(`data-delegate-${state}`);
    target?.setAttribute(`data-delegate-${state}`, '');
    marked[state] = target;
  }

  window.addEventListener('pointerover', (event) => mark('hover', findClickArea(event.composedPath()[0])), true);
  document.addEventListener('pointerleave', () => mark('hover', null));
  for (const type of ['pointerup', 'pointercancel', 'dragstart']) {
    window.addEventListener(type, () => mark('active', null), true);
  }

  // ---- The IDL attribute ----

  Object.defineProperty(HTMLElement.prototype, 'activatesElement', {
    get() { return associatedElement(this); },
    set(value) {
      if (value === null || value === undefined) {
        explicit.delete(this);
        this.removeAttribute(ATTRIBUTE);
        return;
      }
      if (!(value instanceof HTMLElement)) {
        throw new TypeError("Failed to set the 'activatesElement' property: the value is not an HTMLElement.");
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
      :where([activates]:not(a:any-link, button, input, label, select, textarea)) { cursor: pointer; }
      :where([activates=""]:not(a:any-link, button, input, label, select, textarea)) { cursor: auto; }
      :where([activates] :is([tabindex], :popover-open, :modal, :fullscreen):not([activates], a:any-link, button, input, label, select,
        textarea)) { cursor: auto; }
      :where([activates], [activates] *):where(a:not(:any-link), [contenteditable]:not([contenteditable="false" i])) { cursor: auto; }
    }`;
  (document.head ?? document.documentElement).prepend(style);
})();
