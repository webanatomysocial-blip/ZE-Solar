/* ── Counter Animation ── */
(function () {
  var statEls = document.querySelectorAll('.epc-stat-number');
  if (!statEls.length) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var raw = el.getAttribute('data-count') || el.textContent.replace(/[^0-9.]/g, '');
      var target = parseFloat(raw);
      if (isNaN(target)) return;
      var isPercent = el.textContent.includes('%');
      var suffix = isPercent ? '%' : 'MW+';
      var duration = 1800;
      var startTime = performance.now();
      function update(now) {
        var elapsed = now - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = (ease * target).toFixed(1) + suffix;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target.toFixed(1) + suffix;
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });
  statEls.forEach(function (el) { observer.observe(el); });
})();

/* ── Process Scatter → Grid (GSAP ScrollTrigger) ── */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  var cards = document.querySelectorAll('.epc-process-card');
  if (!cards.length) return;
  var scatter = [
    { x: 108, y: 20, rot: 0, s: 0.90 },
    { x: 0, y: -55, rot: -13, s: 0.91 },
    { x: -100, y: 45, rot: 14, s: 0.89 },
    { x: 0, y: 20, rot: 30, s: 0.90 },
    { x: 0, y: 20, rot: 30, s: 0.91 },
    { x: 0, y: 20, rot: 30, s: 0.88 }
  ];
  cards.forEach(function (card, i) {
    var d = scatter[i] || { x: 0, y: 0, rot: 0, s: 0.88 };
    gsap.set(card, { x: d.x, y: d.y, rotation: d.rot, scale: d.s });
  });
  var section = document.getElementById('processSection');
  var tl = gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top 0%', end: 'center 40%', scrub: 1.2 }
  });
  cards.forEach(function (card, i) {
    tl.to(card, { x: 0, y: 0, rotation: 0, scale: 1, ease: 'power3.out', duration: 0.65 }, i * 0.06);
  });
})();

/* ── Industries Carousel (auto-spin + drag/swipe) ── */
(function () {
  var scene = document.querySelector('.ind-scene');
  var ring = document.querySelector('.ind-3d');
  if (!scene || !ring) return;
  var angle = 0;
  var isDragging = false;
  var dragStartX = 0;
  var dragStartA = 0;
  var AUTO = 360 / (30 * 60);
  function tick() {
    if (!isDragging) {
      angle += AUTO;
      ring.style.transform = 'rotateY(' + angle + 'deg)';
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  scene.addEventListener('pointerdown', function (e) {
    isDragging = true; dragStartX = e.clientX; dragStartA = angle;
    scene.setPointerCapture(e.pointerId); scene.style.cursor = 'grabbing';
  });
  scene.addEventListener('pointermove', function (e) {
    if (!isDragging) return;
    angle = dragStartA - (e.clientX - dragStartX) * 0.9;
    ring.style.transform = 'rotateY(' + angle + 'deg)';
  });
  scene.addEventListener('pointerup', function () { isDragging = false; scene.style.cursor = ''; });
  scene.addEventListener('pointercancel', function () { isDragging = false; scene.style.cursor = ''; });
})();

/* ── Solutions Tab Switcher ── */
(function () {
  var tabs = document.querySelectorAll('.solution-tab');
  var images = document.querySelectorAll('.solutions-image-wrap img');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var targetId = tab.getAttribute('data-target');
      images.forEach(function (img) { img.classList.toggle('active', img.id === targetId); });
    });
  });
})();
