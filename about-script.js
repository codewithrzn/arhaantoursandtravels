// ============================================
//   RAHMAN - ABOUT PAGE
//   about-script.js
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  // ── Right-side Drawer ──────────────────────────
  var hamburger    = document.querySelector(".hamburger");
  var navLinks     = document.querySelector(".nav-links");

  // Create overlay
  var drawerOverlay = document.createElement("div");
  drawerOverlay.className = "nav-drawer-overlay";
  document.body.appendChild(drawerOverlay);

  // Create close button inside drawer
  var drawerCloseBtn = document.createElement("button");
  drawerCloseBtn.className = "nav-close-btn";
  drawerCloseBtn.innerHTML = "&times;";
  drawerCloseBtn.setAttribute("aria-label", "Close menu");
  if (navLinks) navLinks.prepend(drawerCloseBtn);

  function openDrawer() {
    if (navLinks) navLinks.classList.add("open");
    drawerOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    if (navLinks) navLinks.classList.remove("open");
    drawerOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (hamburger) hamburger.addEventListener("click", openDrawer);
  drawerCloseBtn.addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);

  // Mobile dropdown toggle inside drawer
  document.querySelectorAll(".nav-links .dropdown > a").forEach(function(a) {
    a.addEventListener("click", function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        a.closest(".dropdown").classList.toggle("open");
      }
    });
  });

  // Close drawer when a nav link is clicked
  document.querySelectorAll(".nav-links a:not(.nav-links .dropdown > a)").forEach(function(a) {
    a.addEventListener("click", function() {
      if (window.innerWidth <= 768) closeDrawer();
    });
  });

  // ── Sticky Navbar shadow on scroll ──────────
  var navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function () {
    if (navbar) {
      navbar.style.boxShadow = window.scrollY > 60
        ? '0 4px 30px rgba(0,0,0,0.4)'
        : '0 2px 20px rgba(0,0,0,0.3)';
    }
  });

  // Escape key closes drawer
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  // ── Scroll Reveal Animations ─────────────────
  var revealEls = document.querySelectorAll(
    '.team-card, .vision-card, .about-intro-content, .about-intro-images, .why-us-content, .why-us-video, .management-video'
  );

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(function (el) {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
  });

  // ── Animated Counters ────────────────────────
  var counters = document.querySelectorAll('.sbar-num[data-target]');

  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (counter) {
    counterObserver.observe(counter);
  });

  function animateCounter(el) {
    var target   = parseInt(el.getAttribute('data-target'), 10);
    var suffix   = el.getAttribute('data-suffix') || '';
    var duration = 1800;
    var start    = performance.now();

    function tick(now) {
      var elapsed  = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ── Newsletter form ──────────────────────────
  var newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = newsletterForm.querySelector('input');
      if (input && input.value.trim()) {
        var btn  = newsletterForm.querySelector('button');
        var orig = btn.textContent;
        btn.textContent      = '✓';
        btn.style.background = '#2ecc71';
        setTimeout(function () {
          btn.textContent      = orig;
          btn.style.background = '';
          input.value          = '';
        }, 3000);
      }
    });
  }

});
