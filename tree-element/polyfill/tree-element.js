// Polyfill for the tree, branch, and leaf elements. See ../spec/index.bs.
//
// Load it with a plain <script> anywhere in the page. It does nothing in a browser that has HTMLTreeElement. It
// can't add ::tree-toggle, ::tree-group, :selected, :current-item, or :loading, and it adds attributes and a toggle
// element to the markup to make it work; see the README for what differs from the spec.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('HTMLTreeElement' in window) return;

  const HTML = 'http://www.w3.org/1999/xhtml';
  const isHTML = (node, name) => node?.nodeType === 1 && node.localName === name && node.namespaceURI === HTML;
  const isTree = (node) => isHTML(node, 'tree');
  const isBranch = (node) => isHTML(node, 'branch');
  const isLeaf = (node) => isHTML(node, 'leaf');
  // An item is a branch or a leaf.
  const isItem = (node) => isBranch(node) || isLeaf(node);
  const ours = (node) => node?.nodeType === 1 && node.hasAttribute('data-tree-polyfill');

  // 2 and 3. The structure: child items, the tree an item belongs to, folders, levels, and rows.
  // A leaf holds no items: branches and leaves inside one aren't part of the tree.
  const childItems = (parent) => (isLeaf(parent) ? [] : [...parent.children].filter(isItem));
  const parentItem = (item) => (isBranch(item.parentNode) ? item.parentNode : null);

  function treeOf(item) {
    if (!isItem(item)) return isTree(item) ? item : null;
    let node = item.parentNode;
    while (isBranch(node)) node = node.parentNode;
    return isTree(node) ? node : null;
  }

  function allItems(parent, list = []) {
    for (const item of childItems(parent)) {
      list.push(item);
      allItems(item, list);
    }
    return list;
  }

  // A branch is a folder whatever it holds, so an empty one keeps its toggle.
  const isFolder = isBranch;
  const isOpen = (item) => isFolder(item) && item.hasAttribute('open');
  const disabled = (item) => item.hasAttribute('disabled');

  function levelOf(item) {
    let level = 1;
    for (let parent = parentItem(item); parent; parent = parentItem(parent)) level++;
    return level;
  }

  // The visible items: those whose ancestor items are all open folders, in tree order.
  function visibleItems(parent, list = []) {
    for (const item of childItems(parent)) {
      list.push(item);
      if (isOpen(item)) visibleItems(item, list);
    }
    return list;
  }

  function isVisible(item) {
    for (let parent = parentItem(item); parent; parent = parentItem(parent)) if (!isOpen(parent)) return false;
    return true;
  }

  // An item's row is its first label child. The polyfill makes one when there is none.
  function rowOf(item) {
    const rows = [...item.children].filter((child) => isHTML(child, 'label'));
    return rows.find((row) => !ours(row)) ?? rows[0] ?? null;
  }

  function rowText(item) {
    return (rowOf(item)?.textContent ?? '').trim().replace(/\s+/g, ' ');
  }

  // Level 2, selection and the current item, is a separate proposal (../../tree-selection/). Its polyfill is this
  // same script with the switch below turned on, so the two can't drift apart. With the switch off, the
  // selectable, expand, selected, and current attributes do nothing, as in a browser with level 1 only.
  const LEVEL2 = window.treeSelectionPolyfill === true;
  const selectable = (tree) => {
    if (!LEVEL2) return 'none';
    const value = tree.getAttribute('selectable')?.toLowerCase();
    return value === 'single' || value === 'multiple' ? value : 'none';
  };
  const expandsOnClick = (tree) => LEVEL2 && tree.getAttribute('expand')?.toLowerCase() === 'click';
  const isSelected = (item, tree = treeOf(item)) =>
    Boolean(tree) && selectable(tree) !== 'none' && item.hasAttribute('selected');
  const selectedItems = (tree) => allItems(tree).filter((item) => isSelected(item, tree));
  const isCurrent = (item) => LEVEL2 && item.hasAttribute('current');
  const currentItem = (tree) => allItems(tree).findLast(isCurrent) ?? null;

  // 3.3 Exclusivity: one current item in a tree, and one selected item in a single-selection tree.
  function clearOthers(item, attribute) {
    const tree = treeOf(item);
    if (!tree) return;
    for (const other of allItems(tree)) if (other !== item && other.hasAttribute(attribute)) other.removeAttribute(attribute);
  }

  function enforce(tree) {
    const items = allItems(tree);
    const keepLast = (attribute) => items.filter((item) => item.hasAttribute(attribute)).slice(0, -1)
      .forEach((item) => item.removeAttribute(attribute));
    if (!LEVEL2) return;
    keepLast('current');
    if (selectable(tree) === 'single') keepLast('selected');
  }

  // 4.1 The active item. The map holds each tree's last focused item.
  const active = new WeakMap();
  function activeItem(tree) {
    let item = active.get(tree);
    if (item && treeOf(item) === tree) {
      while (!isVisible(item)) item = parentItem(item);
      return item;
    }
    active.delete(tree);
    const visible = visibleItems(tree);
    return visible.find(isCurrent) ??
      visible.find((candidate) => isSelected(candidate, tree)) ?? visible[0] ?? null;
  }

  // 4.1 The stop item: the one item in the tab order. Tab doesn't enter the tree at a disabled item.
  function stopItem(tree) {
    const item = activeItem(tree);
    if (!item || !item.hasAttribute('disabled')) return item;
    const focused = document.activeElement;
    if (focused === item || rowOf(item)?.contains(focused)) return item;
    return visibleItems(tree).find((candidate) => !candidate.hasAttribute('disabled')) ?? item;
  }

  // 3.5 Events: toggle events are queued and coalesced per item, like details' toggle events.
  const pendingToggle = new WeakMap();
  function queueToggle(item, oldState, newState) {
    const pending = pendingToggle.get(item);
    if (pending) {
      oldState = pending.oldState;
      clearTimeout(pending.timer);
    }
    const timer = setTimeout(() => {
      pendingToggle.delete(item);
      item.dispatchEvent(new ToggleEvent('toggle', { oldState, newState }));
    });
    pendingToggle.set(item, { oldState, timer });
  }

  // Rendering and accessibility. The polyfill writes the roles, states, and positions as ARIA attributes, hides the
  // items of closed folders with hidden="until-found", and keeps one item in the tab order.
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
    const hadFocus = isItem(focused) && treeOf(focused) === tree;
    renderItems(tree, tree, 1, mode, true);
    const target = stopItem(tree);
    for (const item of allItems(tree)) {
      item.tabIndex = item === target ? 0 : -1;
      // Controls in a row are in the tab order only while their item is the active one.
      for (const control of rowOf(item)?.querySelectorAll(CONTROLS) ?? []) {
        if (item === target) {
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
    if (hadFocus && !isVisible(focused)) activeItem(tree)?.focus();
  }

  function renderItems(parent, tree, level, mode, shown) {
    const items = childItems(parent);
    items.forEach((item, index) => {
      let row = rowOf(item);
      const generated = [...item.children].find((child) => child.getAttribute('data-tree-polyfill') === 'label');
      if (generated && row !== generated) generated.remove();
      if (!row) {
        row = document.createElement('label');
        row.setAttribute('data-tree-polyfill', 'label');
        row.textContent = 'Item';
        item.prepend(row);
      }
      let toggle = row.firstElementChild;
      if (toggle?.getAttribute('data-tree-polyfill') !== 'toggle') {
        row.querySelector(':scope > [data-tree-polyfill=toggle]')?.remove();
        toggle = document.createElement('span');
        toggle.setAttribute('data-tree-polyfill', 'toggle');
        toggle.setAttribute('aria-hidden', 'true');
        row.prepend(toggle);
      }

      const folder = isFolder(item);
      const open = isOpen(item);
      if (open !== wasOpen.has(item)) {
        if (open) wasOpen.add(item);
        else wasOpen.delete(item);
        queueToggle(item, open ? 'closed' : 'open', open ? 'open' : 'closed');
        if (open) maybeLoad(item);
      }
      setAttr(item, 'role', 'treeitem');
      setAttr(item, 'aria-labelledby', ensureId(row));
      setAttr(item, 'aria-level', level);
      setAttr(item, 'aria-setsize', items.length);
      setAttr(item, 'aria-posinset', index + 1);
      setAttr(item, 'aria-expanded', folder ? String(open) : null);
      setAttr(item, 'aria-selected', mode === 'none' ? null : String(item.hasAttribute('selected')));
      // In level 1 an aria-current is the author's own, and is left alone.
      if (LEVEL2) setAttr(item, 'aria-current', item.hasAttribute('current') ? 'true' : null);
      setAttr(item, 'aria-disabled', disabled(item) ? 'true' : null);
      setAttr(item, 'aria-busy', loadStates.get(item) === 'loading' ? 'true' : null);
      // The polyfill can't add the tree-level() function, so it sets a custom property as a stand-in.
      if (item.style.getPropertyValue('--tree-level') !== String(level)) item.style.setProperty('--tree-level', level);

      if (shown) {
        if (item.hasAttribute('data-tree-closed')) {
          item.removeAttribute('data-tree-closed');
          if (item.getAttribute('hidden') === 'until-found') item.removeAttribute('hidden');
        }
      } else if (!item.hasAttribute('hidden')) {
        item.setAttribute('data-tree-closed', '');
        item.setAttribute('hidden', 'until-found');
      }
      renderItems(item, tree, level + 1, mode, open);
    });
  }

  // 3.2 Opening and closing. The user's actions and the open IDL attribute go through here; setAttribute() doesn't.
  function setOpen(item, open) {
    if (!isFolder(item) || isOpen(item) === open) return;
    // A cancelable beforetoggle first; a listener can also empty, open or close the folder itself.
    const [oldState, newState] = open ? ['closed', 'open'] : ['open', 'closed'];
    const before = new ToggleEvent('beforetoggle', { cancelable: true, oldState, newState });
    if (!item.dispatchEvent(before) || isOpen(item) === open) return;
    item.toggleAttribute('open', open);
    flush();
  }

  // Lazy loading: an idea for later (see "Loading a branch's items from a URL" under Alternate proposals). It is
  // off unless the page sets window.treeLoadingPolyfill = true before this script, as the demo does.
  const LAZY = window.treeLoadingPolyfill === true;
  const loadStates = new WeakMap();
  const loads = new WeakMap();

  function maybeLoad(item) {
    if (!LAZY || !isBranch(item) || !item.hasAttribute('src') || childItems(item).length) return;
    const state = loadStates.get(item) ?? 'idle';
    if (state === 'idle' || state === 'error') load(item).catch(() => {});
  }

  function load(item) {
    if (loadStates.get(item) === 'loading') return loads.get(item);
    if (!item.hasAttribute('src')) return Promise.reject(new DOMException('The branch has no src.', 'InvalidStateError'));
    const url = new URL(item.getAttribute('src'), item.baseURI);
    loadStates.set(item, 'loading');
    update(item);
    const promise = fetch(url, { mode: 'cors', credentials: 'same-origin', headers: { Accept: 'text/html' } })
      .then((response) => {
        if (!response.ok) throw new TypeError(`${url} answered ${response.status}`);
        return response.text();
      })
      .then((text) => {
        // Only the fragment's top-level item elements are used. Scripts in a template's content don't run.
        const template = document.createElement('template');
        template.innerHTML = text;
        for (const node of template.content.querySelectorAll('script')) node.remove();
        for (const node of template.content.querySelectorAll('*')) {
          for (const { name } of [...node.attributes]) if (name.startsWith('on')) node.removeAttribute(name);
        }
        item.append(...childItems(template.content));
        loadStates.set(item, 'loaded');
        update(item);
        item.dispatchEvent(new Event('load'));
      }, (error) => {
        loadStates.set(item, 'error');
        update(item);
        item.dispatchEvent(new Event('error'));
        throw error;
      });
    loads.set(item, promise);
    return promise;
  }

  function update(item) {
    flush();
    const tree = treeOf(item);
    if (tree) render(tree);
  }

  // Watching the document. Exclusivity and updates follow the spec's insertion, removal, and attribute change
  // steps, a microtask late. IDL attributes call flush() first, so script never sees the gap.
  function handle(records) {
    const touched = new Set();
    const touch = (node) => {
      const tree = isTree(node) ? node : isItem(node) ? treeOf(node) : null;
      if (tree) touched.add(tree);
    };
    for (const record of records) {
      const target = record.target;
      if (record.type === 'attributes') {
        if (ours(target)) continue;
        // The last item to gain current, or selected in a single-selection tree, keeps it.
        if (isItem(target) && record.oldValue === null && target.hasAttribute(record.attributeName)) {
          const tree = treeOf(target);
          if (LEVEL2 && record.attributeName === 'current') clearOthers(target, 'current');
          if (record.attributeName === 'selected' && tree && selectable(tree) === 'single') clearOthers(target, 'selected');
        }
        if (isItem(target) && record.attributeName === 'src') {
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
  function focusItem(tree, item) {
    active.set(tree, item);
    render(tree);
    item.focus();
  }

  // 3.4 Selection by the user. Fires change at the tree when the set of selected items changes.
  const anchors = new WeakMap();
  function selectForUser(tree, wanted) {
    const before = selectedItems(tree);
    const keep = new Set(wanted.filter((item) => !disabled(item) || item.hasAttribute('selected')));
    for (const item of allItems(tree)) {
      if (disabled(item)) continue;
      item.toggleAttribute('selected', keep.has(item));
    }
    flush();
    render(tree);
    const after = selectedItems(tree);
    if (before.length !== after.length || before.some((item, index) => item !== after[index])) {
      tree.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  function toggleSelection(tree, item) {
    if (disabled(item)) return;
    const mode = selectable(tree);
    anchors.set(tree, item);
    if (mode === 'single') selectForUser(tree, [item]);
    else if (mode === 'multiple') {
      const now = selectedItems(tree);
      selectForUser(tree, now.includes(item) ? now.filter((other) => other !== item) : [...now, item]);
    }
  }

  function selectRange(tree, from, to) {
    const visible = visibleItems(tree);
    const [start, end] = [visible.indexOf(from), visible.indexOf(to)].sort((a, b) => a - b);
    if (start < 0) return selectForUser(tree, [to]);
    selectForUser(tree, visible.slice(start, end + 1));
  }

  // 3.5 Activation: fires activate, then follows the row's link or toggles the folder.
  function activate(item) {
    if (disabled(item)) return;
    if (!item.dispatchEvent(new Event('activate', { bubbles: true, cancelable: true }))) return;
    const link = rowOf(item)?.querySelector('a[href]');
    if (link) link.click();
    else setOpen(item, !isOpen(item));
  }

  // Finds the item whose row a pointer event is in, and what part of the row.
  function hit(event) {
    const row = event.target.closest?.('label');
    const item = row?.parentNode;
    if (!isItem(item) || rowOf(item) !== row) return null;
    const tree = treeOf(item);
    if (!tree) return null;
    const control = event.target.closest(CONTROLS);
    return {
      tree, item,
      toggle: Boolean(event.target.closest('[data-tree-polyfill=toggle]')),
      control: Boolean(control) && row.contains(control),
    };
  }

  document.addEventListener('click', (event) => {
    flush();
    const found = hit(event);
    if (!found) return;
    const { tree, item, toggle, control } = found;
    // A label that is a row has no labeled control, so a click on the row must not be forwarded to a control in it.
    if (!control && (rowOf(item).hasAttribute('for') || rowOf(item).querySelector('button, input, select, textarea, meter, output, progress'))) event.preventDefault();
    if (control) {
      active.set(tree, item);
      render(tree);
      return;
    }
    focusItem(tree, item);
    if (toggle) {
      setOpen(item, !isOpen(item));
      return;
    }
    if (disabled(item)) return;
    const mode = selectable(tree);
    if (mode === 'none') activate(item);
    else if (mode === 'single') toggleSelection(tree, item);
    else if (event.shiftKey && anchors.get(tree)) selectRange(tree, anchors.get(tree), item);
    else if (event.ctrlKey || event.metaKey) toggleSelection(tree, item);
    else {
      anchors.set(tree, item);
      selectForUser(tree, [item]);
    }
    // 2 The expand attribute: in the Click state a plain click on a branch's row also opens or closes it.
    const plain = !event.shiftKey && !event.ctrlKey && !event.metaKey;
    if (mode !== 'none' && plain && isBranch(item) && expandsOnClick(tree)) setOpen(item, !isOpen(item));
  });

  document.addEventListener('dblclick', (event) => {
    const found = hit(event);
    if (!found || found.toggle || found.control || selectable(found.tree) === 'none') return;
    // In the Click state the two clicks have already opened and closed a branch.
    if (isBranch(found.item) && expandsOnClick(found.tree)) return;
    activate(found.item);
  });

  // Focus that arrives any other way, such as from script, moves the active item too.
  document.addEventListener('focusin', (event) => {
    const item = event.target;
    const tree = isItem(item) ? treeOf(item) : null;
    if (!tree || active.get(tree) === item && item.tabIndex === 0) return;
    flush();
    active.set(tree, item);
    render(tree);
  });
  // When focus leaves a disabled item, the tree's tab stop moves on to one that isn't disabled.
  document.addEventListener('focusout', (event) => {
    const tree = event.target.closest?.('tree');
    if (!tree || !isTree(tree) || !activeItem(tree)?.hasAttribute('disabled')) return;
    if (!tree.contains(event.relatedTarget)) setTimeout(() => { if (tree.isConnected) render(tree); });
  });

  const typed = new WeakMap();
  function typeAhead(tree, item, character) {
    const state = typed.get(tree) ?? { text: '', time: 0 };
    const now = performance.now();
    state.text = now - state.time > 500 ? character : state.text + character;
    state.time = now;
    typed.set(tree, state);
    const visible = visibleItems(tree);
    const index = visible.indexOf(item);
    // One character, also typed again and again, moves on to the next match; more characters keep the focused item
    // while it still matches.
    const text = (new Set(state.text).size === 1 ? [...state.text][0] : state.text).toLowerCase();
    const start = [...text].length === 1 ? index + 1 : index;
    const ordered = [...visible.slice(start), ...visible.slice(0, start)];
    const match = ordered.find((candidate) => rowText(candidate).toLowerCase().startsWith(text));
    if (match) focusItem(tree, match);
  }

  document.addEventListener('keydown', (event) => {
    const item = event.target;
    if (!isItem(item)) return;
    flush();
    const tree = treeOf(item);
    if (!tree || event.altKey) return;
    const mode = selectable(tree);
    const command = event.ctrlKey || event.metaKey;
    const visible = visibleItems(tree);
    const index = visible.indexOf(item);
    const rtl = getComputedStyle(tree).direction === 'rtl';
    let key = event.key;
    if (rtl && key === 'ArrowLeft') key = 'ArrowRight';
    else if (rtl && key === 'ArrowRight') key = 'ArrowLeft';

    const move = (target) => {
      if (!target || target === item) return;
      focusItem(tree, target);
      if (event.shiftKey && !command && mode === 'multiple') toggleSelection(tree, target);
    };

    if (command) {
      if (mode !== 'multiple') return;
      if (key.toLowerCase() === 'a' && !event.shiftKey) selectForUser(tree, visible);
      else if (event.shiftKey && (key === 'Home' || key === 'End')) {
        const target = key === 'Home' ? visible[0] : visible.at(-1);
        selectRange(tree, item, target);
        focusItem(tree, target);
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
        if (!isFolder(item)) break;
        if (!isOpen(item)) setOpen(item, true);
        else if (childItems(item)[0]) focusItem(tree, childItems(item)[0]);
        break;
      case 'ArrowLeft':
        if (isOpen(item)) setOpen(item, false);
        else if (parentItem(item)) focusItem(tree, parentItem(item));
        break;
      case 'Enter': activate(item); break;
      case ' ':
        if (mode === 'none') activate(item);
        else toggleSelection(tree, item);
        break;
      case '*':
        for (const sibling of childItems(item.parentNode).filter(isFolder)) setOpen(sibling, true);
        break;
      default:
        if (key.length !== 1 && [...key].length !== 1) return;
        typeAhead(tree, item, key);
    }
    event.preventDefault();
  });

  // 4.4 Find-in-page and fragment links: the ancestor revealing algorithm opens each closed folder around the
  // target.
  function reveal(node) {
    flush();
    let found = false;
    for (let current = node.parentNode; current; current = current.parentNode) {
      if (isItem(current) && isFolder(current) && !current.hasAttribute('open') && !rowOf(current)?.contains(node)) {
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
      namedItem: (name) => list().find((item) => item.id === name) ?? null,
      [Symbol.iterator]: () => list()[Symbol.iterator](),
    };
    const isIndex = (name) => typeof name === 'string' && /^\d+$/.test(name);
    return (key[kind] = new Proxy(base, {
      get: (target, name) => (isIndex(name) ? list()[name] : target[name]),
      has: (target, name) => (isIndex(name) ? Number(name) < list().length : name in target),
    }));
  }

  const itemTree = (item) => { const tree = treeOf(item); prepare(tree); return tree; };
  const reflectBoolean = (name, check = isItem) => define(name, check, function () { return this.hasAttribute(name); }, function (value) {
    this.toggleAttribute(name, Boolean(value));
    flush();
  });

  if (LEVEL2) {
    define('selectable', isTree, function () { return selectable(this); }, function (value) {
      this.setAttribute('selectable', value);
      flush();
    });
    define('expand', isTree, function () { return expandsOnClick(this) ? 'click' : 'dblclick'; }, function (value) {
      this.setAttribute('expand', value);
    });
    define('selectedItems', isTree, function () {
      return collection(this, 'selected', () => { prepare(this); return selectedItems(this); });
    });
    define('currentItem', isTree, function () { prepare(this); return currentItem(this); });
  }
  define('items', (node) => isTree(node) || isBranch(node), function () {
    return collection(this, 'items', () => childItems(this));
  });
  define('activeItem', isTree, function () { prepare(this); return activeItem(this); });
  method('expandAll', isTree, (tree) => {
    for (const item of allItems(tree)) if (isFolder(item)) item.setAttribute('open', '');
    prepare(tree);
  });
  method('collapseAll', isTree, (tree) => {
    for (const item of allItems(tree)) item.removeAttribute('open');
    prepare(tree);
  });

  define('open', isBranch, function () { return this.hasAttribute('open'); }, function (value) {
    setOpen(this, Boolean(value));
    flush();
  });
  reflectBoolean('disabled');
  if (LEVEL2) for (const name of ['selected', 'current']) reflectBoolean(name);
  if (LAZY) define('src', isBranch, function () {
    return this.hasAttribute('src') ? new URL(this.getAttribute('src'), this.baseURI).href : '';
  }, function (value) { this.setAttribute('src', value); flush(); });
  define('parentItem', isItem, function () { return parentItem(this); });
  define('level', isItem, function () { return treeOf(this) ? levelOf(this) : 0; });
  if (LAZY) define('loadState', isBranch, function () { itemTree(this); return loadStates.get(this) ?? 'idle'; });
  if (LAZY) method('load', isBranch, (item) => load(item));

  // Stand-ins for the interfaces, so instanceof and feature checks work.
  for (const [name, check] of [['HTMLTreeElement', isTree], ['HTMLTreeItemElement', isItem], ['HTMLBranchElement', isBranch],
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
    ${LEVEL2 ? ':where(tree :is(branch, leaf)[current] > label:first-of-type) { font-weight: bold; }' : ''}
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
