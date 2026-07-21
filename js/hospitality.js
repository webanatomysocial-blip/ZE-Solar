/* ── Scroll Reveal ── */
(function() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        els.forEach(function(e) { e.classList.add('in'); });
        return;
    }
    var io = new IntersectionObserver(function(entries) {
        entries.forEach(function(en) {
            if (en.isIntersecting) {
                en.target.classList.add('in');
                io.unobserve(en.target);
            }
        });
    }, { threshold: .10, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function(e) { io.observe(e); });
})();

/* ── Counter Animation for .ind-stat-number ── */
(function() {
    var statEls = document.querySelectorAll('.ind-stat-number');
    if (!statEls.length) return;
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var target = parseFloat(el.getAttribute('data-target'));
            var suffix = el.getAttribute('data-suffix') || '';
            if (isNaN(target)) return;
            var duration = 1800;
            var startTime = performance.now();

            function update(now) {
                var elapsed = now - startTime;
                var progress = Math.min(elapsed / duration, 1);
                var ease = 1 - Math.pow(1 - progress, 3);
                var current = ease * target;
                var display = (suffix === '%') ? current.toFixed(1) : Math.round(current);
                el.textContent = display + suffix;
                if (progress < 1) requestAnimationFrame(update);
                else el.textContent = (suffix === '%' ? target.toFixed(1) : Math.round(target)) + suffix;
            }
            requestAnimationFrame(update);
            observer.unobserve(el);
        });
    }, { threshold: 0.4 });
    statEls.forEach(function(el) { observer.observe(el); });
})();
