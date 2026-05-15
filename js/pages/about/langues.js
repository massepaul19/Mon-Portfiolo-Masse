/* ============================================================
   js/pages/about/langues.js — v2
   Page "Mes Langues" — pattern identique à cursus.js/sport.js
   Richesse de l'ancien portfolio : sous-barres, russe-focus,
   section objectifs, CTA — traductions 4 langues complètes
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    const L  = window.translator?.getCurrentLanguage() || 'fr';
    const t  = obj => obj[L] || obj.fr;

    /* ════════════════════════════════════════════════════════
       DONNÉES
    ════════════════════════════════════════════════════════ */

    /* Cartes langues principales */
    const LANGUES = [
        {
            id:    'french',
            flag:  '🇫🇷',
            cls:   'lang-native',
            color: '#10B981',
            grad:  'linear-gradient(135deg, #00b09b, #96c93d)',
            pct:   100,
            name:  { fr: 'Français', en: 'French', ru: 'Французский', de: 'Französisch' },
            level: { fr: 'Langue maternelle', en: 'Mother tongue', ru: 'Родной язык', de: 'Muttersprache' },
            cats: [
                {
                    icon: 'fa-comments',
                    title: { fr: 'Expression Orale', en: 'Oral Expression', ru: 'Устная речь', de: 'Mündlicher Ausdruck' },
                    bars: [
                        { key: 'fluency', label: { fr: 'Fluidité', en: 'Fluency', ru: 'Беглость', de: 'Fließend' }, pct: 95 },
                        { key: 'precision', label: { fr: 'Précision', en: 'Precision', ru: 'Точность', de: 'Präzision' }, pct: 90 },
                    ],
                },
                {
                    icon: 'fa-book',
                    title: { fr: 'Expression Écrite', en: 'Written Expression', ru: 'Письменная речь', de: 'Schriftlicher Ausdruck' },
                    bars: [
                        { key: 'redaction', label: { fr: 'Rédaction', en: 'Writing', ru: 'Написание', de: 'Schreiben' }, pct: 95 },
                        { key: 'spelling', label: { fr: 'Orthographe', en: 'Spelling', ru: 'Орфография', de: 'Rechtschreibung' }, pct: 90 },
                    ],
                },
            ],
            tags: [
                { icon: 'fa-graduation-cap', label: { fr: 'Formation académique', en: 'Academic training', ru: 'Академическое обучение', de: 'Akademische Ausbildung' } },
                { icon: 'fa-code', label: { fr: 'Documentation technique', en: 'Technical documentation', ru: 'Техническая документация', de: 'Technische Dokumentation' } },
            ],
        },
        {
            id:    'english',
            flag:  '🇬🇧',
            cls:   'lang-intermediate',
            color: '#3B82F6',
            grad:  'linear-gradient(135deg, #4facfe, #00f2fe)',
            pct:   75,
            name:  { fr: 'Anglais', en: 'English', ru: 'Английский', de: 'Englisch' },
            level: { fr: 'Intermédiaire', en: 'Intermediate', ru: 'Средний', de: 'Mittelstufe' },
            desc:  { fr: "<strong>Bonne compréhension</strong> de l'anglais, particulièrement dans le domaine technique et informatique. Capable de lire la documentation technique, suivre des tutoriels et comprendre les discussions sur les forums spécialisés (Arduino, GitHub, etc.). Expression orale en cours d'amélioration.", en: '<strong>Good understanding</strong> of English, especially in technical and IT fields. Able to read technical documentation, follow tutorials and understand discussions on specialized forums (Arduino, GitHub, etc.). Oral expression is improving.', ru: '<strong>Хорошее понимание</strong> английского, особенно в технических и IT-областях. Способен читать техническую документацию, следовать руководствам и понимать обсуждения на специализированных форумах (Arduino, GitHub и др.). Устная речь в процессе улучшения.', de: '<strong>Gutes Verständnis</strong> von Englisch, insbesondere in technischen und IT-Bereichen. Fähig, technische Dokumentation zu lesen, Tutorials zu folgen und Diskussionen auf spezialisierten Foren (Arduino, GitHub usw.) zu verstehen. Mündlicher Ausdruck wird verbessert.' },
            cats: [
                {
                    icon: 'fa-ear-listen',
                    title: { fr: 'Compréhension', en: 'Comprehension', ru: 'Понимание', de: 'Verständnis' },
                    bars: [
                        { key: 'listening', label: { fr: 'Écoute', en: 'Listening', ru: 'Аудирование', de: 'Hörverstehen' }, pct: 70 },
                        { key: 'reading',   label: { fr: 'Lecture', en: 'Reading', ru: 'Чтение', de: 'Leseverstehen' }, pct: 75 },
                    ],
                },
                {
                    icon: 'fa-microphone',
                    title: { fr: 'Expression', en: 'Expression', ru: 'Выражение', de: 'Ausdruck' },
                    bars: [
                        { key: 'speaking', label: { fr: 'Oral', en: 'Speaking', ru: 'Устная речь', de: 'Sprechen' }, pct: 60 },
                        { key: 'writing',  label: { fr: 'Écrit', en: 'Writing', ru: 'Письмо', de: 'Schreiben' }, pct: 65 },
                    ],
                },
            ],
            tags: [
                { icon: 'fa-code', label: { fr: 'Documentation technique', en: 'Technical documentation', ru: 'Техническая документация', de: 'Technische Dokumentation' } },
                { icon: 'fab fa-github', label: { fr: 'Projets GitHub', en: 'GitHub projects', ru: 'Проекты GitHub', de: 'GitHub-Projekte' } },
                { icon: 'fa-microchip', label: { fr: 'Forums Arduino', en: 'Arduino forums', ru: 'Форумы Arduino', de: 'Arduino-Foren' } },
                { icon: 'fa-graduation-cap', label: { fr: 'Formation continue', en: 'Continuous learning', ru: 'Непрерывное обучение', de: 'Weiterbildung' } },
            ],
        },
        {
            id:    'bassa',
            flag:  '🇨🇲',
            cls:   'lang-local',
            color: '#F97316',
            grad:  'linear-gradient(135deg, #f97316, #fb923c)',
            pct:   60,
            name:  { fr: 'Bassa', en: 'Bassa', ru: 'Басса', de: 'Bassa' },
            level: { fr: 'Langue locale', en: 'Local language', ru: 'Местный язык', de: 'Lokalsprache' },
            desc:  { fr: "Le Bassa est ma langue locale, parlée dans ma région d'origine au Cameroun. Maîtrise de la communication orale courante et des expressions culturelles. Langue ancrée dans mon identité et mes échanges familiaux.", en: "Bassa is my local language, spoken in my home region of Cameroon. Mastery of everyday oral communication and cultural expressions. A language rooted in my identity and family exchanges.", ru: "Басса — мой местный язык, на котором говорят в моём родном регионе Камеруна. Владение повседневным устным общением и культурными выражениями.", de: "Bassa ist meine Lokalsprache, die in meiner Heimatregion Kameruns gesprochen wird. Beherrschung der alltäglichen mündlichen Kommunikation und kultureller Ausdrücke." },
            cats: [
                {
                    icon: 'fa-comments',
                    title: { fr: 'Communication Orale', en: 'Oral Communication', ru: 'Устное общение', de: 'Mündliche Kommunikation' },
                    bars: [
                        { key: 'daily', label: { fr: 'Quotidien', en: 'Daily use', ru: 'Повседневное', de: 'Alltag' }, pct: 70 },
                        { key: 'culture', label: { fr: 'Expressions culturelles', en: 'Cultural expressions', ru: 'Культурные выражения', de: 'Kulturelle Ausdrücke' }, pct: 55 },
                    ],
                },
                {
                    icon: 'fa-heart',
                    title: { fr: 'Ancrage Identitaire', en: 'Cultural Identity', ru: 'Культурная идентичность', de: 'Kulturelle Identität' },
                    bars: [
                        { key: 'family', label: { fr: 'Échanges familiaux', en: 'Family exchanges', ru: 'Семейное общение', de: 'Familiäre Gespräche' }, pct: 65 },
                        { key: 'tradition', label: { fr: 'Traditions', en: 'Traditions', ru: 'Традиции', de: 'Traditionen' }, pct: 50 },
                    ],
                },
            ],
            tags: [
                { icon: 'fa-home', label: { fr: 'Langue familiale', en: 'Family language', ru: 'Семейный язык', de: 'Familiensprache' } },
                { icon: 'fa-map-marker-alt', label: { fr: 'Cameroun — Nyong et Kellé', en: 'Cameroon — Nyong and Kellé', ru: 'Камерун — Ньонг и Келле', de: 'Kamerun — Nyong und Kellé' } },
            ],
        },
        {
            id:    'german',
            flag:  '🇩🇪',
            cls:   'lang-beginner',
            color: '#F59E0B',
            grad:  'linear-gradient(135deg, #ffd89b, #19547b)',
            pct:   20,
            name:  { fr: 'Allemand', en: 'German', ru: 'Немецкий', de: 'Deutsch' },
            level: { fr: 'Débutant', en: 'Beginner', ru: 'Начальный', de: 'Anfänger' },
            desc:  { fr: "<strong>Niveau débutant</strong> avec des bases solides en cours d'acquisition. Connaissance des expressions courantes, salutations et vocabulaire technique de base. Apprentissage en autodidacte avec des ressources en ligne et applications mobiles.", en: '<strong>Beginner level</strong> with solid foundations being acquired. Knowledge of common expressions, greetings and basic technical vocabulary. Self-learning with online resources and mobile applications.', ru: '<strong>Начальный уровень</strong> с прочными основами в процессе приобретения. Знание распространенных выражений, приветствий и базовой технической лексики. Самостоятельное обучение с помощью онлайн-ресурсов и мобильных приложений.', de: '<strong>Anfängerniveau</strong> mit soliden Grundlagen im Erwerb. Kenntnis gängiger Ausdrücke, Begrüßungen und grundlegender technischer Vokabeln. Selbststudium mit Online-Ressourcen und mobilen Anwendungen.' },
            cats: [
                {
                    icon: 'fa-seedling',
                    title: { fr: 'Bases Acquises', en: 'Acquired Basics', ru: 'Приобретенные основы', de: 'Erlernte Grundlagen' },
                    bars: [
                        { key: 'vocab', label: { fr: 'Vocabulaire', en: 'Vocabulary', ru: 'Словарный запас', de: 'Wortschatz' }, pct: 30 },
                        { key: 'grammar', label: { fr: 'Grammaire', en: 'Grammar', ru: 'Грамматика', de: 'Grammatik' }, pct: 25 },
                    ],
                },
                {
                    icon: 'fa-chart-line',
                    title: { fr: 'Progression', en: 'Progress', ru: 'Прогресс', de: 'Fortschritt' },
                    bars: [
                        { key: 'motivation', label: { fr: 'Motivation', en: 'Motivation', ru: 'Мотивация', de: 'Motivation' }, pct: 85 },
                        { key: 'potential', label: { fr: 'Potentiel', en: 'Potential', ru: 'Потенциал', de: 'Potenzial' }, pct: 90 },
                    ],
                },
            ],
            tags: [
                { icon: 'fa-mobile-alt', label: { fr: "Apps d'apprentissage", en: 'Learning apps', ru: 'Приложения для обучения', de: 'Lern-Apps' } },
                { icon: 'fa-book-open', label: { fr: 'Autoformation', en: 'Self-learning', ru: 'Самообучение', de: 'Selbststudium' } },
                { icon: 'fa-bullseye', label: { fr: 'Objectif B1', en: 'Goal B1', ru: 'Цель B1', de: 'Ziel B1' } },
            ],
        },
        {
            id:    'russian',
            flag:  '🇷🇺',
            cls:   'lang-learning',
            color: '#8B5CF6',
            grad:  'linear-gradient(135deg, #fc466b, #3f5efb)',
            pct:   25,
            name:  { fr: 'Russe', en: 'Russian', ru: 'Русский', de: 'Russisch' },
            level: { fr: 'En apprentissage', en: 'Learning', ru: 'В процессе изучения', de: 'Im Erlernen' },
            desc:  { fr: "Apprentissage motivé par l'importance croissante du russe dans les domaines technologiques. Bases en cours d'acquisition : alphabet cyrillique, expressions courantes, vocabulaire technique. Objectif de collaboration avec des équipes russes sur des projets IoT.", en: "Learning motivated by the growing importance of Russian in technology fields. Foundations being acquired: Cyrillic alphabet, common expressions, technical vocabulary. Goal of collaborating with Russian teams on IoT projects.", ru: "Изучение мотивировано растущей важностью русского языка в технологических областях. Осваивается база: кириллица, общие выражения, техническая лексика. Цель — сотрудничество с российскими командами по IoT-проектам.", de: "Lernen motiviert durch die wachsende Bedeutung des Russischen in technologischen Bereichen. Grundlagen im Erwerb: kyrillisches Alphabet, gängige Ausdrücke, technisches Vokabular. Ziel: Zusammenarbeit mit russischen Teams bei IoT-Projekten." },
            cats: [
                {
                    icon: 'fa-font',
                    title: { fr: 'Alphabet & Bases', en: 'Alphabet & Basics', ru: 'Алфавит и основы', de: 'Alphabet & Grundlagen' },
                    bars: [
                        { key: 'cyrillic', label: { fr: 'Cyrillique', en: 'Cyrillic', ru: 'Кириллица', de: 'Kyrillisch' }, pct: 40 },
                        { key: 'vocab', label: { fr: 'Vocabulaire', en: 'Vocabulary', ru: 'Словарный запас', de: 'Wortschatz' }, pct: 20 },
                    ],
                },
                {
                    icon: 'fa-rocket',
                    title: { fr: 'Motivation & Objectifs', en: 'Motivation & Goals', ru: 'Мотивация и цели', de: 'Motivation & Ziele' },
                    bars: [
                        { key: 'motivation', label: { fr: 'Motivation', en: 'Motivation', ru: 'Мотивация', de: 'Motivation' }, pct: 90 },
                        { key: 'potential', label: { fr: 'Potentiel', en: 'Potential', ru: 'Потенциал', de: 'Potenzial' }, pct: 85 },
                    ],
                },
            ],
            tags: [
                { icon: 'fa-robot', label: { fr: 'Technologie russe', en: 'Russian technology', ru: 'Российские технологии', de: 'Russische Technologie' } },
                { icon: 'fa-globe', label: { fr: 'Collaboration internationale', en: 'International collaboration', ru: 'Международное сотрудничество', de: 'Internationale Zusammenarbeit' } },
                { icon: 'fa-bullseye', label: { fr: 'Objectif A2→B1', en: 'Goal A2→B1', ru: 'Цель A2→B1', de: 'Ziel A2→B1' } },
            ],
        },
    ];

    /* Bénéfices apprentissage russe */
    const RUSSIAN_BENEFITS = [
        {
            icon: 'fa-robot',
            title: { fr: 'Technologie Avancée', en: 'Advanced Technology', ru: 'Передовые технологии', de: 'Fortgeschrittene Technologie' },
            text:  { fr: "Accès à la documentation technique russe dans les domaines de la robotique et de l'intelligence artificielle", en: 'Access to Russian technical documentation in the fields of robotics and artificial intelligence', ru: 'Доступ к русской технической документации в области робототехники и искусственного интеллекта', de: 'Zugang zu russischer technischer Dokumentation in den Bereichen Robotik und künstliche Intelligenz' },
        },
        {
            icon: 'fa-globe',
            title: { fr: 'Collaborations Internationales', en: 'International Collaborations', ru: 'Международное сотрудничество', de: 'Internationale Zusammenarbeit' },
            text:  { fr: "Possibilité de travailler avec des équipes russes sur des projets technologiques innovants", en: 'Possibility of working with Russian teams on innovative technological projects', ru: 'Возможность работать с российскими командами над инновационными технологическими проектами', de: 'Möglichkeit, mit russischen Teams an innovativen technologischen Projekten zu arbeiten' },
        },
        {
            icon: 'fa-book',
            title: { fr: 'Ressources Éducatives', en: 'Educational Resources', ru: 'Образовательные ресурсы', de: 'Bildungsressourcen' },
            text:  { fr: "Accès à des publications scientifiques et techniques en langue originale", en: 'Access to scientific and technical publications in the original language', ru: 'Доступ к научным и техническим публикациям на оригинальном языке', de: 'Zugang zu wissenschaftlichen und technischen Veröffentlichungen in der Originalsprache' },
        },
        {
            icon: 'fa-industry',
            title: { fr: 'Secteur Industriel', en: 'Industrial Sector', ru: 'Промышленный сектор', de: 'Industrieller Sektor' },
            text:  { fr: "Meilleure compréhension des standards et pratiques industrielles russes", en: 'Better understanding of Russian industrial standards and practices', ru: 'Лучшее понимание российских промышленных стандартов и практик', de: 'Besseres Verständnis der russischen Industriestandards und -praktiken' },
        },
    ];

    /* ════════════════════════════════════════════════════════
       BUILD HTML
    ════════════════════════════════════════════════════════ */

    /* Helper : rendu d'une carte langue */
    const renderCard = (l, i) => `
    <div class="lang-card ${l.cls} fade-in-up stagger-${(i % 4) + 1}" id="lc-${l.id}">
        <!-- Barre couleur latérale -->
        <div class="lang-card-accent" style="background:${l.grad}"></div>

        <div class="lang-card-body">
            <!-- Header -->
            <div class="lang-header">
                <div class="lang-flag">${l.flag}</div>
                <div class="lang-meta">
                    <div class="lang-name">${t(l.name)}</div>
                    <span class="lang-badge" style="background:${l.grad}">${t(l.level)}</span>
                </div>
                <div class="lang-global-pct" style="color:${l.color}">${l.pct}%</div>
            </div>

            <!-- Barre globale -->
            <div class="lang-global-bar">
                <div class="lang-global-fill"
                     data-pct="${l.pct}"
                     style="--bar-color:${l.color}; width:0%">
                </div>
            </div>

            <!-- Description (optionnelle) -->
            ${l.desc ? `<p class="lang-desc">${t(l.desc)}</p>` : ''}

            <!-- Catégories sous-barres -->
            <div class="lang-cats">
                ${l.cats.map(cat => `
                <div class="lang-cat">
                    <h4><i class="fas ${cat.icon}"></i> ${t(cat.title)}</h4>
                    <div class="lang-bars">
                        ${cat.bars.map(bar => `
                        <div class="lang-bar-row">
                            <span class="lang-bar-label">${t(bar.label)}</span>
                            <div class="lang-bar-track">
                                <div class="lang-bar-fill"
                                     data-pct="${bar.pct}"
                                     style="--bar-color:${l.color}; width:0%">
                                </div>
                            </div>
                            <span class="lang-bar-pct" style="color:${l.color}">${bar.pct}%</span>
                        </div>`).join('')}
                    </div>
                </div>`).join('')}
            </div>

            <!-- Tags -->
            <div class="lang-tags">
                ${l.tags.map(tag => `
                <span class="lang-tag" style="--tag-color:${l.color}">
                    <i class="fas ${tag.icon}"></i> ${t(tag.label)}
                </span>`).join('')}
            </div>
        </div>
    </div>`;

    main.innerHTML = `

    <!-- ══ HERO ══════════════════════════════════════════════ -->
    <div class="lang-hero-wrap">
        <div class="lang-hero-text">
            <div class="section-tag">
                🌍 ${t({ fr: 'LANGUES', en: 'LANGUAGES', ru: 'ЯЗЫКИ', de: 'SPRACHEN' })}
            </div>
            <h1>
                <span class="globe-spin">🌐</span>
                ${t({ fr: 'Mes Compétences Linguistiques', en: 'My Language Skills', ru: 'Мои языковые навыки', de: 'Meine Sprachkenntnisse' })}
            </h1>
            <p>${t({ fr: 'Communication multilingue et ouverture culturelle — FR · EN · RU · DE', en: 'Multilingual communication and cultural openness — FR · EN · RU · DE', ru: 'Многоязычное общение и культурная открытость — FR · EN · RU · DE', de: 'Mehrsprachige Kommunikation und kulturelle Offenheit — FR · EN · RU · DE' })}</p>

            <!-- Stat pills -->
            <div class="lang-hero-pills">
                <div class="lang-pill"><span class="pill-flag">🇫🇷</span> <span class="pill-lbl">${t({ fr: 'Natif', en: 'Native', ru: 'Родной', de: 'Muttersprache' })}</span></div>
                <div class="lang-pill"><span class="pill-flag">🇬🇧</span> <span class="pill-lbl">B2</span></div>
                <div class="lang-pill"><span class="pill-flag">🇨🇲</span> <span class="pill-lbl">${t({ fr: 'Local', en: 'Local', ru: 'Местный', de: 'Lokal' })}</span></div>
                <div class="lang-pill"><span class="pill-flag">🇩🇪</span> <span class="pill-lbl">A1</span></div>
                <div class="lang-pill"><span class="pill-flag">🇷🇺</span> <span class="pill-lbl">A1+</span></div>
            </div>
        </div>
    </div>

    <div class="about-body">

        <!-- ══ SECTION HEADER ════════════════════════════════ -->
        <div class="about-section-header fade-in-up">
            <span class="section-tag">${t({ fr: 'MAÎTRISE', en: 'MASTERY', ru: 'ВЛАДЕНИЕ', de: 'BEHERRSCHUNG' })}</span>
            <h2>${t({ fr: 'Détail des Compétences', en: 'Skills in Detail', ru: 'Детальные компетенции', de: 'Fähigkeiten im Detail' })}</h2>
            <p class="section-sub">${t({ fr: "Chaque langue, une porte ouverte sur un nouveau monde", en: 'Each language, a door open to a new world', ru: 'Каждый язык — открытая дверь в новый мир', de: 'Jede Sprache — eine offene Tür zu einer neuen Welt' })}</p>
        </div>

        <!-- ══ CARTES LANGUES ═════════════════════════════════ -->
        <div class="lang-cards-grid">
            ${LANGUES.map((l, i) => renderCard(l, i)).join('')}
        </div>

        <!-- ══ SECTION FOCUS RUSSE ═══════════════════════════ -->
        <div class="russian-focus fade-in-up" id="russian-focus-section">
            <div class="russian-focus-header">
                <span class="russian-flag-big">🇷🇺</span>
                <h2>${t({ fr: "Pourquoi j'apprends le Russe", en: 'Why I am learning Russian', ru: 'Почему я учу русский', de: 'Warum ich Russisch lerne' })}</h2>
                <p>${t({ fr: "Conscient de l'importance croissante de la langue russe dans les domaines de la technologie et de la robotique, je suis particulièrement motivé pour apprendre cette langue. La Russie étant un leader dans ces secteurs, la maîtrise du russe pourrait ouvrir des opportunités significatives pour des collaborations internationales et l'accès à des ressources techniques avancées.", en: 'Aware of the growing importance of the Russian language in the fields of technology and robotics, I am particularly motivated to learn this language. Russia being a leader in these sectors, mastering Russian could open significant opportunities for international collaborations and access to advanced technical resources.', ru: 'Осознавая возрастающую важность русского языка в области технологий и робототехники, я особенно мотивирован изучать этот язык. Россия, будучи лидером в этих секторах, владение русским языком может открыть значительные возможности для международного сотрудничества и доступа к передовым техническим ресурсам.', de: 'In der Erkenntnis der wachsenden Bedeutung der russischen Sprache in den Bereichen Technologie und Robotik bin ich besonders motiviert, diese Sprache zu erlernen. Da Russland in diesen Sektoren führend ist, könnte die Beherrschung des Russischen bedeutende Möglichkeiten für internationale Zusammenarbeit und den Zugang zu fortgeschrittenen technischen Ressourcen eröffnen.' })}</p>
            </div>
            <div class="russian-benefits-grid">
                ${RUSSIAN_BENEFITS.map(b => `
                <div class="russian-benefit">
                    <div class="rb-icon"><i class="fas ${b.icon}"></i></div>
                    <h4>${t(b.title)}</h4>
                    <p>${t(b.text)}</p>
                </div>`).join('')}
            </div>
        </div>

        <!-- ══ SECTION OBJECTIFS ══════════════════════════════ -->
        <div class="lang-goals fade-in-up">
            <div class="lang-goals-icon"><i class="fas fa-rocket"></i></div>
            <h2>${t({ fr: 'Ouvert à de Nouveaux Défis Linguistiques', en: 'Open to New Language Challenges', ru: 'Открыт для новых языковых вызовов', de: 'Offen für neue sprachliche Herausforderungen' })}</h2>
            <p>${t({ fr: "Ma passion pour la technologie et mon désir de collaborer à l'international me motivent à apprendre de nouvelles langues. Le russe est actuellement ma priorité en raison de son importance dans les domaines technologiques qui m'intéressent particulièrement.", en: 'My passion for technology and my desire to collaborate internationally motivate me to learn new languages. Russian is currently my priority because of its importance in the technological fields that particularly interest me.', ru: 'Моя страсть к технологиям и желание сотрудничать на международном уровне мотивируют меня изучать новые языки. Русский язык является сейчас моим приоритетом из-за его важности в технологических областях, которые меня особенно интересуют.', de: 'Meine Leidenschaft für Technologie und mein Wunsch nach internationaler Zusammenarbeit motivieren mich, neue Sprachen zu lernen. Russisch ist derzeit meine Priorität aufgrund seiner Bedeutung in den technologischen Bereichen, die mich besonders interessieren.' })}</p>
        </div>

        <!-- ══ CTA ════════════════════════════════════════════ -->
        <div class="lang-cta fade-in-up">
            <h3>${t({ fr: 'Un projet multilingue ?', en: 'A multilingual project?', ru: 'Многоязычный проект?', de: 'Ein mehrsprachiges Projekt?' })}</h3>
            <p>${t({ fr: "Vous avez un projet nécessitant des compétences multilingues ou des collaborations internationales ? N'hésitez pas à me contacter pour en discuter !", en: "Do you have a project requiring multilingual skills or international collaborations? Don't hesitate to contact me to discuss it!", ru: "У вас есть проект, требующий многоязычных навыков или международного сотрудничества? Не стесняйтесь связаться со мной, чтобы обсудить это!", de: "Haben Sie ein Projekt, das mehrsprachige Fähigkeiten oder internationale Zusammenarbeit erfordert? Zögern Sie nicht, mich zu kontaktieren, um darüber zu sprechen!" })}</p>
            <div class="sport-cta-btns">
                <a href="https://wa.me/237673485193" class="cta-btn cta-whatsapp" target="_blank" rel="noopener">
                    <i class="fab fa-whatsapp"></i> WhatsApp
                </a>
                <a href="../contact.html" class="cta-btn cta-form">
                    <i class="fas fa-paper-plane"></i>
                    ${t({ fr: 'Me Contacter', en: 'Contact Me', ru: 'Связаться', de: 'Kontaktieren' })}
                </a>
            </div>
        </div>

    </div><!-- /about-body -->`;

    /* ════════════════════════════════════════════════════════
       ANIMATION BARRES AU SCROLL
    ════════════════════════════════════════════════════════ */
    const animateBars = () => {
        main.querySelectorAll('.lang-bar-fill, .lang-global-fill').forEach(bar => {
            const rect = bar.closest('.lang-card, .lang-card-body')?.getBoundingClientRect();
            if (!rect) return;
            if (rect.top < window.innerHeight - 40) {
                bar.style.width = bar.dataset.pct + '%';
            }
        });
    };
    setTimeout(animateBars, 350);
    window.addEventListener('scroll', animateBars, { passive: true });

    /* ════════════════════════════════════════════════════════
       INTERSECTION OBSERVER (fade-in)
    ════════════════════════════════════════════════════════ */
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.07, rootMargin: '0px 0px -30px 0px' });

    main.querySelectorAll('.fade-in-up, .fade-in').forEach(el => obs.observe(el));

    /* ════════════════════════════════════════════════════════
       TRADUCTIONS — event languageChanged
    ════════════════════════════════════════════════════════ */
    document.addEventListener('languageChanged', e => {
        const nl = e.detail.language;
        const tl = obj => obj[nl] || obj.fr;

        /* Hero */
        const tag = main.querySelector('.lang-hero-text .section-tag');
        if (tag) tag.textContent = `🌍 ${tl({ fr: 'LANGUES', en: 'LANGUAGES', ru: 'ЯЗЫКИ', de: 'SPRACHEN' })}`;
        const h1 = main.querySelector('.lang-hero-text h1');
        if (h1) h1.innerHTML = `<span class="globe-spin">🌐</span> ${tl({ fr: 'Mes Compétences Linguistiques', en: 'My Language Skills', ru: 'Мои языковые навыки', de: 'Meine Sprachkenntnisse' })}`;
        const heroP = main.querySelector('.lang-hero-text p');
        if (heroP) heroP.textContent = tl({ fr: 'Communication multilingue et ouverture culturelle — FR · EN · RU · DE', en: 'Multilingual communication and cultural openness — FR · EN · RU · DE', ru: 'Многоязычное общение и культурная открытость — FR · EN · RU · DE', de: 'Mehrsprachige Kommunikation und kulturelle Offenheit — FR · EN · RU · DE' });

        const pills = main.querySelectorAll('.lang-pill .pill-lbl');
        const pillLabels = [
            tl({ fr: 'Natif', en: 'Native', ru: 'Родной', de: 'Muttersprache' }),
            'B2', tl({ fr: 'Local', en: 'Local', ru: 'Местный', de: 'Lokal' }), 'A1', 'A1+'
        ];
        pills.forEach((p, i) => { if (pillLabels[i]) p.textContent = pillLabels[i]; });

        /* Section header */
        const hdr = main.querySelector('.about-section-header');
        if (hdr) {
            const stag = hdr.querySelector('.section-tag');
            const sh2  = hdr.querySelector('h2');
            const sub  = hdr.querySelector('.section-sub');
            if (stag) stag.textContent = tl({ fr: 'MAÎTRISE', en: 'MASTERY', ru: 'ВЛАДЕНИЕ', de: 'BEHERRSCHUNG' });
            if (sh2)  sh2.textContent  = tl({ fr: 'Détail des Compétences', en: 'Skills in Detail', ru: 'Детальные компетенции', de: 'Fähigkeiten im Detail' });
            if (sub)  sub.textContent  = tl({ fr: "Chaque langue, une porte ouverte sur un nouveau monde", en: 'Each language, a door open to a new world', ru: 'Каждый язык — открытая дверь в новый мир', de: 'Jede Sprache — eine offene Tür zu einer neuen Welt' });
        }

        /* Cartes langues */
        LANGUES.forEach(l => {
            const card = main.querySelector(`#lc-${l.id}`);
            if (!card) return;

            const nm = card.querySelector('.lang-name');
            const bd = card.querySelector('.lang-badge');
            const ds = card.querySelector('.lang-desc');
            if (nm) nm.textContent = tl(l.name);
            if (bd) bd.textContent = tl(l.level);
            if (ds) ds.innerHTML   = tl(l.desc);

            /* Catégories */
            card.querySelectorAll('.lang-cat').forEach((catEl, ci) => {
                const cat = l.cats[ci]; if (!cat) return;
                const h4 = catEl.querySelector('h4');
                if (h4) h4.innerHTML = `<i class="fas ${cat.icon}"></i> ${tl(cat.title)}`;
                catEl.querySelectorAll('.lang-bar-label').forEach((lbl, bi) => {
                    if (cat.bars[bi]) lbl.textContent = tl(cat.bars[bi].label);
                });
            });

            /* Tags */
            card.querySelectorAll('.lang-tag').forEach((tagEl, ti) => {
                const tag = l.tags[ti]; if (!tag) return;
                tagEl.innerHTML = `<i class="fas ${tag.icon}"></i> ${tl(tag.label)}`;
            });
        });

        /* Focus russe */
        const rf = document.getElementById('russian-focus-section');
        if (rf) {
            const rh2 = rf.querySelector('h2');
            const rp  = rf.querySelector('.russian-focus-header p');
            if (rh2) rh2.textContent = tl({ fr: "Pourquoi j'apprends le Russe", en: 'Why I am learning Russian', ru: 'Почему я учу русский', de: 'Warum ich Russisch lerne' });
            if (rp)  rp.textContent  = tl({ fr: "Conscient de l'importance croissante de la langue russe dans les domaines de la technologie et de la robotique, je suis particulièrement motivé pour apprendre cette langue. La Russie étant un leader dans ces secteurs, la maîtrise du russe pourrait ouvrir des opportunités significatives pour des collaborations internationales et l'accès à des ressources techniques avancées.", en: 'Aware of the growing importance of the Russian language in the fields of technology and robotics, I am particularly motivated to learn this language. Russia being a leader in these sectors, mastering Russian could open significant opportunities for international collaborations and access to advanced technical resources.', ru: 'Осознавая возрастающую важность русского языка в области технологий и робототехники, я особенно мотивирован изучать этот язык. Россия, будучи лидером в этих секторах, владение русским языком может открыть значительные возможности для международного сотрудничества и доступа к передовым техническим ресурсам.', de: 'In der Erkenntnis der wachsenden Bedeutung der russischen Sprache in den Bereichen Technologie und Robotik bin ich besonders motiviert, diese Sprache zu erlernen. Da Russland in diesen Sektoren führend ist, könnte die Beherrschung des Russischen bedeutende Möglichkeiten für internationale Zusammenarbeit und den Zugang zu fortgeschrittenen technischen Ressourcen eröffnen.' });

            rf.querySelectorAll('.russian-benefit').forEach((rb, i) => {
                const b = RUSSIAN_BENEFITS[i]; if (!b) return;
                const h4 = rb.querySelector('h4');
                const p  = rb.querySelector('p');
                if (h4) h4.textContent = tl(b.title);
                if (p)  p.textContent  = tl(b.text);
            });
        }

        /* Goals */
        const goals = main.querySelector('.lang-goals');
        if (goals) {
            const gh2 = goals.querySelector('h2');
            const gp  = goals.querySelector('p');
            if (gh2) gh2.textContent = tl({ fr: 'Ouvert à de Nouveaux Défis Linguistiques', en: 'Open to New Language Challenges', ru: 'Открыт для новых языковых вызовов', de: 'Offen für neue sprachliche Herausforderungen' });
            if (gp)  gp.textContent  = tl({ fr: "Ma passion pour la technologie et mon désir de collaborer à l'international me motivent à apprendre de nouvelles langues. Le russe est actuellement ma priorité en raison de son importance dans les domaines technologiques qui m'intéressent particulièrement.", en: 'My passion for technology and my desire to collaborate internationally motivate me to learn new languages. Russian is currently my priority because of its importance in the technological fields that particularly interest me.', ru: 'Моя страсть к технологиям и желание сотрудничать на международном уровне мотивируют меня изучать новые языки. Русский язык является сейчас моим приоритетом из-за его важности в технологических областях, которые меня особенно интересуют.', de: 'Meine Leidenschaft für Technologie und mein Wunsch nach internationaler Zusammenarbeit motivieren mich, neue Sprachen zu lernen. Russisch ist derzeit meine Priorität aufgrund seiner Bedeutung in den technologischen Bereichen, die mich besonders interessieren.' });
        }

        /* CTA */
        const cta = main.querySelector('.lang-cta');
        if (cta) {
            const ch3 = cta.querySelector('h3');
            const cp  = cta.querySelector('p');
            const cbtn = cta.querySelector('.cta-form');
            if (ch3) ch3.textContent  = tl({ fr: 'Un projet multilingue ?', en: 'A multilingual project?', ru: 'Многоязычный проект?', de: 'Ein mehrsprachiges Projekt?' });
            if (cp)  cp.textContent   = tl({ fr: "Vous avez un projet nécessitant des compétences multilingues ou des collaborations internationales ? N'hésitez pas à me contacter pour en discuter !", en: "Do you have a project requiring multilingual skills or international collaborations? Don't hesitate to contact me to discuss it!", ru: "У вас есть проект, требующий многоязычных навыков или международного сотрудничества? Не стесняйтесь связаться со мной, чтобы обсудить это!", de: "Haben Sie ein Projekt, das mehrsprachige Fähigkeiten oder internationale Zusammenarbeit erfordert? Zögern Sie nicht, mich zu kontaktieren, um darüber zu sprechen!" });
            if (cbtn) cbtn.innerHTML  = `<i class="fas fa-paper-plane"></i> ${tl({ fr: 'Me Contacter', en: 'Contact Me', ru: 'Связаться', de: 'Kontaktieren' })}`;
        }
    });
});
