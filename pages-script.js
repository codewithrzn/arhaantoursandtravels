document.addEventListener('DOMContentLoaded',function(){
  // Hamburger
  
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

  // Navbar scroll
  var nb=document.querySelector('.navbar');
  window.addEventListener('scroll',function(){if(nb)nb.style.boxShadow=window.scrollY>60?'0 4px 30px rgba(0,0,0,.4)':'0 2px 20px rgba(0,0,0,.3)'});
  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click',function(){
      var item=q.closest('.faq-item');
      var wasOpen=item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open')});
      if(!wasOpen)item.classList.add('open');
    });
  });
  // Reveal
  var els=document.querySelectorAll('.pkg-card-sm,.testi-card,.faq-item,.recent-post,.contact-info-card');
  var ro=new IntersectionObserver(function(ens){ens.forEach(function(e){if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)';ro.unobserve(e.target)}})},{threshold:.1});
  els.forEach(function(el){el.style.opacity='0';el.style.transform='translateY(24px)';el.style.transition='opacity .5s ease,transform .5s ease';ro.observe(el)});
  // Newsletter
  var nf=document.querySelector('.newsletter-form');
  if(nf)nf.addEventListener('submit',function(e){e.preventDefault();var i=nf.querySelector('input');if(i&&i.value.trim()){var b=nf.querySelector('button'),o=b.textContent;b.textContent='✓';b.style.background='#2ecc71';setTimeout(function(){b.textContent=o;b.style.background='';i.value=''},3000)}});
  // 404 search (decorative)
  var sf=document.querySelector('.search-bar');
  if(sf)sf.addEventListener('submit',function(e){e.preventDefault();window.location.href='index.html'});
  // Package apply btn
  var ab=document.querySelector('.pkg-apply-btn');
  if(ab)ab.addEventListener('click',function(e){e.preventDefault();window.location.href='contact.html'});
});
