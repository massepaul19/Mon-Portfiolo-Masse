/* ============================================================
   TranslationManager v2.2 — js/core/translator.js
   CORRECTION PERSISTANCE :
   - Synchronise l'état actif des boutons langue dès l'injection
   - Écoute languageChanged pour mettre à jour tous les boutons
   - Re-applique après injection navbar/footer
   ============================================================ */
class TranslationManager {
    constructor() {
        this.currentLang = this.getStoredLanguage();
        this.notificationTimeout = null;
        this.isTranslating = false;

        this.notificationMessages = {
            fr: 'Traduction en cours...',
            en: 'Translating...',
            ru: 'Перевод...',
            de: 'Übersetze...'
        };

        /* Init immédiate */
        this._createNotification();
        this._setupButtons();
        document.documentElement.lang = this.currentLang;
        this._apply(this.currentLang);

        /* Re-application + sync boutons après DOMContentLoaded */
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this._apply(this.currentLang);
                this._updateButtons(this.currentLang);
                document.documentElement.lang = this.currentLang;
                console.log(`🌐 TranslationManager v2.2 — langue: ${this.currentLang}`);
            });
        } else {
            this._apply(this.currentLang);
            this._updateButtons(this.currentLang);
            document.documentElement.lang = this.currentLang;
            console.log(`🌐 TranslationManager v2.2 — langue: ${this.currentLang}`);
        }

        /*
         * CORRECTION PRINCIPALE :
         * La navbar est injectée par une IIFE dans navbar.js,
         * mais ses boutons [data-lang] ne sont pas encore dans le DOM
         * quand le translator s'instancie.
         * On observe les mutations du DOM pour détecter l'injection
         * de la navbar et synchroniser les boutons immédiatement.
         */
        this._watchNavbarInjection();
    }

    /* ── Stockage ─────────────────────────────────────────── */
    getStoredLanguage() {
        try { return localStorage.getItem('pbm-lang') || 'fr'; }
        catch { return 'fr'; }
    }

    _store(lang) {
        try { localStorage.setItem('pbm-lang', lang); }
        catch { console.warn('localStorage indisponible'); }
    }

    /* ── Observer injection navbar ────────────────────────── */
    _watchNavbarInjection() {
        const container = document.getElementById('navbar-container');
        if (!container) {
            /* Réessayer après DOMContentLoaded */
            document.addEventListener('DOMContentLoaded', () => {
                this._watchNavbarInjection();
            });
            return;
        }

        /* Si la navbar est déjà injectée */
        if (container.innerHTML.trim()) {
            this._updateButtons(this.currentLang);
            return;
        }

        /* Sinon observer jusqu'à l'injection */
        const observer = new MutationObserver(() => {
            this._updateButtons(this.currentLang);
            observer.disconnect();
        });
        observer.observe(container, { childList: true, subtree: true });
    }

    /* ── Notification ─────────────────────────────────────── */
    _createNotification() {
        if (document.getElementById('translationNotification')) return;
        const el = document.createElement('div');
        el.className = 'translation-notification';
        el.id        = 'translationNotification';
        el.innerHTML = '<i class="fas fa-language"></i> <span id="notificationText">Traduction en cours...</span>';
        document.body?.appendChild(el);
    }

    _showNotif(lang) {
        const box  = document.getElementById('translationNotification');
        const text = document.getElementById('notificationText');
        if (!box || !text) return;
        clearTimeout(this.notificationTimeout);
        text.textContent = this.notificationMessages[lang] || this.notificationMessages.fr;
        box.classList.add('show');
        this.notificationTimeout = setTimeout(() => box.classList.remove('show'), 2200);
    }

    /* ── Boutons [data-lang] ──────────────────────────────── */
    _setupButtons() {
        /*
         * Délégation sur document : capture TOUS les boutons [data-lang]
         * y compris ceux injectés après (navbar, footer).
         */
        document.addEventListener('click', e => {
            const btn = e.target.closest('[data-lang]');
            if (btn) this.switchLanguage(btn.dataset.lang);
        });
    }

    _updateButtons(lang) {
        /* Boutons langue navbar desktop + mobile */
        document.querySelectorAll('[data-lang]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        /* Boutons footer (lang-pill) */
        document.querySelectorAll('.lang-pill[data-lang]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }

    /* ── Application des traductions ──────────────────────── */
    _apply(lang) {
        const common = (window.TRANSLATIONS      || {})[lang] || {};
        const page   = (window.PAGE_TRANSLATIONS || {})[lang] || {};
        const t      = Object.assign({}, common, page);

        /* Textes */
        document.querySelectorAll('[data-translate]').forEach(el => {
            const key = el.getAttribute('data-translate');
            if (t[key] !== undefined) this._animate(el, t[key]);
        });

        /* Placeholders */
        document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
            const key = el.getAttribute('data-translate-placeholder');
            if (t[key] !== undefined) el.placeholder = t[key];
        });

        /* Titles */
        document.querySelectorAll('[data-translate-title]').forEach(el => {
            const key = el.getAttribute('data-translate-title');
            if (t[key] !== undefined) el.title = t[key];
        });
    }

    _animate(element, text) {
        element.classList.add('translating');
        setTimeout(() => {
            element.innerHTML = text;
            element.classList.remove('translating');
        }, 120);
    }

    /* ── Changement de langue ─────────────────────────────── */
    async switchLanguage(lang) {
        if (lang === this.currentLang || this.isTranslating) return;
        this.isTranslating = true;

        this._showNotif(lang);
        await new Promise(r => setTimeout(r, Math.random() * 300 + 80));

        this.currentLang = lang;
        this._store(lang);
        this._updateButtons(lang);
        document.documentElement.lang = lang;
        this._apply(lang);

        document.dispatchEvent(
            new CustomEvent('languageChanged', { detail: { language: lang } })
        );

        this.isTranslating = false;
    }

    /* ── API publique ─────────────────────────────────────── */
    getCurrentLanguage() { return this.currentLang; }
    get()               { return this.currentLang; }

    getTranslation(key, lang = this.currentLang) {
        const common = (window.TRANSLATIONS      || {})[lang] || {};
        const page   = (window.PAGE_TRANSLATIONS || {})[lang] || {};
        return Object.assign({}, common, page)[key];
    }

    registerPageTranslations(pageTranslations) {
        window.PAGE_TRANSLATIONS = Object.assign(
            window.PAGE_TRANSLATIONS || {},
            pageTranslations
        );
        /* Appliquer immédiatement dans la langue courante */
        this._apply(this.currentLang);
    }
}

/* ── Instanciation unique ─────────────────────────────────── */
window.translator = new TranslationManager();

/* Alias compatibilité */
window.translatePage = (lang) => window.translator.switchLanguage(lang);
