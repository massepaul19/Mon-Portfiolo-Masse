/* ============================================================
   js/pages/about/permis.js
   Page "Mon Permis de Conduire" — Version Ultra-Stylisée
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    const L = window.translator?.getCurrentLanguage() || 'fr';
    const t = (obj) => obj[L] || obj.fr;

    /* ── Données Stats ── */
    const STATS = [
        { value: 2024, suffix: '',  icon: '📅', color: '#ff6b35', label: { fr:'Année d\'obtention', en:'Year obtained', ru:'Год получения', de:'Jahr der Erlangung' } },
        { value: 2,    suffix: '',  icon: '🚗', color: '#f7931e', label: { fr:'Catégories (A, B)', en:'Categories (A, B)', ru:'Категории', de:'Kategorien' } },
        { value: 100,  suffix: '%', icon: '🎯', color: '#10B981', label: { fr:'Taux de réussite', en:'Success rate', ru:'Успех', de:'Erfolgsquote' } },
        { value: 5,    suffix: '+', icon: '🛣️', color: '#3B82F6', label: { fr:'Villes parcourues', en:'Cities visited', ru:'Городов', de:'Städte besucht' } },
    ];

    /* ── Documents (Uniquement Permis) ── */
    const docs = [
        {
            name:    'Permis de conduire (recto)',
            nameKey: 'permis.permis.recto',
            icon:    '🚗',
            file:    '../assets/images/certs/permis.jpeg',
            badge:   'green'
        },
        {
            name:    'Permis de conduire (verso)',
            nameKey: 'permis.permis.verso',
            icon:    '🚗',
            file:    '../assets/images/certs/permis_verso.jpg',
            badge:   'green'
        },
    ];

    /* ── Timeline du parcours ─────────────────────────────── */
    const timeline = [
        { id: 'start', icon: '🚀', dateKey: 'permis.t1.date', titleKey: 'permis.t1.title', descKey: 'permis.t1.desc', tagKey: 'permis.t1.tag', color: '#ff6b35' },
        { id: 'theory', icon: '📚', dateKey: 'permis.t2.date', titleKey: 'permis.t2.title', descKey: 'permis.t2.desc', tagKey: 'permis.t2.tag', color: '#f7931e' },
        { id: 'practice', icon: '🎡', dateKey: 'permis.t3.date', titleKey: 'permis.t3.title', descKey: 'permis.t3.desc', tagKey: 'permis.t3.tag', color: '#ff6b35' },
        { id: 'exam', icon: '✅', dateKey: 'permis.t4.date', titleKey: 'permis.t4.title', descKey: 'permis.t4.desc', tagKey: 'permis.t4.tag', color: '#10B981' },
        { id: 'final', icon: '🪪', dateKey: 'permis.t5.date', titleKey: 'permis.t5.title', descKey: 'permis.t5.desc', tagKey: 'permis.t5.tag', color: '#3B82F6' },
    ];

    /* ── Avantages ────────────────────────────────────────── */
    const IMPACTS = [
        { icon:'fas fa-briefcase', color:'#ff6b35', titleKey: 'permis.ben.1.t', descKey: 'permis.ben.1' },
        { icon:'fas fa-road',      color:'#f7931e', titleKey: 'permis.ben.2.t', descKey: 'permis.ben.2' },
        { icon:'fas fa-clock',     color:'#10B981', titleKey: 'permis.ben.3.t', descKey: 'permis.ben.3' },
        { icon:'fas fa-hands-helping', color:'#3B82F6', titleKey: 'permis.ben.4.t', descKey: 'permis.ben.4' },
    ];

    /* ── Rendu HTML ───────────────────────────────────────── */
    main.innerHTML = `
    <div class="permis-hero-wrap">
        <div class="permis-hero-bg-pattern"></div>
        <div class="permis-hero-text">
            <div class="permis-hero-icon"><i class="fas fa-car-side"></i></div>
            <h1 class="fade-in-up" data-translate="permis.title">Mon Permis de Conduire</h1>
            <p class="fade-in-up stagger-1" data-translate="permis.subtitle">Parcours vers l'autonomie et la mobilité.</p>
            <div class="permis-hero-badge fade-in-up stagger-2">
                <i class="fas fa-certificate"></i>
                <span data-translate="permis.hero.badge">Titulaire Catégories A & B</span>
            </div>
            
            <!-- Stat counters -->
            <div class="permis-hero-stats">
                ${STATS.map(s => `
                <div class="phs">
                    <span class="phs-icon">${s.icon}</span>
                    <span class="phs-val" data-target="${s.value}" data-suffix="${s.suffix}" style="color:${s.color}">0${s.suffix}</span>
                    <span class="phs-lbl">${t(s.label)}</span>
                </div>`).join('')}
            </div>
        </div>
    </div>

    <div class="about-body">

        <!-- ══ IMPACTS & AVANTAGES — blocs alternés ══════════ -->
        <div class="about-section-header fade-in-up">
            <span class="section-tag" data-translate="permis.ben.tag">ATOUTS</span>
            <h2 data-translate="permis.ben.title">L'impact de la Mobilité</h2>
        </div>

        <div class="permis-blocks">
            ${IMPACTS.map((imp, i) => `
            <div class="permis-block ${i % 2 === 0 ? 'block-ltr' : 'block-rtl'} fade-in-up stagger-${(i%3)+1}">
                <div class="permis-block-icon-side" style="background:${imp.color}22; border-color:${imp.color}44;">
                    <i class="${imp.icon}" style="color:${imp.color}; font-size:3rem;"></i>
                </div>
                <div class="permis-block-content">
                    <h3 style="color:${imp.color};" data-translate="${imp.titleKey}">---</h3>
                    <p data-translate="${imp.descKey}">---</p>
                </div>
            </div>`).join('')}
        </div>

        <!-- ══ AUTO-ECOLE INFO ══════════════════════════════ -->
        <div class="auto-ecole-section fade-in-up">
            <div class="ae-glass-card">
                <div class="ae-header">
                    <div class="ae-icon">🏫</div>
                    <div>
                        <h3 data-translate="permis.school.title">Formation à l'Auto-École Kassap</h3>
                        <p data-translate="permis.school.desc">Une formation d'excellence pour une conduite responsable.</p>
                    </div>
                </div>
                <div class="ae-features-grid">
                    <div class="ae-f-item"><i class="fas fa-book"></i> <span data-translate="permis.school.f1">Théorie</span></div>
                    <div class="ae-f-item"><i class="fas fa-steering-wheel"></i> <span data-translate="permis.school.f2">Pratique</span></div>
                    <div class="ae-f-item"><i class="fas fa-check-double"></i> <span data-translate="permis.school.f3">Réussite</span></div>
                </div>
            </div>
        </div>

        <!-- ══ TIMELINE PARCOURS ════════════════════════════ -->
        <div class="about-section-header fade-in-up" style="margin-top:4rem;">
            <span class="section-tag" data-translate="permis.timeline.tag">PARCOURS</span>
            <h2 data-translate="permis.timeline.title">Ma Route vers le Permis</h2>
        </div>

        <div class="about-timeline">
            ${timeline.map((item, i) => `
            <div class="at-item fade-in-up stagger-${i+1}" id="tl-${item.id}">
                <div class="at-dot" style="border-color:${item.color}">${item.icon}</div>
                <div class="at-card">
                    <div class="at-year" style="color:${item.color}" data-translate="${item.dateKey}">---</div>
                    <div class="at-title" data-translate="${item.titleKey}">---</div>
                    <div class="at-body" data-translate="${item.descKey}">---</div>
                    <div class="at-tag-box"><span class="badge" style="background:${item.color}22; color:${item.color}" data-translate="${item.tagKey}">---</span></div>
                </div>
            </div>`).join('')}
        </div>

        <!-- Success Banner -->
        <div class="permis-success-banner fade-in-up">
            <div class="psb-icon"><i class="fas fa-trophy"></i></div>
            <h2 data-translate="permis.success.title">Permis Obtenu avec Succès !</h2>
            <p data-translate="permis.success.sub">Examen validé en Janvier 2024</p>
        </div>

        <!-- ══ GALERIE PIÈCES ═══════════════════════════════ -->
        <div class="about-section-header fade-in-up" style="margin-top:4rem;">
            <span class="section-tag" data-translate="permis.docs.tag">PIÈCES</span>
            <h2 data-translate="permis.docs.title">Documents du Permis</h2>
        </div>

        <div class="cert-grid">
            ${docs.map((d, i) => `
            <div class="cert-card fade-in-up stagger-${(i % 3) + 1}">
                <img src="${d.file}"
                     alt="${d.name}"
                     loading="lazy"
                     style="cursor:zoom-in"
                     onerror="this.closest('.cert-card').style.display='none'">
                <div class="cert-info">
                    <span class="badge badge-${d.badge}" style="float:right; margin-top:2px;">${d.icon}</span>
                    <span data-translate="${d.nameKey}">${d.name}</span>
                </div>
            </div>`).join('')}
        </div>
    </div>
    <div id="permis-lightbox" class="p-lightbox">
        <span class="p-close">&times;</span>
        <img class="p-content" id="p-img">
    </div>`;

    /* ── Traductions ──────────────────────────────────────── */
    if (window.translator?.registerPageTranslations) {
        window.translator.registerPageTranslations({
            fr: {
                'permis.tag':          'MOBILITÉ',
                'permis.title':        'Mon Permis de Conduire',
                'permis.subtitle':     'Parcours vers l\'autonomie et la mobilité.',
                'permis.hero.badge':   'Titulaire Catégories A & B',
                'permis.cat.a':        'Motocyclettes',
                'permis.cat.b':        'Véhicules légers',
                'permis.docs.tag':     'PIÈCES',
                'permis.docs.title':   'Documents du Permis',
                'permis.permis.recto': 'Permis de conduire (recto)',
                'permis.permis.verso': 'Permis de conduire (verso)',
                'permis.school.title': 'Formation à l\'Auto-École Kassap',
                'permis.school.desc':  'Une formation d\'excellence pour une conduite responsable.',
                'permis.school.f1':    'Théorie complète', 'permis.school.f2': 'Pratique intensive', 'permis.school.f3': 'Préparation examens',
                'permis.timeline.tag': 'PARCOURS', 'permis.timeline.title': 'Timeline de l\'obtention',
                'permis.t1.date': 'Octobre 2023', 'permis.t1.title': 'Début de la Formation', 'permis.t1.desc': 'Inscription à l\'auto-école Kassap.', 'permis.t1.tag': 'Inscription',
                'permis.t2.date': 'Oct-Déc 2023', 'permis.t2.title': 'Cours Théoriques', 'permis.t2.desc': 'Apprentissage intensif du code de la route.', 'permis.t2.tag': 'Code',
                'permis.t3.date': 'Nov-Déc 2023', 'permis.t3.title': 'Formation Pratique', 'permis.t3.desc': 'Apprentissage des manœuvres et conduite en ville.', 'permis.t3.tag': 'Conduite',
                'permis.t4.date': 'Janvier 2024', 'permis.t4.title': 'Examens du Permis', 'permis.t4.desc': 'Réussite aux deux épreuves (théorie et pratique).', 'permis.t4.tag': 'Succès',
                'permis.t5.date': '2025', 'permis.t5.title': 'Permis Définitif', 'permis.t5.desc': 'Retrait officiel du titre de conduite sécurisé.', 'permis.t5.tag': 'Finalisation',
                'permis.success.title': 'Permis Obtenu avec Succès !',
                'permis.success.sub': 'Examen validé en Janvier 2024',
                'permis.ben.tag': 'ATOUTS', 'permis.ben.title': 'L\'impact de la Mobilité',
                'permis.ben.1.t': 'Mobilité Professionnelle',
                'permis.ben.1': 'Mobilité professionnelle accrue',
                'permis.ben.2.t': 'Autonomie',
                'permis.ben.2': 'Autonomie pour les déplacements',
                'permis.ben.3.t': 'Gestion du temps',
                'permis.ben.3': 'Gestion optimisée du temps',
                'permis.ben.4.t': 'Entraide',
                'permis.ben.4': 'Capacité à aider mon entourage',
            },
            en: {
                'permis.tag': 'MOBILITY',
                'permis.title': 'My Driving License',
                'permis.hero.badge': 'Licensed Categories A & B',
                'permis.ben.1.t': 'Professional Mobility',
                'permis.ben.2.t': 'Autonomy',
                'permis.ben.3.t': 'Time Management',
                'permis.ben.4.t': 'Helping Others',
            },
            ru: {
                'permis.tag':          'ДОКУМЕНТЫ',
                'permis.title':        'Права и Документы',
                'permis.subtitle':     'Официальные документы доступны по запросу. Нажмите на изображение для увеличения.',
                'permis.intro':        'Обладатель камерунских водительских прав, категории',
                'permis.cat.a':        'Мотоциклы',
                'permis.cat.b':        'Легковые автомобили',
                'permis.docs.tag':     'ФАЙЛЫ',
                'permis.docs.title':   'Официальные документы',
                'permis.cni.recto':    'Национальное удостоверение личности (лицевая сторона)',
                'permis.permis.recto': 'Водительское удостоверение (лицевая сторона)',
                'permis.permis.verso': 'Водительское удостоверение (оборотная сторона)',
                'permis.acte':         'Свидетельство о рождении',
                'permis.recu1':        'Квитанция 1',
                'permis.recu2':        'Квитанция 2',
                'permis.note':         '🔒 Документы отображены в информационных целях. Конфиденциальные данные скрыты на опубликованных изображениях.',
            },
            de: {
                'permis.tag':          'DOKUMENTE',
                'permis.title':        'Führerschein & Dokumente',
                'permis.subtitle':     'Offizielle Dokumente auf Anfrage verfügbar. Klicken Sie auf ein Bild zum Vergrößern.',
                'permis.intro':        'Inhaber des kamerunischen Führerscheins, Klassen',
                'permis.cat.a':        'Motorräder',
                'permis.cat.b':        'Leichtfahrzeuge',
                'permis.docs.tag':     'DATEIEN',
                'permis.docs.title':   'Offizielle Dokumente',
                'permis.cni.recto':    'Personalausweis (Vorderseite)',
                'permis.permis.recto': 'Führerschein (Vorderseite)',
                'permis.permis.verso': 'Führerschein (Rückseite)',
                'permis.acte':         'Geburtsurkunde',
                'permis.recu1':        'Quittung 1',
                'permis.recu2':        'Quittung 2',
                'permis.note':         '🔒 Dokumente nur zu Informationszwecken. Sensible Informationen sind auf den veröffentlichten Bildern geschwärzt.',
            },
        });
    }

    /* ── Animations ───────────────────────────────────────── */
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    main.querySelectorAll('.fade-in-up, .fade-in, .at-item').forEach(el => obs.observe(el));

    /* ── Stat Counters ── */
    const statsObs = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        statsObs.disconnect();
        main.querySelectorAll('.phs-val[data-target]').forEach(el => {
            const target = +el.dataset.target, suffix = el.dataset.suffix || '';
            let cur = 0;
            const step = Math.ceil(target / 40);
            const timer = setInterval(() => {
                cur = Math.min(cur + step, target);
                el.textContent = cur + suffix;
                if (cur >= target) clearInterval(timer);
            }, 28);
        });
    }, { threshold: 0.4 });
    const statsWrap = main.querySelector('.permis-hero-stats');
    if (statsWrap) statsObs.observe(statsWrap);

    /* ── Lightbox Logic ── */
    const lightbox = document.getElementById('permis-lightbox');
    const lbImg = document.getElementById('p-img');
    main.querySelectorAll('.cert-card img').forEach(img => {
        img.onclick = function() { lightbox.style.display = "flex"; lbImg.src = this.src; document.body.style.overflow = 'hidden'; }
    });
    lightbox?.addEventListener('click', () => { lightbox.style.display = "none"; document.body.style.overflow = ''; });

    /* ── Language Change Sync ── */
    document.addEventListener('languageChanged', e => {
        const nl = e.detail.language;
        const tl = obj => obj[nl] || obj.fr;
        main.querySelectorAll('.phs-lbl').forEach((el, i) => { if(STATS[i]) el.textContent = tl(STATS[i].label); });
        IMPACTS.forEach((imp, i) => {
            const blk = main.querySelectorAll('.permis-block')[i];
            if(blk) {
                blk.querySelector('h3').textContent = tl({fr: imp.titleKey, en: imp.titleKey}); // Simplified keys for demo
                blk.querySelector('p').textContent = tl({fr: imp.descKey, en: imp.descKey});
            }
        });
        timeline.forEach(item => {
            const el = main.querySelector(`#tl-${item.id}`);
            if(el) {
                el.querySelector('.at-year').textContent = tl({fr: item.dateKey, en: item.dateKey});
                el.querySelector('.at-title').textContent = tl({fr: item.titleKey, en: item.titleKey});
                el.querySelector('.at-body').textContent = tl({fr: item.descKey, en: item.descKey});
            }
        });
    });
});
