document.addEventListener('DOMContentLoaded',function(){
  
  // ── Right-side Drawer ──────────────────────────
  var hamburger = document.querySelector(".hamburger");
  var navLinks  = document.querySelector(".nav-links");

  // Create overlay
  var overlay = document.createElement("div");
  overlay.className = "nav-drawer-overlay";
  document.body.appendChild(overlay);

  // Create close button inside drawer
  var closeBtn = document.createElement("button");
  closeBtn.className = "nav-close-btn";
  closeBtn.innerHTML = "&times;";
  closeBtn.setAttribute("aria-label", "Close menu");
  if (navLinks) navLinks.prepend(closeBtn);

  function openDrawer() {
    if (navLinks) navLinks.classList.add("open");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    if (navLinks) navLinks.classList.remove("open");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (hamburger) hamburger.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function(e) { if (e.key === "Escape") closeDrawer(); });

  // Mobile dropdown toggle inside drawer
  document.querySelectorAll(".nav-links .dropdown > a").forEach(function(a) {
    a.addEventListener("click", function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        a.closest(".dropdown").classList.toggle("open");
      }
    });
  });

  // Close drawer when a link is clicked
  document.querySelectorAll(".nav-links a:not(.nav-links .dropdown > a)").forEach(function(a) {
    a.addEventListener("click", function() {
      if (window.innerWidth <= 768) closeDrawer();
    });
  });

  var navbar=document.querySelector('.navbar');
  window.addEventListener('scroll',function(){if(navbar)navbar.style.boxShadow=window.scrollY>60?'0 4px 30px rgba(0,0,0,.4)':'0 2px 20px rgba(0,0,0,.3)'});
  // Contact Form
  var form=document.getElementById('contactForm'),success=document.getElementById('formSuccess');
  if(form){form.addEventListener('submit',function(e){e.preventDefault();var btn=form.querySelector('.form-submit');btn.textContent='Sending...';btn.disabled=true;setTimeout(function(){form.reset();btn.textContent='Send Message';btn.disabled=false;if(success){success.style.display='block';setTimeout(function(){success.style.display='none'},4000)}},1500)})}
  // Reveal
  var revealEls=document.querySelectorAll('.contact-info-card,.contact-form-wrap');
  var ro=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.style.opacity='1';entry.target.style.transform='translateY(0)';ro.unobserve(entry.target)}})},{threshold:.12});
  revealEls.forEach(function(el){el.style.opacity='0';el.style.transform='translateY(30px)';el.style.transition='opacity .6s ease,transform .6s ease';ro.observe(el)});
  // Newsletter
  var nf=document.querySelector('.newsletter-form');
  if(nf)nf.addEventListener('submit',function(e){e.preventDefault();var inp=nf.querySelector('input');if(inp&&inp.value.trim()){var btn=nf.querySelector('button'),orig=btn.textContent;btn.textContent='✓';btn.style.background='#2ecc71';setTimeout(function(){btn.textContent=orig;btn.style.background='';inp.value=''},3000)}});
});
