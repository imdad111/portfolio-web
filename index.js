const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

// Header: transparent over the hero, paper once scrolled, hides on scroll down
const header = $('#header'), nav = $('#nav'), menu = $('#menu');
const closeMenu = () => { nav.classList.remove('open'); header.classList.remove('open'); menu.setAttribute('aria-expanded', 'false') };
menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); header.classList.toggle('open', o); header.classList.remove('hide'); menu.setAttribute('aria-expanded', o) });
nav.addEventListener('click', e => { if (e.target.tagName === 'A') closeMenu() });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu() });
document.addEventListener('click', e => { if (!e.target.closest('header')) closeMenu() });
let lastY = scrollY;
const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('scrolled', y > 24);
    if (!nav.classList.contains('open')) header.classList.toggle('hide', y > lastY + 4 && y > 360);
    if (y < lastY - 4) header.classList.remove('hide');
    lastY = y;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Active link
const links = $$('nav a[href^="#"]:not(.nav-cta)');
const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// Reveal on scroll + counters
const count = el => {
    const end = +el.dataset.count, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1300, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step) };
    requestAnimationFrame(step)
};
const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (!reduce) $$('[data-count]', e.target).forEach(count);
    io.unobserve(e.target);
}), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('.rv').forEach(el => io.observe(el));

// 3D tilt on mouse devices
if (fine && !reduce) $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
        c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 8 + 'deg');
    });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') });
});

// Comic pop-ups on stickers and buttons
if (!reduce) {
    const words = ['POW!', 'WOW!', 'BAM!', 'ZAP!', 'YES!'];
    document.addEventListener('click', e => {
        if (!e.target.closest('.btn,.burst,.chip,.stub,.note')) return;
        const s = document.createElement('span'); s.className = 'pop'; s.textContent = words[Math.floor(Math.random() * words.length)];
        s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
        document.body.appendChild(s); s.addEventListener('animationend', () => s.remove());
    });
}

// Contact form: opens the visitor's email app. To send without one, connect a service such as Formspree.
$('#form').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#name').value.trim(), m = $('#email').value.trim(), t = $('#message').value.trim(), out = $('#msg');
    if (!n || !/^\S+@\S+\.\S+$/.test(m) || !t) { out.textContent = 'Please fill in your name, a valid email and a message.'; return }
    out.textContent = 'Opening your email app…';
    location.href = 'mailto:hello@example.com?subject=' + encodeURIComponent('Message from ' + n) + '&body=' + encodeURIComponent(t + '\n\n' + n + ' (' + m + ')');
});
$('#year').textContent = new Date().getFullYear();