/**
 * Polyfill for the HTML `json`, `template`, `key`, and `bindattrs` attributes, as defined in ../spec/index.bs ("JSON Templates").
 *
 * Load it once, anywhere in the page:  <script src="json-templates.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't observe what a browser engine can, the code approximates; those spots are
 * marked `TODO:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('json' in HTMLTemplateElement.prototype) return; // Native support.

  // §2.4 The nonce a template needs before it may load data. Script can't read the page's Content Security Policy,
  // so the nonce on this script's own tag stands in for it: a page that gives its scripts a nonce gives it here too.
  // TODO: arronei: a policy with a nonce that this script's tag doesn't carry goes unnoticed.
  const requiredNonce = document.currentScript?.nonce || '';
  const lacksARequiredNonce = (template) => requiredNonce !== '' && (template.nonce !== requiredNonce || nonceMayBeStolen(template));
  // A tag that injected markup left open takes in the page's next tag, and its nonce, as attributes.
  // TODO: arronei: the spec also refuses a tag that had an attribute twice, which script can't see.
  const nonceMayBeStolen = (element) =>
    [...element.attributes].some(({ name, value }) => /<(link|script|style|template)/i.test(`${name} ${value}`));

  // §2.2, §3.2, §4.2, and §5.2 The IDL attributes
  Object.defineProperty(HTMLTemplateElement.prototype, 'json', {
    configurable: true,
    enumerable: true,
    get() {
      const value = this.getAttribute('json');
      if (value === null) return '';
      try { return new URL(value.trim(), this.baseURI).href; } catch { return value; }
    },
    set(value) { this.setAttribute('json', `${value}`.toWellFormed()); },
  });
  for (const [name, attribute] of [['template', 'template'], ['templateKey', 'key']]) {
    Object.defineProperty(HTMLElement.prototype, name, {
      configurable: true,
      enumerable: true,
      get() { return this.getAttribute(attribute) ?? ''; },
      set(value) {
        if (attribute === 'template') explicitlySet.delete(this);
        this.setAttribute(attribute, value);
      },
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
    #set(tokens) {
      if (tokens.length || this.#element.hasAttribute('bindattrs')) this.#element.setAttribute('bindattrs', tokens.join(' '));
    }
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
      let list;
      if (value !== null && value !== undefined) {
        const text = JSON.stringify(value); // Throws for cycles and BigInt, as the spec's serializing does.
        if (text === undefined) throw new TypeError('The value can\'t be serialized to JSON.');
        list = toList(JSON.parse(text));
      }
      controllers.get(this)?.abort();
      controllers.delete(this);
      dataObjects.delete(this);
      if (!list) { jsonData.delete(this); return; }
      jsonData.set(this, list);
      for (const host of templateHosts(this)) renderTemplate(host);
    },
  });

  // A list is the data, and any other value is a list of one.
  const toList = (value) => (Array.isArray(value) ? value : [value]);

  // The template's URL, or null. An anchor in the same document parses it with that document's encoding and base URL.
  function dataUrl(template) {
    const value = template.getAttribute('json').trim();
    const anchor = template.ownerDocument.createElement('a');
    anchor.setAttribute('href', value);
    return value ? URL.parse(anchor.href)?.href : null;
  }

  // §2.3 Update the JSON data
  async function updateJsonData(template) {
    controllers.get(template)?.abort();
    controllers.delete(template);
    jsonData.delete(template);
    dataObjects.delete(template);
    // A document with no browsing context, such as DOMParser's, has no defaultView.
    if (!template.isConnected || !template.ownerDocument.defaultView || !template.hasAttribute('json')) return;
    const url = lacksARequiredNonce(template) ? null : dataUrl(template);
    if (!url) {
      setTimeout(() => template.dispatchEvent(new Event('error')));
      return;
    }

    const controller = new AbortController();
    controllers.set(template, controller);
    let list;
    try {
      const response = await fetch(url, { mode: 'cors', credentials: 'same-origin', signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      list = toList(await response.json());
    } catch {
      if (controller.signal.aborted) return;
      controllers.delete(template);
      template.dispatchEvent(new Event('error'));
      return;
    }
    if (controller.signal.aborted) return;
    controllers.delete(template);
    jsonData.set(template, list);
    for (const host of templateHosts(template)) renderTemplate(host);
    template.dispatchEvent(new Event('load'));
  }

  // §3.1 Referenced template and template hosts
  const HTML_NAMESPACE = 'http://www.w3.org/1999/xhtml';
  function referencedTemplate(host) {
    if (host.namespaceURI !== HTML_NAMESPACE) return null;
    const candidate = getTheAttrAssociatedElement(host);
    return candidate instanceof HTMLTemplateElement ? candidate : null;
  }

  // In shadow-including tree order: an element, its shadow tree, its children.
  // TODO: arronei: closed shadow trees can't be searched.
  function templateHosts(template, tree = template.getRootNode()) {
    return [...tree.querySelectorAll('*')].flatMap((element) => [
      ...(element.hasAttribute('template') && referencedTemplate(element) === template ? [element] : []),
      ...(element.shadowRoot ? templateHosts(template, element.shadowRoot) : []),
    ]);
  }

  // §6.2 Render a template. renderedData holds the list that each host shows.
  const renderedData = new WeakMap();
  function renderTemplate(host) {
    const template = referencedTemplate(host);
    const items = template && jsonData.get(template);
    if (!items) return;
    // A shadow root's parent, for this check, is its host.
    for (let ancestor = host.parentNode ?? host.host; ancestor; ancestor = ancestor.parentNode ?? ancestor.host) {
      if (ancestor instanceof Element && ancestor.hasAttribute('template') && referencedTemplate(ancestor) === template) return;
    }
    if (renderedData.get(host) === items) return;

    const fragment = new DocumentFragment();
    for (const item of items) {
      if (typeof item !== 'object' || item === null || Array.isArray(item)) continue;
      const clone = host.ownerDocument.importNode(template.content, true);
      guardScripts(clone);
      for (const element of clone.querySelectorAll('[key]')) {
        const key = element.getAttribute('key');
        if (Object.hasOwn(item, key)) bindValue(element, item[key]);
      }
      fragment.append(clone);
    }
    renderedData.set(host, items);
    host.replaceChildren(fragment);
  }

  // §6.3 Scripts in the copies. This script inserts them, so 'strict-dynamic' would trust them. On a page with a
  // policy, one that doesn't carry the nonce is replaced by one that never runs: a script that innerHTML makes is inert.
  // TODO: arronei: script can't read the policy, so one that the policy allows by its URL or hash doesn't run either.
  // Where the page enforces Trusted Types, the two strings below, which never hold data, need a policy of this script's own.
  // TODO: arronei: a page whose trusted-types directive doesn't allow this policy's name can't render templates with scripts.
  let own = { createHTML: String, createScript: String };
  try { own = window.trustedTypes?.createPolicy('json-templates-polyfill', own) ?? own; } catch {}
  const policyBlocksInlineScript = () => { // Such a policy blocks event handler attributes too, and those can be tried.
    const probe = document.createElement('p');
    probe.setAttribute('onclick', own.createScript('0'));
    return probe.onclick === null;
  };
  function guardScripts(tree) {
    for (const element of tree.querySelectorAll('*')) {
      if (element.shadowRoot) guardScripts(element.shadowRoot);
      if (element.localName !== 'script') continue;
      if (requiredNonce === '' ? !policyBlocksInlineScript() : element.nonce === requiredNonce && !nonceMayBeStolen(element)) continue;
      const holder = document.createElement('template');
      holder.innerHTML = own.createHTML(element.namespaceURI === HTML_NAMESPACE ? '<script></script>' : '<svg><script></script></svg>');
      const inert = holder.content.querySelector('script');
      for (const attribute of element.attributes) inert.setAttributeNode(attribute.cloneNode());
      inert.append(...element.childNodes);
      element.replaceWith(inert);
    }
  }

  // §5.1 Bindable attribute names
  // Names are ASCII lowercased on an HTML element in an HTML document.
  const attributeName = (element, name) => (element.namespaceURI === HTML_NAMESPACE && element.ownerDocument.contentType === 'text/html'
    ? name.replace(/[A-Z]+/g, (letters) => letters.toLowerCase()) : name);

  function bindableAttributeNames(element) {
    const names = (element.getAttribute('bindattrs') ?? '').split(/[\t\n\f\r ]+/).filter(Boolean);
    return new Set(names.map((name) => attributeName(element, name)));
  }

  // §6.4 Binding values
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

  // These elements are serialized without escaping, so text in them that could start a tag or a comment is refused.
  const UNESCAPED = ['style', 'noscript', 'xmp', 'iframe', 'noembed', 'noframes', 'plaintext'];

  function bindText(element, value) {
    if (element.namespaceURI === HTML_NAMESPACE && UNESCAPED.includes(element.localName) && /<[a-z!/?]/i.test(value)) return;
    if (value === null) element.textContent = '';
    else if (typeof value !== 'object') element.textContent = String(value); // Arrays and objects are left alone.
  }

  function bindAttribute(element, name, value, allowed) {
    name = attributeName(element, name);
    if (!allowed.has(name)) return;
    // Refused in any case: a name that keeps its case on an SVG element works once the page parses it again as HTML.
    if (/^(?:on.*|srcdoc|is|nonce|http-equiv|bindattrs)$/is.test(name)) return;
    if (element.namespaceURI === 'http://www.w3.org/2000/svg'
        && ['animate', 'animateMotion', 'animateTransform', 'set'].includes(element.localName)) return;
    // A base element changes where the page's scripts load from, a pragma can send the page elsewhere, and a meta
    // with a name can set a policy for the whole page.
    if (element.namespaceURI === HTML_NAMESPACE && (element.localName === 'base' || (element.localName === 'meta'
        && (name === 'name' || element.hasAttribute('http-equiv') || element.hasAttribute('name'))))) return;
    try {
      if (value === false || value === null) return element.removeAttribute(name);
      if (typeof value === 'object') return;
      const text = value === true ? '' : String(value);
      if (URL.parse(text)?.protocol === 'javascript:') return;
      element.setAttribute(name, text);
    } catch {} // TODO: arronei: setAttribute throwing stands in for the spec's "valid attribute local name" check.
  }

  // §2.3 and §6.1 When to load and render. Rendering waits for a task, and never runs inside insertion.
  // TODO: arronei: observes the document only; templates and hosts inside shadow roots aren't picked up.
  const templatesIn = (node) => elementsIn(node, 'template');
  const elementsIn = (node, selector) => (node instanceof Element
    ? [node, ...node.querySelectorAll(selector)].filter((element) => element.matches(selector)) : []);

  // Loads and renders for a set of changes, once for each element, however many of the changes touch it.
  function update(templates, hosts) {
    for (const template of templates) updateJsonData(template);
    if (hosts.size) setTimeout(() => hosts.forEach((host) => { if (host.isConnected) renderTemplate(host); }));
  }

  new MutationObserver((records) => {
    const templates = new Set();
    const hosts = new Set();
    for (const { type, target, attributeName, addedNodes, removedNodes } of records) {
      if (type === 'childList') {
        // A template with json loads when it is inserted, and drops its data when it is removed. One without keeps it.
        for (const node of [...addedNodes, ...removedNodes]) {
          for (const template of templatesIn(node)) if (template.hasAttribute('json')) templates.add(template);
        }
        for (const node of addedNodes) {
          for (const host of elementsIn(node, '[template]')) hosts.add(host);
          for (const template of templatesIn(node)) if (template.isConnected) templateHosts(template).forEach((host) => hosts.add(host));
        }
      } else if (attributeName === 'json' && target instanceof HTMLTemplateElement) templates.add(target);
      else if (attributeName === 'template') hosts.add(target);
      else if (attributeName === 'id' && target instanceof HTMLTemplateElement) templateHosts(target).forEach((host) => hosts.add(host));
    }
    update(templates, hosts);
  }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['json', 'template', 'id'] });

  update(templatesIn(document.documentElement).filter((template) => template.hasAttribute('json')),
    new Set(elementsIn(document.documentElement, '[template]')));
})();
