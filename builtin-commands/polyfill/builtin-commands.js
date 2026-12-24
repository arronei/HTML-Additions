/**
 * Polyfill for more built-in invoker commands, as defined in ../spec/index.bs ("More Built-in Commands"):
 * copy, share, fullscreen, request-fullscreen, exit-fullscreen, print, play-pause, play, pause,
 * mute, toggle, open, and close on <details>, show-picker, step-up, step-down, and toggle-openable, open-openable, and
 * close-openable on elements with an openable attribute. A successful copy fires a `copied` event at the button, and
 * print and share work with no commandfor attribute.
 *
 * Load it once, anywhere in the page:  <script src="builtin-commands.js"></script>
 *
 * It builds on the browser's own `command` and `commandfor` support, which runs the popover and dialog commands.
 * Function names follow the spec's algorithm names. Where script can't do what a browser engine can, the code
 * approximates; those spots are marked `TODO: arronei:` and listed in README.md.
 */
(() => {
  'use strict';
  const probe = document.createElement('button');
  probe.setAttribute('command', 'copy');
  if (probe.command === 'copy') return; // Native support.

  const asciiLowercase = (s) => s.replace(/[A-Z]/g, (c) => c.toLowerCase());

  // §2.1 New keywords, grouped by their valid targets (§2.2).
  const ANY_ELEMENT = new Set(['copy', 'share', 'fullscreen', 'request-fullscreen', 'exit-fullscreen', 'print',
    'toggle-openable', 'open-openable', 'close-openable']);
  const MEDIA = new Set(['play-pause', 'play', 'pause', 'mute']);
  const DETAILS = new Set(['toggle', 'open', 'close']);
  const STEPS = new Set(['step-up', 'step-down']);
  const NEW_KEYWORDS = new Set([...ANY_ELEMENT, ...MEDIA, ...STEPS, 'show-picker', 'toggle', 'open']); // close is already built in, for dialogs.

  const keywordOf = (button) => asciiLowercase(button.getAttribute('command') ?? '');

  function isValidCommand(keyword, target) {
    if (!(target instanceof HTMLElement)) return false;
    if (ANY_ELEMENT.has(keyword)) return true;
    if (MEDIA.has(keyword)) return target instanceof HTMLMediaElement;
    if (DETAILS.has(keyword)) return target instanceof HTMLDetailsElement;
    if (STEPS.has(keyword)) return target instanceof HTMLInputElement;
    if (keyword === 'show-picker') return target instanceof HTMLInputElement || target instanceof HTMLSelectElement;
    return false;
  }

  // §2.14 The command IDL attribute returns the new keywords.
  const nativeCommand = Object.getOwnPropertyDescriptor(HTMLButtonElement.prototype, 'command');
  Object.defineProperty(HTMLButtonElement.prototype, 'command', {
    configurable: true,
    enumerable: true,
    get() {
      const keyword = keywordOf(this);
      return NEW_KEYWORDS.has(keyword) ? keyword : (nativeCommand?.get.call(this) ?? '');
    },
    set(value) { this.setAttribute('command', value); },
  });

  // §2.3 Print and share act on the page when the button has no commandfor attribute.
  const NO_TARGET_NEEDED = new Set(['print', 'share']);

  function commandTarget(button) {
    if (!button.hasAttribute('commandfor') && NO_TARGET_NEEDED.has(keywordOf(button))) {
      return button.ownerDocument.documentElement;
    }
    if ('commandForElement' in button) return button.commandForElement;
    const id = button.getAttribute('commandfor'); // TODO: arronei: browsers without commandfor support.
    return id ? button.getRootNode().getElementById?.(id) ?? null : null;
  }

  // Tells assistive technology, since nothing on screen changes. TODO: arronei: English only.
  const announce = (message) => document.ariaNotify?.(message);
  const hasActivation = () => navigator.userActivation?.isActive ?? true;
  const writeText = (text) => navigator.clipboard?.writeText(text) ?? Promise.reject(new Error('No clipboard'));
  // §2.5.1 After a successful copy, a copied event fires at the button.
  const fireCopied = (button) => button.dispatchEvent(new Event('copied', { bubbles: true }));

  // §2.5 Copying text
  const VALUE_MODE_TYPES = new Set(['text', 'search', 'tel', 'url', 'email', 'password', 'date', 'month', 'week',
    'time', 'datetime-local', 'number', 'range', 'color']);

  function copyTheTextOfAnElement(target, button) {
    if (!hasActivation()) return;
    let text;
    if (target === button && button.hasAttribute('value')) text = button.getAttribute('value');
    else if (target instanceof HTMLInputElement) {
      if (target.type === 'password' || !VALUE_MODE_TYPES.has(target.type)) return;
      text = target.value;
    } else if (target instanceof HTMLTextAreaElement) text = target.value;
    else if (target instanceof HTMLSelectElement) text = [...target.selectedOptions].map((option) => option.label).join('\n');
    else if (target instanceof HTMLOutputElement) text = target.value;
    else text = target.innerText;
    if (!text) return;
    writeText(text).then(() => { announce('Copied'); fireCopied(button); }, () => {});
  }

  // §2.6 Sharing a link
  function shareALinkToAnElement(target, button) {
    if (!hasActivation()) return;
    const document = button.ownerDocument;
    const href = target.getAttribute('href');
    let data;
    if ((target instanceof HTMLAnchorElement || target instanceof HTMLAreaElement) && href !== null &&
        URL.canParse(href, document.baseURI)) {
      data = { url: new URL(href, document.baseURI).href };
      const text = target.innerText.replace(/[\t\n\f\r ]+/g, ' ').trim();
      if (text) data.text = text;
    } else {
      const url = new URL(document.URL);
      url.hash = target.id; // An empty id removes the fragment.
      data = { url: url.href, title: document.title };
    }
    if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      navigator.share(data).catch(() => {});
    } else {
      writeText(data.url).then(() => { announce('Link copied'); fireCopied(button); }, () => {});
    }
  }

  // §2.7 Fullscreen. A target is shown fullscreen when it, or an element inside it, is the fullscreen element.
  // TODO: arronei: an element in a closed shadow tree inside the target is seen as its host, which is still inside.
  function isShownFullscreen(target) {
    const element = target.ownerDocument.fullscreenElement;
    return element !== null && (element === target || target.contains(element));
  }

  function runTheFullscreenCommand(keyword, target) {
    const document = target.ownerDocument;
    const isFullscreen = document.fullscreenElement === target;
    const shown = isShownFullscreen(target);
    if (keyword === 'exit-fullscreen' || (keyword === 'fullscreen' && shown)) {
      if (shown) document.exitFullscreen().catch(() => {});
      return;
    }
    if (!isFullscreen) target.requestFullscreen().catch(() => {});
  }

  // §2.8 Printing
  function runThePrintCommand(target, button) {
    if (target instanceof HTMLIFrameElement && target.contentWindow) {
      try {
        target.contentWindow.print();
      } catch {
        // TODO: arronei: script can't print a cross-origin frame, so the command does nothing for one.
      }
      return;
    }
    button.ownerDocument.defaultView.print();
  }

  // §2.9 Media and §2.10 Details
  function runTheMediaCommand(keyword, target) {
    const play = () => target.play().catch(() => {});
    if (keyword === 'play-pause') target.paused ? play() : target.pause();
    if (keyword === 'play') play();
    if (keyword === 'pause') target.pause();
    if (keyword === 'mute') target.muted = !target.muted;
  }

  function runTheDetailsCommand(keyword, target) {
    if (keyword === 'toggle') target.open = !target.open;
    if (keyword === 'open' && !target.hasAttribute('open')) target.setAttribute('open', '');
    if (keyword === 'close') target.open = false;
  }

  // §2.11 Pickers. showPicker() makes the spec's checks itself, and throws where the command does nothing.
  function runTheShowPickerCommand(target) {
    try {
      target.showPicker();
    } catch {
      // Not mutable, not rendered, not allowed in this frame, or no user activation.
    }
  }

  // §2.12 Stepping a value
  function runTheStepCommand(keyword, target, button) {
    if (target.matches(':disabled') || (target.readOnly && target.type !== 'range')) return; // Not mutable.
    const parsed = /^[\t\n\f\r ]*\+?(\d+)/.exec(button.getAttribute('value') ?? '');
    const count = Math.min(Number(parsed?.[1]) || 1, 2 ** 31 - 1); // stepUp() takes a long, which would wrap around.
    const oldValue = target.value;
    try {
      if (keyword === 'step-up') target.stepUp(count);
      else target.stepDown(count);
    } catch {
      return; // The type has no steps, or step="any".
    }
    if (target.value === oldValue) return;
    // TODO: arronei: this doesn't set the control's user validity, so :user-invalid doesn't follow the command.
    announce(target.value);
    target.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    target.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // §2.13 Openable elements. TODO: arronei: script can't make an element match :open, so an open one has a
  // data-openable-open attribute instead. The style is in a cascade layer, so any author style wins, as over a UA style.
  const OPEN = 'data-openable-open';
  const isOpenable = (element) => element instanceof HTMLElement && element.matches('[openable]:not(details, dialog, input, select)');
  const style = document.createElement('style');
  style.textContent = `@layer builtin-commands-polyfill {
    [openable]:not(details, dialog, input, select, [${OPEN}]) { display: none; }
  }`;
  (document.head ?? document.documentElement).prepend(style);

  function runTheOpenableCommand(keyword, target, button) {
    if (!isOpenable(target)) return;
    const isOpen = target.hasAttribute(OPEN);
    if (keyword === (isOpen ? 'open-openable' : 'close-openable')) return;
    const states = { oldState: isOpen ? 'open' : 'closed', newState: isOpen ? 'closed' : 'open', source: button };
    if (!target.dispatchEvent(new ToggleEvent('beforetoggle', { ...states, cancelable: !isOpen }))) return;
    if (!target.isConnected || !isOpenable(target) || target.hasAttribute(OPEN) !== isOpen) return;
    target.toggleAttribute(OPEN, !isOpen);
    setTimeout(() => target.dispatchEvent(new ToggleEvent('toggle', states)));
  }

  // Removing the openable attribute closes the element.
  new MutationObserver((records) => {
    for (const { target } of records) if (!target.hasAttribute('openable')) target.removeAttribute(OPEN);
  }).observe(document, { subtree: true, attributeFilter: ['openable'] });

  // §2.4 Changes to the button's activation behavior. TODO: arronei: a click listener runs after the page's own
  // listeners on the way up, so a listener that stops propagation also stops the command.
  addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.target instanceof Element ? event.target.closest('button') : null;
    if (!button || button.disabled || !button.hasAttribute('command')) return;
    const type = asciiLowercase(button.getAttribute('type') ?? '');
    if (button.form && (type === 'submit' || type === 'reset')) return; // The button submits or resets instead.
    const keyword = keywordOf(button);
    if (!NEW_KEYWORDS.has(keyword) && keyword !== 'close') return;
    const target = commandTarget(button);
    if (!target || !isValidCommand(keyword, target)) return;
    if (keyword === 'close' && !(target instanceof HTMLDetailsElement)) return; // The browser closes dialogs.

    const init = { command: keyword, source: button, cancelable: true };
    const commandEvent = typeof CommandEvent === 'function'
      ? new CommandEvent('command', init)
      : Object.assign(new Event('command', { cancelable: true }), { command: keyword, source: button });
    if (!target.dispatchEvent(commandEvent) || !target.isConnected) return;

    if (keyword === 'copy') copyTheTextOfAnElement(target, button);
    else if (keyword === 'share') shareALinkToAnElement(target, button);
    else if (keyword === 'fullscreen' || keyword.endsWith('-fullscreen')) runTheFullscreenCommand(keyword, target);
    else if (keyword === 'print') runThePrintCommand(target, button);
    else if (MEDIA.has(keyword)) runTheMediaCommand(keyword, target);
    else if (keyword === 'show-picker') runTheShowPickerCommand(target);
    else if (STEPS.has(keyword)) runTheStepCommand(keyword, target, button);
    else if (keyword.endsWith('-openable')) runTheOpenableCommand(keyword, target, button);
    else runTheDetailsCommand(keyword, target);
  });

  // §4 Accessibility: expose the state each toggling button controls. TODO: arronei: the polyfill sets
  // aria-expanded and aria-pressed attributes; one the author set is left alone.
  const managed = new WeakMap(); // button -> { name, value } the polyfill last set

  function exposedState(button) {
    const keyword = keywordOf(button);
    const target = commandTarget(button);
    if (!target || !isValidCommand(keyword, target)) return null;
    if (DETAILS.has(keyword)) return ['aria-expanded', String(target.open)];
    if (keyword.endsWith('-openable')) return isOpenable(target) ? ['aria-expanded', String(target.hasAttribute(OPEN))] : null;
    if (keyword === 'play-pause') return ['aria-pressed', String(!target.paused)];
    if (keyword === 'mute') return ['aria-pressed', String(target.muted)];
    if (keyword === 'fullscreen') return ['aria-pressed', String(isShownFullscreen(target))];
    return null;
  }

  function updateExposedState(button) {
    const state = exposedState(button);
    const last = managed.get(button);
    if (last && last.name !== state?.[0]) { // The command changed: take back what the polyfill set.
      if (button.getAttribute(last.name) === last.value) button.removeAttribute(last.name);
      managed.delete(button);
    }
    if (!state) return;
    const [name, value] = state;
    const current = button.getAttribute(name);
    if (current !== null && current !== managed.get(button)?.value) return; // The author's own value wins.
    if (current !== value) button.setAttribute(name, value);
    managed.set(button, { name, value });
  }

  const updateAll = () => document.querySelectorAll('button[command]').forEach(updateExposedState);
  for (const type of ['toggle', 'play', 'pause', 'ended', 'volumechange', 'emptied', 'fullscreenchange']) {
    document.addEventListener(type, updateAll, true); // These don't all bubble, so listen while capturing.
  }
  new MutationObserver(updateAll).observe(document, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['command', 'commandfor', 'id', 'openable'],
  });
  updateAll();
})();
