// Polyfill for multipletemplate, command="deselect", and ::overflow-count on <selectedcontent>. See ../spec/ and
// README.md. The browser itself has to support base appearance for <select multiple size="1"> and clone the options.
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
    if (id === '') {
      const set = explicit.get(selectedcontent);
      return set?.getRootNode() === root ? set : null;
    }
    return root.querySelector?.(`template[id="${CSS.escape(id)}"]`) ?? null;
  }

  // The browser's clone -> the template it was filled from, and the option's contents, for when the template changes.
  const filled = new WeakMap();

  function fill(selectedcontent) {
    const template = templateFor(selectedcontent);
    for (const clone of selectedcontent.children) {
      if (clone.localName !== 'option') continue;
      const before = filled.get(clone);
      if ((before?.template ?? null) === template) continue;
      const label = before?.label ?? clone.label;
      const contents = before?.contents ?? (clone.hasChildNodes() ? [...clone.childNodes] : [label]);
      filled.set(clone, { template, label, contents });
      if (!template) {
        clone.replaceChildren(...contents);
        continue;
      }
      const copy = document.importNode(template.content, true);
      for (const el of copy.querySelectorAll(EXCLUDED)) el.remove();
      for (const button of copy.querySelectorAll(DESELECT)) button.ariaDescription ??= label;
      copy.querySelector('slot')?.replaceWith(...contents);
      clone.replaceChildren(copy);
    }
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

  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest(DESELECT) : null;
    const clone = button?.closest('selectedcontent > option');
    if (!clone || button.hasAttribute('commandfor') || event.defaultPrevented) return;

    const selectedcontent = clone.parentElement;
    const select = selectedcontent.closest('select[multiple]');
    // The browser clones every option in order, and select.options leaves the clones out, so the indexes match.
    const option = select?.options[[...selectedcontent.children].indexOf(clone)];
    if (!option?.selected || option.matches(':disabled')) return;

    const command = new CommandEvent('command', { cancelable: true, command: 'deselect', source: button });
    if (!option.dispatchEvent(command)) return;

    const shown = [...selectedcontent.children].filter((el) => el.selected);
    const at = shown.indexOf(clone);
    const neighbor = shown[at + 1] ?? shown[at - 1];
    const hadFocus = clone.contains(document.activeElement);

    option.selected = false;
    select.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
    if (hadFocus) (neighbor?.querySelector(DESELECT) ?? option).focus();
  });

  // ---- ::overflow-count, as a data-overflow-count attribute ----

  // TODO: arronei: hides one item at a time and measures after each, which is slow with hundreds of selected items.
  // Search for the number that fits by halves if that matters.
  function fit(selectedcontent) {
    const items = [...selectedcontent.children].filter((el) => el.selected);
    selectedcontent.removeAttribute('data-overflow-count');
    for (const el of selectedcontent.children) el.removeAttribute('data-overflowed');
    for (let count = 1; count <= items.length && selectedcontent.scrollWidth > selectedcontent.clientWidth; count++) {
      items[items.length - count].setAttribute('data-overflowed', '');
      selectedcontent.setAttribute('data-overflow-count', count);
    }
  }

  // An item that is selected or deselected appears or disappears, so its size changes. That covers changes by script.
  const observed = new WeakSet();
  const sizes = new ResizeObserver((entries) => {
    const changed = new Set(entries.map((entry) => entry.target.closest('selectedcontent')));
    requestAnimationFrame(() => changed.forEach((el) => el?.isConnected && fit(el)));
  });

  // ---- Keeping up with the page ----

  function update() {
    for (const selectedcontent of document.querySelectorAll('select[multiple] selectedcontent')) {
      fill(selectedcontent);
      if (!selectedcontent.matches('select > button selectedcontent')) continue;
      for (const el of [selectedcontent, ...selectedcontent.children]) {
        if (observed.has(el)) continue;
        observed.add(el);
        sizes.observe(el);
      }
    }
  }

  // fill() changes the page too, so this runs once more after it and finds nothing left to do.
  new MutationObserver(update).observe(document, {
    subtree: true, childList: true, attributes: true, attributeFilter: [ATTRIBUTE, 'multiple', 'id'],
  });
  update();

  // ---- The default style sheet ----

  const style = document.createElement('style');
  style.textContent = `
    @layer select-multiple-polyfill {
      select[multiple] > button selectedcontent {
        display: flex; flex: 1; gap: 0.25em; min-inline-size: 0; overflow: hidden; white-space: nowrap;
      }
      select[multiple] > button selectedcontent > option { flex: none; }
      selectedcontent > option[data-overflowed] { position: absolute !important; visibility: hidden !important; }
      selectedcontent[data-overflow-count]::after { content: "+" attr(data-overflow-count); flex: none; }
      select[multiple] > :not(button) selectedcontent, select[multiple] > selectedcontent {
        display: flex; flex-wrap: wrap; gap: 0.25em; padding: 0.5em;
      }
    }`;
  (document.head ?? document.documentElement).prepend(style);
})();
