// Polyfill for multipletemplate, command="deselect", and ::overflow-count on <selectedcontent>. See ../spec/ and
// README.md. The browser itself has to support base appearance for <select multiple size="1"> and clone the options.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  const proto = globalThis.HTMLSelectedContentElement?.prototype;
  if (!proto || 'multipleTemplateElement' in proto) return;

  const ATTRIBUTE = 'multipletemplate';
  const DESELECT = 'button[command="deselect" i]';
  const EXCLUDED = 'script, frame, iframe, embed, object';

  // ---- The template ----

  const explicit = new WeakMap();

  function templateFor(selectedcontent) {
    const id = selectedcontent.getAttribute(ATTRIBUTE);
    if (id === null) return null;
    const root = selectedcontent.getRootNode();
    const set = explicit.get(selectedcontent);
    // A template that script set may also be in a tree around this one.
    if (id === '' && set) {
      for (let tree = root; tree; tree = tree.host?.getRootNode()) if (set.getRootNode() === tree) return set;
      return null;
    }
    return id ? root.querySelector?.(`template[id="${CSS.escape(id)}"]`) ?? null : null;
  }

  // The template to fill the items from: none while the parser is still inside it. Then it is the last thing in the page.
  function templateInUse(selectedcontent) {
    const template = templateFor(selectedcontent);
    if (template && document.readyState === 'loading') {
      let node = template;
      while (node && !node.nextSibling) node = node.parentNode;
      if (!node) return null;
    }
    return template;
  }

  // The browser's clone -> the template it was filled from, and the option's contents, for when the template changes.
  const filled = new WeakMap();

  function fill(selectedcontent) {
    const template = templateInUse(selectedcontent);
    for (const clone of selectedcontent.children) {
      if (clone.localName !== 'option') continue;
      const before = filled.get(clone);
      if ((before?.template ?? null) === template) continue;
      const label = before?.label ?? clone.label;
      const attribute = before ? before.attribute : clone.getAttribute('label');
      const contents = before?.contents ?? [...clone.childNodes];
      filled.set(clone, { template, label, attribute, contents });
      if (!template) {
        if (attribute !== null) clone.setAttribute('label', attribute);
        clone.replaceChildren(...contents);
        continue;
      }
      // The label shows in place of the children. Left on the clone, the attribute would hide the template's copy.
      clone.removeAttribute('label');
      const copy = document.importNode(template.content, true);
      for (const el of copy.querySelectorAll(EXCLUDED)) el.remove();
      for (const button of copy.querySelectorAll(DESELECT)) button.ariaDescription ??= label;
      copy.querySelector('slot')?.replaceWith(...(attribute ? [attribute] : contents));
      clone.replaceChildren(copy);
    }
    disableButtons(selectedcontent);
  }

  Object.defineProperty(proto, 'multipleTemplateElement', {
    get() { return templateFor(this); },
    set(value) {
      if (value === null || value === undefined) {
        explicit.delete(this);
        this.removeAttribute(ATTRIBUTE);
        return;
      }
      if (!(value instanceof HTMLTemplateElement)) {
        throw new TypeError("Failed to set the 'multipleTemplateElement' property: the value is not an HTMLTemplateElement.");
      }
      explicit.set(this, value);
      this.setAttribute(ATTRIBUTE, '');
    },
    enumerable: true, configurable: true,
  });

  // ---- command="deselect" ----

  // button.command returns the keyword.
  const command = Object.getOwnPropertyDescriptor(HTMLButtonElement.prototype, 'command');
  if (command?.get) {
    Object.defineProperty(HTMLButtonElement.prototype, 'command', {
      ...command,
      get() { return this.getAttribute('command')?.toLowerCase() === 'deselect' ? 'deselect' : command.get.call(this); },
    });
  }

  // The option that an item in a selectedcontent was cloned from. The browser clones every option in order, and
  // select.options leaves the clones out, so the indexes match.
  const optionOf = (clone) => clone.closest('select')?.options[[...clone.parentElement.children].indexOf(clone)];

  const itemOf = (button) => (button.hasAttribute('commandfor') ? null : button.closest('selectedcontent > option'));
  // With commandfor, the only target that counts is the option of the button's own item.
  function targetItem(button) {
    if (!button.hasAttribute('commandfor')) return itemOf(button);
    const clone = button.closest('selectedcontent > option');
    return clone && button.commandForElement === optionOf(clone) ? clone : null;
  }

  // The button of a disabled option, or in a disabled select, is disabled. A button that the author disabled stays so.
  const disabledHere = new WeakSet();
  function disableButtons(selectedcontent) {
    const select = selectedcontent.closest('select');
    for (const button of selectedcontent.querySelectorAll(DESELECT)) {
      const clone = itemOf(button);
      if (!clone || clone.parentElement !== selectedcontent) continue;
      const disabled = select.matches(':disabled') || !!optionOf(clone)?.matches(':disabled');
      if (disabled && !button.disabled) {
        disabledHere.add(button);
        button.disabled = true;
      } else if (!disabled && disabledHere.delete(button)) {
        button.disabled = false;
      }
    }
  }

  document.addEventListener('click', (event) => {
    // In a shadow tree, the event's target is the host.
    const target = event.composedPath()[0];
    const button = target instanceof Element ? target.closest(DESELECT) : null;
    const clone = button && targetItem(button);
    if (!clone || button.disabled || event.defaultPrevented) return;
    // HTML runs no command for a button with a form and no type attribute.
    if (button.form && !['button', 'submit', 'reset'].includes(button.getAttribute('type')?.toLowerCase())) return;

    const select = clone.closest('select[multiple]');
    const option = select && optionOf(clone);
    if (!option) return;
    const commandEvent = new CommandEvent('command', { cancelable: true, command: 'deselect', source: button });
    if (!option.dispatchEvent(commandEvent)) return;
    if (!select.multiple || ![...select.options].includes(option)) return;
    if (!option.selected || option.matches(':disabled') || select.matches(':disabled')) return;

    const clones = [...clone.parentElement?.children ?? []];
    const working = (el) => [...el.querySelectorAll(DESELECT)].find((other) => !other.disabled && itemOf(other) === el);
    const candidates = clones.filter((el) => el !== clone && el.localName === 'option' && optionOf(el)?.selected && working(el));
    const at = clones.indexOf(clone);
    const next = candidates.find((el) => clones.indexOf(el) > at) ?? candidates.at(-1);
    const hadFocus = clone.contains(clone.getRootNode().activeElement);

    option.selected = false;
    if (hadFocus) (next ? working(next) : option).focus();
    setTimeout(() => {
      select.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  // When the picker opens, the browser gives the focus to the first thing that can have it, which would be a button in
  // the list. It goes to an option instead. No event says that the picker opened, so this looks for the first focus in an
  // open picker, and starts over when a press or the focus finds the picker closed.
  const opened = new WeakSet();
  function onFocusIn({ target }) {
    const select = target.closest?.('select[multiple]');
    if (select && !select.matches(':open')) opened.delete(select);
    else if (select && !opened.has(select)) focusOption(select, target);
  }
  function focusOption(select, target) {
    opened.add(select);
    if (!target.closest('selectedcontent') || target.closest('[autofocus]')) return;
    const enabled = [...select.options].filter((option) => !option.matches(':disabled'));
    (enabled.find((option) => option.selected) ?? enabled[0])?.focus();
  }
  document.addEventListener('focusin', onFocusIn);
  for (const type of ['mousedown', 'keydown']) {
    document.addEventListener(type, (event) => {
      const select = event.composedPath().find((el) => el instanceof HTMLSelectElement);
      if (select && !select.matches(':open')) opened.delete(select);
    }, true);
  }

  // ---- ::overflow-count, as a data-overflow-count attribute ----

  // TODO: arronei: hides one item at a time and measures after each, which is slow with hundreds of selected items.
  // Search for the number that fits by halves if that matters.
  function fit(selectedcontent) {
    selectedcontent.removeAttribute('data-overflow-count');
    for (const el of selectedcontent.children) el.removeAttribute('data-overflowed');
    const items = [...selectedcontent.children].filter((el) => el.selected && el.getClientRects().length);
    const style = getComputedStyle(selectedcontent);
    const [inline, block] = style.writingMode.startsWith('horizontal') ? ['Width', 'Height'] : ['Height', 'Width'];
    // How tall the first line is doesn't matter. Lines after it have to fit.
    const line = style.flexWrap === 'nowrap' ? Infinity : items[0]?.[`offset${block}`] ?? 0;
    const overflows = () => selectedcontent[`scroll${inline}`] > selectedcontent[`client${inline}`]
      || selectedcontent[`scroll${block}`] > Math.max(line, selectedcontent[`client${block}`]);
    // What goes past the start isn't in the scroll size, so the items are packed at the start while they are measured.
    const { justifyContent } = selectedcontent.style;
    selectedcontent.style.justifyContent = 'start';
    for (let count = 1; count <= items.length && overflows(); count++) {
      items[items.length - count].setAttribute('data-overflowed', '');
      selectedcontent.setAttribute('data-overflow-count', count);
    }
    selectedcontent.style.justifyContent = justifyContent;
  }

  // An item that is selected or deselected appears or disappears, so its size changes. That covers changes by script.
  const observed = new WeakSet();
  const sizes = new ResizeObserver((entries) => {
    const changed = new Set(entries.map((entry) => entry.target.closest('selectedcontent')));
    requestAnimationFrame(() => changed.forEach((el) => el?.isConnected && fit(el)));
  });

  // ---- Keeping up with the page ----

  const roots = new Set([document]);
  const OBSERVED = {
    subtree: true, childList: true, attributes: true, attributeFilter: [ATTRIBUTE, 'multiple', 'id', 'disabled'],
  };

  function update() {
    for (const root of roots) {
      for (const selectedcontent of root.querySelectorAll('select[multiple] selectedcontent')) {
        fill(selectedcontent);
        if (!selectedcontent.matches('select > button selectedcontent')) continue;
        for (const el of [selectedcontent, ...selectedcontent.children]) {
          if (observed.has(el)) continue;
          observed.add(el);
          sizes.observe(el);
        }
      }
    }
  }

  // fill() changes the page too, so this runs once more after it and finds nothing left to do.
  const observer = new MutationObserver(update);
  observer.observe(document, OBSERVED);
  document.addEventListener('DOMContentLoaded', update);
  update();

  // ---- The default style sheet ----

  const style = document.createElement('style');
  style.textContent = `
    @layer select-multiple-polyfill {
      select[multiple] > button selectedcontent {
        display: flex; flex: 1; gap: 0.25em; min-inline-size: 0; white-space: nowrap;
      }
      select[multiple] > button selectedcontent > option { flex: none; }
      selectedcontent > option[data-overflowed] { position: absolute !important; visibility: hidden !important; }
      selectedcontent[data-overflow-count]::after { content: "+" attr(data-overflow-count); flex: none; }
      select[multiple] > :not(button) selectedcontent, select[multiple] > selectedcontent {
        display: flex; flex-wrap: wrap; gap: 0.25em; padding: 0.5em;
      }
    }`;
  (document.head ?? document.documentElement).prepend(style);

  // ---- Shadow trees ----

  const { attachShadow } = Element.prototype;
  Element.prototype.attachShadow = function (...args) {
    const root = attachShadow.apply(this, args);
    roots.add(root);
    observer.observe(root, OBSERVED);
    root.addEventListener('focusin', onFocusIn);
    root.append(style.cloneNode(true));
    return root;
  };
})();
