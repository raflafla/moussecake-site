/* ── Cardápio page JS ── */
(function () {
  'use strict';

  /* Navbar */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }

  /* Mobile menu */
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(l => l.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    }));
  }

  /* Reveal on scroll */
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  reveals.forEach(el => obs.observe(el));

  /* Quick nav active highlight on scroll */
  const sections = document.querySelectorAll('section[id]');
  const qLinks = document.querySelectorAll('.cardapio-quick-nav a');
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        qLinks.forEach(l => {
          l.style.color = l.getAttribute('href') === '#' + e.target.id ? 'var(--gold)' : '';
          l.style.borderColor = l.getAttribute('href') === '#' + e.target.id ? 'var(--gold)' : '';
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => secObs.observe(s));
})();
