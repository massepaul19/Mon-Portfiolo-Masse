/* ============================================================
   js/pages/about/langues.js
   Page "Mes Langues" — barres animées + traductions 4 langues
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    /* ── Données langues ──────────────────────────────────── */
    const langues = [
        {
            name:  'Français',
            flag:  '🇫🇷',
            level: 'Langue maternelle',
            pct:   100,
            badge: 'primary',
            color: '#667eea',
            keys:  { name: 'lang.french', level: 'lang.native' }
        },
        {
            name:  'Anglais',
            flag:  '🇬🇧',
            level: 'Professionnel',
            pct:   75,
            badge: 'green',
            color: '#10B981',
            keys:  { name: 'lang.english', level: 'lang.professional' }
        },
        {
            name:  'Russe',
            flag:  '🇷🇺',
            level: 'Notions',
            pct:   25,
            badge: 'purple',
            color: '#8B5CF6',
            keys:  { name: 'lang.russian', level: 'lang.notions' }
        },
        {
            name:  'Allemand',
            flag:  '🇩🇪',
            level: 'Notions',
            pct:   20,
            badge: 'amber',
            color: '#F59E0B',
            keys:  { name: 'lang.german', level: 'lang.notions' }
        },
        {
            name:  'Bassa',
            flag:  '🇨🇲',
            level: 'Langue locale',
            pct:   60,
            badge: 'orange',
            color: '#F97316',
            keys:  { name: 'lang.bassa', level: 'lang.local' }
        },
    ];

    /* ── Rendu HTML ───────────────────────────────────────── */
    main.innerHTML = `
    <div class="about-hero">
        <div class="section-tag" data-translate="lang.tag">LANGUES</div>
        <h1 class="fade-in-up" data-translate="lang.title">Mes Langues</h1>
        <p class="fade-in-up stagger-1 hero-sub" data-translate="lang.subtitle">
            Le portfolio est disponible en 4 langues — FR · EN · RU · DE
        </p>
    </div>

    <div class="container">

        <div class="lang-grid">
            ${langues.map((l, i) => `
            <div class="lang-card fade-in-up stagger-${i + 1}">
                <div class="lang-card-top">
                    <div class="lang-flag">${l.flag}</div>
                    <div class="lang-info">
                        <div class="lang-name" data-translate="${l.keys.name}">${l.name}</div>
                        <span class="badge badge-${l.badge}"
                              data-translate="${l.keys.level}">${l.level}</span>
                    </div>
                    <div class="lang-pct" style="color:${l.color}">${l.pct}%</div>
                </div>
                <div class="lang-bar-bg">
                    <div class="lang-bar-fill"
                         data-pct="${l.pct}"
                         style="--bar-color:${l.color}; width:0%">
                    </div>
                </div>
            </div>`).join('')}
        </div>

        <div class="lang-note fade-in">
            <i class="fas fa-globe-americas"></i>
            <span data-translate="lang.note">
                Ce portfolio est entièrement traduit en FR, EN, RU et DE via le système
                <code>TranslationManager</code> développé de zéro.
                Sélectionner un drapeau dans la navbar pour changer de langue.
            </span>
        </div>

    </div>`;

    /* ── Animation barres au scroll ───────────────────────── */
    const animateBars = () => {
        main.querySelectorAll('.lang-bar-fill').forEach(bar => {
            const card = bar.closest('.lang-card');
            if (!card) return;
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight - 60) {
                bar.style.width = bar.dataset.pct + '%';
            }
        });
    };

    /* Premier déclenchement + scroll */
    setTimeout(animateBars, 300);
    window.addEventListener('scroll', animateBars, { passive: true });

    /* ── Traductions ──────────────────────────────────────── */
    if (window.translator?.registerPageTranslations) {
        window.translator.registerPageTranslations({
            fr: {
                'lang.tag':          'LANGUES',
                'lang.title':        'Mes Langues',
                'lang.subtitle':     'Le portfolio est disponible en 4 langues — FR · EN · RU · DE',
                'lang.french':       'Français',
                'lang.english':      'Anglais',
                'lang.russian':      'Russe',
                'lang.german':       'Allemand',
                'lang.bassa':        'Bassa',
                'lang.native':       'Langue maternelle',
                'lang.professional': 'Professionnel',
                'lang.notions':      'Notions',
                'lang.local':        'Langue locale',
                'lang.note':         'Ce portfolio est entièrement traduit en FR, EN, RU et DE via le système TranslationManager développé de zéro. Sélectionner un drapeau dans la navbar pour changer de langue.',
            },
            en: {
                'lang.tag':          'LANGUAGES',
                'lang.title':        'My Languages',
                'lang.subtitle':     'This portfolio is available in 4 languages — FR · EN · RU · DE',
                'lang.french':       'French',
                'lang.english':      'English',
                'lang.russian':      'Russian',
                'lang.german':       'German',
                'lang.bassa':        'Bassa',
                'lang.native':       'Mother tongue',
                'lang.professional': 'Professional',
                'lang.notions':      'Basic knowledge',
                'lang.local':        'Local language',
                'lang.note':         'This portfolio is fully translated into FR, EN, RU and DE via the TranslationManager system built from scratch. Select a flag in the navbar to switch language.',
            },
            ru: {
                'lang.tag':          'ЯЗЫКИ',
                'lang.title':        'Мои Языки',
                'lang.subtitle':     'Портфолио доступно на 4 языках — FR · EN · RU · DE',
                'lang.french':       'Французский',
                'lang.english':      'Английский',
                'lang.russian':      'Русский',
                'lang.german':       'Немецкий',
                'lang.bassa':        'Басса',
                'lang.native':       'Родной язык',
                'lang.professional': 'Профессиональный',
                'lang.notions':      'Начальный уровень',
                'lang.local':        'Местный язык',
                'lang.note':         'Портфолио полностью переведено на FR, EN, RU и DE с помощью системы TranslationManager, написанной с нуля. Выберите флаг в навбаре для смены языка.',
            },
            de: {
                'lang.tag':          'SPRACHEN',
                'lang.title':        'Meine Sprachen',
                'lang.subtitle':     'Dieses Portfolio ist in 4 Sprachen verfügbar — FR · EN · RU · DE',
                'lang.french':       'Französisch',
                'lang.english':      'Englisch',
                'lang.russian':      'Russisch',
                'lang.german':       'Deutsch',
                'lang.bassa':        'Bassa',
                'lang.native':       'Muttersprache',
                'lang.professional': 'Beruflich',
                'lang.notions':      'Grundkenntnisse',
                'lang.local':        'Lokalsprache',
                'lang.note':         'Dieses Portfolio ist vollständig in FR, EN, RU und DE übersetzt, mithilfe des von Grund auf entwickelten TranslationManager-Systems. Wählen Sie eine Flagge in der Navbar, um die Sprache zu wechseln.',
            },
        });
    }

    /* ── Animations fade-in ───────────────────────────────── */
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    main.querySelectorAll('.fade-in-up, .fade-in').forEach(el => obs.observe(el));
});
