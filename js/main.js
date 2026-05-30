'use strict';

/* ═══════════════════════════════════════════════════════════
   MATHADEX PROPERTIES — main.js
   Cursor · Navbar · Mobile menu · Scroll reveal · Form
   ═══════════════════════════════════════════════════════════ */

function lerp(a, b, t) { return a + (b - a) * t; }

// ── Custom Cursor ─────────────────────────────────────────
(function () {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover:none),(pointer:coarse)').matches) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  (function tick() {
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
    rx = lerp(rx, mx, 0.11);
    ry = lerp(ry, my, 0.11);
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(tick);
  })();

  const els = 'a, button, input, textarea, select, [role="button"]';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(els)) { dot.classList.add('hovered'); ring.classList.add('hovered'); }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(els)) { dot.classList.remove('hovered'); ring.classList.remove('hovered'); }
  });
})();

// ── Navbar ────────────────────────────────────────────────
(function () {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 70);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// ── Mobile Menu ───────────────────────────────────────────
(function () {
  const ham   = document.getElementById('hamburger');
  const menu  = document.getElementById('mobileMenu');
  const close = document.getElementById('mobileClose');
  if (!ham || !menu) return;

  function open()  { menu.classList.add('open'); menu.setAttribute('aria-hidden','false'); document.body.style.overflow = 'hidden'; }
  function shut()  { menu.classList.remove('open'); menu.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }

  ham.addEventListener('click', open);
  if (close) close.addEventListener('click', shut);
  document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', shut));
})();

// ── Smooth Anchor Scroll ──────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── Scroll Reveal ─────────────────────────────────────────
(function () {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = parseInt(entry.target.dataset.delay || 0, 10);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

  document.querySelectorAll('.reveal-block, .service-card').forEach(el => obs.observe(el));
})();

// ── Scroll To Top ─────────────────────────────────────────
(function () {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 500), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ── Contact Form ──────────────────────────────────────────
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const sel = form.querySelector('select');
  if (sel) sel.addEventListener('change', () => sel.classList.toggle('has-value', !!sel.value));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const orig = btn.textContent;
    btn.textContent = 'Enquiry Sent ✓';
    btn.style.borderColor = 'rgba(201,162,75,0.6)';
    btn.style.color = '#C9A24B';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.borderColor = '';
      btn.style.color = '';
      form.reset();
      if (sel) sel.classList.remove('has-value');
    }, 3800);
  });
})();
