/* ============================================================
   Animations Controller – Ajinkya Kulthe Portfolio
   Handles scroll-triggered animations and interactions.
   ============================================================ */

(function () {
  'use strict';

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- Scroll Reveal Observer ----- */
  function initScrollReveal() {
    if (prefersReducedMotion) {
      // Show all elements immediately
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .project-entrance, .img-hover-reveal, .text-reveal').forEach(el => {
        el.classList.add('revealed');
      });
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.05
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal:not(.revealed), .reveal-left:not(.revealed), .reveal-right:not(.revealed), .reveal-scale:not(.revealed), .project-entrance:not(.revealed), .img-hover-reveal:not(.revealed), .text-reveal:not(.revealed)');
    revealElements.forEach(el => observer.observe(el));
  }

  window.observeReveals = initScrollReveal;


  /* ----- Stagger Children ----- */
  function initStaggerChildren() {
    document.querySelectorAll('.stagger-children').forEach(parent => {
      const children = parent.querySelectorAll('.reveal, .reveal-left, .reveal-right');
      children.forEach((child, index) => {
        child.style.setProperty('--stagger-index', index);
      });
    });
  }


  /* ----- Counter Animation ----- */
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const suffix = element.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      const current = Math.floor(eased * target);

      element.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  function initCounters() {
    const counters = document.querySelectorAll('.counter[data-target]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  }


  /* ----- Hero Parallax ----- */
  function initHeroParallax() {
    if (prefersReducedMotion) return;

    const heroBg = document.querySelector('.hero-bg img');
    if (!heroBg) return;

    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      const heroHeight = document.querySelector('.hero-section')?.offsetHeight || 0;

      if (scrollY < heroHeight) {
        const translateY = scrollY * 0.3;
        heroBg.style.transform = `scale(1.05) translateY(${translateY}px)`;
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }


  /* ----- Magnetic Hover Effect ----- */
  function initMagneticEffect() {
    if (prefersReducedMotion) return;

    const magneticElements = document.querySelectorAll('.magnetic');
    if (!magneticElements.length) return;

    magneticElements.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }


  /* ----- Button Ripple Effect ----- */
  function initButtonRipple() {
    if (prefersReducedMotion) return;

    document.addEventListener('click', (e) => {
      const button = e.target.closest('.btn-primary-custom, .btn-outline-custom, .btn-whatsapp');
      if (!button) return;

      const ripple = document.createElement('span');
      ripple.classList.add('btn-ripple');
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      button.appendChild(ripple);

      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }


  /* ----- Custom Cursor ----- */
  function initCustomCursor() {
    if (prefersReducedMotion) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    let cursorX = 0, cursorY = 0;
    let currentX = 0, currentY = 0;

    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
    });

    function updateCursor() {
      currentX += (cursorX - currentX) * 0.15;
      currentY += (cursorY - currentY) * 0.15;
      cursor.style.left = currentX + 'px';
      cursor.style.top = currentY + 'px';
      requestAnimationFrame(updateCursor);
    }

    updateCursor();

    // Hover states
    const hoverTargets = document.querySelectorAll('a, button, .project-card, .skill-tag, .tool-item, .btn-icon');
    hoverTargets.forEach(target => {
      target.addEventListener('mouseenter', () => cursor.classList.add('active'));
      target.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
  }


  /* ----- Text Split for Animations ----- */
  function splitTextToChars(selector) {
    document.querySelectorAll(selector).forEach(el => {
      const text = el.textContent;
      el.innerHTML = '';
      text.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.classList.add('char');
        span.style.transitionDelay = `${i * 0.03}s`;
        span.textContent = char === ' ' ? '\u00A0' : char;
        el.appendChild(span);
      });
    });
  }


  /* ----- Initialize All Animations ----- */
  function init() {
    initScrollReveal();
    initStaggerChildren();
    initCounters();
    initHeroParallax();
    initMagneticEffect();
    initButtonRipple();
    initCustomCursor();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
