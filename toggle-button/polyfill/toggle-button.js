// Polyfill for the toggle, pressed, and togglegroup attributes of <button>. See ../spec/ and README.md.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  const proto = HTMLButtonElement.prototype;
  if ('isToggle' in proto) return;

  const TOGGLE = 'button[toggle]:not([type=submit i], [type=reset i])';
  const ATTRIBUTES = ['toggle', 'type', 'pressed', 'togglegroup', 'form', 'aria-pressed'];

  const isToggleButton = (node) => node instanceof HTMLButtonElement && node.matches(TOGGLE);

  // The state of the pressed attribute, as the pressed IDL attribute returns it.
  function state(button) {
    const value = button.getAttribute('pressed');
    if (value === null) return 'false';
    return value.toLowerCase() === 'mixed' ? 'mixed' : 'true';
  }

  // Handles the page's changes so far, then makes one of the polyfill's own, which the observer needn't see.
  let busy = false;
  function setState(button, value) {
    if (busy) return write(button, value);
    handle(observer.takeRecords());
    busy = true;
    write(button, value);
    busy = false;
    observer.takeRecords();
  }

  function write(button, value) {
    if (value === 'false') {
      button.removeAttribute('pressed');
    } else {
      button.setAttribute('pressed', value === 'mixed' ? 'mixed' : '');
      if (value !== 'mixed') releaseOthers(button);
    }
    expose(button);
  }

  // Assistive technology reads the state from aria-pressed. The attribute is only written when it is wrong, so the
  // observer below doesn't answer its own changes for ever.
  const exposed = new WeakSet();
  function expose(button) {
    if (isToggleButton(button)) {
      exposed.add(button);
      if (button.getAttribute('aria-pressed') !== state(button)) button.setAttribute('aria-pressed', state(button));
    } else if (exposed.delete(button)) {
      button.removeAttribute('aria-pressed');
    }
  }

  // ---- Groups ----

  // The other buttons in a button's toggle group.
  function others(button) {
    const name = button.getAttribute('togglegroup');
    if (!name || !isToggleButton(button)) return [];
    return [...button.getRootNode().querySelectorAll(TOGGLE)].filter((other) =>
      other !== button && other.form === button.form && other.getAttribute('togglegroup') === name);
  }

  function releaseOthers(button) {
    for (const other of others(button)) {
      if (other.hasAttribute('pressed')) setState(other, 'false');
    }
  }

  // ---- Toggling ----

  const resetStates = new WeakMap();
  const remember = (button) => {
    if (!resetStates.has(button)) resetStates.set(button, state(button));
  };

  function toggle(button) {
    for (const each of [button, ...others(button)]) remember(each);
    setState(button, state(button) === 'true' ? 'false' : 'true');
    button.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    button.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // The command IDL attribute is '' for a keyword the browser doesn't know, and such a button does nothing else.
  function controlsBuiltInTarget(button) {
    if (button.hasAttribute('popovertarget')) return true;
    const command = button.command ?? '';
    return button.hasAttribute('commandfor') && command !== '' && !command.startsWith('--');
  }

  // Activation behavior runs after the click event has been dispatched. The last listener a click reaches is as close
  // as script can get.
  window.addEventListener('click', (event) => {
    const button = event.composedPath().find((node) => node instanceof HTMLButtonElement);
    if (event.defaultPrevented || !button || !isToggleButton(button) || button.matches(':disabled')) return;
    // Without type=button, the browser would submit the form.
    if (button.form && button.getAttribute('type')?.toLowerCase() !== 'button') event.preventDefault();
    if (!controlsBuiltInTarget(button)) toggle(button);
  });

  // ---- Forms ----

  window.addEventListener('formdata', (event) => {
    const form = event.composedPath()[0];
    for (const button of form.elements) {
      if (!isToggleButton(button) || state(button) !== 'true' || button.matches(':disabled')) continue;
      if (!button.name || button.closest('datalist')) continue;
      event.formData.append(button.name, button.getAttribute('value') ?? 'on');
    }
  }, true);

  window.addEventListener('reset', (event) => {
    if (event.defaultPrevented) return;
    for (const button of event.composedPath()[0].elements ?? []) {
      if (!isToggleButton(button) || !resetStates.has(button)) continue;
      setState(button, resetStates.get(button));
      resetStates.delete(button);
    }
  });

  // ---- IDL attributes ----

  const define = (name, get, set) =>
    Object.defineProperty(proto, name, { get, set, enumerable: true, configurable: true });

  define('isToggle',
    function () { return this.hasAttribute('toggle'); },
    function (value) { this.toggleAttribute('toggle', Boolean(value)); });
  define('pressed',
    function () { return state(this); },
    function (value) { setState(this, String(value)); });
  define('toggleGroupName',
    function () { return this.getAttribute('togglegroup') ?? ''; },
    function (value) { this.setAttribute('togglegroup', value); });

  // ---- The page's own changes ----

  function handle(records) {
    busy = true;
    const joined = new Set();
    const pressed = new Set();
    for (const { type, target, attributeName, addedNodes } of records) {
      if (type === 'attributes') {
        expose(target);
        if (attributeName === 'aria-pressed') continue;
        // Deleting first moves a button that was set twice to the end.
        if (attributeName === 'pressed') { pressed.delete(target); pressed.add(target); } else { joined.add(target); }
      } else {
        for (const node of addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE || !node.isConnected) continue;
          for (const button of [node, ...node.querySelectorAll('button')]) {
            if (isToggleButton(button)) { expose(button); joined.add(button); }
          }
        }
      }
    }
    // The button that was pressed last wins over the others, so start with it.
    for (const button of [...pressed].reverse()) {
      if (!joined.has(button) && state(button) === 'true') releaseOthers(button);
    }
    // A button that joins a group gives way to one already pressed there.
    for (const button of [...joined]) {
      joined.delete(button);
      if (state(button) !== 'true') continue;
      if (others(button).some((other) => !joined.has(other) && state(other) === 'true')) setState(button, 'false');
    }
    busy = false;
  }

  const observer = new MutationObserver(handle);
  observer.observe(document, {
    subtree: true, childList: true, attributes: true, attributeFilter: ATTRIBUTES,
  });
  handle([{ type: 'childList', addedNodes: document.querySelectorAll('button') }]);

  // ---- The default style sheet ----

  const style = document.createElement('style');
  style.textContent = `
    @layer toggle-button-polyfill {
      :where(${TOGGLE})[pressed] {
        appearance: none; border: 2px solid AccentColor; border-radius: 4px;
        background-color: AccentColor; color: AccentColorText; box-shadow: inset 0 0 0 1px AccentColorText;
      }
      :where(${TOGGLE})[pressed=mixed i] { border-style: dashed; background-color: ButtonFace; background-clip: padding-box; color: ButtonText; box-shadow: none; }
      :where(${TOGGLE})[pressed]:disabled { border-color: GrayText; background-color: GrayText; color: Canvas; box-shadow: inset 0 0 0 1px Canvas; }
      :where(${TOGGLE})[pressed=mixed i]:disabled { background-color: transparent; color: GrayText; box-shadow: none; }
      @media (forced-colors: active) {
        :where(${TOGGLE})[pressed]:not([pressed=mixed i]) { forced-color-adjust: none; }
        :where(${TOGGLE})[pressed]:not([pressed=mixed i], :disabled) {
          border-color: Highlight; background-color: Highlight; color: HighlightText; box-shadow: inset 0 0 0 1px HighlightText;
        }
        :where(${TOGGLE})[pressed=mixed i]:not(:disabled) { border-color: ButtonBorder; }
      }
    }`;
  (document.head ?? document.documentElement).prepend(style);
})();
