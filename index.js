const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

// Mobile menu
const nav = $('#nav'), menu = $('#menu');
const header = $('#header');
const closeMenu = () => { nav.classList.remove('open'); header.classList.remove('open'); menu.setAttribute('aria-expanded', 'false') };
menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); header.classList.toggle('open', o); header.classList.remove('hide'); menu.setAttribute('aria-expanded', o) });
nav.addEventListener('click', e => { if (e.target.tagName === 'A') closeMenu() });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu() });
document.addEventListener('click', e => { if (!e.target.closest('header')) closeMenu() });

// Theme toggle (dark by default)
$('#theme').addEventListener('click', () => {
    const r = document.documentElement;
    r.dataset.theme = r.dataset.theme === 'light' ? 'dark' : 'light';
});

// Reveal on scroll + animated counters
const count = el => {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1400;
    const step = t => { const p = Math.min((t - t0) / dur, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step) };
    requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (!reduce) $$('[data-count]', e.target).forEach(count);
    io.unobserve(e.target);
}), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
$$('.rv').forEach(el => io.observe(el));

// Scroll progress bar
const bar = $('.progress');
const prog = () => { const h = document.documentElement; bar.style.setProperty('--p', h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) };
addEventListener('scroll', prog, { passive: true }); prog();

// Header: transparent at top, glass after scrolling, hides on scroll down
let lastY = scrollY;
const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('scrolled', y > 24);
    if (!nav.classList.contains('open')) header.classList.toggle('hide', y > lastY + 4 && y > 320);
    if (y < lastY - 4) header.classList.remove('hide');
    lastY = y;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// Highlight the link for the section in view
const links = $$('nav>a[href^="#"]:not(.btn)');
const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// Rotating hero word
const words = $$('.words>span'); let w = 0;
if (!reduce && words.length) setInterval(() => {
    words[w].classList.remove('on'); w = (w + 1) % words.length; words[w].classList.add('on');
}, 2600);

// Card spotlight + 3D tilt, and cursor glow (mouse devices only)
if (fine && !reduce) {
    $$('.card').forEach(c => {
        c.addEventListener('pointermove', e => {
            const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
            c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
            if (c.hasAttribute('data-tilt')) {
                c.style.setProperty('--ry', ((x / r.width - .5) * 8) + 'deg');
                c.style.setProperty('--rx', ((.5 - y / r.height) * 8) + 'deg');
            }
        });
        c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') });
    });
    const g = $('.glow');
    addEventListener('pointermove', e => { g.style.opacity = 1; g.style.transform = `translate(${e.clientX}px,${e.clientY}px)` }, { passive: true });
}

// Contact form: opens the visitor's email app with the message filled in.
// To send without an email app, connect it to a service such as Formspree.
$('#form').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#name').value.trim(), m = $('#email').value.trim(), t = $('#message').value.trim(), out = $('#msg');
    if (!n || !/^\S+@\S+\.\S+$/.test(m) || !t) { out.textContent = 'Please fill in your name, a valid email and a message.'; return }
    out.textContent = 'Opening your email app…';
    location.href = 'mailto:hello@example.com?subject=' + encodeURIComponent('Message from ' + n) + '&body=' + encodeURIComponent(t + '\n\n' + n + ' (' + m + ')');
});

$('#year').textContent = new Date().getFullYear();