document.addEventListener('DOMContentLoaded', () => {
    // ── Scroll Reveal intersection observer ──
    const els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add('in');
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.10 });
        els.forEach((e) => io.observe(e));
    } else {
        els.forEach((e) => e.classList.add('in'));
    }

    // ── CTA Circle Animation (GSAP + ScrollTrigger) ──
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        var section = document.getElementById('cta');
        var arms = section ? section.querySelectorAll('.cta-arm') : [];
        var h2 = section ? section.querySelector('.cta-center h2') : null;
        var btn = section ? section.querySelector('.cta-center .btn') : null;
        if (section && arms.length) {
            var isMob = window.innerWidth < 768;
            var R = isMob ? 150 : 320, W = isMob ? 80 : 160, H = isMob ? 64 : 128, sp = isMob ? 90 : 170, yT = isMob ? -40 : -60, yB = isMob ? 350 : 600;
            function getStart(i) { return i < 6 ? { x:(i-2.5)*sp, y:yT, rot:0, opacity:1 } : { x:(i-8.5)*sp, y:yB, rot:0, opacity:0 }; }
            function getEnd(i) { var ad = i < 6 ? -165+i*30 : 165-(i-6)*30, ar = ad*Math.PI/180, fr = ad+90; if (fr>180) fr-=360; if (fr<-180) fr+=360; return {x:R*Math.cos(ar), y:R*Math.sin(ar), rot:fr}; }
            
            arms.forEach(function(arm,i){
                var s=getStart(i);
                gsap.set(arm,{xPercent:-50,yPercent:-50,x:s.x,y:s.y,rotation:s.rot,opacity:s.opacity,width:W,height:H});
                var img=arm.querySelector('img');
                if(img) gsap.set(img,{rotation:-s.rot,scale:i<6?1:1.3});
            });

            var tl = gsap.timeline({ scrollTrigger: { trigger:section, start:'top top', end:'bottom bottom', scrub:1.4, pin:false } });
            arms.forEach(function(arm,i){
                var e=getEnd(i);
                tl.to(arm,{x:e.x,y:e.y,rotation:e.rot,opacity:1,ease:'power2.inOut',duration:0.55},0);
                var img=arm.querySelector('img');
                if(img) tl.to(img,{rotation:-e.rot,scale:1.25,ease:'power2.inOut',duration:0.55},0);
            });

            var ring = section.querySelector('.cta-ring');
            if (ring) {
                gsap.set(ring, { xPercent: -50, yPercent: -50 });
                tl.to(ring, { rotation: 90, scale: 0.85, ease: 'power2.inOut', duration: 0.45 }, 0.55);
            }
            if (h2) tl.to(h2,{opacity:1,y:0,ease:'power3.out',duration:0.3},0.60);
            if (btn) tl.to(btn,{opacity:1,y:0,ease:'power3.out',duration:0.25},0.75);

            window.addEventListener('resize', function(){ ScrollTrigger.refresh(); });
        }
    }
});