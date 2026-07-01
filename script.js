// ============================================
//   RAHMAN - HAJJ & UMRAH AGENCY
//   script.js
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // ── Hamburger Menu ──────────────────────────
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      spans.forEach(s => s.style.background = navLinks.classList.contains('open') ? '#C9A84C' : '#fff');
    });
  }

  // ── Contact Modal ────────────────────────────
  const modalOverlay = document.getElementById('contactModal');
  const openBtns     = document.querySelectorAll('[data-modal="contact"]');
  const closeBtn     = document.getElementById('modalClose');

  openBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (modalOverlay) modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function (e) {
      if (e.target === modalOverlay) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  function closeModal () {
    if (modalOverlay) modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ── Sticky Navbar highlight ──────────────────
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
    }
  });

  // ── Scroll Reveal Animations ─────────────────
  const revealEls = document.querySelectorAll(
    '.package-card, .testi-card, .news-card, .story-card, .step-item, .about-content, .about-images'
  );

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity  = '1';
          entry.target.style.transform = 'translateY(0)';
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach(function (el) {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });

  // ── Animated Counter (stats) ─────────────────
  const counters = document.querySelectorAll('.num[data-target]');

  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(function (counter) {
    counterObserver.observe(counter);
  });

  function animateCounter (el) {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const suffix   = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const start    = performance.now();

    function tick (now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ── Newsletter form ──────────────────────────
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input && input.value.trim()) {
        const btn  = newsletterForm.querySelector('button');
        const orig = btn.textContent;
        btn.textContent = '✓ Subscribed!';
        btn.style.background = '#2ecc71';
        setTimeout(function () {
          btn.textContent = orig;
          btn.style.background = '';
          input.value = '';
        }, 3000);
      }
    });
  }

  // ── Gallery lightbox placeholder ─────────────
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(function (item) {
    item.style.cursor = 'pointer';
  });

});
