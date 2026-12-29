// Polyfill for Image Placeholders: the placeholder attribute on <img> and <video>.
// Spec: https://arronei.github.io/HTML-Additions/image-placeholder-attribute/spec/
// The placeholder is painted as the element's own background while it waits, so the image covers it on arrival.
// README.md lists what differs from the spec.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/HTML-Additions#license-and-credit
(() => {
  'use strict';
  if ('placeholder' in HTMLImageElement.prototype) return;

  const KEYWORDS = ['none', 'spinner', 'shimmer'];
  const CSS_WIDE = /^(inherit|initial|unset|revert|revert-layer)$|\b(var|env|attr)\(/i;
  const SHOWN = 'placeholder-polyfill';
  const isMedia = (el) => el instanceof HTMLImageElement || el instanceof HTMLVideoElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // §2.1 The content attribute: parse a placeholder value. Returns { keyword } | { color } | { image } | null,
  // where image is CSS text for background-image.
  function parsePlaceholderValue(input) {
    const value = input.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, '');
    if (!value) return null;
    const lower = value.replace(/[A-Z]/g, (c) => c.toLowerCase());
    if (KEYWORDS.includes(lower)) return { keyword: lower };
    if (!CSS_WIDE.test(value) && CSS.supports('color', value)) return { color: value };
    // TODO: arronei: parses as UTF-8; the spec's encoding-parsing uses the document's encoding.
    try {
      return { image: `url(${JSON.stringify(new URL(value, document.baseURI).href)})` };
    } catch {
      return null;
    }
  }

  // Stand-in for the image-placeholder property, which a polyfill can't read: --image-placeholder, which takes
  // the property's syntax and, like the real property, wins over the attribute and doesn't inherit.
  CSS.registerProperty?.({ name: '--image-placeholder', syntax: '*', inherits: false });
  function parseProperty(value) {
    value = value.trim();
    if (!value) return null;
    const lower = value.toLowerCase();
    if (KEYWORDS.includes(lower)) return { keyword: lower };
    if (CSS.supports('color', value)) return { color: value };
    if (CSS.supports('background-image', value)) return { image: value };
    return null;
  }

  // The element's image-placeholder value: the stand-in property, else the presentational hint, else none.
  function placeholderOf(el) {
    return parseProperty(getStyle.call(window, el).getPropertyValue('--image-placeholder'))
      ?? (el.hasAttribute('placeholder') ? parsePlaceholderValue(el.getAttribute('placeholder')) : null)
      ?? { keyword: 'none' };
  }

  // §3.1 Waiting for an image.
  const posters = new WeakMap(); // video -> { url, state: 'loading' | 'done' }
  function posterState(video) {
    const url = video.poster;
    let entry = posters.get(video);
    if (entry?.url !== url) {
      entry = { url, state: 'loading' };
      posters.set(video, entry);
      const probe = new Image();
      probe.onload = probe.onerror = () => {
        if (posters.get(video) !== entry) return;
        entry.state = 'done';
        updatePlaceholder(video);
      };
      probe.src = url;
    }
    return entry.state;
  }

  function isWaitingForImage(el) {
    // complete is also false while a new src loads behind an image that is still shown; naturalWidth tells them apart.
    // A progressive image whose size is known counts as having its first pass (§3.1.1).
    if (el instanceof HTMLImageElement) return !el.complete && el.naturalWidth === 0;
    if (!(el instanceof HTMLVideoElement)) return false;
    if (el.poster) return posterState(el) === 'loading';
    return el.error === null && (el.networkState === el.NETWORK_IDLE || el.networkState === el.NETWORK_LOADING)
      && el.readyState < el.HAVE_CURRENT_DATA;
  }

  // §4.2 :failed. TODO: arronei: an image with no pixels of its own, such as an SVG with no size, reads as failed.
  function hasFailed(el) {
    if (el instanceof HTMLImageElement) {
      const hasSource = el.hasAttribute('src') || el.hasAttribute('srcset') || el.parentElement?.localName === 'picture';
      return hasSource && el.complete && el.naturalWidth === 0;
    }
    if (!(el instanceof HTMLVideoElement)) return false;
    return el.error !== null || el.networkState === el.NETWORK_NO_SOURCE;
  }

  // §3.2 Painting the placeholder, as a background on the content box.
  // Stand-in for ::image-placeholder { color }: --image-placeholder-color.
  function placeholderColor(el) {
    return getStyle.call(window, el).getPropertyValue('--image-placeholder-color').trim() || 'GrayText';
  }

  const svg = (body, attrs = '') => `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${body}</svg>`)}")`;

  function spinner(color, still) {
    const turn = still ? '' : '<animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="1s" repeatCount="indefinite"/>';
    return svg(`<circle cx="16" cy="16" r="13" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-dasharray="61 21">${turn}</circle>`,
      'viewBox="0 0 32 32"');
  }

  function shimmer(color, still) {
    const band = still ? '' : `<defs><linearGradient id="g"><stop offset="0" stop-color="${color}" stop-opacity="0"/><stop offset=".5" stop-color="${color}" stop-opacity=".25"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>`
      + '<rect width="50" height="100" fill="url(#g)"><animate attributeName="x" from="-50" to="100" dur="1.5s" repeatCount="indefinite"/></rect>';
    return svg(`<rect width="100" height="100" fill="${color}" fill-opacity=".15"/>${band}`,
      'viewBox="0 0 100 100" preserveAspectRatio="none"');
  }

  const FIT = { fill: '100% 100%', contain: 'contain', cover: 'cover', none: 'auto', 'scale-down': 'contain' };

  function background(el, placeholder) {
    const style = getStyle.call(window, el);
    if (placeholder.color) return `${placeholder.color} content-box`;
    if (placeholder.image) {
      return `${placeholder.image} ${style.objectPosition} / ${FIT[style.objectFit] ?? 'contain'} no-repeat content-box`;
    }
    // A color for SVG: resolve system colors such as GrayText to rgb().
    const probe = document.createElement('span');
    probe.style.color = placeholderColor(el);
    document.documentElement.append(probe);
    const color = getStyle.call(window, probe).color;
    probe.remove();
    if (placeholder.keyword === 'shimmer') return `${shimmer(color, reducedMotion.matches)} 0 0 / 100% 100% no-repeat content-box`;
    const box = el.getBoundingClientRect();
    const size = Math.max(0, Math.min(2 * parseFloat(style.fontSize), box.width, box.height));
    return `${spinner(color, reducedMotion.matches)} center / ${size}px no-repeat content-box`;
  }

  function updatePlaceholder(el) {
    const placeholder = placeholderOf(el);
    // §3.1.1 Showing the placeholder: a loading indicator waits until a video with no poster is fetching.
    const idleVideo = (placeholder.keyword === 'spinner' || placeholder.keyword === 'shimmer')
      && el instanceof HTMLVideoElement && !el.poster && el.networkState !== el.NETWORK_LOADING;
    const shown = placeholder.keyword !== 'none' && isWaitingForImage(el) && !idleVideo;
    if (!shown) {
      if (el.classList.contains(SHOWN)) {
        el.classList.remove(SHOWN);
        el.style.removeProperty('--placeholder-polyfill');
        if (!el.classList.length) el.removeAttribute('class');
      }
      return;
    }
    el.style.setProperty('--placeholder-polyfill', background(el, placeholder));
    el.classList.add(SHOWN);
  }

  const updateAll = () => document.querySelectorAll('img, video').forEach(updatePlaceholder);

  // §2.2 The IDL attribute.
  for (const Interface of [HTMLImageElement, HTMLVideoElement]) {
    Object.defineProperty(Interface.prototype, 'placeholder', {
      get() { return this.getAttribute('placeholder') ?? ''; },
      set(value) { this.setAttribute('placeholder', value); },
      enumerable: true,
      configurable: true,
    });
  }

  // Stand-ins so the conformance tests can see the polyfill's state: :loading, :failed, :stalled, and
  // :image-placeholder-shown in matches(), and image-placeholder in getComputedStyle().
  // TODO: arronei: script can't tell that an image has stopped receiving data, so :stalled never matches.
  // isWaitingForImage() already stops at the first pass, as :image-placeholder-shown does.
  const STATES = {
    ':loading': isWaitingForImage, ':failed': hasFailed, ':stalled': () => false, ':image-placeholder-shown': isWaitingForImage,
  };
  const matches = Element.prototype.matches;
  Element.prototype.matches = function (selectors) {
    const state = STATES[String(selectors).trim()];
    if (state) return isMedia(this) && state(this);
    return matches.call(this, selectors);
  };

  const getStyle = window.getComputedStyle;
  window.getComputedStyle = function (el, pseudo) {
    const style = getStyle.call(this, el, pseudo);
    if (pseudo || !isMedia(el)) return style;
    const computed = () => computedValue(el);
    return new Proxy(style, {
      get(target, key) {
        if (key === 'imagePlaceholder') return computed();
        if (key === 'getPropertyValue') return (name) => name === 'image-placeholder' ? computed() : target.getPropertyValue(name);
        const value = target[key];
        return typeof value === 'function' ? value.bind(target) : value;
      },
    });
  };

  function computedValue(el) {
    const placeholder = placeholderOf(el);
    if (placeholder.keyword) return placeholder.keyword;
    if (placeholder.image) return placeholder.image;
    const probe = document.createElement('span');
    probe.style.color = placeholder.color;
    document.documentElement.append(probe);
    const color = getStyle.call(window, probe).color;
    probe.remove();
    return /^currentcolor$/i.test(placeholder.color) ? 'currentcolor' : color;
  }

  // Keep every img and video up to date.
  const sheet = document.createElement('style');
  sheet.textContent = `.${SHOWN} { background: var(--placeholder-polyfill) !important; }`;
  document.head ? document.head.append(sheet) : document.documentElement.append(sheet);

  for (const type of ['load', 'error', 'loadstart', 'loadeddata', 'emptied', 'suspend', 'progress', 'stalled', 'abort']) {
    document.addEventListener(type, (event) => {
      const el = event.target instanceof HTMLSourceElement ? event.target.parentElement : event.target;
      if (isMedia(el)) updatePlaceholder(el);
    }, true);
  }

  new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'attributes') {
        if (isMedia(record.target)) {
          // An img's new request starts after a stable state and fires no event, so look again a task later.
          updatePlaceholder(record.target);
          setTimeout(updatePlaceholder, 0, record.target);
        }
        else if (record.target.parentElement instanceof HTMLPictureElement) record.target.parentElement.querySelectorAll('img').forEach(updatePlaceholder);
        continue;
      }
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        if (isMedia(node)) updatePlaceholder(node);
        node.querySelectorAll('img, video').forEach(updatePlaceholder);
      }
    }
  }).observe(document.documentElement, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ['src', 'srcset', 'sizes', 'media', 'loading', 'poster', 'placeholder'],
  });

  reducedMotion.addEventListener('change', updateAll);
  updateAll();
})();
