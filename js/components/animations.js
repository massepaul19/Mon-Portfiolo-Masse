/* ============================================================
   Animations — IntersectionObserver + compteurs animés
   js/components/animations.js
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* ── Fade-in on scroll ────────────────────────────────── */
    const fadeObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                fadeObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => fadeObs.observe(el));

    /* ── Compteurs animés ─────────────────────────────────── */
    const countObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el     = e.target;
            const target = parseInt(el.dataset.count) || 0;
            const suffix = el.dataset.suffix || '';
            const dur    = parseInt(el.dataset.duration) || 1500;
            const step   = dur / 60;
            let current  = 0;
            const inc    = target / (dur / (1000 / 60));

            const timer = setInterval(() => {
                current = Math.min(current + inc, target);
                el.textContent = Math.floor(current) + suffix;
                if (current >= target) {
                    el.textContent = target + suffix;
                    clearInterval(timer);
                }
            }, step);

            countObs.unobserve(el);
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

    /* ── Parallax léger sur le hero ───────────────────────── */
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const offset = window.scrollY;
            hero.style.backgroundPositionY = `${offset * 0.3}px`;
        }, { passive: true });
    }
});
