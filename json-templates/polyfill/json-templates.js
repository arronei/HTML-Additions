/**
 * Polyfill for the HTML `json`, `template`, `key`, and `bindattrs` attributes, as defined in ../spec/index.bs ("JSON Templates").
 *
 * Load it once, anywhere in the page:  <script src="json-templates.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't observe what a browser engine can, the code approximates; those spots are
 * marked `TODO:` and listed in README.md.
 */
(() => {
  'use strict';
  if ('json' in HTMLTemplateElement.prototype) return; // Native support.

  // §2.4 The nonce a template needs before it may load data. Script can't read the page's Content Security Policy,
  // so the nonce on this script's own tag stands in for it: a page that gives its scripts a nonce gives it here too.
  // TODO: arronei: a policy with a nonce that this script's tag doesn't carry goes unnoticed.
  const requiredNonce = document.currentScript?.nonce || '';
  const lacksARequiredNonce = (template) => requiredNonce !== '' && template.nonce !== requiredNonce;

  // §2.2, §3.2, §4.2, and §5.2 The IDL attributes
  Object.defineProperty(HTMLTemplateElement.prototype, 'json', {
    configurable: true,
    enumerable: true,
    get() {
      const value = this.getAttribute('json');
      if (value === null) return '';
      try { return new URL(value.trim(), this.baseURI).href; } catch { return value; }
    },
    set(value) { this.setAttribute('json', value); },
  });
  for (const [name, attribute] of [['template', 'template'], ['key', 'key']]) {
    Object.defineProperty(HTMLElement.prototype, name, {
      configurable: true,
      enumerable: true,
      get() { return this.getAttribute(attribute) ?? ''; },
      set(value) { this.setAttribute(attribute, value); },
    });
  }

  // §5.2 bindAttrs is a DOMTokenList. Script can't make one for a new attribute, so this class stands in. Its
  // prototype chain includes DOMTokenList.prototype, so instanceof works, and it overrides every member.
  const tokenLists = new WeakMap();
  const tokensOf = (element) => [...new Set((element.getAttribute('bindattrs') ?? '').split(/[\t\n\f\r ]+/).filter(Boolean))];
  const checkToken = (token) => {
    token = String(token);
    if (token === '') throw new DOMException('The token must not be empty.', 'SyntaxError');
    if (/[\t\n\f\r ]/.test(token)) throw new DOMException('The token must not contain whitespace.', 'InvalidCharacterError');
    return token;
  };
  class BindAttrsList {
    #element;
    constructor(element) { this.#element = element; }
    #set(tokens) { this.#element.setAttribute('bindattrs', tokens.join(' ')); }
    get length() { return tokensOf(this.#element).length; }
    get value() { return this.#element.getAttribute('bindattrs') ?? ''; }
    set value(value) { this.#element.setAttribute('bindattrs', value); }
    item(index) { return tokensOf(this.#element)[index] ?? null; }
    contains(token) { return tokensOf(this.#element).includes(String(token)); }
    add(...tokens) { this.#set([...new Set([...tokensOf(this.#element), ...tokens.map(checkToken)])]); }
    remove(...tokens) {
      tokens = tokens.map(checkToken);
      this.#set(tokensOf(this.#element).filter((token) => !tokens.includes(token)));
    }
    toggle(token, force) {
      token = checkToken(token);
      const has = this.contains(token);
      if (has && force !== true) { this.remove(token); return false; }
      if (!has && force !== false) { this.add(token); return true; }
      return has;
    }
    replace(token, newToken) {
      token = checkToken(token);
      newToken = checkToken(newToken);
      const tokens = tokensOf(this.#element);
      if (!tokens.includes(token)) return false;
      this.#set([...new Set(tokens.map((t) => (t === token ? newToken : t)))]);
      return true;
    }
    supports() { throw new TypeError('bindAttrs has no supported tokens.'); }
    forEach(callback, thisArg) { tokensOf(this.#element).forEach((token, index) => callback.call(thisArg, token, index, this)); }
    keys() { return tokensOf(this.#element).keys(); }
    values() { return tokensOf(this.#element).values(); }
    entries() { return tokensOf(this.#element).entries(); }
    [Symbol.iterator]() { return this.values(); }
    toString() { return this.value; }
  }
  Object.setPrototypeOf(BindAttrsList.prototype, DOMTokenList.prototype);
  Object.defineProperty(HTMLElement.prototype, 'bindAttrs', {
    configurable: true,
    enumerable: true,
    get() {
      if (!tokenLists.has(this)) tokenLists.set(this, new BindAttrsList(this));
      return tokenLists.get(this);
    },
    set(value) { this.setAttribute('bindattrs', value); }, // PutForwards=value
  });

  // §3.2 templateElement. explicitlySet holds the element set through it.
  const explicitlySet = new WeakMap();
  Object.defineProperty(HTMLElement.prototype, 'templateElement', {
    configurable: true,
    enumerable: true,
    get() { return getTheAttrAssociatedElement(this); },
    set(element) {
      if (element === null || element === undefined) {
        explicitlySet.delete(this);
        this.removeAttribute('template');
      } else {
        if (!(element instanceof Element)) throw new TypeError('templateElement must be an Element or null.');
        explicitlySet.set(this, element);
        this.setAttribute('template', ''); // The observer renders it.
      }
    },
  });

  // HTML's "get the attr-associated element", for the template attribute.
  function getTheAttrAssociatedElement(element) {
    const explicit = explicitlySet.get(element);
    // TODO: arronei: setting the attribute clears the explicit element in HTML. Script can't see an attribute change
    // synchronously, so an explicit element counts only while the attribute is still "".
    if (explicit && element.getAttribute('template') === '') {
      for (let root = element.getRootNode(); ; root = root.host.getRootNode()) {
        if (root.contains(explicit)) return explicit;
        if (!(root instanceof ShadowRoot)) return null;
      }
    }
    explicitlySet.delete(element);
    const id = element.getAttribute('template');
    if (!id) return null;
    const root = element.getRootNode();
    if (root instanceof Element) return root.id === id ? root : root.querySelector(`#${CSS.escape(id)}`);
    return root.getElementById?.(id) ?? null;
  }

  // §2.1 Each template's JSON data (a list, or undefined while loading) and fetch controller.
  const jsonData = new WeakMap();
  const controllers = new WeakMap();

  // §2.2 reload() and data. dataObjects holds the copy the getter returns.
  const dataObjects = new WeakMap();
  HTMLTemplateElement.prototype.reload = function reload() { updateJsonData(this); };
  Object.defineProperty(HTMLTemplateElement.prototype, 'data', {
    configurable: true,
    enumerable: true,
    get() {
      const items = jsonData.get(this);
      if (!items) return null;
      if (!dataObjects.has(this)) dataObjects.set(this, structuredClone(items));
      return dataObjects.get(this);
    },
    set(value) {
      controllers.get(this)?.abort();
      controllers.delete(this);
      dataObjects.delete(this);
      if (value === null || value === undefined) { jsonData.delete(this); return; }
      const text = JSON.stringify(value); // Throws for cycles and BigInt, as the spec's serializing does.
      if (text === undefined) throw new TypeError('The value can\'t be serialized to JSON.');
      const parsed = JSON.parse(text);
      jsonData.set(this, Array.isArray(parsed) ? parsed : [parsed]);
      for (const host of templateHosts(this)) renderTemplate(host);
    },
  });

  // §2.3 Update the JSON data
  async function updateJsonData(template) {
    controllers.get(template)?.abort();
    controllers.delete(template);
    jsonData.delete(template);
    dataObjects.delete(template);
    if (!template.isConnected || !template.hasAttribute('json')) return;
    if (lacksARequiredNonce(template)) {
      queueMicrotask(() => template.dispatchEvent(new Event('error')));
      return;
    }

    const controller = new AbortController();
    controllers.set(template, controller);
    let value;
    try {
      const response = await fetch(new URL(template.getAttribute('json').trim(), template.baseURI),
        { mode: 'cors', credentials: 'same-origin', signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      value = await response.json();
    } catch {
      if (controller.signal.aborted) return;
      controllers.delete(template);
      template.dispatchEvent(new Event('error'));
      return;
    }
    if (controller.signal.aborted) return;
    controllers.delete(template);
    jsonData.set(template, Array.isArray(value) ? value : [value]);
    for (const host of templateHosts(template)) renderTemplate(host);
    template.dispatchEvent(new Event('load'));
  }

  // §3.1 Referenced template and template hosts
  function referencedTemplate(host) {
    if (!host.isConnected) return null;
    const candidate = getTheAttrAssociatedElement(host);
    return candidate instanceof HTMLTemplateElement ? candidate : null;
  }

  // TODO: arronei: searches the template's own tree, not the shadow trees inside it.
  function templateHosts(template) {
    const root = template.getRootNode();
    if (!root.querySelectorAll) return [];
    return [...root.querySelectorAll('[template]')].filter((host) => referencedTemplate(host) === template);
  }

  // §6.2 Render a template
  function renderTemplate(host) {
    const template = referencedTemplate(host);
    const items = template && jsonData.get(template);
    if (!items) return;
    for (let ancestor = host.parentElement; ancestor; ancestor = ancestor.parentElement) {
      if (ancestor.hasAttribute('template') && referencedTemplate(ancestor) === template) return;
    }

    const fragment = new DocumentFragment();
    for (const item of items) {
      if (typeof item !== 'object' || item === null || Array.isArray(item)) continue;
      const clone = document.importNode(template.content, true);
      for (const element of clone.querySelectorAll('[key]')) {
        const key = element.getAttribute('key');
        if (Object.hasOwn(item, key)) bindValue(element, item[key]);
      }
      fragment.append(clone);
    }
    host.replaceChildren(fragment);
  }

  // §5.1 Bindable attribute names
  function bindableAttributeNames(element) {
    const names = (element.getAttribute('bindattrs') ?? '').split(/[\t\n\f\r ]+/).filter(Boolean);
    return new Set(element instanceof HTMLElement ? names.map((name) => name.toLowerCase()) : names);
  }

  // §6.3 Binding values
  const isMap = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

  function bindValue(element, value) {
    if (element.localName === 'script') return; // HTML and SVG scripts never receive data.
    if (!isMap(value)) return bindText(element, value);
    const allowed = bindableAttributeNames(element); // Read once, so data can't add to the list.
    for (const [name, propertyValue] of Object.entries(value)) {
      if (name === '#text') bindText(element, propertyValue);
      else bindAttribute(element, name, propertyValue, allowed);
    }
  }

  function bindText(element, value) {
    if (value === null) element.textContent = '';
    else if (typeof value !== 'object') element.textContent = String(value); // Arrays and objects are left alone.
  }

  function bindAttribute(element, name, value, allowed) {
    if (element instanceof HTMLElement) name = name.toLowerCase();
    if (!allowed.has(name)) return;
    if (name.startsWith('on') || ['srcdoc', 'is', 'nonce', 'bindattrs'].includes(name)) return;
    if (element.namespaceURI === 'http://www.w3.org/2000/svg'
        && ['animate', 'animateMotion', 'animateTransform', 'set'].includes(element.localName)) return;
    try {
      if (value === false || value === null) return element.removeAttribute(name);
      if (typeof value === 'object') return;
      const text = value === true ? '' : String(value);
      if (URL.parse(text)?.protocol === 'javascript:') return;
      element.setAttribute(name, text);
    } catch {} // TODO: arronei: setAttribute throwing stands in for the spec's "valid attribute local name" check.
  }

  // When to load and render. Rendering is queued (a microtask here), never run inside insertion.
  // TODO: arronei: observes the document only; templates and hosts inside shadow roots aren't picked up.
  function connected(node) {
    if (!(node instanceof Element) || !node.isConnected) return;
    for (const element of [node, ...node.querySelectorAll('template[json], [template]')]) {
      if (element instanceof HTMLTemplateElement && element.hasAttribute('json')) updateJsonData(element);
      if (element.hasAttribute('template')) renderTemplate(element);
    }
  }

  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'childList') {
        record.addedNodes.forEach(connected);
        // A removed template stops loading; its data is simply dropped, as the spec requires.
        for (const node of record.removedNodes) {
          if (node instanceof Element && !node.isConnected) {
            for (const t of [node, ...node.querySelectorAll('template[json]')]) {
              if (t instanceof HTMLTemplateElement) updateJsonData(t);
            }
          }
        }
        continue;
      }
      const element = record.target;
      if (!element.isConnected) continue;
      if (record.attributeName === 'json' && element instanceof HTMLTemplateElement) updateJsonData(element);
      else if (record.attributeName === 'template' && element.hasAttribute('template')) renderTemplate(element);
      else if (record.attributeName === 'id' && element instanceof HTMLTemplateElement) {
        templateHosts(element).forEach(renderTemplate);
      }
    }
  }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['json', 'template', 'id'] });

  connected(document.documentElement);
})();
