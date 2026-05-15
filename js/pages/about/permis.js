/* ============================================================
   js/pages/about/permis.js
   Page "Permis & Documents" — CNI, permis de conduire, actes
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    /* ── Documents officiels ──────────────────────────────── */
    const docs = [
        {
            name:    "Carte Nationale d'Identité (recto)",
            nameKey: 'permis.cni.recto',
            icon:    '🪪',
            file:    '../assets/images/certs/cni.jpg',
            badge:   'primary'
        },
        {
            name:    'Permis de conduire (recto)',
            nameKey: 'permis.permis.recto',
            icon:    '🚗',
            file:    '../assets/images/certs/permis_recto.jpg',
            badge:   'green'
        },
        {
            name:    'Permis de conduire (verso)',
            nameKey: 'permis.permis.verso',
            icon:    '🚗',
            file:    '../assets/images/certs/permis_verso.jpg',
            badge:   'green'
        },
        {
            name:    'Acte de naissance',
            nameKey: 'permis.acte',
            icon:    '📄',
            file:    '../assets/images/certs/acte.jpg',
            badge:   'amber'
        },
        {
            name:    'Reçu 1',
            nameKey: 'permis.recu1',
            icon:    '🧾',
            file:    '../assets/images/certs/recu1.jpg',
            badge:   'orange'
        },
        {
            name:    'Reçu 2',
            nameKey: 'permis.recu2',
            icon:    '🧾',
            file:    '../assets/images/certs/recu2.jpg',
            badge:   'orange'
        },
    ];

    /* ── Catégories de permis de conduire ─────────────────── */
    const categories = [
        { cat: 'A', descKey: 'permis.cat.a', desc: 'Motocyclettes' },
        { cat: 'B', descKey: 'permis.cat.b', desc: 'Véhicules légers' },
    ];

    /* ── Rendu HTML ───────────────────────────────────────── */
    main.innerHTML = `
    <div class="about-hero">
        <div class="section-tag" data-translate="permis.tag">DOCUMENTS</div>
        <h1 class="fade-in-up" data-translate="permis.title">Permis &amp; Documents</h1>
        <p class="fade-in-up stagger-1" data-translate="permis.subtitle">
            Documents officiels disponibles sur demande. Cliquer sur une image pour l'agrandir.
        </p>
    </div>

    <div class="container">

        <!-- Bandeau permis de conduire -->
        <div class="about-intro fade-in-up" style="margin-bottom:2rem;">
            <p>
                <strong>🚗 Permis de conduire</strong> —
                <span data-translate="permis.intro">
                    Titulaire du permis de conduire camerounais, catégories
                </span>
                ${categories.map(c => `
                <span class="badge badge-green" style="margin:0 2px;">
                    <strong>${c.cat}</strong> — <span data-translate="${c.descKey}">${c.desc}</span>
                </span>`).join('')}.
            </p>
        </div>

        <!-- Grille documents -->
        <div class="section-header" style="margin-bottom:1.5rem;">
            <div class="section-tag" data-translate="permis.docs.tag">PIÈCES</div>
            <h2 class="fade-in" data-translate="permis.docs.title">Documents officiels</h2>
        </div>

        <div class="cert-grid">
            ${docs.map((d, i) => `
            <div class="cert-card fade-in-up stagger-${(i % 3) + 1}">
                <img src="${d.file}"
                     alt="${d.name}"
                     loading="lazy"
                     onclick="window.open(this.src,'_blank')"
                     style="cursor:zoom-in"
                     onerror="this.closest('.cert-card').style.display='none'">
                <div class="cert-info">
                    <span class="badge badge-${d.badge}" style="float:right; margin-top:2px;">${d.icon}</span>
                    <span data-translate="${d.nameKey}">${d.name}</span>
                </div>
            </div>`).join('')}
        </div>

        <!-- Note confidentialité -->
        <p class="fade-in" style="text-align:center; color:var(--text-muted); margin-top:2.5rem;
                                  font-size:0.85rem; font-family:var(--font-mono);"
           data-translate="permis.note">
            🔒 Documents affichés à titre informatif.
            Les informations sensibles sont masquées sur les images publiées.
        </p>

    </div>`;

    /* ── Traductions ──────────────────────────────────────── */
    if (window.translator?.registerPageTranslations) {
        window.translator.registerPageTranslations({
            fr: {
                'permis.tag':          'DOCUMENTS',
                'permis.title':        'Permis & Documents',
                'permis.subtitle':     'Documents officiels disponibles sur demande. Cliquer sur une image pour l\'agrandir.',
                'permis.intro':        'Titulaire du permis de conduire camerounais, catégories',
                'permis.cat.a':        'Motocyclettes',
                'permis.cat.b':        'Véhicules légers',
                'permis.docs.tag':     'PIÈCES',
                'permis.docs.title':   'Documents officiels',
                'permis.cni.recto':    'Carte Nationale d\'Identité (recto)',
                'permis.permis.recto': 'Permis de conduire (recto)',
                'permis.permis.verso': 'Permis de conduire (verso)',
                'permis.acte':         'Acte de naissance',
                'permis.recu1':        'Reçu 1',
                'permis.recu2':        'Reçu 2',
                'permis.note':         '🔒 Documents affichés à titre informatif. Les informations sensibles sont masquées sur les images publiées.',
            },
            en: {
                'permis.tag':          'DOCUMENTS',
                'permis.title':        'Licences & Documents',
                'permis.subtitle':     'Official documents available on request. Click on an image to enlarge.',
                'permis.intro':        'Holder of the Cameroonian driving licence, categories',
                'permis.cat.a':        'Motorcycles',
                'permis.cat.b':        'Light vehicles',
                'permis.docs.tag':     'FILES',
                'permis.docs.title':   'Official documents',
                'permis.cni.recto':    'National Identity Card (front)',
                'permis.permis.recto': 'Driving licence (front)',
                'permis.permis.verso': 'Driving licence (back)',
                'permis.acte':         'Birth certificate',
                'permis.recu1':        'Receipt 1',
                'permis.recu2':        'Receipt 2',
                'permis.note':         '🔒 Documents displayed for information purposes. Sensitive information is masked on published images.',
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

    main.querySelectorAll('.fade-in-up, .fade-in').forEach(el => obs.observe(el));
});
