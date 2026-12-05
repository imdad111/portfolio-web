/* UI behaviours. Every block is independent: remove one and the rest keep working. */

/* Header: transparent over hero, solid after scrolling, hides when scrolling down */
App.register('header', function (App) {
  var header = App.$('#header'); if (!header) return;
  var nav = App.$('#nav'), last = window.scrollY, ticking = false;
  var update = function () {
    var y = window.scrollY, menuOpen = nav && nav.classList.contains('is-open');
    header.classList.toggle('scrolled', y > 24);
    if (!menuOpen) header.classList.toggle('hide', y > last + 4 && y > App.config.headerHideAfter);
    if (y < last - 4) header.classList.remove('hide');
    last = y; ticking = false;
  };
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
});

/* Mobile menu: button toggle, closes on link tap, outside tap, Escape, or when resized to desktop */
App.register('nav', function (App) {
  var header = App.$('#header'), nav = App.$('#nav'), btn = App.$('#menu');
  if (!header || !nav || !btn) return;
  var desktop = window.matchMedia('(min-width:960px)');
  var isOpen = function () { return nav.classList.contains('is-open'); };
  var set = function (open) {
    nav.classList.toggle('is-open', open);
    header.classList.toggle('is-menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('no-scroll', open && !desktop.matches);
    if (open) header.classList.remove('hide');
  };
  btn.addEventListener('click', function (e) { e.stopPropagation(); set(!isOpen()); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) { if (isOpen() && !e.target.closest('#header')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); } });
  var onChange = function () { set(false); };
  desktop.addEventListener ? desktop.addEventListener('change', onChange) : desktop.addListener(onChange);
});

/* Highlight the nav link of the section in view */
App.register('scrollspy', function (App) {
  if (!('IntersectionObserver' in window)) return;
  var links = App.$$('#nav a[href^="#"]:not(.nav-cta)');
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  App.$$('main section[id]').forEach(function (s) { spy.observe(s); });
});

/* Reveal on scroll + number counters. Falls back to showing everything. */
App.register('reveal', function (App) {
  var items = App.$$('.rv');
  var show = function (el) { el.classList.add('in'); };
  if (!('IntersectionObserver' in window) || App.reduceMotion) { items.forEach(show); return; }
  var count = function (el) {
    var end = +el.getAttribute('data-count'), t0 = performance.now();
    var step = function (t) {
      var p = Math.min((t - t0) / 1300, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      show(e.target);
      App.$$('[data-count]', e.target).forEach(count);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (el) { io.observe(el); });
});

/* 3D tilt for any element with data-tilt (mouse devices only) */
App.register('tilt', function (App) {
  if (!App.finePointer || App.reduceMotion) return;
  App.$$('[data-tilt]').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 8 + 'deg');
      c.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 8 + 'deg');
    });
    c.addEventListener('pointerleave', function () { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });
});

/* Comic pop-up words. Other modules can call App.pop(x, y, 'TEXT') */
App.register('pop', function (App) {
  var words = ['POW!', 'WOW!', 'BAM!', 'ZAP!', 'YES!'];
  App.pop = function (x, y, text) {
    if (App.reduceMotion) return;
    var s = document.createElement('span');
    s.className = 'pop';
    s.textContent = text || words[Math.floor(Math.random() * words.length)];
    s.style.left = x + 'px'; s.style.top = y + 'px';
    document.body.appendChild(s);
    s.addEventListener('animationend', function () { s.remove(); });
  };
  document.addEventListener('click', function (e) {
    if (e.target.closest('.btn:not([type=submit]),.burst,.chip,.stub,.note')) App.pop(e.clientX, e.clientY);
  });
});
