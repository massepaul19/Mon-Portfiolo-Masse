/* ============================================================
   js/pages/about/cursus.js
   Page "Mon Cursus" — Parcours académique + diplômes
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    /* ── Timeline ─────────────────────────────────────────── */
    const timeline = [
        {
            date:   '2025 – 2026',
            icon:   '🎓',
            title:  'INF 362 — Service Réseau',
            school: 'ESTLC — Université de Yaoundé I',
            desc:   'Programme Génie Informatique Systèmes & Réseaux. Chef de projet du Projet N°14 — Radio Télévision Web (équipe de 15 membres). Conception d\'une architecture SFU avec Mediasoup, streaming WebRTC multi-room.',
            color:  '#00D4FF'
        },
        {
            date:   '2023 – 2025',
            icon:   '💻',
            title:  'Génie Logiciel & Systèmes Informatiques',
            school: 'ESTLC — Université de Yaoundé I',
            desc:   'Architecture logicielle, bases de données, réseaux TCP/IP, développement web full-stack. Premiers projets déployés en production : Football UY1, Calculateur de Cacao, ERP Transport.',
            color:  '#7B61FF'
        },
        {
            date:   '2022',
            icon:   '📜',
            title:  'Baccalauréat Scientifique',
            school: 'Cameroun',
            desc:   'Obtention du baccalauréat série scientifique. Premier contact avec la programmation et l\'électronique.',
            color:  '#10B981'
        },
        {
            date:   'Formation complémentaire',
            icon:   '🖥️',
            title:  'Administration Système Linux',
            school: 'Autoformation + Certifications',
            desc:   'VPS Contabo Ubuntu 22.04, Nginx reverse proxy, SSL Let\'s Encrypt, scripts bash, PM2, déploiement continu, sécurité serveur. Formation 100% pratique sur infrastructure réelle.',
            color:  '#F59E0B'
        },
        {
            date:   'Formation complémentaire',
            icon:   '⚡',
            title:  'Arduino & Électronique Embarquée',
            school: 'Autoformation + Arduino Community',
            desc:   'ESP32-CAM, FreeRTOS, PlatformIO, Espressif IDF, capteurs (DHT22, MPU6050, ultrasons), protocoles I2C/SPI/UART. Simulation Wokwi & Tinkercad. Certifications Arduino Community.',
            color:  '#EC4899'
        },
        {
            date:   'Formation complémentaire',
            icon:   '🔐',
            title:  'Cybersécurité & Réseaux',
            school: 'Autoformation',
            desc:   'HTTPS/TLS, pare-feu UFW, Fail2ban, audit de sécurité, VPN, scanning réseau. Application concrète sur les serveurs de production *.services-ztf.com.',
            color:  '#2d5016'
        },
    ];

    /* ── Documents / diplômes ─────────────────────────────── */
    const docs = [
        { name: 'Baccalauréat',        file: '../assets/images/certs/diplome-baccalaureat.jpg' },
        { name: 'Relevé BEPC',         file: '../assets/images/certs/releve-bepc.jpg'          },
        { name: 'Formation Système',   file: '../assets/images/certs/formation_systeme.jpg'    },
        { name: 'Relevé Niveau 1',     file: '../assets/images/certs/releve-niveau1.jpg'       },
        { name: 'Relevé Niveau 2',     file: '../assets/images/certs/releve-niveau2.jpg'       },
        { name: 'Relevé Niveau 3',     file: '../assets/images/certs/releve-niveau3.jpg'       },
    ];

    /* ── Rendu HTML ───────────────────────────────────────── */
    main.innerHTML = `
    <div class="about-hero">
        <div class="section-tag" data-translate="cursus.tag">PARCOURS</div>
        <h1 class="fade-in-up" data-translate="cursus.title">Mon Cursus</h1>
        <p class="fade-in-up stagger-1" data-translate="cursus.subtitle">
            Formation académique, certifications et apprentissages autodidactes.
        </p>
    </div>

    <div class="container">

        <div class="timeline">
            ${timeline.map((t, i) => `
            <div class="timeline-item fade-in-up stagger-${(i % 4) + 1}">
                <div class="timeline-dot" style="border-color:${t.color}">
                    <span>${t.icon}</span>
                </div>
                <div class="timeline-content">
                    <div class="timeline-date" style="color:${t.color}">${t.date}</div>
                    <div class="timeline-title">${t.title}</div>
                    <div class="timeline-school">${t.school}</div>
                    <div class="timeline-body">${t.desc}</div>
                </div>
            </div>`).join('')}
        </div>

        <div class="section-header" style="margin-top:3rem; margin-bottom:1.5rem;">
            <div class="section-tag" data-translate="cursus.docs.tag">DOCUMENTS</div>
            <h2 class="fade-in" data-translate="cursus.docs.title">Diplômes &amp; Relevés</h2>
            <p class="fade-in stagger-1" style="color:var(--text-secondary); font-size:0.9rem;"
               data-translate="cursus.docs.subtitle">
                Cliquer sur une image pour l'agrandir dans un nouvel onglet.
            </p>
        </div>

        <div class="cert-grid">
            ${docs.map((d, i) => `
            <div class="cert-card fade-in-up stagger-${(i % 3) + 1}">
                <img src="${d.file}"
                     alt="${d.name}"
                     loading="lazy"
                     onclick="window.open(this.src,'_blank')"
                     style="cursor:zoom-in"
                     onerror="this.parentElement.style.display='none'">
                <div class="cert-info">${d.name}</div>
            </div>`).join('')}
        </div>

    </div>`;

    /* ── Traductions ──────────────────────────────────────── */
    if (window.translator?.registerPageTranslations) {
        window.translator.registerPageTranslations({
            fr: {
                'cursus.tag':          'PARCOURS',
                'cursus.title':        'Mon Cursus',
                'cursus.subtitle':     'Formation académique, certifications et apprentissages autodidactes.',
                'cursus.docs.tag':     'DOCUMENTS',
                'cursus.docs.title':   'Diplômes & Relevés',
                'cursus.docs.subtitle':'Cliquer sur une image pour l\'agrandir dans un nouvel onglet.',
            },
            en: {
                'cursus.tag':          'EDUCATION',
                'cursus.title':        'My Education',
                'cursus.subtitle':     'Academic training, certifications and self-taught learning.',
                'cursus.docs.tag':     'DOCUMENTS',
                'cursus.docs.title':   'Diplomas & Transcripts',
                'cursus.docs.subtitle':'Click on an image to open it in a new tab.',
            },
            ru: {
                'cursus.tag':          'ОБРАЗОВАНИЕ',
                'cursus.title':        'Моё Образование',
                'cursus.subtitle':     'Академическое образование, сертификаты и самообучение.',
                'cursus.docs.tag':     'ДОКУМЕНТЫ',
                'cursus.docs.title':   'Дипломы и справки',
                'cursus.docs.subtitle':'Нажмите на изображение, чтобы открыть в новой вкладке.',
            },
            de: {
                'cursus.tag':          'AUSBILDUNG',
                'cursus.title':        'Mein Werdegang',
                'cursus.subtitle':     'Akademische Ausbildung, Zertifikate und autodidaktisches Lernen.',
                'cursus.docs.tag':     'DOKUMENTE',
                'cursus.docs.title':   'Diplome & Zeugnisse',
                'cursus.docs.subtitle':'Klicken Sie auf ein Bild, um es in einem neuen Tab zu öffnen.',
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
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });

    main.querySelectorAll('.fade-in-up, .fade-in').forEach(el => obs.observe(el));
});
