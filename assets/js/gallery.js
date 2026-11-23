// Image gallery
//
// Turns `<p class="image-gallery">` (Markdown images on consecutive lines followed
// by `{: .image-gallery}`) into a viewer with a thumbnail strip. Each image's alt
// text becomes its caption. Visitors can move between images with the arrow
// buttons, the thumbnails, the arrow keys, the mouse wheel, or a swipe.
// Without JavaScript the paragraph stays a grid of tiles (see custom.scss).
(function () {
  'use strict';

  var WHEEL_PAUSE = 350;  // ms of wheel quiet before another step (absorbs trackpad momentum)
  var WHEEL_MIN = 30;     // px of wheel travel that counts as one step
  var SWIPE_MIN = 40;     // px of horizontal travel that counts as a swipe
  var MAX_SCALE = 2;      // never enlarge an image past 2x its natural size

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hovered = null;     // gallery under the mouse, for keyboard control

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    for (var key in attrs || {}) node.setAttribute(key, attrs[key]);
    return node;
  }

  function navButton(dir) {
    var button = el('button', 'gallery-nav gallery-' + dir, {
      type: 'button',
      'aria-label': dir === 'prev' ? 'Previous image' : 'Next image'
    });
    button.innerHTML = '<i class="bi bi-chevron-' + (dir === 'prev' ? 'left' : 'right') +
      '" aria-hidden="true"></i>';
    return button;
  }

  function build(source) {
    var imgs = Array.prototype.slice.call(source.querySelectorAll('img'));
    if (!imgs.length) return;

    var count = imgs.length;
    var captions = imgs.map(function (img) { return img.alt; });
    var index = -1;

    var gallery = el('div', 'gallery', {
      tabindex: '0',
      role: 'region',
      'aria-roledescription': 'carousel',
      'aria-label': 'Image gallery'
    });
    var stage = el('div', 'gallery-stage');
    var main = el('img', 'gallery-image', { alt: '', draggable: 'false' });
    var prev = navButton('prev');
    var next = navButton('next');
    stage.append(main, prev, next);

    var bar = el('div', 'gallery-bar');
    var caption = el('span', 'gallery-caption');
    var counter = el('span', 'gallery-count', { 'aria-live': 'polite' });
    bar.append(caption, counter);

    // The original images move into the thumbnail strip, which doubles as the collage
    var strip = el('div', 'gallery-thumbs');
    var thumbs = imgs.map(function (img, i) {
      var thumb = el('button', 'gallery-thumb', {
        type: 'button',
        'aria-label': 'Show image ' + (i + 1) + (captions[i] ? ': ' + captions[i] : '')
      });
      img.alt = '';
      img.removeAttribute('class');
      thumb.appendChild(img);
      thumb.addEventListener('click', function () { go(i); });
      strip.appendChild(thumb);
      return thumb;
    });

    gallery.append(stage, bar, strip);
    if (count === 1) gallery.classList.add('is-single');
    source.replaceWith(gallery);

    // Cap enlargement so small images stay reasonably sharp
    main.addEventListener('load', function () {
      main.style.maxWidth = main.naturalWidth * MAX_SCALE + 'px';
      main.style.maxHeight = main.naturalHeight * MAX_SCALE + 'px';
    });

    function go(i) {
      i = Math.max(0, Math.min(count - 1, i));
      if (i === index) return false;
      index = i;

      if (!reduceMotion) {
        main.style.transition = 'none';
        main.style.opacity = '0';
        void main.offsetWidth; // restart the fade-in
        main.style.transition = '';
        main.style.opacity = '';
      }
      main.src = imgs[i].currentSrc || imgs[i].src;
      main.alt = captions[i];
      caption.textContent = captions[i];
      counter.textContent = (i + 1) + ' / ' + count;
      prev.disabled = i === 0;
      next.disabled = i === count - 1;

      thumbs.forEach(function (thumb, j) {
        thumb.classList.toggle('is-active', j === i);
        if (j === i) thumb.setAttribute('aria-current', 'true');
        else thumb.removeAttribute('aria-current');
      });

      // Center the active thumbnail without scrolling the page itself
      var active = thumbs[i];
      var left = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
      if (strip.scrollTo) strip.scrollTo({ left: left, behavior: reduceMotion ? 'auto' : 'smooth' });
      else strip.scrollLeft = left;
      return true;
    }

    prev.addEventListener('click', function () { go(index - 1); });
    next.addEventListener('click', function () { go(index + 1); });

    gallery.addEventListener('mouseenter', function () { hovered = gallery; });
    gallery.addEventListener('mouseleave', function () { if (hovered === gallery) hovered = null; });

    // Mouse wheel: one image per step. At the first/last image the wheel scrolls
    // the page as usual, so the page never gets stuck on the gallery.
    var wheelSum = 0;
    var wheelLock = 0;
    stage.addEventListener('wheel', function (e) {
      var delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (e.deltaMode === 1) delta *= 16; // lines → pixels
      if (!delta) return;

      var now = Date.now();
      if (now < wheelLock) { // still the same gesture: swallow its momentum
        e.preventDefault();
        wheelLock = now + WHEEL_PAUSE;
        return;
      }
      var target = index + (delta > 0 ? 1 : -1);
      if (target < 0 || target >= count) { wheelSum = 0; return; }

      e.preventDefault();
      wheelSum += delta;
      if (Math.abs(wheelSum) < WHEEL_MIN) return;
      wheelSum = 0;
      wheelLock = now + WHEEL_PAUSE;
      go(target);
    }, { passive: false });

    // Touch: horizontal swipe on the image (vertical swipes still scroll the page)
    var startX = null;
    var startY = null;
    stage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      startX = e.clientX;
      startY = e.clientY;
    });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      startX = null;
      if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener('pointercancel', function () { startX = null; });

    gallery._gallery = {
      step: function (d) { return go(index + d); },
      go: go,
      last: count - 1
    };
    go(0);
  }

  // Arrow keys work on the gallery that has focus or is under the mouse;
  // Home/End only when it has focus, so they don't hijack page scrolling.
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var active = document.activeElement;
    var focused = active && active.closest ? active.closest('.gallery') : null;
    var gallery = focused || hovered;
    if (!gallery || !gallery._gallery) return;

    var api = gallery._gallery;
    if (e.key === 'ArrowLeft') api.step(-1);
    else if (e.key === 'ArrowRight') api.step(1);
    else if (focused && e.key === 'Home') api.go(0);
    else if (focused && e.key === 'End') api.go(api.last);
    else return;
    e.preventDefault();
  });

  function init() {
    document.querySelectorAll('p.image-gallery').forEach(build);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
