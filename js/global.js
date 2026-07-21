/* ── Smooth anchor scroll ── */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    var navH = 80;
    var top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  });
})();

/* ── Scroll Reveal ── */
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

/* ── Custom Cursor + Button Hover (requires GSAP) ── */
(function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (typeof gsap === 'undefined') return;

  var curDot = document.getElementById('cur-dot');
  if (!curDot) return;

  window.addEventListener('mousemove', function (e) {
    var centerX = window.innerWidth / 2;
    var deltaX  = e.clientX - centerX;
    var targetX = e.clientX - (deltaX * 0.5) - 15;
    var targetY = e.clientY + 35;
    gsap.set(curDot, { x: targetX, y: targetY });
  });

  document.querySelectorAll('a, button, .btn, .nav-links a, details summary').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      gsap.to(curDot, { width: 20, height: 20, duration: 0.3, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', function () {
      gsap.to(curDot, { width: 10, height: 10, duration: 0.3, ease: 'power2.out' });
    });
  });

  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var rect = btn.getBoundingClientRect();
      var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      var dy = (e.clientY - (rect.top  + rect.height / 2)) * 0.22;
      gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', function () {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'expo.out' });
    });
  });
})();


