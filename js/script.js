/* ── MousseCake Script ── */
(function () {
  'use strict';

  /* ─ NAVBAR scroll ─ */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ─ Mobile menu ─ */
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ─ Hero parallax ─ */
  const heroBg = document.getElementById('hero-bg');
  window.addEventListener('scroll', () => {
    if (heroBg) {
      const y = window.scrollY;
      heroBg.style.transform = `scale(1.05) translateY(${y * 0.25}px)`;
    }
  }, { passive: true });

  /* ─ Reveal on scroll ─ */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));

  /* ─ Cardápio tabs ─ */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const panel = document.getElementById('panel-' + target);
      if (panel) {
        panel.classList.add('active');
        // re-trigger reveals inside the panel
        panel.querySelectorAll('.reveal').forEach(el => {
          el.classList.remove('visible');
          setTimeout(() => el.classList.add('visible'), 50);
        });
      }
    });
  });

  /* ─ Trigger reveals for the first tab immediately ─ */
  document.querySelectorAll('#panel-r49 .reveal').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 300);
  });

  /* ─ Smooth nav active highlight ─ */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.remove('active-link');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active-link');
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(sec => sectionObserver.observe(sec));

  /* ─ Add active-link style ─ */
  const style = document.createElement('style');
  style.textContent = `.nav-link.active-link { color: var(--gold) !important; } .nav-link.active-link::after { width: 100% !important; }`;
  document.head.appendChild(style);

})();
