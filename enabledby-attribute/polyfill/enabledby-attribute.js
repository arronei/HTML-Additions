/**
 * Polyfill for the HTML `enabledby` attribute, as defined in ../spec/index.bs ("The Enabledby Attribute").
 *
 * Load it once, in the <head>:  <script src="enabledby-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Script can't add a pseudo-class or an internal disabled state, so the polyfill stands in for them:
 * `[data-dormant]` for `:dormant`, and a `disabled` attribute it adds and removes itself. Those spots,
 * and the other approximations, are marked `TODO:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('enabledBy' in HTMLElement.prototype) return; // Native support.

  const CONTROLS = 'button, input, select, textarea, fieldset';

  // §2.2 The IDL attributes. Element reflection keeps the explicitly set element while the attribute is "".
  // TODO: arronei: setting the attribute to "" with setAttribute should forget the explicitly set element, and doesn't.
  const explicit = new WeakMap();
  Object.defineProperties(HTMLElement.prototype, {
    enabledBy: {
      configurable: true, enumerable: true,
      get() { return this.getAttribute('enabledby') ?? ''; },
      set(value) { this.setAttribute('enabledby', value); },
    },
    enabledByElement: {
      configurable: true, enumerable: true,
      get() { return controllingElement(this); },
      set(value) {
        if (value == null) {
          explicit.delete(this);
          this.removeAttribute('enabledby');
        } else if (value instanceof Element) {
          this.setAttribute('enabledby', '');
          explicit.set(this, value);
        } else {
          throw new TypeError('enabledByElement must be an Element or null.');
        }
      },
    },
  });

  // §2.1 The controlling element: the attr-associated element for enabledby.
  function controllingElement(el) {
    const id = el.getAttribute('enabledby');
    if (id === null) return null;
    const set = explicit.get(el);
    if (set && id === '') {
      // In scope if it's a descendant of one of el's shadow-including ancestors.
      for (let root = el.getRootNode(); ; root = root.host.getRootNode()) {
        if (root.contains(set)) return set;
        if (!root.host) return null;
      }
    }
    if (!id) return null;
    const root = el.getRootNode();
    return (root.getElementById ? root.getElementById(id) : root.querySelector?.(`[id="${CSS.escape(id)}"]`)) ?? null;
  }

  // §3.1 Is dormant
  function isDormant(el, path = []) {
    if (!el.hasAttribute('enabledby')) return false;
    if (path.includes(el)) return true;
    const controller = controllingElement(el);
    return !controller || !isOn(controller, [...path, el]);
  }

  // §3.1 Is on
  function isOn(controller, path) {
    for (let a = controller; a; a = a.parentElement) if (isDormant(a, path)) return false;
    const control = controller instanceof HTMLOptionElement ? controller.closest('select') ?? controller : controller;
    if (disabledWithoutDormancy(control)) return false;
    if (controller instanceof HTMLInputElement && (controller.type === 'checkbox' || controller.type === 'radio')) return controller.checked;
    if (controller instanceof HTMLOptionElement) return controller.selected;
    if (controller.matches('input, select, textarea')) return controller.value !== '';
    return false;
  }

  // HTML's "disabled", ignoring the disabled attributes this polyfill added. TODO: arronei: skips form-associated custom elements.
  const ours = new WeakSet();
  const authorDisabled = (el) => el.hasAttribute('disabled') && !ours.has(el);
  function disabledWithoutDormancy(el) {
    if (!el.matches(CONTROLS)) return false;
    if (authorDisabled(el)) return true;
    for (let f = el.parentElement?.closest('fieldset'); f; f = f.parentElement?.closest('fieldset')) {
      if (authorDisabled(f) && !f.querySelector(':scope > legend')?.contains(el)) return true;
    }
    return false;
  }

  // §3.2 Changes to disabled form controls: the disabled IDL attribute ignores the polyfill's own attributes.
  for (const { prototype } of [HTMLButtonElement, HTMLInputElement, HTMLSelectElement, HTMLTextAreaElement, HTMLFieldSetElement]) {
    const disabled = Object.getOwnPropertyDescriptor(prototype, 'disabled');
    Object.defineProperty(prototype, 'disabled', {
      ...disabled,
      get() { return !ours.has(this) && disabled.get.call(this); },
      set(value) {
        ours.delete(this);
        disabled.set.call(this, value);
        updateDormancy();
      },
    });
  }

  // §3.3 The :dormant pseudo-class, as [data-dormant], with the user agent's rule at zero specificity.
  const style = document.createElement('style');
  style.textContent = ':where([data-dormant]) { display: none; }';
  (document.head ?? document.documentElement).prepend(style);

  // :dormant in the selectors script passes in. TODO: arronei: style sheets still need [data-dormant].
  const dormantSelector = (selectors) => String(selectors).replace(/:dormant(?![\w-])/g, '[data-dormant]');
  for (const [prototype, names] of [
    [Element.prototype, ['matches', 'closest', 'querySelector', 'querySelectorAll']],
    [Document.prototype, ['querySelector', 'querySelectorAll']],
    [DocumentFragment.prototype, ['querySelector', 'querySelectorAll']],
  ]) {
    for (const name of names) {
      const original = prototype[name];
      prototype[name] = function (selectors) { return original.call(this, dormantSelector(selectors)); };
    }
  }

  // A disabled attribute the author changed is theirs from then on.
  function takeAuthorRecords(records) {
    for (const { attributeName, target } of records) {
      if (attributeName === 'disabled') ours.delete(target);
      if (attributeName === 'enabledby' && !target.hasAttribute('enabledby')) reported.delete(target);
    }
  }

  // Applies §3.1-§3.4 to the whole document.
  // TODO: arronei: recomputes every [enabledby] element on any change, O(elements x depth); track dependencies if pages need it.
  // TODO: arronei: doesn't see into shadow roots.
  function updateDormancy() {
    takeAuthorRecords(observer.takeRecords());
    const focused = document.activeElement; // Read first: disabling the focused control blurs it.
    const dormant = new Set([...document.querySelectorAll('[enabledby]')].filter((el) => isDormant(el)));
    const off = new Set();
    for (const el of dormant) for (const c of [el, ...el.querySelectorAll(CONTROLS)]) if (c.matches(CONTROLS)) off.add(c);

    for (const el of document.querySelectorAll('[enabledby], [data-dormant]')) el.toggleAttribute('data-dormant', dormant.has(el));
    for (const el of off) {
      if (!el.hasAttribute('disabled')) {
        el.setAttribute('disabled', '');
        ours.add(el);
      }
    }
    for (const el of document.querySelectorAll('[disabled]')) {
      if (ours.has(el) && !off.has(el)) {
        el.removeAttribute('disabled');
        ours.delete(el);
      }
    }
    observer.takeRecords(); // Our own changes.
    moveFocusOutOfDormantSubtrees(focused);
    queueDormancyReport();
  }

  // §3.4 The dormantchange event: changes are gathered up and reported at the next frame. The first report for an
  // element only records its state.
  const reported = new WeakMap(); // element to 'dormant' or 'enabled'
  let reportQueued = false;
  function queueDormancyReport() {
    if (reportQueued) return;
    reportQueued = true;
    requestAnimationFrame(() => {
      reportQueued = false;
      for (const el of document.querySelectorAll('[enabledby]')) {
        const state = el.hasAttribute('data-dormant') ? 'dormant' : 'enabled';
        const old = reported.get(el);
        reported.set(el, state);
        if (old === undefined || old === state) continue;
        el.dispatchEvent(new ToggleEvent('dormantchange', { oldState: old, newState: state }));
      }
    });
  }

  // TODO: arronei: the ondormantchange content attribute isn't supported, only the property.
  const handlers = new WeakMap();
  Object.defineProperty(HTMLElement.prototype, 'ondormantchange', {
    configurable: true,
    enumerable: true,
    get() { return handlers.get(this) ?? null; },
    set(value) {
      if (handlers.has(this)) this.removeEventListener('dormantchange', handlers.get(this));
      handlers.delete(this);
      if (typeof value !== 'function') return;
      handlers.set(this, value);
      this.addEventListener('dormantchange', value);
    },
  });

  // §3.5 Focus. TODO: arronei: runs at once, not in "update the rendering".
  function moveFocusOutOfDormantSubtrees(focused) {
    for (let a = focused; a; a = a.parentElement) {
      if (!a.hasAttribute('data-dormant')) continue;
      const controller = controllingElement(a);
      controller?.focus();
      if (controller && document.activeElement === controller) return;
    }
  }

  // Script changes to a controlling element's state update at once, like the user's.
  const patch = (Class, name) => {
    const descriptor = Object.getOwnPropertyDescriptor(Class.prototype, name);
    Object.defineProperty(Class.prototype, name, {
      ...descriptor,
      set(value) {
        descriptor.set.call(this, value);
        updateDormancy();
      },
    });
  };
  patch(HTMLInputElement, 'checked');
  patch(HTMLInputElement, 'value');
  patch(HTMLSelectElement, 'value');
  patch(HTMLSelectElement, 'selectedIndex');
  patch(HTMLTextAreaElement, 'value');
  patch(HTMLOptionElement, 'selected');

  // The user's changes. Capturing, so input and change listeners see the result.
  document.addEventListener('input', updateDormancy, true);
  document.addEventListener('change', updateDormancy, true);

  // The reset event fires before the controls are reset.
  document.addEventListener('reset', () => setTimeout(updateDormancy), true);

  // Markup and attribute changes. Mutation observers run a microtask late.
  const observer = new MutationObserver((records) => {
    takeAuthorRecords(records);
    updateDormancy();
  });
  observer.observe(document, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['enabledby', 'id', 'disabled', 'checked', 'selected', 'value', 'type', 'multiple'],
  });

  updateDormancy();
})();
