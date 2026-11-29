/* ============================================================
   Main JavaScript – Ajinkya Kulthe Portfolio
   Core site functionality: navigation, scroll, loading.
   ============================================================ */

(function () {
  'use strict';

  /* ----- Scroll Progress Bar ----- */
  function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = progress + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }


  /* ----- Navbar Scroll Behavior ----- */
  function initNavbar() {
    const navbar = document.querySelector('.navbar-custom');
    if (!navbar) return;

    let lastScroll = 0;

    function handleNavScroll() {
      const currentScroll = window.scrollY;

      if (currentScroll > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll(); // Initial check

    // Active nav link highlighting
    updateActiveNavLink();
    window.addEventListener('scroll', debounce(updateActiveNavLink, 100), { passive: true });

    // Close mobile menu on link click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navCollapse && navCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
  }


  /* ----- Active Navigation Link ----- */
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
    const scrollY = window.scrollY + 120;

    let currentSection = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }


  /* ----- Smooth Scrolling for Anchor Links ----- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const navHeight = document.querySelector('.navbar-custom')?.offsetHeight || 0;
          const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;

          window.scrollTo({
            top: targetPos,
            behavior: 'smooth'
          });
        }
      });
    });
  }


  /* ----- Page Load Animation ----- */
  function initPageLoad() {
    document.body.classList.add('page-loaded');

    // Trigger hero background zoom
    setTimeout(() => {
      const heroBgImg = document.querySelector('.hero-bg img');
      if (heroBgImg) {
        heroBgImg.style.transform = 'scale(1)';
      }
    }, 300);
  }


  /* ----- Dynamic Copyright Year ----- */
  function initCopyright() {
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }


  /* ----- WhatsApp Float Link ----- */
  function initWhatsApp() {
    const waButtons = document.querySelectorAll('.whatsapp-link');
    const waUrl = getWhatsAppUrl();

    waButtons.forEach(btn => {
      btn.setAttribute('href', waUrl);
    });

    const waFloat = document.querySelector('.whatsapp-float');
    if (waFloat) {
      waFloat.setAttribute('href', waUrl);
    }
  }


  /* ----- Resume Download Fallback ----- */
  function initResumeDownload() {
    const resumeLinks = document.querySelectorAll('.resume-download');

    resumeLinks.forEach(link => {
      link.addEventListener('click', function (e) {
        if (window.location.protocol === 'file:') return;

        e.preventDefault();
        const href = this.getAttribute('href');
        const downloadName = this.getAttribute('download') || 'Ajinkya-Kulthe-Resume.pdf';

        fetch(href, { method: 'HEAD' })
          .then(response => {
            if (!response.ok) {
              showNotification('Resume file is not available yet. Please check back soon.', 'warning');
              return;
            }
            const tempLink = document.createElement('a');
            tempLink.href = href;
            tempLink.setAttribute('download', downloadName);
            document.body.appendChild(tempLink);
            tempLink.click();
            tempLink.remove();
          })
          .catch(() => {
            showNotification('Resume file is not available yet. Please check back soon.', 'warning');
          });
      });
    });
  }


  /* ----- Simple Notification ----- */
  function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.site-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'site-notification';
    notification.style.cssText = `
      position: fixed;
      bottom: 5rem;
      right: 1.5rem;
      max-width: 350px;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      z-index: 9000;
      animation: slideUp 0.4s ease forwards;
      background: ${type === 'warning' ? '#fff3cd' : '#d1ecf1'};
      color: ${type === 'warning' ? '#856404' : '#0c5460'};
      border: 1px solid ${type === 'warning' ? '#ffc107' : '#bee5eb'};
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    `;
    notification.textContent = message;

    // Add slide-up animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideUp {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateY(20px)';
      notification.style.transition = 'all 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  }


  /* ----- Lazy Load Images Fallback ----- */
  function initLazyLoad() {
    // Use native lazy loading where supported
    if ('loading' in HTMLImageElement.prototype) return;

    // Fallback for older browsers
    const images = document.querySelectorAll('img[loading="lazy"]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    images.forEach(img => observer.observe(img));
  }


  /* ----- Image Error Fallback ----- */
  function initImageFallback() {
    document.querySelectorAll('img').forEach(img => {
      img.addEventListener('error', function () {
        this.style.display = 'none';
        const placeholder = document.createElement('div');
        placeholder.className = 'img-placeholder';
        placeholder.style.cssText = `
          width: 100%;
          height: 100%;
          min-height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f8f9fb 0%, #e8e8e8 100%);
          border-radius: 8px;
          color: #aaa;
          font-size: 0.85rem;
          font-weight: 500;
        `;
        placeholder.textContent = 'Image Coming Soon';
        this.parentNode.insertBefore(placeholder, this.nextSibling);
      });
    });
  }


  /* ----- Utility: Debounce ----- */
  function debounce(func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }


  /* ----- Utility: Throttle ----- */
  function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }


  /* ----- Initialize Everything ----- */
  function init() {
    // Render project cards on homepage before setting up observers/fallbacks
    if (document.getElementById('project-grid')) {
      renderProjectCards('project-grid');
      if (typeof window.observeReveals === 'function') {
        window.observeReveals();
      }
    }

    initScrollProgress();
    initNavbar();
    initSmoothScroll();
    initPageLoad();
    initCopyright();
    initWhatsApp();
    initResumeDownload();
    initLazyLoad();
    initImageFallback();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
