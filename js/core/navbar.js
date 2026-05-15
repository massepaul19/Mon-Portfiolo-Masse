/* ============================================================
   Navbar — js/components/navbar.js
   • Menu déroulant de thèmes dans le header
   • Langues liées au TranslationManager (translator.js)
   ============================================================ */
(function () {
    // Détection robuste du préfixe pour le protocole file:// (sans serveur)
    const path = window.location.pathname;
    const isSubPage = /\/(about|domains)\//i.test(path);
    const prefix = isSubPage ? '../' : '';

    const THEMES = [
        { id: 'bleu',        label: 'Bleu',        emoji: '🔵' },
        { id: 'blanc',       label: 'Blanc',       emoji: '⚪' },
        { id: 'noir',        label: 'Noir',        emoji: '⚫' },
        { id: 'bleu-ciel',   label: 'Bleu Ciel',   emoji: '🩵' },
        { id: 'vert-citron', label: 'Vert Citron', emoji: '🟢' },
        { id: 'jaune',       label: 'Jaune',       emoji: '🟡' },
        { id: 'rouge',       label: 'Rouge',       emoji: '🔴' },
    ];

    const html = `
    <nav id="navbar" role="navigation" aria-label="Navigation principale">
        <div class="nav-inner">

            <!-- ── Logo ─────────────────────────────────────── -->
            <a class="nav-logo" href="${prefix}index.html" aria-label="Accueil">
                <span class="nav-logo-mark">PBM</span>
                <div class="nav-logo-divider"></div>
                <div class="nav-logo-text">
                    <span class="nav-logo-name">Paul-Basthylle</span>
                    <span class="nav-logo-sub">Masse Masse</span>
                </div>
            </a>

            <!-- ── Liens centraux ────────────────────────────── -->
            <div class="nav-links" id="navLinks" role="menubar">

                <a href="${prefix}index.html" class="nav-link" role="menuitem">
                    <i class="fas fa-home"></i>
                    <span data-translate="nav.home">Accueil</span>
                </a>

                <!-- Dropdown À propos -->
                <div class="nav-dropdown" role="none">
                    <button class="nav-link nav-dropdown-btn"
                            aria-haspopup="true" aria-expanded="false" role="menuitem">
                        <i class="fas fa-user-circle"></i>
                        <span data-translate="nav.about">À Propos</span>
                        <i class="fas fa-chevron-down nav-chevron"></i>
                    </button>
                    <div class="nav-dropdown-menu" role="menu">
                        <a href="${prefix}about/propos.html" role="menuitem">
                            <i class="fas fa-lightbulb"></i>
                            <span data-translate="nav.vision">Ma Vision</span>
                        </a>
                        <a href="${prefix}about/cursus.html" role="menuitem">
                            <i class="fas fa-graduation-cap"></i>
                            <span data-translate="nav.cursus">Mon Cursus</span>
                        </a>
                        <a href="${prefix}about/langues.html" role="menuitem">
                            <i class="fas fa-language"></i>
                            <span data-translate="nav.langues">Mes Langues</span>
                        </a>
                        <a href="${prefix}about/loisirs.html" role="menuitem">
                            <i class="fas fa-gamepad"></i>
                            <span data-translate="nav.loisirs">Mes Loisirs</span>
                        </a>
                        <a href="${prefix}about/sport.html" role="menuitem">
                            <i class="fas fa-futbol"></i>
                            <span data-translate="nav.sport">Sport</span>
                        </a>
                        <a href="${prefix}about/permis.html" role="menuitem">
                            <i class="fas fa-id-card"></i>
                            <span data-translate="nav.permis">Permis &amp; Docs</span>
                        </a>
                    </div>
                </div>

                <!-- Dropdown Domaines -->
                <div class="nav-dropdown" role="none">
                    <button class="nav-link nav-dropdown-btn"
                            aria-haspopup="true" aria-expanded="false" role="menuitem">
                        <i class="fas fa-layer-group"></i>
                        <span data-translate="nav.domains">Domaines</span>
                        <i class="fas fa-chevron-down nav-chevron"></i>
                    </button>
                    <div class="nav-dropdown-menu" role="menu">
                        <a href="${prefix}domains/web.html" role="menuitem">
                            <i class="fas fa-globe-americas"></i>
                            <span data-translate="nav.domain.web">Web Full-Stack</span>
                        </a>
                        <a href="${prefix}domains/streaming.html" role="menuitem">
                            <i class="fas fa-satellite-dish"></i>
                            <span data-translate="nav.domain.streaming">Streaming &amp; WebRTC</span>
                        </a>
                        <a href="${prefix}domains/iot.html" role="menuitem">
                            <i class="fas fa-plug"></i>
                            <span data-translate="nav.domain.iot">IoT &amp; Embarqué</span>
                        </a>
                        <a href="${prefix}domains/devops.html" role="menuitem">
                            <i class="fas fa-terminal"></i>
                            <span data-translate="nav.domain.devops">DevOps &amp; Admin</span>
                        </a>
                        <a href="${prefix}domains/securite.html" role="menuitem">
                            <i class="fas fa-shield-alt"></i>
                            <span data-translate="nav.domain.security">Sécurité</span>
                        </a>
                        <a href="${prefix}domains/analyse.html" role="menuitem">
                            <i class="fas fa-chart-bar"></i>
                            <span data-translate="nav.domain.analytics">Analyse &amp; BI</span>
                        </a>
                        <a href="${prefix}domains/ia.html" role="menuitem">
                            <i class="fas fa-robot"></i>
                            <span data-translate="nav.domain.ia">IA &amp; Vision</span>
                        </a>
                        <a href="${prefix}domains/academique.html" role="menuitem">
                            <i class="fas fa-book-open"></i>
                            <span data-translate="nav.domain.academic">Académique</span>
                        </a>
                    </div>
                </div>

                <a href="${prefix}skills.html" class="nav-link" role="menuitem">
                    <i class="fas fa-code"></i>
                    <span data-translate="nav.skills">Compétences</span>
                </a>

                <a href="${prefix}contact.html" class="nav-link" role="menuitem">
                    <i class="fas fa-paper-plane"></i>
                    <span data-translate="nav.contact">Contact</span>
                </a>

                <!-- Sélection des langues pour Mobile -->
                <div class="nav-mobile-langs">
                    <div class="mobile-lang-title">
                        <i class="fas fa-language"></i>
                        <span data-translate="footer.langues">Langues</span>
                    </div>
                    <div class="mobile-lang-grid">
                        <button class="nav-lang-btn" data-lang="fr" title="Français">
                            <span class="flag-icon">🇫🇷</span> FR
                        </button>
                        <button class="nav-lang-btn" data-lang="en" title="English">
                            <span class="flag-icon">🇬🇧</span> EN
                        </button>
                        <button class="nav-lang-btn" data-lang="ru" title="Русский">
                            <span class="flag-icon">🇷🇺</span> RU
                        </button>
                        <button class="nav-lang-btn" data-lang="de" title="Deutsch">
                            <span class="flag-icon">🇩🇪</span> DE
                        </button>
                    </div>
                </div>

            </div><!-- /navLinks -->

            <!-- ── Actions droite ─────────────────────────── -->
            <div class="nav-actions">

                <!-- Langues — déclenchent le TranslationManager -->
                <div class="nav-langs" aria-label="Langue" role="group">
                    <button class="nav-lang-btn active" data-lang="fr"
                            title="Français" aria-label="Français">🇫🇷</button>
                    <button class="nav-lang-btn" data-lang="en"
                            title="English"  aria-label="English">🇬🇧</button>
                    <button class="nav-lang-btn" data-lang="ru"
                            title="Русский"  aria-label="Русский">🇷🇺</button>
                    <button class="nav-lang-btn" data-lang="de"
                            title="Deutsch"  aria-label="Deutsch">🇩🇪</button>
                </div>

                <!-- Menu déroulant des thèmes -->
                <div class="nav-theme-dropdown" id="themeDropdown">
                    <button class="nav-theme-trigger" id="themeTrigger"
                            aria-haspopup="true" aria-expanded="false"
                            title="Changer de thème" aria-label="Thème">
                        <i class="fas fa-palette"></i>
                        <span class="theme-current-emoji" id="themeCurrentEmoji">🔵</span>
                        <i class="fas fa-chevron-down nav-chevron"></i>
                    </button>
                    <div class="nav-theme-menu" id="themeMenu" role="listbox"
                         aria-label="Sélecteur de thème">
                        <div class="theme-menu-header">
                            <i class="fas fa-palette"></i>
                            <span data-translate="nav.theme">Thème</span>
                        </div>
                        <div class="theme-options">
                            ${THEMES.map(t => `
                            <button class="theme-option" role="option"
                                    data-theme-pick="${t.id}"
                                    title="${t.label}"
                                    aria-label="${t.label}">
                                <span class="theme-opt-emoji">${t.emoji}</span>
                                <span class="theme-opt-label">${t.label}</span>
                                <i class="fas fa-check theme-opt-check"></i>
                            </button>`).join('')}
                        </div>
                    </div>
                </div>

                <!-- Hamburger mobile -->
                <button class="nav-hamburger" id="navHamburger"
                        aria-label="Ouvrir le menu"
                        aria-expanded="false"
                        aria-controls="navLinks">
                    <span class="ham-line"></span>
                    <span class="ham-line"></span>
                    <span class="ham-line"></span>
                </button>

            </div>

        </div>
    </nav>`;

    /* ── Injection ─────────────────────────────────────────── */
    const container = document.getElementById('navbar-container');
    if (container) container.innerHTML = html;

    /* ── Logique ───────────────────────────────────────────── */
    document.addEventListener('DOMContentLoaded', () => {

        const hamburger   = document.getElementById('navHamburger');
        const navLinks    = document.getElementById('navLinks');
        const navbar      = document.getElementById('navbar');
        const themeTrigger = document.getElementById('themeTrigger');
        const themeMenu   = document.getElementById('themeMenu');
        const emojiSpan   = document.getElementById('themeCurrentEmoji');

        /* ── Hamburger ─────────────────────────────────────── */
        hamburger?.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('nav-open');
            hamburger.classList.toggle('is-open', isOpen);
            hamburger.setAttribute('aria-expanded', isOpen);
        });

        navLinks?.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('nav-open');
                hamburger?.classList.remove('is-open');
                hamburger?.setAttribute('aria-expanded', 'false');
            });
        });

        /* ── Dropdowns nav (À propos / Domaines) ──────────── */
        document.querySelectorAll('.nav-dropdown').forEach(dd => {
            const btn = dd.querySelector('.nav-dropdown-btn');
            btn?.addEventListener('click', e => {
                e.stopPropagation();
                const isOpen = dd.classList.toggle('dd-open');
                btn.setAttribute('aria-expanded', isOpen);
                document.querySelectorAll('.nav-dropdown.dd-open').forEach(d => {
                    if (d !== dd) {
                        d.classList.remove('dd-open');
                        d.querySelector('.nav-dropdown-btn')?.setAttribute('aria-expanded','false');
                    }
                });
            });
        });

        /* ── Menu thèmes ───────────────────────────────────── */
        themeTrigger?.addEventListener('click', e => {
            e.stopPropagation();
            const isOpen = themeMenu.classList.toggle('tm-open');
            themeTrigger.setAttribute('aria-expanded', isOpen);
            themeTrigger.closest('.nav-theme-dropdown')
                        .classList.toggle('tm-active', isOpen);
        });

        /* Sélection d'un thème */
        document.querySelectorAll('[data-theme-pick]').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const t = btn.dataset.themePick;
                if (typeof applyTheme === 'function') applyTheme(t);
                /* Mise à jour de l'emoji dans le trigger */
                const THEMES_MAP = {
                    'bleu':'🔵','blanc':'⚪','noir':'⚫',
                    'bleu-ciel':'🩵','vert-citron':'🟢','jaune':'🟡','rouge':'🔴'
                };
                if (emojiSpan) emojiSpan.textContent = THEMES_MAP[t] || '🎨';
                /* Fermer le menu */
                themeMenu.classList.remove('tm-open');
                themeTrigger?.setAttribute('aria-expanded','false');
                themeTrigger?.closest('.nav-theme-dropdown')
                             .classList.remove('tm-active');
                /* Cocher l'option active */
                document.querySelectorAll('[data-theme-pick]').forEach(b => {
                    b.classList.toggle('t-active', b.dataset.themePick === t);
                });
            });
        });

        /* Fermeture globale au clic dehors */
        document.addEventListener('click', () => {
            /* Dropdowns nav */
            document.querySelectorAll('.nav-dropdown.dd-open').forEach(d => {
                d.classList.remove('dd-open');
                d.querySelector('.nav-dropdown-btn')?.setAttribute('aria-expanded','false');
            });
            /* Menu thèmes */
            themeMenu?.classList.remove('tm-open');
            themeTrigger?.setAttribute('aria-expanded','false');
            themeTrigger?.closest('.nav-theme-dropdown')
                         ?.classList.remove('tm-active');
        });

        /* ── Langues → TranslationManager ─────────────────── */
        document.querySelectorAll('.nav-lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                /* Déléguer au TranslationManager si disponible */
                if (window.translator?.switchLanguage) {
                    window.translator.switchLanguage(lang);
                }
                /* Mettre à jour l'état actif des boutons navbar */
                document.querySelectorAll('.nav-lang-btn').forEach(b =>
                    b.classList.toggle('active', b.dataset.lang === lang)
                );
                /* Mettre à jour aussi les boutons footer */
                document.querySelectorAll('.lang-pill[data-lang]').forEach(b =>
                    b.classList.toggle('active', b.dataset.lang === lang)
                );
            });
        });

        /* Synchroniser le bouton actif depuis le translator au chargement */
        document.addEventListener('languageChanged', e => {
            const lang = e.detail.language;
            document.querySelectorAll('.nav-lang-btn').forEach(b =>
                b.classList.toggle('active', b.dataset.lang === lang)
            );
            document.querySelectorAll('.lang-pill[data-lang]').forEach(b =>
                b.classList.toggle('active', b.dataset.lang === lang)
            );
        });

        /* ── Lien actif ────────────────────────────────────── */
        const currentPath = window.location.pathname;
        document.querySelectorAll('#navLinks a').forEach(a => {
            try {
                const href = new URL(a.href).pathname;
                const page = href.split('/').pop();
                if (page && currentPath.endsWith(page)) {
                    a.classList.add('nav-active');
                    a.closest('.nav-dropdown')?.classList.add('dd-has-active');
                }
            } catch {}
        });

        /* ── Scroll ────────────────────────────────────────── */
        window.addEventListener('scroll', () => {
            navbar?.classList.toggle('nav-scrolled', window.scrollY > 20);
        }, { passive: true });

        /* ── Synchro thème actif au chargement ────────────── */
        const storedTheme = (() => {
            try { return localStorage.getItem('pbm-theme') || 'bleu'; } catch { return 'bleu'; }
        })();
        document.querySelectorAll('[data-theme-pick]').forEach(b => {
            b.classList.toggle('t-active', b.dataset.themePick === storedTheme);
        });
        const THEMES_MAP = {
            'bleu':'🔵','blanc':'⚪','noir':'⚫',
            'bleu-ciel':'🩵','vert-citron':'🟢','jaune':'🟡','rouge':'🔴'
        };
        if (emojiSpan) emojiSpan.textContent = THEMES_MAP[storedTheme] || '🔵';

    });
})();
