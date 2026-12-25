/**
 * Polyfill for the HTML `relationfor` and `mirror` attributes on checkboxes, as defined in ../spec/index.bs.
 *
 * Load it once, anywhere in the page:  <script src="relation-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't observe what a browser engine can, the code approximates; those spots are
 * marked `TODO:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('relationFor' in HTMLInputElement.prototype) return; // Native support.

  const checked = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'checked');
  const indeterminate = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'indeterminate');
  const isChecked = (el) => checked.get.call(el);
  const isIndeterminate = (el) => indeterminate.get.call(el);
  const setCheckedness = (el, value) => checked.set.call(el, value); // Also sets the dirty checkedness flag.
  const setIndeterminate = (el, value) => indeterminate.set.call(el, value);

  // §2.4 The IDL attributes: both reflect.
  const brand = (el) => { if (!(el instanceof HTMLInputElement)) throw new TypeError('Illegal invocation'); return el; };
  Object.defineProperty(HTMLInputElement.prototype, 'relationFor', {
    configurable: true,
    enumerable: true,
    get() { return brand(this).getAttribute('relationfor') ?? ''; },
    set(value) { brand(this).setAttribute('relationfor', value); },
  });
  Object.defineProperty(HTMLInputElement.prototype, 'mirror', {
    configurable: true,
    enumerable: true,
    get() { return brand(this).hasAttribute('mirror'); },
    set(value) { brand(this).toggleAttribute('mirror', Boolean(value)); },
  });

  // §2.3 Checkbox groups
  const isCheckbox = (el) => el instanceof HTMLInputElement && el.type === 'checkbox';
  const isMirror = (el) => isCheckbox(el) && el.hasAttribute('mirror');

  // The checkboxes in el's tree that have el's form owner, in tree order.
  function checkboxesWith(el) {
    const root = el.getRootNode();
    return [root, ...root.querySelectorAll('input')].filter((other) => isCheckbox(other) && other.form === el.form);
  }

  // The checkbox group named `name` among the checkboxes that share el's tree and form owner.
  const groupNamed = (el, name) => name ? checkboxesWith(el).filter((other) => other.getAttribute('name') === name) : [];

  // The parent of that group: the first checkbox, in tree order, whose relationfor attribute is its name.
  const parentOfGroup = (el, name) => name ? checkboxesWith(el).find((other) => other.getAttribute('relationfor') === name) ?? null : null;

  // The children of a parent: the group it is for, without itself and without mirrored checkboxes. Empty for a
  // checkbox that isn't a parent, or whose relationfor names a group that an earlier checkbox is the parent of.
  function childrenOf(el) {
    if (!isCheckbox(el)) return [];
    const name = el.getAttribute('relationfor');
    if (!name || parentOfGroup(el, name) !== el) return [];
    return groupNamed(el, name).filter((other) => other !== el && !isMirror(other));
  }

  // The parent that el is a child of, if any.
  function parentOf(el) {
    const name = el.getAttribute('name');
    if (!isCheckbox(el) || !name || isMirror(el)) return null;
    const parent = parentOfGroup(el, name);
    return parent && parent !== el ? parent : null;
  }

  const mirroredCheckboxes = (el) => isMirror(el) ? groupNamed(el, el.getAttribute('name')).filter((other) => other !== el && isMirror(other)) : [];

  // The counted children: the children that aren't disabled, or all of them when every one is disabled.
  const isDisabled = (el) => el.matches(':disabled');
  const countedChildren = (children) => children.some((el) => !isDisabled(el)) ? children.filter((el) => !isDisabled(el)) : children;

  const look = (el) => `${isChecked(el)} ${isIndeterminate(el)}`;
  // A child is mixed when it is itself a parent that shows the indeterminate state for its own children.
  const isMixed = (el) => !isChecked(el) && isIndeterminate(el) && childrenOf(el).length > 0;
  const inTreeOrder = (list) => [...new Set(list)].sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);

  // The name, form owner, and tree of the group that each parent had children in when it was last updated.
  const parentIn = new WeakMap();

  // §3.1 Update the parent. Returns whether the parent's checkedness or indeterminate state changed.
  function updateTheParent(parent) {
    const children = childrenOf(parent), name = parent.getAttribute('relationfor');
    if (!children.length) {
      // Its last children left at once, so it isn't a mix of anything. A parent that itself changed groups, or lost
      // its role to an earlier one, keeps its state.
      const was = parentIn.get(parent);
      const left = was?.name === name && was.form === parent.form && was.root === parent.getRootNode()
        && isCheckbox(parent) && parentOfGroup(parent, name) === parent && isIndeterminate(parent);
      parentIn.delete(parent);
      if (left) { setCheckedness(parent, false); setIndeterminate(parent, false); }
      return left;
    }
    parentIn.set(parent, { name, form: parent.form, root: parent.getRootNode() });
    const counted = countedChildren(children);
    const before = look(parent);
    const count = counted.filter(isChecked).length;
    const all = count === counted.length;
    setCheckedness(parent, all);
    setIndeterminate(parent, !all && (count > 0 || counted.some(isMixed)));
    return look(parent) !== before;
  }

  // §3.1 Update the ancestors: each parent above el, nearest first. `seen` stops at a cycle.
  function updateTheAncestors(el, changed, seen = new Set([el])) {
    for (let parent = parentOf(el); parent && !seen.has(parent); parent = parentOf(parent)) {
      seen.add(parent);
      if (updateTheParent(parent)) changed.push(parent);
    }
  }

  // §3.2 Check the descendants of a parent: every child that isn't disabled takes the value, and a child that is
  // a parent passes it on and then shows what its own children give.
  function checkTheDescendants(parent, value, changed, seen) {
    for (const child of childrenOf(parent)) {
      if (isDisabled(child)) continue; // A parent skips disabled children.
      const before = look(child);
      if (childrenOf(child).length && !seen.has(child)) {
        seen.add(child);
        checkTheDescendants(child, value, changed, seen);
        updateTheParent(child);
      } else {
        setCheckedness(child, value);
        setIndeterminate(child, false);
      }
      if (look(child) !== before) changed.push(child);
    }
  }

  // §3.2 Propagate the checkedness. Returns the other checkboxes whose state changed, in tree order.
  function propagateTheCheckedness(el) {
    const changed = [];
    if (childrenOf(el).length) {
      checkTheDescendants(el, isChecked(el), changed, new Set([el]));
      updateTheParent(el);
    }
    for (const target of mirroredCheckboxes(el)) {
      const before = look(target);
      setCheckedness(target, isChecked(el));
      setIndeterminate(target, false);
      if (look(target) !== before) changed.push(target);
    }
    updateTheAncestors(el, changed);
    return inTreeOrder(changed).filter((other) => other !== el);
  }

  // §3.3 Bring mirrored checkboxes into step: every one takes the checkedness of the first in tree order.
  function bringMirroredCheckboxesIntoStep() {
    const done = new Set();
    for (const el of document.querySelectorAll('input[mirror]')) {
      if (done.has(el) || !isMirror(el)) continue;
      for (const other of mirroredCheckboxes(el)) {
        done.add(other);
        if (isChecked(other) !== isChecked(el)) setCheckedness(other, isChecked(el));
      }
    }
  }

  // TODO: arronei: recomputes every mirror and parent in the document on any relevant change, O(parents x inputs);
  // track groups incrementally if pages with thousands of checkboxes need it.
  function updateEveryParent() {
    bringMirroredCheckboxesIntoStep();
    const done = new Set();
    const update = (el) => { // Children that are parents first, so each parent reads settled children.
      if (done.has(el)) return;
      done.add(el);
      for (const child of childrenOf(el)) update(child);
      updateTheParent(el);
    };
    for (const el of document.querySelectorAll('input[relationfor]')) update(el);
  }

  // §3.4 Activation behavior: the input event fires after the click wasn't canceled, before change.
  // The other checkboxes that changed fire input and change once the clicked one has fired both.
  let pending = null; // { target, changed }
  function fireOnTheOthers() {
    const others = pending?.changed ?? [];
    pending = null;
    for (const other of others) {
      other.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      other.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  document.addEventListener('input', (event) => {
    const target = event.composedPath()[0];
    if (!event.isTrusted || !isCheckbox(target)) return;
    fireOnTheOthers(); // Anything left from a click whose change event never reached the window.
    pending = { target, changed: propagateTheCheckedness(target) };
    // TODO: arronei: a change listener that stops propagation keeps the event from the window, so the others fire
    // a task later instead of straight after it.
    setTimeout(() => { if (pending?.target === target) fireOnTheOthers(); });
  }, true);
  addEventListener('change', (event) => {
    if (event.isTrusted && pending?.target === event.composedPath()[0]) fireOnTheOthers();
  });

  // Group membership changes, and checked content attribute changes. Mutation observers run a microtask late.
  // `id` is watched because a form's id changing can move checkboxes in or out of its groups.
  // TODO: arronei: doesn't see into shadow roots; observe those if a page needs it.
  const observer = new MutationObserver(updateEveryParent);
  observer.observe(document, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['name', 'type', 'relationfor', 'mirror', 'form', 'checked', 'id', 'disabled'],
  });

  // The reset event fires before the controls are reset, so the parents are updated a task later.
  let resetting = false;
  document.addEventListener('reset', () => {
    resetting = true;
    setTimeout(() => {
      resetting = false;
      updateEveryParent();
    });
  }, true);

  // Script that reads a checkbox's state doesn't have to wait for either of those: a change that is still waiting
  // is applied first. What is drawn still follows a microtask, or after a reset a task, later.
  function catchUp() {
    if (observer.takeRecords().length || resetting) updateEveryParent();
  }

  // §3.5 The checked IDL attribute
  Object.defineProperty(HTMLInputElement.prototype, 'checked', {
    ...checked,
    get() {
      catchUp();
      return checked.get.call(this);
    },
    set(value) {
      catchUp();
      checked.set.call(this, value);
      if (isCheckbox(this)) propagateTheCheckedness(this);
    },
  });

  Object.defineProperty(HTMLInputElement.prototype, 'indeterminate', {
    ...indeterminate,
    get() {
      catchUp();
      return indeterminate.get.call(this);
    },
    set(value) {
      catchUp();
      indeterminate.set.call(this, value);
    },
  });

  updateEveryParent();
})();
