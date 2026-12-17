/**
 * Polyfill for the HTML `relation` attribute, as defined in ../spec/index.bs ("The Relation Attribute").
 *
 * Load it once, anywhere in the page:  <script src="relation-attribute.js"></script>
 *
 * Function names follow the spec's algorithm names, so the two can be read side by side.
 * Where script can't observe what a browser engine can, the code approximates; those spots are
 * marked `TODO:` and listed in README.md.
 */
(() => {
  'use strict';
  if ('relation' in HTMLInputElement.prototype) return; // Native support.

  const checked = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'checked');
  const isChecked = (el) => checked.get.call(el);
  const setCheckedness = (el, value) => checked.set.call(el, value); // Also sets the dirty checkedness flag.

  // §2.1 The content attribute: an enumerated attribute with the states parent, mirror, and none.
  const relationState = (el) => /^(parent|mirror)$/i.exec(el.getAttribute('relation') ?? '')?.[1].toLowerCase() ?? 'none';

  // §2.3 The IDL attribute, limited to only known values.
  Object.defineProperty(HTMLInputElement.prototype, 'relation', {
    configurable: true,
    enumerable: true,
    get() { return relationState(this) === 'none' ? '' : relationState(this); },
    set(value) { this.setAttribute('relation', value); },
  });

  // §2.2 Checkbox groups
  const isCheckbox = (el) => el instanceof HTMLInputElement && el.type === 'checkbox';

  function checkboxGroup(el) {
    const name = el.getAttribute('name');
    if (!isCheckbox(el) || !name) return [el];
    const root = el.getRootNode();
    return [root, ...root.querySelectorAll('input')].filter((other) =>
      isCheckbox(other) && other.getAttribute('name') === name && other.form === el.form);
  }

  const parentOf = (group) => group.find((el) => relationState(el) === 'parent') ?? null;
  const childrenOf = (group, parent) => group.filter((el) => el !== parent && relationState(el) !== 'mirror');

  // §2.2 The counted children: the children that aren't disabled, or all of them when every one is disabled.
  const isDisabled = (el) => el.matches(':disabled');
  const countedChildren = (children) => children.some((el) => !isDisabled(el)) ? children.filter((el) => !isDisabled(el)) : children;

  // §3.1 Update the parent. Returns whether the parent's checkedness changed.
  function updateTheParent(parent, children) {
    if (!children.length) return false;
    children = countedChildren(children);
    const before = isChecked(parent);
    const count = children.filter(isChecked).length;
    setCheckedness(parent, count === children.length);
    parent.indeterminate = count > 0 && count < children.length;
    return isChecked(parent) !== before;
  }

  // §3.2 Propagate the checkedness. Returns the other checkboxes whose checkedness changed, in tree order.
  function propagateTheCheckedness(el) {
    const group = checkboxGroup(el);
    const parent = parentOf(group);
    const targets = el === parent ? childrenOf(group, parent).filter((child) => !isDisabled(child)) // A parent skips disabled children.
      : relationState(el) === 'mirror' ? group.filter((other) => other !== el && relationState(other) === 'mirror')
      : [];
    const changed = [];
    for (const target of targets) {
      if (isChecked(target) !== isChecked(el)) changed.push(target);
      setCheckedness(target, isChecked(el));
      target.indeterminate = false;
    }
    if (parent && updateTheParent(parent, childrenOf(group, parent)) && parent !== el) changed.push(parent);
    return group.filter((other) => changed.includes(other)); // The group is in tree order.
  }

  // TODO: arronei: recomputes every parent in the document on any relevant change, O(parents x inputs);
  // track groups incrementally if pages with thousands of checkboxes need it.
  function updateEveryParent() {
    for (const el of document.querySelectorAll('input[relation]')) {
      const group = checkboxGroup(el);
      if (parentOf(group) === el) updateTheParent(el, childrenOf(group, el));
    }
  }

  // §3.3 Activation behavior: the input event fires after the click wasn't canceled, before change.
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
    attributeFilter: ['name', 'type', 'relation', 'form', 'checked', 'id', 'disabled'],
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

  // §3.4 The checked IDL attribute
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

  const indeterminate = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'indeterminate');
  Object.defineProperty(HTMLInputElement.prototype, 'indeterminate', {
    ...indeterminate,
    get() {
      catchUp();
      return indeterminate.get.call(this);
    },
  });

  updateEveryParent();
})();
