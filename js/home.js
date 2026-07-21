/* ── Index page: animations + contact form ── */

var MAIL_ENDPOINT = 'mail.php';

// Play hero video fallback to avoid autoplay lint error
document.addEventListener('DOMContentLoaded', function () {
  var vid = document.getElementById('hero-vid');
  if (vid) {
    vid.play().catch(function (err) {
      console.log('Video play prevented by browser:', err);
    });
  }
});

/* ── Impact cards reveal on scroll ── */
(function () {
  var cards = document.querySelectorAll('.imp-card');
  if (!cards.length) return;
  if (!('IntersectionObserver' in window)) { cards.forEach(function (c) { c.classList.add('card-visible'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        var d = parseFloat(en.target.style.transitionDelay || 0) * 1000;
        setTimeout(function () { en.target.classList.add('card-visible'); }, d);
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(function (c) { io.observe(c); });
})();

/* ── Animated Canvas Globe ── */
(function () {
  var canvas = document.getElementById('globeCanvas');
  if (!canvas) return;
  function resize() { var w = canvas.offsetWidth; canvas.width = w * devicePixelRatio; canvas.height = w * devicePixelRatio; }
  resize();
  window.addEventListener('resize', resize);
  var ctx = canvas.getContext('2d');
  var R_DEG = Math.PI / 180;
  var landPatches = [
    [-100,55,20],[-95,40,14],[-80,35,10],[-120,45,10],[-100,30,8],[-85,25,7],
    [-60,-10,18],[-47,-23,8],[-65,-35,10],[-70,-55,6],
    [10,50,12],[20,55,10],[30,60,8],[15,40,8],[25,45,7],
    [20,5,18],[30,15,12],[25,-20,12],[35,-30,8],[10,15,10],
    [80,50,22],[100,35,18],[120,35,15],[90,20,12],[70,60,14],[130,50,10],[140,35,8],
    [135,-25,12],[150,-30,8],[-45,72,8],[136,36,4],[0,55,5],[15,65,5]
  ];
  function inLand(lon, lat) {
    for (var i = 0; i < landPatches.length; i++) {
      var p = landPatches[i]; var dlat = lat - p[1], dlon = lon - p[0];
      if (dlat*dlat + dlon*dlon < p[2]*p[2]) return true;
    }
    return false;
  }
  var dots = []; var ROWS = 48, COLS = 96;
  for (var r = 0; r < ROWS; r++) { var lat = -90 + (180/ROWS)*(r+0.5); for (var c = 0; c < COLS; c++) { var lon = -180 + (360/COLS)*(c+0.5); if (inLand(lon, lat)) dots.push({ lat: lat*R_DEG, lon: lon*R_DEG }); } }
  var angle = 0;
  function draw() {
    var W = canvas.width, H = canvas.height, cx = W/2, cy = H/2, radius = W*0.46;
    ctx.clearRect(0,0,W,H);
    ctx.beginPath(); ctx.arc(cx,cy,radius,0,Math.PI*2); ctx.fillStyle = '#000000'; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,radius,0,Math.PI*2); ctx.clip();
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i], lonR = d.lon + angle;
      var x3 = Math.cos(d.lat)*Math.sin(lonR), y3 = -Math.sin(d.lat), z3 = Math.cos(d.lat)*Math.cos(lonR);
      if (z3 < 0) continue;
      var sx = cx + x3*radius, sy = cy + y3*radius;
      var bright = 0.4 + z3*0.6, dotR = (1.8 + z3*1.2)*(W/580);
      ctx.beginPath(); ctx.arc(sx,sy,dotR,0,Math.PI*2); ctx.fillStyle = 'rgba(255,255,255,'+bright+')'; ctx.fill();
    }
    ctx.restore();
    angle += 0.003;
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── Solutions scroll-driven card reveal ── */
(function () {
  var section = document.getElementById('solutions');
  if (!section) return;
  var solCards = section.querySelectorAll('.sol-card');
  var bgSky = section.querySelector('.bg-sky');
  var numCards = solCards.length;
  function isMobile() { return window.innerWidth < 1200; }
  function showAll() { for (var i = 0; i < numCards; i++) { solCards[i].classList.add('sol-visible'); solCards[i].style.transitionDelay = '0s'; } }
  
  var lastIsMobile = null;
  function onScroll() {
    var isMob = isMobile();
    if (isMob) {
      if (lastIsMobile !== true) {
        showAll();
        lastIsMobile = true;
      }
      return;
    }
    lastIsMobile = false;

    var rect = section.getBoundingClientRect(), viewH = window.innerHeight;
    if (rect.top >= viewH || rect.bottom <= 0) return;
    var scrolled = -rect.top, total = rect.height - viewH;
    if (total <= 0) { showAll(); return; }
    var pct = Math.max(0, Math.min(1, scrolled/total));
    var start = 0.08, end = 0.85, range = end - start;
    for (var i = 0; i < numCards; i++) {
      var threshold = start + (i/numCards)*range;
      if (pct >= threshold) { solCards[i].style.transitionDelay = '0s'; solCards[i].classList.add('sol-visible'); }
      else { solCards[i].classList.remove('sol-visible'); solCards[i].style.transitionDelay = '0s'; }
    }
    if (bgSky) bgSky.style.objectPosition = '50% ' + (pct*100).toFixed(1) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();

/* ── Why Choose Us: Horizontal Scroll ── */
(function () {
  var whySection = document.getElementById('why');
  var whyGrid = whySection ? whySection.querySelector('.why-grid') : null;
  if (!whySection || !whyGrid) return;
  var cards = whySection.querySelectorAll('.why-card');
  var CARD_W = 540, CARD_H = 380, THUMB_B = 32, THUMB_R = 32, THUMB_W = 90, THUMB_H = 60;
  var CLOSED = [(CARD_H-THUMB_B-THUMB_H)/CARD_H, THUMB_R/CARD_W, THUMB_B/CARD_H, (CARD_W-THUMB_R-THUMB_W)/CARD_W];
  var OPEN = [0,0,0,0];
  function lerp(a,b,t) { return a + (b-a)*Math.max(0,Math.min(1,t)); }
  function setCardProgress(card, t) {
    var img = card.querySelector('.card-img'); if (!img) return;
    var top = lerp(CLOSED[0],OPEN[0],t)*100, right = lerp(CLOSED[1],OPEN[1],t)*100, bottom = lerp(CLOSED[2],OPEN[2],t)*100, left = lerp(CLOSED[3],OPEN[3],t)*100, radius = lerp(6,8,t).toFixed(1);
    img.style.clipPath = 'inset('+top.toFixed(2)+'% '+right.toFixed(2)+'% '+bottom.toFixed(2)+'% '+left.toFixed(2)+'% round '+radius+'px)';
    card.classList.toggle('img-expanded', t > 0.5);
  }
  cards.forEach(function (card) { var img = card.querySelector('.card-img'); if (img) img.style.clipPath = 'inset('+((CARD_H-THUMB_B-THUMB_H)/CARD_H*100).toFixed(2)+'% '+(THUMB_R/CARD_W*100).toFixed(2)+'% '+(THUMB_B/CARD_H*100).toFixed(2)+'% '+((CARD_W-THUMB_R-THUMB_W)/CARD_W*100).toFixed(2)+'% round 6px)'; });
  
  var lastIsMobile = null;
  function onScroll() {
    var isMob = window.innerWidth < 1200;
    if (isMob) {
      if (lastIsMobile !== true) {
        whyGrid.style.transform = 'none';
        cards.forEach(function(c){setCardProgress(c,1);});
        lastIsMobile = true;
      }
      return;
    }
    lastIsMobile = false;

    var rect = whySection.getBoundingClientRect(), viewH = window.innerHeight;
    if (rect.top >= viewH || rect.bottom <= 0) return;
    var scrolled = -rect.top, total = rect.height - viewH;
    if (total <= 0) { cards.forEach(function(c){setCardProgress(c,1);}); return; }
    var pct = Math.max(0,Math.min(1,scrolled/total));
    var maxTx = whyGrid.scrollWidth - window.innerWidth + 80;
    if (maxTx > 0) whyGrid.style.transform = 'translateX('+(-pct*maxTx)+'px)';
    var n = cards.length, revealRange = 0.22;
    cards.forEach(function(card,i){ var cardStart = 0.02 + (i/(n-1||1))*0.50; setCardProgress(card,(pct-cardStart)/revealRange); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();

/* ── CTA Circle Animation (GSAP + ScrollTrigger) ── */
(function () {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  var section = document.getElementById('cta');
  var arms = section ? section.querySelectorAll('.cta-arm') : [];
  var h2 = section ? section.querySelector('.cta-center h2') : null;
  var btn = section ? section.querySelector('.cta-center .btn') : null;
  if (!section || !arms.length) return;
  var isMob = window.innerWidth < 768;
  var R = isMob ? 150 : 320, W = isMob ? 80 : 160, H = isMob ? 64 : 128, sp = isMob ? 90 : 170, yT = isMob ? -40 : -60, yB = isMob ? 350 : 600;
  function getStart(i) { return i < 6 ? { x:(i-2.5)*sp, y:yT, rot:0, opacity:1 } : { x:(i-8.5)*sp, y:yB, rot:0, opacity:0 }; }
  function getEnd(i) { var ad = i < 6 ? -165+i*30 : 165-(i-6)*30, ar = ad*Math.PI/180, fr = ad+90; if (fr>180) fr-=360; if (fr<-180) fr+=360; return {x:R*Math.cos(ar), y:R*Math.sin(ar), rot:fr}; }
  arms.forEach(function(arm,i){ var s=getStart(i); gsap.set(arm,{xPercent:-50,yPercent:-50,x:s.x,y:s.y,rotation:s.rot,opacity:s.opacity,width:W,height:H}); var img=arm.querySelector('img'); if(img) gsap.set(img,{rotation:-s.rot,scale:i<6?1:1.3}); });
  var tl = gsap.timeline({ scrollTrigger: { trigger:section, start:'top top', end:'bottom bottom', scrub:1.4, pin:false } });
  arms.forEach(function(arm,i){ var e=getEnd(i); tl.to(arm,{x:e.x,y:e.y,rotation:e.rot,opacity:1,ease:'power2.inOut',duration:0.55},0); var img=arm.querySelector('img'); if(img) tl.to(img,{rotation:-e.rot,scale:1.25,ease:'power2.inOut',duration:0.55},0); });
  var ring = section.querySelector('.cta-ring');
  if (ring) {
    gsap.set(ring, { xPercent: -50, yPercent: -50 });
    tl.to(ring, { rotation: 90, scale: 0.85, ease: 'power2.inOut', duration: 0.45 }, 0.55);
  }
  if (h2) tl.to(h2,{opacity:1,y:0,ease:'power3.out',duration:0.3},0.60);
  if (btn) tl.to(btn,{opacity:1,y:0,ease:'power3.out',duration:0.25},0.75);
  window.addEventListener('resize', function(){ ScrollTrigger.refresh(); });
})();

/* ── Contact Chips reveal ── */
(function () {
  var contactSection = document.getElementById('contact');
  var chipsContainer = document.getElementById('contactChips');
  if (!contactSection || !chipsContainer) return;
  var io = new IntersectionObserver(function(entries){ entries.forEach(function(en){ if (en.isIntersecting){ chipsContainer.classList.add('chips-visible'); io.unobserve(contactSection); } }); }, { threshold: 0.25 });
  io.observe(contactSection);
})();

/* ── Project image cursor follow ── */
(function () {
  if (typeof gsap === 'undefined') return;
  var curDot = document.getElementById('cur-dot');
  document.querySelectorAll('.pimg').forEach(function (el) {
    var btn = el.querySelector('.pimg-btn'); if (!btn) return;
    el.addEventListener('mouseenter', function() { if(curDot) gsap.to(curDot,{width:0,height:0,duration:0.2}); });
    el.addEventListener('mouseleave', function() { if(curDot) gsap.to(curDot,{width:10,height:10,duration:0.2}); gsap.to(btn,{duration:0.2,opacity:0}); });
    el.addEventListener('mousemove', function(e) { var rect=el.getBoundingClientRect(); gsap.to(btn,{duration:0.1,ease:'power2.out',left:e.clientX-rect.left,top:e.clientY-rect.top,opacity:1}); });
  });
})();

/* ── Home contact form ── */
(function () {
  var form = document.querySelector('form.cform');
  if (!form) return;
  var toast = document.getElementById('home-contact-toast');

  function showToast(type, msg) {
    if (!toast) return;
    toast.className = 'form-toast ' + type;
    toast.textContent = msg;
    toast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function setError(input, msg) {
    input.classList.toggle('invalid', !!msg);
  }

  function validate() {
    var ok = true;
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var first   = form.querySelector('[name="first"]');
    var last    = form.querySelector('[name="last"]');
    var email   = form.querySelector('[name="email"]');
    var subject = form.querySelector('[name="subject"]');
    if (!first.value.trim())   { setError(first, true); ok = false; } else setError(first, false);
    if (!last.value.trim())    { setError(last, true); ok = false; }  else setError(last, false);
    if (!email.value.trim() || !emailRe.test(email.value.trim())) { setError(email, true); ok = false; } else setError(email, false);
    if (!subject.value.trim()) { setError(subject, true); ok = false; } else setError(subject, false);
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) { showToast('error', 'Please fill in all required fields correctly.'); return; }
    var submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    var first   = form.querySelector('[name="first"]').value.trim();
    var last    = form.querySelector('[name="last"]').value.trim();
    var email   = form.querySelector('[name="email"]').value.trim();
    var subject = form.querySelector('[name="subject"]').value.trim();
    var message = (form.querySelector('[name="message"]') || {}).value || '';
    var mailtoUrl = 'mailto:hello@zenithenergy.com' +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent('From: ' + first + ' ' + last + ' <' + email + '>\n\n' + message.trim());

    fetch('api/send-email.php', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ formType: 'Homepage Form Submission', first: first, last: last, email: email, subject: subject, message: message.trim() })
    })
    .then(function(r){ return r.json(); })
    .then(function(data){ 
      if (data.ok) {
        showToast('success', 'Message sent! We\'ll be in touch soon.');
        form.reset();
      } else {
        showToast('error', (data.error || 'Something went wrong.') + ' Opening mail client fallback...');
        window.location.href = mailtoUrl;
      }
    })
    .catch(function(){ 
      showToast('error', 'Submission failed. Opening mail client fallback...');
      window.location.href = mailtoUrl;
    })
    .finally(function(){ if(submitBtn) submitBtn.disabled = false; });
  });
})();
