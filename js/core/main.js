/* ============================================================
   Main — Init globale, active link, padding navbar
   js/core/main.js
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* ── Padding top pour navbar fixe ─────────────────────── */
    document.body.style.paddingTop = 'var(--navbar-height, 70px)';

    /* ── Active link dans la navbar ───────────────────────── */
    const current = window.location.pathname;
    document.querySelectorAll('#navLinks a').forEach(a => {
        try {
            const href = new URL(a.href).pathname;
            if (current.endsWith(href.split('/').pop()) && href !== '/') {
                a.classList.add('active');
            }
        } catch {}
    });

    /* ── Scroll → navbar shrink ───────────────────────────── */
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }, { passive: true });
    }

    console.log('%c PBM Portfolio v2 🚀 ', 'background:#00D4FF;color:#0A0E1A;font-weight:bold;padding:4px 10px;border-radius:4px;');
});
