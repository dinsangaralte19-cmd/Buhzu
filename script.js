/* ===== BUHZU — script.js ===== */

(() => {
  'use strict';

  /* ---- DOM references ---- */
  const navbar      = document.querySelector('.navbar');
  const hamburger   = document.querySelector('.hamburger');
  const navLinks    = document.querySelector('.nav-links');
  const navOverlay  = document.querySelector('.nav-overlay');
  const allLinks    = document.querySelectorAll('.nav-links a');
  const reveals     = document.querySelectorAll('.reveal');
  const contactForm = document.getElementById('contactForm');

  /* ---- Navbar scroll effect ---- */
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    highlightActiveLink();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Highlight active nav link based on scroll ---- */
  function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY  = window.scrollY + 120;

    sections.forEach((section) => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav-links a[href="#${id}"]`);

      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  }

  /* ---- Mobile menu ---- */
  function toggleMenu(open) {
    const isOpen = typeof open === 'boolean' ? open : !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.classList.toggle('open', isOpen);
    navOverlay.classList.toggle('show', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => toggleMenu());
  navOverlay.addEventListener('click', () => toggleMenu(false));

  /* ---- Smooth scroll for all anchor links ---- */
  allLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          toggleMenu(false);
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---- Scroll-reveal / intersection observer ---- */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  /* ---- Contact form handler ---- */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn       = contactForm.querySelector('.btn');
      const original  = btn.textContent;
      const successEl = document.querySelector('.form-success');

      btn.textContent = 'Sending…';
      btn.disabled    = true;

      // Simulate sending (replace with real endpoint later)
      setTimeout(() => {
        contactForm.reset();
        btn.textContent = original;
        btn.disabled    = false;

        if (successEl) {
          successEl.classList.add('show');
          setTimeout(() => successEl.classList.remove('show'), 4000);
        }
      }, 1200);
    });
  }

  /* ---- "Explore Drink" button scrolls to product ---- */
  const exploreBtn = document.getElementById('exploreBtn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      document.querySelector('#product')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
