/* ============================================================
   js/pages/about/loisirs.js
   Page "Mes Loisirs" — centres d'intérêt
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    /* ── Données loisirs ──────────────────────────────────── */
    const loisirs = [
        {
            icon:     '💻',
            nameKey:  'loisirs.dev.name',
            descKey:  'loisirs.dev.desc',
            name:     'Développement',
            desc:     'Coder des projets perso, explorer de nouvelles technos, résoudre des problèmes concrets. Mon loisir préféré est souvent mon travail.'
        },
        {
            icon:     '⚽',
            nameKey:  'loisirs.foot.name',
            descKey:  'loisirs.foot.desc',
            name:     'Football',
            desc:     'Passion depuis toujours. C\'est elle qui m\'a poussé à créer Football UY1, l\'application de gestion de compétition pour l\'Université de Yaoundé I.'
        },
        {
            icon:     '🎵',
            nameKey:  'loisirs.music.name',
            descKey:  'loisirs.music.desc',
            name:     'Musique',
            desc:     'Écouter et apprécier différents styles musicaux. La musique accompagne mes sessions de code et m\'aide à maintenir la concentration.'
        },
        {
            icon:     '📚',
            nameKey:  'loisirs.read.name',
            descKey:  'loisirs.read.desc',
            name:     'Lecture technique',
            desc:     'Documentation officielle, articles sur les systèmes distribués, l\'IoT, la cybersécurité et les architectures backend.'
        },
        {
            icon:     '🔧',
            nameKey:  'loisirs.elec.name',
            descKey:  'loisirs.elec.desc',
            name:     'Électronique',
            desc:     'Monter des circuits, tester des capteurs, déboguer du hardware. L\'électronique physique complète parfaitement la programmation.'
        },
        {
            icon:     '🎮',
            nameKey:  'loisirs.gaming.name',
            descKey:  'loisirs.gaming.desc',
            name:     'Gaming',
            desc:     'Les jeux vidéo sont une bonne école pour la logique, la stratégie et la résolution de problèmes sous contrainte.'
        },
        {
            icon:     '🌍',
            nameKey:  'loisirs.travel.name',
            descKey:  'loisirs.travel.desc',
            name:     'Découverte',
            desc:     'Explorer de nouvelles cultures, de nouvelles idées. Élargir sa vision du monde pour construire des produits qui correspondent à des besoins réels.'
        },
        {
            icon:     '📷',
            nameKey:  'loisirs.photo.name',
            descKey:  'loisirs.photo.desc',
            name:     'Photographie',
            desc:     'Capturer des moments, documenter les projets. Une bonne photo vaut souvent mieux qu\'une longue explication dans une doc technique.'
        },
    ];

    /* ── Rendu HTML ───────────────────────────────────────── */
    main.innerHTML = `
    <div class="about-hero">
        <div class="section-tag" data-translate="loisirs.tag">LOISIRS</div>
        <h1 class="fade-in-up" data-translate="loisirs.title">Mes Loisirs</h1>
        <p class="fade-in-up stagger-1" data-translate="loisirs.subtitle">
            Ce qui nourrit ma créativité et mon équilibre au quotidien.
        </p>
    </div>

    <div class="container">
        <div class="loisirs-grid">
            ${loisirs.map((l, i) => `
            <div class="loisir-card fade-in-up stagger-${(i % 3) + 1}">
                <div class="loisir-icon">${l.icon}</div>
                <h3 data-translate="${l.nameKey}">${l.name}</h3>
                <p data-translate="${l.descKey}">${l.desc}</p>
            </div>`).join('')}
        </div>
    </div>`;

    /* ── Traductions ──────────────────────────────────────── */
    if (window.translator?.registerPageTranslations) {
        window.translator.registerPageTranslations({
            fr: {
                'loisirs.tag':         'LOISIRS',
                'loisirs.title':       'Mes Loisirs',
                'loisirs.subtitle':    'Ce qui nourrit ma créativité et mon équilibre au quotidien.',
                'loisirs.dev.name':    'Développement',
                'loisirs.dev.desc':    'Coder des projets perso, explorer de nouvelles technos, résoudre des problèmes concrets. Mon loisir préféré est souvent mon travail.',
                'loisirs.foot.name':   'Football',
                'loisirs.foot.desc':   'Passion depuis toujours. C\'est elle qui m\'a poussé à créer Football UY1, l\'application de gestion de compétition pour l\'Université de Yaoundé I.',
                'loisirs.music.name':  'Musique',
                'loisirs.music.desc':  'Écouter et apprécier différents styles musicaux. La musique accompagne mes sessions de code et m\'aide à maintenir la concentration.',
                'loisirs.read.name':   'Lecture technique',
                'loisirs.read.desc':   'Documentation officielle, articles sur les systèmes distribués, l\'IoT, la cybersécurité et les architectures backend.',
                'loisirs.elec.name':   'Électronique',
                'loisirs.elec.desc':   'Monter des circuits, tester des capteurs, déboguer du hardware. L\'électronique physique complète parfaitement la programmation.',
                'loisirs.gaming.name': 'Gaming',
                'loisirs.gaming.desc': 'Les jeux vidéo sont une bonne école pour la logique, la stratégie et la résolution de problèmes sous contrainte.',
                'loisirs.travel.name': 'Découverte',
                'loisirs.travel.desc': 'Explorer de nouvelles cultures, de nouvelles idées. Élargir sa vision du monde pour construire des produits qui correspondent à des besoins réels.',
                'loisirs.photo.name':  'Photographie',
                'loisirs.photo.desc':  'Capturer des moments, documenter les projets. Une bonne photo vaut souvent mieux qu\'une longue explication dans une doc technique.',
            },
            en: {
                'loisirs.tag':         'HOBBIES',
                'loisirs.title':       'My Hobbies',
                'loisirs.subtitle':    'What fuels my creativity and daily balance.',
                'loisirs.dev.name':    'Development',
                'loisirs.dev.desc':    'Coding personal projects, exploring new technologies, solving concrete problems. My favourite hobby is often my work.',
                'loisirs.foot.name':   'Football',
                'loisirs.foot.desc':   'A lifelong passion. It pushed me to create Football UY1, the competition management app for the University of Yaoundé I.',
                'loisirs.music.name':  'Music',
                'loisirs.music.desc':  'Listening to and appreciating different musical styles. Music accompanies my coding sessions and helps me stay focused.',
                'loisirs.read.name':   'Technical Reading',
                'loisirs.read.desc':   'Official documentation, articles on distributed systems, IoT, cybersecurity and backend architectures.',
                'loisirs.elec.name':   'Electronics',
                'loisirs.elec.desc':   'Building circuits, testing sensors, debugging hardware. Physical electronics perfectly complements programming.',
                'loisirs.gaming.name': 'Gaming',
                'loisirs.gaming.desc': 'Video games are a great school for logic, strategy and problem-solving under pressure.',
                'loisirs.travel.name': 'Discovery',
                'loisirs.travel.desc': 'Exploring new cultures and new ideas. Broadening your view of the world to build products that match real needs.',
                'loisirs.photo.name':  'Photography',
                'loisirs.photo.desc':  'Capturing moments, documenting projects. A good photo is often worth more than a long explanation in technical docs.',
            },
            ru: {
                'loisirs.tag':         'ХОББИ',
                'loisirs.title':       'Мои Увлечения',
                'loisirs.subtitle':    'То, что питает мою креативность и повседневное равновесие.',
                'loisirs.dev.name':    'Разработка',
                'loisirs.dev.desc':    'Программирование личных проектов, изучение новых технологий, решение конкретных задач. Моё любимое хобби — часто и есть работа.',
                'loisirs.foot.name':   'Футбол',
                'loisirs.foot.desc':   'Страсть на всю жизнь. Именно она побудила создать Football UY1 — приложение для управления соревнованиями в Университете Яунде I.',
                'loisirs.music.name':  'Музыка',
                'loisirs.music.desc':  'Слушать и ценить разные музыкальные стили. Музыка сопровождает мои сессии программирования и помогает сосредоточиться.',
                'loisirs.read.name':   'Техническое чтение',
                'loisirs.read.desc':   'Официальная документация, статьи о распределённых системах, IoT, кибербезопасности и бэкенд-архитектурах.',
                'loisirs.elec.name':   'Электроника',
                'loisirs.elec.desc':   'Сборка схем, тестирование датчиков, отладка железа. Физическая электроника отлично дополняет программирование.',
                'loisirs.gaming.name': 'Игры',
                'loisirs.gaming.desc': 'Видеоигры — отличная школа логики, стратегии и решения задач в условиях ограничений.',
                'loisirs.travel.name': 'Открытия',
                'loisirs.travel.desc': 'Изучать новые культуры и идеи. Расширять кругозор для создания продуктов, отвечающих реальным потребностям.',
                'loisirs.photo.name':  'Фотография',
                'loisirs.photo.desc':  'Запечатлеть моменты, документировать проекты. Хорошая фотография часто стоит длинного объяснения в технической документации.',
            },
            de: {
                'loisirs.tag':         'HOBBYS',
                'loisirs.title':       'Meine Hobbys',
                'loisirs.subtitle':    'Was meine Kreativität und meine tägliche Balance nährt.',
                'loisirs.dev.name':    'Entwicklung',
                'loisirs.dev.desc':    'Persönliche Projekte programmieren, neue Technologien entdecken, konkrete Probleme lösen. Mein Lieblingshobbby ist oft auch meine Arbeit.',
                'loisirs.foot.name':   'Fußball',
                'loisirs.foot.desc':   'Eine lebenslange Leidenschaft. Sie hat mich dazu gebracht, Football UY1 zu erstellen, die Wettkampfverwaltungs-App für die Universität Yaoundé I.',
                'loisirs.music.name':  'Musik',
                'loisirs.music.desc':  'Verschiedene Musikstile hören und schätzen. Musik begleitet meine Coding-Sessions und hilft mir, konzentriert zu bleiben.',
                'loisirs.read.name':   'Technische Lektüre',
                'loisirs.read.desc':   'Offizielle Dokumentation, Artikel über verteilte Systeme, IoT, Cybersicherheit und Backend-Architekturen.',
                'loisirs.elec.name':   'Elektronik',
                'loisirs.elec.desc':   'Schaltkreise bauen, Sensoren testen, Hardware debuggen. Physische Elektronik ergänzt die Programmierung perfekt.',
                'loisirs.gaming.name': 'Gaming',
                'loisirs.gaming.desc': 'Videospiele sind eine großartige Schule für Logik, Strategie und Problemlösung unter Druck.',
                'loisirs.travel.name': 'Entdeckung',
                'loisirs.travel.desc': 'Neue Kulturen und Ideen erkunden. Den eigenen Horizont erweitern, um Produkte zu entwickeln, die echten Bedürfnissen entsprechen.',
                'loisirs.photo.name':  'Fotografie',
                'loisirs.photo.desc':  'Momente festhalten, Projekte dokumentieren. Ein gutes Foto ist oft mehr wert als eine lange Erklärung in der technischen Dokumentation.',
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
