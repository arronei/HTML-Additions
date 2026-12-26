// Helpers for the link delegation tests.
'use strict';

// Adds markup to the page for one test, and returns a function that gets its elements by ID.
function fixture(t, html) {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  t.add_cleanup(() => container.remove());
  return (id) => document.getElementById(id);
}

// Records the clicks that reach links, as the links' IDs, and keeps every link from being followed.
function recordLinks(t, type = 'click') {
  const links = [];
  const listener = (event) => {
    const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement && node.hasAttribute('href'));
    if (!link) return;
    links.push(link.id);
    event.preventDefault();
  };
  document.addEventListener(type, listener);
  t.add_cleanup(() => document.removeEventListener(type, listener));
  return links;
}

// Records the events of a type that reach one element or its descendants, and cancels them unless told not to.
function record(element, type = 'click', { cancel = true } = {}) {
  const events = [];
  element.addEventListener(type, (event) => {
    events.push(event);
    if (cancel) event.preventDefault();
  });
  return events;
}

// Resolves with the next event of a type at a link, which isn't followed. Rejects when none comes, so that a browser
// without the feature fails at once and doesn't time out.
function nextClick(link, type = 'click') {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`no ${type} reached the target (#activation)`)), 3000);
    link.addEventListener(type, (event) => {
      event.preventDefault();
      clearTimeout(timer);
      resolve(event);
    }, { once: true });
  });
}

// Delegation follows the click event in the same task. This leaves room for more events, to show that none come.
const settle = () => new Promise((resolve) => setTimeout(resolve, 50));

// Real pointer input. Each point is an element, for its center, or [element, x, y], for an offset from its center.
const at = (actions, point) => {
  const [origin, x, y] = Array.isArray(point) ? point : [point, 0, 0];
  if (origin.getRootNode() !== document) {
    // Chromium's own test runner refuses an element in a shadow tree, so move to where it is.
    const box = origin.getBoundingClientRect();
    return actions.pointerMove(Math.round(box.x + box.width / 2 + x), Math.round(box.y + box.height / 2 + y));
  }
  return actions.pointerMove(x, y, { origin });
};

// The key that opens a link in a new tab: Meta on a Mac, and Control elsewhere.
const mac = /^Mac/.test(navigator.platform);
const NEW_TAB_KEY = mac ? '\uE03D' : '\uE009';
const newTabModifier = mac ? 'metaKey' : 'ctrlKey';

// Two frames, for a change to the page to be rendered.
const rendered = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));

function moveTo(point) {
  return at(new test_driver.Actions(), point).send();
}

// Presses a button of the mouse at one point, and releases it at another, or at the same one.
async function press(from, to = from, { button = 0 } = {}) {
  const actions = at(new test_driver.Actions(), from).pointerDown({ button });
  if (to !== from) at(actions, to);
  await actions.pointerUp({ button }).send();
  await settle();
}

// Clicks with the key held that opens a new tab.
async function newTabClick(point) {
  if (window.eventSender) {
    // Chromium's own test runner can't mix keys and the mouse in test_driver.Actions.
    const [element, x, y] = Array.isArray(point) ? point : [point, 0, 0];
    const box = element.getBoundingClientRect();
    eventSender.mouseMoveTo(box.x + box.width / 2 + x, box.y + box.height / 2 + y);
    eventSender.mouseDown(0, [newTabModifier]);
    eventSender.mouseUp(0, [newTabModifier]);
    await settle();
    return;
  }
  await at(new test_driver.Actions(), point).keyDown(NEW_TAB_KEY).pointerDown().pointerUp()
    .keyUp(NEW_TAB_KEY).send();
  await settle();
}

// Taps with a finger.
async function tap(element) {
  await new test_driver.Actions().addPointer('finger', 'touch').pointerMove(0, 0, { origin: element }).pointerDown().pointerUp().send();
  await settle();
}

// Clicks an element, and leaves time for a second click that shouldn't come.
async function click(element) {
  await test_driver.click(element);
  await settle();
}
