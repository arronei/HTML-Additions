/**
 * Polyfill for the `singlesubmit` attribute, `:submitting`, and `SubmitEvent.waitUntil()`, as defined in
 * ../spec/index.bs ("Pending Forms").
 *
 * Load it once, before the page's own scripts:  <script src="pending-forms.js"></script>
 *
 * Function names follow the spec's terms, so the two can be read side by side. Where script can't do what a browser
 * engine can, the code approximates; those spots are marked `TODO: arronei:` and listed in README.md.
 *
 * Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
 */
(() => {
  'use strict';
  if ('singleSubmit' in HTMLFormElement.prototype) return; // Native support.

  // A control named "submitting" or "method" hides the form's own property, so read the originals.
  const formProperty = (name) => {
    const { get } = Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, name);
    return (form) => get.call(form);
  };
  const methodOf = formProperty('method');
  const targetOf = formProperty('target');
  const isSubmitButton = (el) =>
    (el instanceof HTMLButtonElement && el.type === 'submit') ||
    (el instanceof HTMLInputElement && (el.type === 'submit' || el.type === 'image'));

  // §2.1 Pending submissions. Each is { form, submitter, holds, start }.
  const pendingSubmissions = new Map(); // form to its list; a form that isn't submitting has no entry.
  const isSubmitting = (form) => pendingSubmissions.has(form);

  function addPendingSubmission(form, submitter, holds) {
    const pending = { form, submitter: isSubmitButton(submitter) ? submitter : null, holds, start: performance.now() };
    pendingSubmissions.set(form, [...(pendingSubmissions.get(form) ?? []), pending]);
    updateSubmittingState(form);
    return pending;
  }

  function releaseAHold(pending) {
    const { form } = pending;
    if (!pendingSubmissions.get(form)?.includes(pending) || --pending.holds > 0) return;
    const rest = pendingSubmissions.get(form).filter((other) => other !== pending);
    if (rest.length) pendingSubmissions.set(form, rest);
    else pendingSubmissions.delete(form);
    updateSubmittingState(form);
  }

  // The document stops being fully active: nothing is pending when the page comes back from the back/forward cache.
  addEventListener('pagehide', () => {
    const forms = [...pendingSubmissions.keys()];
    pendingSubmissions.clear();
    forms.forEach(updateSubmittingState);
  });

  // §3 The singlesubmit attribute, and §3.1 the time limit.
  const UNITS = { w: 604800, d: 86400, h: 3600, m: 60, s: 1 };
  function timeLimit(form) {
    const value = form.getAttribute('singlesubmit').trim();
    let seconds = 0;
    const iso = /^P(?:(\d+)D)?(?:T(?=\d)(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d{1,3})?)S)?)?$/.exec(value);
    if (iso) {
      const [, d = 0, h = 0, m = 0, s = 0] = iso;
      seconds = d * UNITS.d + h * UNITS.h + m * UNITS.m + +s;
    } else if (/^(?:\s*(?:\d+\s*[wdhm]|\d+(?:\.\d{1,3})?\s*s))+$/i.test(value)) {
      for (const [, number, unit] of value.matchAll(/([\d.]+)\s*([wdhms])/gi)) seconds += number * UNITS[unit.toLowerCase()];
    }
    return seconds > 0 ? seconds * 1000 : null;
  }

  function blocksNewSubmissions(form) {
    if (!form.hasAttribute('singlesubmit') || !isSubmitting(form)) return false;
    const limit = timeLimit(form);
    return limit === null || performance.now() - pendingSubmissions.get(form).at(-1).start < limit;
  }

  // §3.2 The browser's message. TODO: arronei: it is an element in the page, in English, and doesn't move with the
  // button if the layout changes.
  let message = null; // { box, form, timer }
  function removeTheMessage() {
    if (!message) return;
    clearInterval(message.timer);
    message.box.remove();
    message = null;
  }

  function showTheMessage(form, submitter) {
    if (message?.form === form) return;
    removeTheMessage();
    const visible = (el) => el?.getClientRects().length > 0;
    const focused = document.activeElement;
    const anchor = [submitter, focused?.form === form ? focused : null, form].find(visible);
    if (!anchor) return;
    const box = document.createElement('div');
    box.className = 'singlesubmit-message';
    box.setAttribute('role', 'status');
    box.popover = 'manual';
    box.style.cssText = `position: fixed; inset: auto; margin: 0; padding: 0.4em 0.7em; max-inline-size: 20em;
      border: 1px solid GrayText; border-radius: 4px; background: Canvas; color: CanvasText;
      font: menu; box-shadow: 0 2px 8px #0004;`;
    document.body.append(box);
    box.showPopover();
    const { left, bottom } = anchor.getBoundingClientRect();
    box.style.left = `${Math.max(4, left)}px`;
    box.style.top = `${bottom + 6}px`;
    box.textContent = 'This form is still being sent.'; // After it is in the page, so that it is announced.
    const shown = performance.now();
    const timer = setInterval(() => {
      if (!blocksNewSubmissions(form) || !anchor.isConnected || performance.now() - shown > 5000) removeTheMessage();
    }, 100);
    message = { box, form, timer };
  }

  // §2.3 Changes to form submission: a submission of a form that blocks new ones is ignored.
  //
  // A press reaches the browser as a click on a submit button, also for Enter in a text field. Canceling the click
  // after the page's listeners have run ignores the submission before constraint validation. TODO: arronei: a page
  // that stops the click's propagation gets validation first; the submit listener below then ignores the submission.
  let heldKey = false; // Whether the last keydown was a repeat from a key held down.
  addEventListener('keydown', (event) => { heldKey = event.repeat; }, true);
  addEventListener('keyup', () => { heldKey = false; }, true);
  addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest?.('button, input');
    if (!isSubmitButton(button) || button.matches(':disabled') || !button.form || !blocksNewSubmissions(button.form)) return;
    event.preventDefault();
    reportAnIgnoredSubmission(button.form, button, event);
  });

  function reportAnIgnoredSubmission(form, submitter, event) {
    if (!event.isTrusted || event.detail > 1 || heldKey) return;
    showTheMessage(form, submitter);
  }

  // The submission whose submit event was dispatched last: { form, submitter, event, promises, started }.
  let latest = null;
  let scripted = null; // The form whose submit() or requestSubmit() is running.

  addEventListener('submit', (event) => {
    if (!event.isTrusted || !(event.target instanceof HTMLFormElement)) return;
    const form = event.target;
    if (blocksNewSubmissions(form)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (scripted !== form) showTheMessage(form, event.submitter);
      return;
    }
    latest = { form, submitter: event.submitter, event, promises: [], started: false };
  }, true);

  // The submit event has been dispatched. A submission that isn't canceled constructs its entry list next, which fires
  // formdata in the same task, so that is where it starts. During the dispatch, formdata comes from the page's own
  // new FormData(form), and the event still has a phase.
  addEventListener('formdata', (event) => {
    const form = event.target;
    if (latest?.form === form && !latest.started && !latest.event.eventPhase && !latest.event.defaultPrevented) {
      start(latest, true);
    } else if (scripted === form && submitting) {
      submitting = false;
      start({ form, submitter: null, promises: [] }, true);
    }
  }, true);

  function start(submission, continues) {
    submission.started = true;
    const { form, submitter, promises } = submission;
    const method = (submitter?.hasAttribute('formmethod') ? submitter.formMethod : methodOf(form)).toLowerCase();
    const navigates = continues && method !== 'dialog';
    const holds = navigates + promises.length;
    if (!holds) return;
    const pending = addPendingSubmission(form, submitter, holds);
    for (const promise of promises) promise.then(() => releaseAHold(pending), () => releaseAHold(pending));
    if (navigates) releaseWhenTheNavigationIsOver(pending, submitter);
  }

  // Starts a canceled submission that has promises, once its submit event has been dispatched.
  function startIfWaiting(submission) {
    if (submission && !submission.started && submission.promises.length && !submission.event.eventPhase &&
        submission.event.defaultPrevented) start(submission, false);
  }

  // Navigations that a navigate listener took over, which end with navigatesuccess or navigateerror.
  const intercepted = new WeakSet();
  if ('NavigateEvent' in window) {
    const { intercept } = NavigateEvent.prototype;
    NavigateEvent.prototype.intercept = function (...args) {
      intercept.apply(this, args);
      intercepted.add(this);
    };
  }

  // §2.2 When a submission's navigation is over.
  function releaseWhenTheNavigationIsOver(pending, submitter) {
    let released = false;
    const over = () => {
      if (released) return;
      released = true;
      clearInterval(timer);
      releaseAHold(pending);
    };
    let timer = 0;

    const target = (submitter?.hasAttribute('formtarget') ? submitter.formTarget : targetOf(pending.form)) ||
      document.querySelector('base[target]')?.target || '';
    const own = !target || target.toLowerCase() === '_self' || target === window.name ||
      (/^_(top|parent)$/i.test(target) && window === window.parent);
    if (!own) {
      // TODO: arronei: script can't watch a new tab, so a second stands in for its first response, and a frame that
      // gets no new document (a download, or status 204) keeps the form submitting.
      const frame = [...document.querySelectorAll('iframe')].find((el) => el.name === target);
      if (frame) frame.addEventListener('load', over, { once: true });
      else if (!/^_(top|parent)$/i.test(target)) setTimeout(over, 1000);
      return;
    }

    // The browser navigates in a task of its own. TODO: arronei: without the Navigation API, only a new document ends
    // the submission.
    if (!('navigation' in window)) return;
    let seen = false;
    const source = submitter ?? pending.form;
    const onNavigate = (event) => {
      // sourceElement isn't supported everywhere; without it, the next navigation is taken to be the form's.
      if (event.sourceElement !== undefined && event.sourceElement !== source) return;
      navigation.removeEventListener('navigate', onNavigate, true);
      seen = true;
      event.signal.addEventListener('abort', over);
      if (event.hashChange || !/^https?:$/.test(new URL(event.destination.url).protocol)) return setTimeout(over);
      navigation.addEventListener('navigatesuccess', function success() {
        if (!intercepted.has(event)) return; // Another, same-document navigation.
        navigation.removeEventListener('navigatesuccess', success);
        over();
      });
      // A download or a 204 response ends the navigation with no event. Where :navigation-source is supported, it
      // stops matching then. TODO: arronei: elsewhere, the form stays submitting until the user presses Stop.
      if (!CSS.supports('selector(:navigation-source)')) return;
      let matched = false;
      timer = setInterval(() => {
        const matches = source.matches(':navigation-source');
        if (matched && !matches && source.isConnected) over();
        matched ||= matches;
      }, 50);
    };
    navigation.addEventListener('navigate', onNavigate, true);
    // No navigation started, for example because a formdata listener removed the form.
    setTimeout(() => {
      if (seen) return;
      navigation.removeEventListener('navigate', onNavigate, true);
      over();
    }, 200);
  }

  // §4 The :submitting pseudo-class, as [data-submitting]. TODO: arronei: only <style> elements and the selectors script
  // passes in are translated. Linked style sheets need [data-submitting].
  let marked = new Set();
  function updateSubmittingState(form) {
    const now = new Set();
    for (const [submittingForm, list] of pendingSubmissions) {
      now.add(submittingForm);
      for (const { submitter } of list) if (submitter?.form === submittingForm) now.add(submitter);
    }
    for (const el of marked) if (!now.has(el)) el.removeAttribute('data-submitting');
    for (const el of now) el.setAttribute('data-submitting', '');
    marked = now;
    if (message?.form === form && !blocksNewSubmissions(form)) removeTheMessage();
  }

  const toNative = (selectors) => String(selectors).replace(/:submitting(?![\w-])/g, '[data-submitting]');
  for (const [prototype, names] of [
    [Element.prototype, ['matches', 'closest', 'querySelector', 'querySelectorAll']],
    [Document.prototype, ['querySelector', 'querySelectorAll']],
    [DocumentFragment.prototype, ['querySelector', 'querySelectorAll']],
  ]) {
    for (const name of names) {
      const original = prototype[name];
      prototype[name] = function (selectors) { return original.call(this, toNative(selectors)); };
    }
  }

  function rewriteStyle(style) {
    const css = style.textContent;
    const rewritten = toNative(css);
    if (rewritten !== css) style.textContent = rewritten;
  }
  new MutationObserver((records) => {
    for (const { target, addedNodes } of records) {
      const parent = target instanceof Element ? target : target.parentElement;
      if (parent?.localName === 'style') rewriteStyle(parent);
      for (const node of addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.localName === 'style') rewriteStyle(node);
        for (const style of node.querySelectorAll('style')) rewriteStyle(style);
      }
    }
  }).observe(document, { childList: true, characterData: true, subtree: true });
  document.querySelectorAll('style').forEach(rewriteStyle);

  // §5 Script.
  Object.defineProperties(HTMLFormElement.prototype, {
    singleSubmit: {
      configurable: true,
      enumerable: true,
      get() { return this.getAttribute('singlesubmit'); },
      set(value) {
        if (value === null || value === undefined) this.removeAttribute('singlesubmit');
        else this.setAttribute('singlesubmit', value);
      },
    },
    submitting: { configurable: true, enumerable: true, get() { return isSubmitting(this); } },
  });

  SubmitEvent.prototype.waitUntil = function waitUntil(promise) {
    if (!arguments.length) throw new TypeError('waitUntil() needs a promise.');
    if (!this.isTrusted || !this.eventPhase) {
      throw new DOMException('waitUntil() can only be called while the browser dispatches the submit event.', 'InvalidStateError');
    }
    const submission = latest;
    if (submission?.event !== this) return;
    submission.promises.push(Promise.resolve(promise));
    // Runs when this listener is done, which for a user's submission can be before the other listeners. If the event is
    // still being dispatched then, a task is soon enough.
    queueMicrotask(() => {
      if (this.eventPhase) setTimeout(startIfWaiting, 0, submission);
      else startIfWaiting(submission);
    });
  };

  // Submissions from script start before the call returns.
  let submitting = false; // Whether submit() is running and hasn't constructed its entry list.
  const { submit, requestSubmit } = HTMLFormElement.prototype;
  const { click } = HTMLElement.prototype;
  HTMLFormElement.prototype.submit = function () {
    const outer = scripted;
    scripted = this;
    submitting = true;
    try { return submit.call(this); } finally { scripted = outer; submitting = false; }
  };
  HTMLFormElement.prototype.requestSubmit = function (submitter = null) {
    const outer = scripted;
    // A bad submitter still throws. Otherwise a blocked form ignores the call, before constraint validation.
    if (blocksNewSubmissions(this) && (submitter === null || (isSubmitButton(submitter) && submitter.form === this))) return;
    scripted = this;
    try { return requestSubmit.call(this, submitter); } finally { scripted = outer; startIfWaiting(latest); }
  };
  HTMLElement.prototype.click = function () {
    try { return click.call(this); } finally { startIfWaiting(latest); }
  };
})();
