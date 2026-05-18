/* ============================================================
   Theme Manager — js/core/theme.js
   CORRECTION PERSISTANCE :
   - Applique le thème IMMÉDIATEMENT (avant DOMContentLoaded)
     pour éviter le flash blanc au chargement
   - Utilise la même clé 'pbm-theme' partout
   ============================================================ */

const THEMES = [
    { id: 'bleu',        label: 'Bleu',        emoji: '🔵' },
    { id: 'blanc',       label: 'Blanc',       emoji: '⚪' },
    { id: 'noir',        label: 'Noir',        emoji: '⚫' },
    { id: 'bleu-ciel',   label: 'Bleu Ciel',   emoji: '🩵' },
    { id: 'vert-citron', label: 'Vert Citron', emoji: '🟢' },
    { id: 'jaune',       label: 'Jaune',       emoji: '🟡' },
    { id: 'rouge',       label: 'Rouge',       emoji: '🔴' },
];

const THEME_KEY = 'pbm-theme';

/* ── Lecture localStorage ─────────────────────────────────
   Appelée IMMÉDIATEMENT, avant que le DOM soit rendu,
   pour éviter le "flash" du thème par défaut.
─────────────────────────────────────────────────────────── */
function getStoredTheme() {
    try {
        const stored = localStorage.getItem(THEME_KEY);
        if (stored && THEMES.find(t => t.id === stored)) return stored;
        /* Fallback : préférence système */
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'noir' : 'blanc';
    } catch {
        return 'blanc';
    }
}

/* ── Application immédiate sur <html> ─────────────────────
   N'attend PAS DOMContentLoaded.
   Le <html data-theme="blanc"> du HTML est écrasé ici
   AVANT que le navigateur ne commence à peindre les styles.
─────────────────────────────────────────────────────────── */
(function applyImmediately() {
    const theme = getStoredTheme();
    document.documentElement.setAttribute('data-theme', theme);
})();

/* ── applyTheme — change le thème et le sauvegarde ─────── */
function applyTheme(themeId) {
    const valid = THEMES.find(t => t.id === themeId);
    if (!valid) return;

    /* Appliquer sur <html> */
    document.documentElement.setAttribute('data-theme', themeId);

    /* Sauvegarder */
    try { localStorage.setItem(THEME_KEY, themeId); } catch {}

    /* Mettre à jour les boutons [data-theme-pick] */
    document.querySelectorAll('[data-theme-pick]').forEach(btn => {
        btn.classList.toggle('t-active', btn.dataset.themePick === themeId);
    });

    /* Mettre à jour l'emoji dans le trigger de la navbar */
    const emojiSpan = document.getElementById('themeCurrentEmoji');
    if (emojiSpan) emojiSpan.textContent = valid.emoji;

    /* Émettre un événement pour les composants qui écoutent */
    document.dispatchEvent(
        new CustomEvent('themeChanged', { detail: { theme: themeId } })
    );
}

/* ── toggleTheme — cycle entre les thèmes ─────────────── */
function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'bleu';
    const idx     = THEMES.findIndex(t => t.id === current);
    const next    = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id);
}

/* ── Sync boutons au chargement du DOM ────────────────────
   Les boutons [data-theme-pick] sont injectés par navbar.js
   après le chargement — on sync une fois le DOM prêt.
─────────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
    const current = getStoredTheme();
    /* Ré-appliquer pour synchroniser les boutons navbar */
    applyTheme(current);
});

/* ── Expose globalement ───────────────────────────────── */
window.applyTheme  = applyTheme;
window.toggleTheme = toggleTheme;
window.THEMES      = THEMES;
