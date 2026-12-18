// Polyfill for the tree, branch, and leaf elements. See ../spec/index.bs.
//
// Load it with a plain <script> anywhere in the page. It does nothing in a browser that has HTMLTreeElement. It
// can't add ::tree-toggle, ::tree-group, :selected, :current-entry, or :loading, and it adds attributes and a toggle
// element to the markup to make it work; see the README for what differs from the spec.
(() => {
  'use strict';
  if ('HTMLTreeElement' in window) return;

  const HTML = 'http://www.w3.org/1999/xhtml';
  const isHTML = (node, name) => node?.nodeType === 1 && node.localName === name && node.namespaceURI === HTML;
  const isTree = (node) => isHTML(node, 'tree');
  const isBranch = (node) => isHTML(node, 'branch');
  const isLeaf = (node) => isHTML(node, 'leaf');
  // An entry is a branch or a leaf.
  const isEntry = (node) => isBranch(node) || isLeaf(node);
  const ours = (node) => node?.nodeType === 1 && node.hasAttribute('data-tree-polyfill');

  // 2 and 3. The structure: child entries, the tree an entry belongs to, folders, levels, and rows.
  // A leaf holds no entries: branches and leaves inside one aren't part of the tree.
  const childEntries = (parent) => (isLeaf(parent) ? [] : [...parent.children].filter(isEntry));
  const parentEntry = (entry) => (isBranch(entry.parentNode) ? entry.parentNode : null);

  function treeOf(entry) {
    if (!isEntry(entry)) return isTree(entry) ? entry : null;
    let node = entry.parentNode;
    while (isBranch(node)) node = node.parentNode;
    return isTree(node) ? node : null;
  }

  function allEntries(parent, list = []) {
    for (const entry of childEntries(parent)) {
      list.push(entry);
      allEntries(entry, list);
    }
    return list;
  }

  // A branch is a folder whatever it holds, so an empty one keeps its toggle.
  const isFolder = isBranch;
  const isOpen = (entry) => isFolder(entry) && entry.hasAttribute('open');
  const disabled = (entry) => entry.hasAttribute('disabled');

  function levelOf(entry) {
    let level = 1;
    for (let parent = parentEntry(entry); parent; parent = parentEntry(parent)) level++;
    return level;
  }

  // The visible entries: those whose ancestor entries are all open folders, in tree order.
  function visibleEntries(parent, list = []) {
    for (const entry of childEntries(parent)) {
      list.push(entry);
      if (isOpen(entry)) visibleEntries(entry, list);
    }
    return list;
  }

  function isVisible(entry) {
    for (let parent = parentEntry(entry); parent; parent = parentEntry(parent)) if (!isOpen(parent)) return false;
    return true;
  }

  // An entry's row is its first label child. The polyfill makes one when there is none.
  function rowOf(entry) {
    const rows = [...entry.children].filter((child) => isHTML(child, 'label'));
    return rows.find((row) => !ours(row)) ?? rows[0] ?? null;
  }

  function rowText(entry) {
    return (rowOf(entry)?.textContent ?? '').trim().replace(/\s+/g, ' ');
  }

  const selectable = (tree) => {
    const value = tree.getAttribute('selectable')?.toLowerCase();
    return value === 'single' || value === 'multiple' ? value : 'none';
  };
  const isSelected = (entry, tree = treeOf(entry)) =>
    Boolean(tree) && selectable(tree) !== 'none' && entry.hasAttribute('selected');
  const selectedEntries = (tree) => allEntries(tree).filter((entry) => isSelected(entry, tree));
  const currentEntry = (tree) => allEntries(tree).findLast((entry) => entry.hasAttribute('current')) ?? null;

  // 3.3 Exclusivity: one current entry in a tree, and one selected entry in a single-selection tree.
  function clearOthers(entry, attribute) {
    const tree = treeOf(entry);
    if (!tree) return;
    for (const other of allEntries(tree)) if (other !== entry && other.hasAttribute(attribute)) other.removeAttribute(attribute);
  }

  function enforce(tree) {
    const entries = allEntries(tree);
    const keepLast = (attribute) => entries.filter((entry) => entry.hasAttribute(attribute)).slice(0, -1)
      .forEach((entry) => entry.removeAttribute(attribute));
    keepLast('current');
    if (selectable(tree) === 'single') keepLast('selected');
  }

  // 4.1 The active entry: the one entry in the tab order. The map holds each tree's last focused entry.
  const active = new WeakMap();
  function activeEntry(tree) {
    let entry = active.get(tree);
    if (entry && treeOf(entry) === tree) {
      while (!isVisible(entry)) entry = parentEntry(entry);
      return entry;
    }
    active.delete(tree);
    const visible = visibleEntries(tree);
    return visible.find((candidate) => candidate.hasAttribute('current')) ??
      visible.find((candidate) => isSelected(candidate, tree)) ?? visible[0] ?? null;
  }

  // 3.5 Events: toggle events are queued and coalesced per entry, like details' toggle events.
  const pendingToggle = new WeakMap();
  function queueToggle(entry, oldState, newState) {
    const pending = pendingToggle.get(entry);
    if (pending) {
      oldState = pending.oldState;
      clearTimeout(pending.timer);
    }
    const timer = setTimeout(() => {
      pendingToggle.delete(entry);
      entry.dispatchEvent(new ToggleEvent('toggle', { oldState, newState, bubbles: true }));
    });
    pendingToggle.set(entry, { oldState, timer });
  }

  // Rendering and accessibility. The polyfill writes the roles, states, and positions as ARIA attributes, hides the
  // entries of closed folders with hidden="until-found", and keeps one entry in the tab order.
  let nextId = 0;
  const ensureId = (element) => element.id || (element.id = `tree-polyfill-${++nextId}`);
  const wasOpen = new WeakSet();
  const rendered = new WeakSet();
  const CONTROLS = 'a[href], button, input, select, textarea, [tabindex], [contenteditable]';

  function setAttr(element, name, value) {
    if (value === null) {
      if (element.hasAttribute(name)) element.removeAttribute(name);
    } else if (element.getAttribute(name) !== String(value)) element.setAttribute(name, value);
  }

  function render(tree) {
    rendered.add(tree);
    enforce(tree);
    const mode = selectable(tree);
    setAttr(tree, 'role', 'tree');
    setAttr(tree, 'aria-multiselectable', mode === 'multiple' ? 'true' : null);
    const focused = document.activeElement;
    const hadFocus = isEntry(focused) && treeOf(focused) === tree;
    renderEntries(tree, tree, 1, mode, true);
    const target = activeEntry(tree);
    for (const entry of allEntries(tree)) {
      entry.tabIndex = entry === target ? 0 : -1;
      // Controls in a row are in the tab order only while their entry is the active one.
      for (const control of rowOf(entry)?.querySelectorAll(CONTROLS) ?? []) {
        if (entry === target) {
          if (control.hasAttribute('data-tree-tabindex')) {
            setAttr(control, 'tabindex', control.getAttribute('data-tree-tabindex') || null);
            control.removeAttribute('data-tree-tabindex');
          }
        } else if (!control.hasAttribute('data-tree-tabindex')) {
          control.setAttribute('data-tree-tabindex', control.getAttribute('tabindex') ?? '');
          control.setAttribute('tabindex', '-1');
        }
      }
    }
    if (hadFocus && target && !isVisible(focused)) target.focus();
  }

  function renderEntries(parent, tree, level, mode, shown) {
    const entries = childEntries(parent);
    entries.forEach((entry, index) => {
      let row = rowOf(entry);
      const generated = [...entry.children].find((child) => child.getAttribute('data-tree-polyfill') === 'label');
      if (generated && row !== generated) generated.remove();
      if (!row) {
        row = document.createElement('label');
        row.setAttribute('data-tree-polyfill', 'label');
        row.textContent = 'Entry';
        entry.prepend(row);
      }
      let toggle = row.firstElementChild;
      if (toggle?.getAttribute('data-tree-polyfill') !== 'toggle') {
        row.querySelector(':scope > [data-tree-polyfill=toggle]')?.remove();
        toggle = document.createElement('span');
        toggle.setAttribute('data-tree-polyfill', 'toggle');
        toggle.setAttribute('aria-hidden', 'true');
        row.prepend(toggle);
      }

      const folder = isFolder(entry);
      const open = isOpen(entry);
      if (open !== wasOpen.has(entry)) {
        if (open) wasOpen.add(entry);
        else wasOpen.delete(entry);
        queueToggle(entry, open ? 'closed' : 'open', open ? 'open' : 'closed');
        if (open) maybeLoad(entry);
      }
      setAttr(entry, 'role', 'treeitem');
      setAttr(entry, 'aria-labelledby', ensureId(row));
      setAttr(entry, 'aria-level', level);
      setAttr(entry, 'aria-setsize', entries.length);
      setAttr(entry, 'aria-posinset', index + 1);
      setAttr(entry, 'aria-expanded', folder ? String(open) : null);
      setAttr(entry, 'aria-selected', mode === 'none' ? null : String(entry.hasAttribute('selected')));
      setAttr(entry, 'aria-current', entry.hasAttribute('current') ? 'true' : null);
      setAttr(entry, 'aria-disabled', disabled(entry) ? 'true' : null);
      setAttr(entry, 'aria-busy', loadStates.get(entry) === 'loading' ? 'true' : null);
      // The polyfill can't add the tree-level() function, so it sets a custom property as a stand-in.
      if (entry.style.getPropertyValue('--tree-level') !== String(level)) entry.style.setProperty('--tree-level', level);

      if (shown) {
        if (entry.hasAttribute('data-tree-closed')) {
          entry.removeAttribute('data-tree-closed');
          if (entry.getAttribute('hidden') === 'until-found') entry.removeAttribute('hidden');
        }
      } else if (!entry.hasAttribute('hidden')) {
        entry.setAttribute('data-tree-closed', '');
        entry.setAttribute('hidden', 'until-found');
      }
      renderEntries(entry, tree, level + 1, mode, open);
    });
  }

  // 3.2 Opening and closing. The user's actions go through here; script sets the open attribute.
  function setOpen(entry, open) {
    if (!isFolder(entry) || isOpen(entry) === open) return;
    // A cancelable beforetoggle first; a listener can also empty, open or close the folder itself.
    const [oldState, newState] = open ? ['closed', 'open'] : ['open', 'closed'];
    const before = new ToggleEvent('beforetoggle', { bubbles: true, cancelable: true, oldState, newState });
    if (!entry.dispatchEvent(before) || isOpen(entry) === open) return;
    entry.toggleAttribute('open', open);
    flush();
  }

  // 6. Lazy loading (level 1.1).
  const loadStates = new WeakMap();
  const loads = new WeakMap();

  function maybeLoad(entry) {
    if (!isBranch(entry) || !entry.hasAttribute('src') || childEntries(entry).length) return;
    const state = loadStates.get(entry) ?? 'idle';
    if (state === 'idle' || state === 'error') load(entry).catch(() => {});
  }

  function load(entry) {
    if (loadStates.get(entry) === 'loading') return loads.get(entry);
    if (!entry.hasAttribute('src')) return Promise.reject(new DOMException('The branch has no src.', 'InvalidStateError'));
    const url = new URL(entry.getAttribute('src'), entry.baseURI);
    loadStates.set(entry, 'loading');
    update(entry);
    const promise = fetch(url, { mode: 'cors', credentials: 'same-origin', headers: { Accept: 'text/html' } })
      .then((response) => {
        if (!response.ok) throw new TypeError(`${url} answered ${response.status}`);
        return response.text();
      })
      .then((text) => {
        // Only the fragment's top-level entry elements are used. Scripts in a template's content don't run.
        const template = document.createElement('template');
        template.innerHTML = text;
        for (const node of template.content.querySelectorAll('script')) node.remove();
        for (const node of template.content.querySelectorAll('*')) {
          for (const { name } of [...node.attributes]) if (name.startsWith('on')) node.removeAttribute(name);
        }
        entry.append(...childEntries(template.content));
        loadStates.set(entry, 'loaded');
        update(entry);
        entry.dispatchEvent(new Event('load'));
      }, (error) => {
        loadStates.set(entry, 'error');
        update(entry);
        entry.dispatchEvent(new Event('error'));
        throw error;
      });
    loads.set(entry, promise);
    return promise;
  }

  function update(entry) {
    flush();
    const tree = treeOf(entry);
    if (tree) render(tree);
  }

  // Watching the document. Exclusivity and updates follow the spec's insertion, removal, and attribute change
  // steps, a microtask late. IDL attributes call flush() first, so script never sees the gap.
  function handle(records) {
    const touched = new Set();
    const touch = (node) => {
      const tree = isTree(node) ? node : isEntry(node) ? treeOf(node) : null;
      if (tree) touched.add(tree);
    };
    for (const record of records) {
      const target = record.target;
      if (record.type === 'attributes') {
        if (ours(target)) continue;
        // The last entry to gain current, or selected in a single-selection tree, keeps it.
        if (isEntry(target) && record.oldValue === null && target.hasAttribute(record.attributeName)) {
          const tree = treeOf(target);
          if (record.attributeName === 'current') clearOthers(target, 'current');
          if (record.attributeName === 'selected' && tree && selectable(tree) === 'single') clearOthers(target, 'selected');
        }
        if (isEntry(target) && record.attributeName === 'src') {
          loadStates.delete(target);
          loads.delete(target);
        }
        touch(target);
        continue;
      }
      touch(target);
      if (isHTML(target, 'label')) touch(target.parentNode);
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1 || ours(node)) continue;
        if (isTree(node)) touched.add(node);
        for (const tree of node.querySelectorAll('tree')) if (isTree(tree)) touched.add(tree);
      }
    }
    for (const tree of touched) if (tree.isConnected || rendered.has(tree)) render(tree);
  }

  const observer = new MutationObserver(handle);
  const flush = () => handle(observer.takeRecords());
  observer.observe(document, {
    subtree: true, childList: true, attributes: true, attributeOldValue: true,
    attributeFilter: ['open', 'selected', 'current', 'disabled', 'selectable', 'src'],
  });

  // Trees that aren't in the document still work from script: the IDL attributes render them on demand.
  function prepare(tree) {
    flush();
    if (tree && !rendered.has(tree)) render(tree);
  }

  // 4. User interaction.
  function focusEntry(tree, entry) {
    active.set(tree, entry);
    render(tree);
    entry.focus();
  }

  // 3.4 Selection by the user. Fires change at the tree when the set of selected entries changes.
  const anchors = new WeakMap();
  function selectForUser(tree, wanted) {
    const before = selectedEntries(tree);
    const keep = new Set(wanted.filter((entry) => !disabled(entry) || entry.hasAttribute('selected')));
    for (const entry of allEntries(tree)) {
      if (disabled(entry)) continue;
      entry.toggleAttribute('selected', keep.has(entry));
    }
    flush();
    render(tree);
    const after = selectedEntries(tree);
    if (before.length !== after.length || before.some((entry, index) => entry !== after[index])) {
      tree.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function toggleSelection(tree, entry) {
    if (disabled(entry)) return;
    const mode = selectable(tree);
    anchors.set(tree, entry);
    if (mode === 'single') selectForUser(tree, [entry]);
    else if (mode === 'multiple') {
      const now = selectedEntries(tree);
      selectForUser(tree, now.includes(entry) ? now.filter((other) => other !== entry) : [...now, entry]);
    }
  }

  function selectRange(tree, from, to) {
    const visible = visibleEntries(tree);
    const [start, end] = [visible.indexOf(from), visible.indexOf(to)].sort((a, b) => a - b);
    if (start < 0) return selectForUser(tree, [to]);
    selectForUser(tree, visible.slice(start, end + 1));
  }

  // 3.5 Activation: fires activate, then follows the row's link or toggles the folder.
  function activate(entry) {
    if (disabled(entry)) return;
    if (!entry.dispatchEvent(new Event('activate', { bubbles: true, cancelable: true }))) return;
    const link = rowOf(entry)?.querySelector('a[href]');
    if (link) link.click();
    else setOpen(entry, !isOpen(entry));
  }

  // Finds the entry whose row a pointer event is in, and what part of the row.
  function hit(event) {
    const row = event.target.closest?.('label');
    const entry = row?.parentNode;
    if (!isEntry(entry) || rowOf(entry) !== row) return null;
    const tree = treeOf(entry);
    if (!tree) return null;
    const control = event.target.closest(CONTROLS);
    return {
      tree, entry,
      toggle: Boolean(event.target.closest('[data-tree-polyfill=toggle]')),
      control: Boolean(control) && row.contains(control),
    };
  }

  document.addEventListener('click', (event) => {
    flush();
    const found = hit(event);
    if (!found) return;
    const { tree, entry, toggle, control } = found;
    // A label that is a row has no labeled control, so a click on the row must not be forwarded to a control in it.
    if (!control && (rowOf(entry).hasAttribute('for') || rowOf(entry).querySelector('button, input, select, textarea, meter, output, progress'))) event.preventDefault();
    if (control) {
      active.set(tree, entry);
      render(tree);
      return;
    }
    focusEntry(tree, entry);
    if (toggle) {
      setOpen(entry, !isOpen(entry));
      return;
    }
    if (disabled(entry)) return;
    const mode = selectable(tree);
    if (mode === 'none') activate(entry);
    else if (mode === 'single') toggleSelection(tree, entry);
    else if (event.shiftKey && anchors.get(tree)) selectRange(tree, anchors.get(tree), entry);
    else if (event.ctrlKey || event.metaKey) toggleSelection(tree, entry);
    else {
      anchors.set(tree, entry);
      selectForUser(tree, [entry]);
    }
  });

  document.addEventListener('dblclick', (event) => {
    const found = hit(event);
    if (!found || found.toggle || found.control || selectable(found.tree) === 'none') return;
    activate(found.entry);
  });

  // Focus that arrives any other way, such as from script, moves the active entry too.
  document.addEventListener('focusin', (event) => {
    const entry = event.target;
    const tree = isEntry(entry) ? treeOf(entry) : null;
    if (!tree || active.get(tree) === entry) return;
    flush();
    active.set(tree, entry);
    render(tree);
  });

  const typed = new WeakMap();
  function typeAhead(tree, entry, character) {
    const state = typed.get(tree) ?? { text: '', time: 0 };
    const now = performance.now();
    state.text = now - state.time > 500 ? character : state.text + character;
    state.time = now;
    typed.set(tree, state);
    const visible = visibleEntries(tree);
    const index = visible.indexOf(entry);
    // One character moves on to the next match; more characters keep the focused entry while it still matches.
    const start = state.text.length === 1 ? index + 1 : index;
    const ordered = [...visible.slice(start), ...visible.slice(0, start)];
    const text = state.text.toLowerCase();
    const match = ordered.find((candidate) => rowText(candidate).toLowerCase().startsWith(text));
    if (match) focusEntry(tree, match);
  }

  document.addEventListener('keydown', (event) => {
    const entry = event.target;
    if (!isEntry(entry)) return;
    flush();
    const tree = treeOf(entry);
    if (!tree || event.altKey) return;
    const mode = selectable(tree);
    const command = event.ctrlKey || event.metaKey;
    const visible = visibleEntries(tree);
    const index = visible.indexOf(entry);
    const rtl = getComputedStyle(tree).direction === 'rtl';
    let key = event.key;
    if (rtl && key === 'ArrowLeft') key = 'ArrowRight';
    else if (rtl && key === 'ArrowRight') key = 'ArrowLeft';

    const move = (target) => {
      if (!target || target === entry) return;
      focusEntry(tree, target);
      if (event.shiftKey && !command && mode === 'multiple') toggleSelection(tree, target);
    };

    if (command) {
      if (mode !== 'multiple') return;
      if (key.toLowerCase() === 'a' && !event.shiftKey) selectForUser(tree, visible);
      else if (event.shiftKey && (key === 'Home' || key === 'End')) {
        const target = key === 'Home' ? visible[0] : visible.at(-1);
        selectRange(tree, entry, target);
        focusEntry(tree, target);
      } else return;
      event.preventDefault();
      return;
    }

    switch (key) {
      case 'ArrowDown': move(visible[index + 1]); break;
      case 'ArrowUp': move(visible[index - 1]); break;
      case 'Home': move(visible[0]); break;
      case 'End': move(visible.at(-1)); break;
      case 'ArrowRight':
        if (!isFolder(entry)) break;
        if (!isOpen(entry)) setOpen(entry, true);
        else if (childEntries(entry)[0]) focusEntry(tree, childEntries(entry)[0]);
        break;
      case 'ArrowLeft':
        if (isOpen(entry)) setOpen(entry, false);
        else if (parentEntry(entry)) focusEntry(tree, parentEntry(entry));
        break;
      case 'Enter': activate(entry); break;
      case ' ':
        if (mode === 'none') activate(entry);
        else toggleSelection(tree, entry);
        break;
      case '*':
        for (const sibling of childEntries(entry.parentNode)) if (isFolder(sibling)) sibling.setAttribute('open', '');
        flush();
        break;
      default:
        if (key.length !== 1 && [...key].length !== 1) return;
        typeAhead(tree, entry, key);
    }
    event.preventDefault();
  });

  // 4.4 Find-in-page and fragment links: the ancestor revealing algorithm opens each closed folder around the
  // target.
  function reveal(node) {
    flush();
    let found = false;
    for (let current = node.parentNode; current; current = current.parentNode) {
      if (isEntry(current) && isFolder(current) && !current.hasAttribute('open')) {
        current.setAttribute('open', '');
        found = true;
      }
    }
    flush();
    return found;
  }
  document.addEventListener('beforematch', (event) => reveal(event.target), true);
  function revealHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = id && document.getElementById(id);
    if (target && reveal(target)) target.scrollIntoView();
  }
  window.addEventListener('hashchange', revealHash);

  // 2.2 and 3.6 The IDL attributes, on the elements' actual prototype. Other unknown elements keep what they
  // had: another polyfill's accessor of the same name, or plain expando behavior.
  const proto = HTMLUnknownElement.prototype;
  function define(name, check, get, set) {
    const earlier = Object.getOwnPropertyDescriptor(proto, name);
    Object.defineProperty(proto, name, {
      configurable: true,
      enumerable: true,
      get() {
        if (check(this)) return get.call(this);
        return earlier?.get ? earlier.get.call(this) : undefined;
      },
      set(value) {
        if (check(this)) set?.call(this, value);
        else if (earlier?.set) earlier.set.call(this, value);
        else Object.defineProperty(this, name, { value, writable: true, configurable: true, enumerable: true });
      },
    });
  }
  const method = (name, check, body) => define(name, check, function () { return body.bind(null, this); });

  const collections = new WeakMap();
  function collection(owner, kind, list) {
    const key = collections.get(owner) ?? collections.set(owner, {}).get(owner);
    if (key[kind]) return key[kind];
    const base = {
      get length() { return list().length; },
      item: (index) => list()[index] ?? null,
      namedItem: (name) => list().find((entry) => entry.id === name) ?? null,
      [Symbol.iterator]: () => list()[Symbol.iterator](),
    };
    const isIndex = (name) => typeof name === 'string' && /^\d+$/.test(name);
    return (key[kind] = new Proxy(base, {
      get: (target, name) => (isIndex(name) ? list()[name] : target[name]),
      has: (target, name) => (isIndex(name) ? Number(name) < list().length : name in target),
    }));
  }

  const entryTree = (entry) => { const tree = treeOf(entry); prepare(tree); return tree; };
  const reflectBoolean = (name, check = isEntry) => define(name, check, function () { return this.hasAttribute(name); }, function (value) {
    this.toggleAttribute(name, Boolean(value));
    flush();
  });

  define('selectable', isTree, function () { return selectable(this); }, function (value) {
    this.setAttribute('selectable', value);
    flush();
  });
  define('entries', (node) => isTree(node) || isBranch(node), function () {
    return collection(this, 'entries', () => childEntries(this));
  });
  define('selectedEntries', isTree, function () {
    return collection(this, 'selected', () => { prepare(this); return selectedEntries(this); });
  });
  define('currentEntry', isTree, function () { prepare(this); return currentEntry(this); });
  define('activeEntry', isTree, function () { prepare(this); return activeEntry(this); });
  method('expandAll', isTree, (tree) => {
    for (const entry of allEntries(tree)) if (isFolder(entry)) entry.setAttribute('open', '');
    prepare(tree);
  });
  method('collapseAll', isTree, (tree) => {
    for (const entry of allEntries(tree)) entry.removeAttribute('open');
    prepare(tree);
  });

  reflectBoolean('open', isBranch);
  for (const name of ['selected', 'current', 'disabled']) reflectBoolean(name);
  define('src', isBranch, function () {
    return this.hasAttribute('src') ? new URL(this.getAttribute('src'), this.baseURI).href : '';
  }, function (value) { this.setAttribute('src', value); flush(); });
  define('parentEntry', isEntry, function () { return parentEntry(this); });
  define('level', isEntry, function () { return treeOf(this) ? levelOf(this) : 0; });
  define('loadState', isBranch, function () { entryTree(this); return loadStates.get(this) ?? 'idle'; });
  method('load', isBranch, (entry) => load(entry));

  // Stand-ins for the interfaces, so instanceof and feature checks work.
  for (const [name, check] of [['HTMLTreeElement', isTree], ['HTMLTreeEntryElement', isEntry], ['HTMLBranchElement', isBranch],
    ['HTMLLeafElement', isLeaf]]) {
    const constructor = { [name]: function () { throw new TypeError('Illegal constructor'); } }[name];
    Object.defineProperty(constructor, 'prototype', { value: proto });
    Object.defineProperty(constructor, Symbol.hasInstance, { value: check });
    Object.defineProperty(window, name, { value: constructor, writable: true, configurable: true });
  }

  // The styles. :where() keeps them at zero specificity, so the page's own styles win.
  const style = document.createElement('style');
  style.setAttribute('data-tree-polyfill', 'style');
  style.textContent = `
    :where(tree, tree :is(branch, leaf)) { display: block; }
    :where(tree :is(branch, leaf) > label:first-of-type) { display: block; cursor: default; user-select: none;
      padding-inline-start: calc((var(--tree-level, 1) - 1) * 1.25em); }
    :where(tree :is(branch, leaf) > label:first-of-type > [data-tree-polyfill=toggle]) { display: inline-block;
      inline-size: 1.25em; text-align: center; }
    :where(tree :is(branch, leaf)[aria-expanded] > label:first-of-type > [data-tree-polyfill=toggle])::before { content: "\\25B8"; }
    :where(tree :is(branch, leaf)[aria-expanded]:dir(rtl) > label:first-of-type > [data-tree-polyfill=toggle])::before { content: "\\25C2"; }
    :where(tree :is(branch, leaf)[aria-expanded=true] > label:first-of-type > [data-tree-polyfill=toggle])::before { content: "\\25BE"; }
    :where(tree :is(branch, leaf)[aria-busy=true] > label:first-of-type > [data-tree-polyfill=toggle])::before { content: "\\2026"; }
    :where(tree :is(branch, leaf)[aria-selected=true] > label:first-of-type) { background: SelectedItem; color: SelectedItemText; }
    :where(tree :is(branch, leaf)[current] > label:first-of-type) { font-weight: bold; }
    :where(tree :is(branch, leaf)[disabled] > label:first-of-type) { color: GrayText; }
    :where(tree :is(branch, leaf)):focus { outline: none; }
    :where(tree :is(branch, leaf)):focus-visible > label:first-of-type { outline: 2px solid Highlight; outline-offset: -2px; }
  `;
  (document.head ?? document.documentElement).prepend(style);

  // Trees already in the page.
  function start() {
    for (const tree of document.querySelectorAll('tree')) if (isTree(tree)) prepare(tree);
    revealHash();
  }
  for (const tree of document.querySelectorAll('tree')) if (isTree(tree)) prepare(tree);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
