/* ============================================================
   js/pages/about/sport.js — v4
   Contenu complet + grille hero images + blocs alternés
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    const main = document.getElementById('main-content');
    if (!main) return;

    const L = window.translator?.getCurrentLanguage() || 'fr';
    const t = (obj) => obj[L] || obj.fr;

    /* ════════════════════════════════════════════════════════
       DONNÉES
    ════════════════════════════════════════════════════════ */

    const STATS = [
        { value: 8,  suffix: '+', icon: '📅', color: '#10B981',
          label: { fr:'Années de pratique', en:'Years of practice', ru:'Лет практики', de:'Jahre Praxis' } },
        { value: 3,  suffix: '',  icon: '🏆', color: '#F59E0B',
          label: { fr:'Compétitions FENASCO', en:'FENASCO competitions', ru:'Соревнований', de:'FENASCO-Turniere' } },
        { value: 1,  suffix: '',  icon: '📱', color: '#8B5CF6',
          label: { fr:'App développée', en:'App developed', ru:'Разработана App', de:'Entwickelte App' } },
        { value: 11, suffix: '',  icon: '⚽', color: '#3B82F6',
          label: { fr:'Numéro de maillot', en:'Jersey number', ru:'Номер майки', de:'Trikotnummer' } },
    ];

    /* Images hero — grille 4 colonnes comme l'ancien */
    const HERO_IMGS = [
        { src: '../assets/images/projects/football-uy1/foot1.jpeg',
          caption: { fr:'En action sur le terrain', en:'In action on the field', ru:'В действии на поле', de:'In Aktion auf dem Platz' },
          icon: 'fas fa-running' },
        { src: '../assets/images/projects/football-uy1/etoo.jpeg',
          caption: { fr:'Ma référence', en:'My reference', ru:'Мой ориентир', de:'Mein Vorbild' },
          icon: 'fas fa-trophy' },
        { src: '../assets/images/projects/football-uy1/champ1.jpeg',
          caption: { fr:'Paul avec son équipe', en:'With the team', ru:'С командой', de:'Mit dem Team' },
          icon: 'fas fa-users' },
        { src: '../assets/images/projects/football-uy1/foot2.png',
          caption: { fr:'Compétition FENASCO', en:'FENASCO Competition', ru:'Соревнования FENASCO', de:'FENASCO-Wettbewerb' },
          icon: 'fas fa-trophy' },
    ];

    /* Timeline */
    const TIMELINE = [
        {
            id: 'debut', icon: '🌱', color: '#10B981',
            year:  { fr:'2016 — 4ème', en:'2016 — Grade 8', ru:'2016 — 8 класс', de:'2016 — Klasse 8' },
            title: { fr:'Premiers Pas', en:'First Steps', ru:'Первые шаги', de:'Erste Schritte' },
            desc:  { fr:'Découverte du football en classe de 4ème. Premières expériences sur le terrain, apprentissage des bases et développement de la passion pour ce sport.', en:'Discovery of football in grade 8. First experiences on the field, learning the basics and developing a passion for this sport.', ru:'Знакомство с футболом в 8 классе. Первые впечатления, освоение основ и рождение страсти к этому виду спорта.', de:'Entdeckung des Fußballs in Klasse 8. Erste Erfahrungen auf dem Platz, Erlernen der Grundlagen und Entwicklung der Leidenschaft.' },
            items: {
                fr: ['Initiation aux techniques de base','Découverte de l\'esprit d\'équipe','Premières tactiques de jeu'],
                en: ['Introduction to basic techniques','Discovery of team spirit','First game tactics'],
                ru: ['Освоение базовых техник','Командный дух','Первые тактики игры'],
                de: ['Einführung in Grundtechniken','Teamgeist entdeckt','Erste Spieltaktiken'],
            },
            acLabel: { fr:'Apprentissages clés :', en:'Key learnings:', ru:'Ключевые навыки:', de:'Schlüsselerkenntnisse:' },
        },
        {
            id: 'academie', icon: '🏫', color: '#667eea',
            year:  { fr:'2017 — 3ème & Seconde', en:'2017 — Grades 9-10', ru:'2017 — 9-10 классы', de:'2017 — Klassen 9-10' },
            title: { fr:'Formation en Académie', en:'Academy Training', ru:'Обучение в академии', de:'Akademieausbildung' },
            desc:  { fr:'Poursuite du football en 3ème puis intégration dans une académie de football durant la classe de seconde pour une formation plus structurée.', en:'Continued football in grade 9 then joined a football academy during grade 10 for more structured training.', ru:'Продолжение занятий в 9 классе, затем поступление в футбольную академию в 10 классе.', de:'Fortsetzung des Fußballs in Klasse 9, dann Eintritt in eine Fußballakademie in Klasse 10.' },
            items: {
                fr: ['Formation technique approfondie','Entraînements réguliers en académie','Amélioration des performances physiques'],
                en: ['In-depth technical training','Regular academy training','Improved physical performance'],
                ru: ['Углублённая техническая подготовка','Регулярные тренировки','Улучшение физической формы'],
                de: ['Vertiefte technische Ausbildung','Regelmäßiges Training','Körperliche Verbesserung'],
            },
            acLabel: { fr:'Développements :', en:'Developments:', ru:'Развитие:', de:'Entwicklungen:' },
            imgs: [
                { src:'../assets/images/projects/football-uy1/foot3.png', lbl:{ fr:'Entraînement', en:'Training', ru:'Тренировка', de:'Training' } },
                { src:'../assets/images/projects/football-uy1/foot4.png', lbl:{ fr:'Académie', en:'Academy', ru:'Академия', de:'Akademie' } },
            ],
        },
        {
            id: 'fenasco', icon: '🏆', color: '#F59E0B',
            year:  { fr:'2017-2020 — Lycée', en:'2017-2020 — High School', ru:'2017-2020 — Школа', de:'2017-2020 — Gymnasium' },
            title: { fr:'Compétitions FENASCO', en:'FENASCO Competitions', ru:'Соревнования FENASCO', de:'FENASCO-Wettbewerbe' },
            desc:  { fr:'Participation aux prestigieux jeux FENASCO (Fédération Nationale du Sport Scolaire du Cameroun) catégorie A à Eséka, représentant mon lycée en Première et en Terminale.', en:'Participation in the prestigious FENASCO games (National Federation of School Sports of Cameroon) category A in Eséka, representing my school in grades 11 and 12.', ru:'Участие в престижных соревнованиях FENASCO, категория А в Эсека, в 11 и 12 классах.', de:'Teilnahme an den FENASCO-Spielen (Nationaler Schulverband Kamerun) Kategorie A in Eséka, in den Klassen 11 und 12.' },
            items: {
                fr: ['FENASCO catégorie A — Eséka (1ère année)','FENASCO catégorie A — Eséka (Terminale)','Championnats inter-villages','Compétitions inter-lycées locales'],
                en: ['FENASCO category A — Eséka (grade 11)','FENASCO category A — Eséka (grade 12)','Inter-village championships','Local inter-school competitions'],
                ru: ['FENASCO категория А — Эсека (11 кл.)','FENASCO категория А — Эсека (12 кл.)','Чемпионаты между сёлами','Межшкольные соревнования'],
                de: ['FENASCO Kategorie A — Eséka (11. Klasse)','FENASCO Kategorie A — Eséka (12. Klasse)','Interdorf-Meisterschaften','Lokale Schulwettbewerbe'],
            },
            acLabel: { fr:'Compétitions :', en:'Competitions:', ru:'Соревнования:', de:'Wettbewerbe:' },
            imgs: [
                { src:'../assets/images/projects/football-uy1/champ1.jpeg', lbl:{ fr:'FENASCO 1ère', en:'FENASCO 11th', ru:'FENASCO 11 кл.', de:'FENASCO 11.' } },
                { src:'../assets/images/projects/football-uy1/champ2.jpeg', lbl:{ fr:'FENASCO Terminale', en:'FENASCO 12th', ru:'FENASCO 12 кл.', de:'FENASCO 12.' } },
                { src:'../assets/images/projects/football-uy1/foot5.png',  lbl:{ fr:'Inter-villages', en:'Inter-villages', ru:'Между сёлами', de:'Interdörfer' } },
            ],
        },
        {
            id: 'blessure', icon: '🩹', color: '#EF4444',
            year:  { fr:'2020-2021 — Transition', en:'2020-2021 — Transition', ru:'2020-2021 — Переход', de:'2020-2021 — Übergang' },
            title: { fr:'Blessure & Récupération', en:'Injury & Recovery', ru:'Травма и восстановление', de:'Verletzung & Erholung' },
            desc:  { fr:'En sortant de la Terminale, blessure aux pieds qui a nécessité une pause. Période de récupération et de résilience durant la première année universitaire.', en:'After finishing high school, a foot injury required a break. A period of recovery and resilience during the first year of university.', ru:'После окончания школы — травма ноги, потребовавшая перерыва. Период восстановления и стойкости на первом курсе университета.', de:'Nach der Schule eine Fußverletzung, die eine Pause erforderte. Erholungsphase im ersten Universitätsjahr.' },
            items: {
                fr: ['Gestion de la blessure','Rééducation physique','Maintien de la motivation'],
                en: ['Injury management','Physical rehabilitation','Maintaining motivation'],
                ru: ['Управление травмой','Физическая реабилитация','Сохранение мотивации'],
                de: ['Verletzungsmanagement','Körperliche Rehabilitation','Motivation aufrechterhalten'],
            },
            acLabel: { fr:'Défis surmontés :', en:'Challenges overcome:', ru:'Преодоленные вызовы:', de:'Überwundene Herausforderungen:' },
        },
        {
            id: 'universite', icon: '🎓', color: '#8B5CF6',
            year:  { fr:'2021-2024 — Université', en:'2021-2024 — University', ru:'2021-2024 — Университет', de:'2021-2024 — Universität' },
            title: { fr:'Football Universitaire', en:'University Football', ru:'Университетский футбол', de:'Universitätsfußball' },
            desc:  { fr:'Retour progressif au football. Participation active aux compétitions universitaires en 2ème année avec les interclasses et la coupe du département informatique. Ce vécu a directement inspiré l\'application Football UY1.', en:'Gradual return to football. Active participation in university competitions in 2nd year with inter-classes and the computer science department cup. This experience directly inspired the Football UY1 app.', ru:'Постепенное возвращение в футбол. Участие в межклассовых соревнованиях и Кубке информатики. Этот опыт вдохновил на создание Football UY1.', de:'Schrittweise Rückkehr zum Fußball. Teilnahme an Interklassen und Informatikpokal. Diese Erfahrung inspirierte Football UY1.' },
            items: {
                fr: ['Interclasses — Université de Yaoundé 1','Coupe du département informatique','Championnats au village (continuation)','Matchs amicaux réguliers'],
                en: ['Inter-classes — University of Yaoundé 1','Computer science department cup','Village championships (continuation)','Regular friendly matches'],
                ru: ['Межклассовые — Университет Яунде 1','Кубок информатики','Чемпионаты в деревне','Товарищеские матчи'],
                de: ['Interklassen — Universität Yaoundé 1','Informatikfachbereichspokal','Dorfmeisterschaften','Freundschaftsspiele'],
            },
            acLabel: { fr:'Compétitions universitaires :', en:'University competitions:', ru:'Университетские соревнования:', de:'Universitätswettbewerbe:' },
            imgs: [
                { src:'../assets/images/projects/football-uy1/foot6.png', lbl:{ fr:'Interclasses UY1', en:'Inter-classes UY1', ru:'Межклассовые УЯ1', de:'Interklassen UY1' } },
                { src:'../assets/images/projects/football-uy1/foot7.png', lbl:{ fr:'Coupe Informatique', en:'CS Cup', ru:'Кубок информатики', de:'Informatik-Pokal' } },
            ],
        },
        {
            id: 'actuel', icon: '⭐', color: '#F59E0B',
            year:  { fr:'2024 — Présent', en:'2024 — Present', ru:'2024 — Сейчас', de:'2024 — Gegenwart' },
            title: { fr:'Joueur Confirmé', en:'Confirmed Player', ru:'Опытный игрок', de:'Erfahrener Spieler' },
            desc:  { fr:'Évolution au poste de milieu de terrain récupérateur droit (N°11). Rôle clé dans l\'équipe avec des responsabilités tactiques importantes.', en:'Evolution to the position of right defensive midfielder (N°11). Key role in the team with important tactical responsibilities.', ru:'Эволюция на позиции правого опорного полузащитника (№11). Ключевая роль в команде с тактическими обязанностями.', de:'Entwicklung zur Position des rechten defensiven Mittelfeldspielers (Nr. 11). Schlüsselrolle im Team.' },
            items: {
                fr: ['Milieu récupérateur droit — N°11','Vision du jeu développée','Leadership sur le terrain','Polyvalence tactique'],
                en: ['Right defensive midfielder — N°11','Developed game vision','Leadership on the field','Tactical versatility'],
                ru: ['Правый опорный — №11','Развитое видение игры','Лидерство на поле','Тактическая универсальность'],
                de: ['Rechter Defensiver — Nr. 11','Entwickeltes Spielverständnis','Führung auf dem Platz','Taktische Vielseitigkeit'],
            },
            acLabel: { fr:'Spécialisations actuelles :', en:'Current specializations:', ru:'Текущие специализации:', de:'Aktuelle Spezialisierungen:' },
        },
    ];

    /* Services entrepreneuriat */
    const SERVICES = [
        { icon:'🎨', color:'#EC4899',
          title: { fr:'Design & Sérigraphie', en:'Design & Screen Printing', ru:'Дизайн и Шелкография', de:'Design & Siebdruck' },
          desc:  { fr:'Création de designs personnalisés pour maillots, logos d\'équipes et supports visuels. Services de sérigraphie pour personnaliser les équipements sportifs.', en:'Custom designs for jerseys, team logos and visuals. Screen printing to customize sports equipment.', ru:'Дизайн для футболок, логотипов команд. Шелкография для персонализации спортивной экипировки.', de:'Individuelle Designs für Trikots, Teamlogos. Siebdruck zur Personalisierung von Sportausrüstung.' } },
        { icon:'👕', color:'#3B82F6',
          title: { fr:'Personnalisation Maillots', en:'Jersey Customization', ru:'Персонализация футболок', de:'Trikot-Personalisierung' },
          desc:  { fr:'Personnalisation complète de maillots d\'équipe : noms, numéros, logos. Service adapté aux équipes amateurs et semi-professionnelles.', en:'Full team jersey customization: names, numbers, logos. For amateur and semi-professional teams.', ru:'Полная персонализация командных футболок: имена, номера, логотипы. Для любительских команд.', de:'Vollständige Personalisierung: Namen, Nummern, Logos. Für Amateur- und Halbprofiteams.' } },
        { icon:'⚽', color:'#10B981',
          title: { fr:'Équipements Sportifs', en:'Sports Equipment', ru:'Спортивное оборудование', de:'Sportausrüstung' },
          desc:  { fr:'Vente d\'équipements de football sous forme de commission. Conseils personnalisés pour le choix du matériel adapté.', en:'Football equipment sales on commission. Personalized advice for choosing suitable equipment.', ru:'Продажа футбольного оборудования на комиссии. Консультации по выбору снаряжения.', de:'Fußballausrüstung auf Kommission. Beratung bei der Auswahl der richtigen Ausrüstung.' } },
        { icon:'📱', color:'#8B5CF6',
          title: { fr:'Animation & Communication', en:'Animation & Communication', ru:'Анимация и Коммуникация', de:'Animation & Kommunikation' },
          desc:  { fr:'Création d\'affiches de matchs avec Canva, animation d\'événements sportifs et gestion de la communication digitale. Captation vidéo des matchs.', en:'Match poster creation with Canva, sports event animation, digital communication. Match video capture.', ru:'Создание афиш матчей, анимация спортивных мероприятий, цифровые коммуникации, видеозапись матчей.', de:'Spielplakate mit Canva, Sportevents, digitale Kommunikation, Videoaufnahmen.' } },
    ];

    /* App Football UY1 features */
    const APP_FEATURES = [
        { icon:'fas fa-calendar',
          title: { fr:'Gestion des Matchs', en:'Match Management', ru:'Управление матчами', de:'Spielverwaltung' },
          desc:  { fr:'Planification et organisation des calendriers de compétition.', en:'Planning and organizing competition schedules.', ru:'Планирование соревновательных календарей.', de:'Planung und Organisation von Wettbewerbsplänen.' } },
        { icon:'fas fa-users',
          title: { fr:'Équipes & Joueurs', en:'Teams & Players', ru:'Команды и Игроки', de:'Teams & Spieler' },
          desc:  { fr:'Base de données complète des équipes et joueurs participants.', en:'Complete database of participating teams and players.', ru:'Полная база данных команд и игроков.', de:'Umfassende Datenbank der Teams und Spieler.' } },
        { icon:'fas fa-chart-bar',
          title: { fr:'Statistiques', en:'Statistics', ru:'Статистика', de:'Statistiken' },
          desc:  { fr:'Suivi des performances et génération de rapports détaillés.', en:'Performance tracking and detailed report generation.', ru:'Отслеживание результатов и генерация отчётов.', de:'Leistungsverfolgung und Berichterstellung.' } },
        { icon:'fas fa-mobile-alt',
          title: { fr:'Interface Adaptative', en:'Adaptive Interface', ru:'Адаптивный интерфейс', de:'Adaptives Interface' },
          desc:  { fr:'Application responsive adaptée aux besoins de chaque établissement.', en:'Responsive app adapted to each institution\'s needs.', ru:'Адаптивное приложение для каждого учебного заведения.', de:'Responsive App für jede Einrichtung.' } },
        { icon:'fas fa-trophy',
          title: { fr:'Grandes Compétitions', en:'Large Competitions', ru:'Крупные соревнования', de:'Große Wettbewerbe' },
          desc:  { fr:'Gestion de tournois inter-lycées et compétitions d\'envergure.', en:'Managing inter-school tournaments and large-scale competitions.', ru:'Управление межшкольными турнирами.', de:'Verwaltung von Schulturnieren.' } },
        { icon:'fas fa-cogs',
          title: { fr:'Personnalisation', en:'Customization', ru:'Персонализация', de:'Personalisierung' },
          desc:  { fr:'Adaptation complète selon les règles de chaque compétition.', en:'Full adaptation to each competition\'s rules.', ru:'Полная адаптация под правила каждого соревнования.', de:'Vollständige Anpassung an die Wettbewerbsregeln.' } },
    ];

    /* App screenshots */
    const APP_SHOTS = [
        { src:'../assets/images/projects/football-uy1/Capture d\'écran du 2026-05-11 22-41-42.png',
          title:{ fr:'Dashboard Principal', en:'Main Dashboard', ru:'Главная панель', de:'Haupt-Dashboard' },
          desc: { fr:'Vue d\'ensemble des compétitions en cours', en:'Overview of ongoing competitions', ru:'Обзор соревнований', de:'Übersicht der Wettbewerbe' } },
        { src:'../assets/images/projects/football-uy1/Capture d\'écran du 2026-05-11 22-42-36.png',
          title:{ fr:'Calendrier des Matchs', en:'Match Schedule', ru:'Календарь матчей', de:'Spielplan' },
          desc: { fr:'Planification et suivi des rencontres', en:'Planning and tracking matches', ru:'Планирование матчей', de:'Planung und Verfolgung' } },
        { src:'../assets/images/projects/mmpb-tv/mmpb-tv.png',
          title:{ fr:'Résultats & Classements', en:'Results & Rankings', ru:'Результаты и рейтинги', de:'Ergebnisse & Ranglisten' },
          desc: { fr:'Saisie des scores et classements automatiques', en:'Score entry and auto rankings', ru:'Ввод счётов и авторейтинги', de:'Ergebnisse und automatische Ranglisten' } },
    ];

    /* Impact social */
    const IMPACTS = [
        { icon:'fas fa-handshake', color:'#10B981',
          title:{ fr:'Intégration Sociale', en:'Social Integration', ru:'Социальная интеграция', de:'Soziale Integration' },
          desc: { fr:'Le football me permet d\'intégrer facilement de nouveaux groupes et de créer des liens sociaux durables.', en:'Football allows me to easily integrate into new groups and create lasting social bonds.', ru:'Футбол позволяет легко интегрироваться и создавать социальные связи.', de:'Fußball ermöglicht einfache Integration und dauerhafte soziale Bindungen.' } },
        { icon:'fas fa-heart', color:'#EF4444',
          title:{ fr:'Amitié & Réseau', en:'Friendship & Network', ru:'Дружба и Сеть', de:'Freundschaft & Netzwerk' },
          desc: { fr:'La plupart de mes amis proches ont été rencontrés grâce au football, créant un réseau social solide.', en:'Most of my close friends were met through football, creating a strong social network.', ru:'Большинство близких друзей встречено через футбол — прочная социальная сеть.', de:'Die meisten engen Freunde durch Fußball kennengelernt.' } },
        { icon:'fas fa-users-cog', color:'#3B82F6',
          title:{ fr:'Travail d\'Équipe', en:'Teamwork', ru:'Командная работа', de:'Teamarbeit' },
          desc: { fr:'Développement de compétences en leadership et collaboration à travers l\'expérience collective du sport.', en:'Developing leadership and collaboration skills through collective sport experience.', ru:'Навыки лидерства и сотрудничества через коллективный спортивный опыт.', de:'Führungsqualitäten durch kollektive Sporterfahrung.' } },
        { icon:'fas fa-trophy', color:'#F59E0B',
          title:{ fr:'Esprit de Compétition', en:'Competitive Spirit', ru:'Соревновательный дух', de:'Wettkampfgeist' },
          desc: { fr:'Cultivation de la persévérance et de l\'excellence à travers les défis sportifs.', en:'Cultivating perseverance and excellence through sports challenges.', ru:'Настойчивость и совершенство через спортивные вызовы.', de:'Ausdauer und Exzellenz durch sportliche Herausforderungen.' } },
    ];

    /* Autres sports */
    const AUTRES = [
        { icon:'🏃', title:{ fr:'Sprint', en:'Sprint', ru:'Спринт', de:'Sprint' },
          desc:{ fr:'La vitesse comme arme sur le terrain. Le sprint développe l\'explosivité et la réactivité, qualités essentielles pour un milieu récupérateur.', en:'Speed as a weapon on the field. Sprint develops explosiveness and reactivity, essential qualities for a defensive midfielder.', ru:'Скорость как оружие на поле. Спринт развивает взрывной бег и реактивность.', de:'Geschwindigkeit als Waffe. Sprint entwickelt Explosivität und Reaktivität.' } },
        { icon:'🚴', title:{ fr:'Cyclisme', en:'Cycling', ru:'Велоспорт', de:'Radfahren' },
          desc:{ fr:'Se déplacer à vélo — une façon active et écologique de bouger en ville, tout en maintenant une bonne endurance cardiovasculaire.', en:'Getting around by bike — an active, eco-friendly way to move while maintaining good cardiovascular endurance.', ru:'Передвижение на велосипеде — активный способ поддерживать кардиовыносливость.', de:'Mit dem Fahrrad — aktiv und umweltfreundlich, mit guter Ausdauer.' } },
        { icon:'🧘', title:{ fr:'Récupération active', en:'Active recovery', ru:'Активное восстановление', de:'Aktive Erholung' },
          desc:{ fr:'Étirements, méditation et marche active pour récupérer entre les sessions d\'entraînement et maintenir l\'équilibre corps-esprit.', en:'Stretching, meditation and active walking to recover between training sessions and maintain body-mind balance.', ru:'Растяжка, медитация и ходьба для восстановления между тренировками.', de:'Dehnen, Meditation und Wandern zur Erholung zwischen den Einheiten.' } },
    ];

    /* ════════════════════════════════════════════════════════
       BUILD HTML
    ════════════════════════════════════════════════════════ */
    main.innerHTML = `

    <!-- ══ HERO ══════════════════════════════════════════ -->
    <div class="sport-hero-wrap">

        <!-- Grille d'images hero — pattern de l'ancien portfolio -->
        <div class="sport-hero-grid">
            ${HERO_IMGS.map((img, i) => `
            <div class="sport-hero-img stagger-${i+1}">
                <img src="${img.src}" alt="${t(img.caption)}"
                     loading="${i < 2 ? 'eager' : 'lazy'}"
                     onerror="this.closest('.sport-hero-img').classList.add('img-error')">
                <div class="sport-hero-img-caption">
                    <i class="${img.icon}"></i>
                    <span>${t(img.caption)}</span>
                </div>
            </div>`).join('')}
        </div>

        <!-- Texte hero par-dessus fond vert -->
        <div class="sport-hero-text">
            <h1>
                <span class="ball-bounce">⚽</span>
                <span data-i18n="sport.hero.title">
                    ${t({ fr:'Ma Passion Football', en:'My Football Passion', ru:'Моя страсть к футболу', de:'Meine Fußballleidenschaft' })}
                </span>
            </h1>
            <p data-i18n="sport.hero.sub">
                ${t({ fr:'8 années d\'expérience • Milieu récupérateur droit • Entrepreneur sportif', en:'8 years of experience • Right defensive midfielder • Sports entrepreneur', ru:'8 лет опыта • Правый опорный полузащитник • Спортсмен-предприниматель', de:'8 Jahre Erfahrung • Rechter defensiver Mittelfeldspieler • Sportunternehmer' })}
            </p>
            <div class="sport-hero-badge" data-i18n="sport.hero.badge">
                <i class="fas fa-tshirt"></i>
                ${t({ fr:'Milieu de terrain récupérateur droit — N°11', en:'Right defensive midfielder — N°11', ru:'Правый опорный полузащитник — №11', de:'Rechter defensiver Mittelfeldspieler — Nr. 11' })}
            </div>
            <!-- Stat counters -->
            <div class="sport-hero-stats">
                ${STATS.map(s => `
                <div class="shs">
                    <span class="shs-icon">${s.icon}</span>
                    <span class="shs-val" data-target="${s.value}" data-suffix="${s.suffix}" style="color:${s.color}">0${s.suffix}</span>
                    <span class="shs-lbl">${t(s.label)}</span>
                </div>`).join('')}
            </div>
        </div>
    </div>

    <div class="about-body">

        <!-- ══ IMPACT SOCIAL — blocs alternés ══════════════ -->
        <div class="about-section-header fade-in-up">
            <span class="section-tag">
                ${t({ fr:'IMPACT', en:'IMPACT', ru:'ВЛИЯНИЕ', de:'WIRKUNG' })}
            </span>
            <h2>${t({ fr:'Impact Social du Football', en:'Social Impact of Football', ru:'Социальное влияние футбола', de:'Soziale Auswirkungen des Fußballs' })}</h2>
        </div>

        <div class="sport-blocks">
            ${IMPACTS.map((imp, i) => `
            <div class="sport-block ${i % 2 === 0 ? 'block-ltr' : 'block-rtl'} fade-in-up stagger-${(i%3)+1}">
                <div class="sport-block-icon-side" style="background:${imp.color}22; border-color:${imp.color}44;">
                    <i class="${imp.icon}" style="color:${imp.color}; font-size:3rem;"></i>
                </div>
                <div class="sport-block-content">
                    <h3 style="color:${imp.color};">${t(imp.title)}</h3>
                    <p>${t(imp.desc)}</p>
                </div>
            </div>`).join('')}
        </div>

        <!-- ══ TIMELINE ══════════════════════════════════ -->
        <div class="about-section-header fade-in-up" style="margin-top:3.5rem;">
            <span class="section-tag">
                ${t({ fr:'PARCOURS', en:'JOURNEY', ru:'ПУТЬ', de:'WEG' })}
            </span>
            <h2>${t({ fr:'Mon Parcours Footballistique', en:'My Football Journey', ru:'Мой футбольный путь', de:'Mein Fußballweg' })}</h2>
            <p class="section-sub">
                ${t({ fr:'De mes premiers pas sur le terrain aux compétitions universitaires', en:'From my first steps on the field to university competitions', ru:'От первых шагов до университетских соревнований', de:'Von den ersten Schritten bis zu Universitätswettbewerben' })}
            </p>
        </div>

        <div class="about-timeline">
            ${TIMELINE.map((item, i) => `
            <div class="at-item stagger-${(i%4)+1}" id="tl-${item.id}">
                <div class="at-dot" style="border-color:${item.color}; box-shadow:0 0 0 4px ${item.color}22">
                    ${item.icon}
                </div>
                <div class="at-card">
                    <div class="at-year" style="color:${item.color}">${t(item.year)}</div>
                    <div class="at-title">${t(item.title)}</div>
                    <div class="at-body">${t(item.desc)}</div>
                    <div class="at-list-label">${t(item.acLabel)}</div>
                    <ul class="at-list">
                        ${(item.items[L] || item.items.fr).map(it => `<li><span style="color:${item.color}">⚽</span> ${it}</li>`).join('')}
                    </ul>
                    ${item.imgs ? `
                    <div class="at-gallery">
                        ${item.imgs.map(img => `
                        <div class="at-gallery-item">
                            <img src="${img.src}" alt="${t(img.lbl)}"
                                 loading="lazy"
                                 onerror="this.closest('.at-gallery-item').style.display='none'">
                            <span>${t(img.lbl)}</span>
                        </div>`).join('')}
                    </div>` : ''}
                </div>
            </div>`).join('')}
        </div>

        <!-- ══ ENTREPRENEURIAT — blocs alternés ════════════ -->
        <div class="about-section-header fade-in-up" style="margin-top:3.5rem;">
            <span class="section-tag">
                ${t({ fr:'ENTREPRENEURIAT', en:'ENTREPRENEURSHIP', ru:'БИЗНЕС', de:'UNTERNEHMERTUM' })}
            </span>
            <h2>${t({ fr:'Football & Entrepreneuriat', en:'Football & Entrepreneurship', ru:'Футбол и предпринимательство', de:'Fußball & Unternehmertum' })}</h2>
            <p class="section-sub">
                ${t({ fr:'Transformer ma passion en opportunités d\'affaires', en:'Turning my passion into business opportunities', ru:'Превращение страсти в бизнес-возможности', de:'Meine Leidenschaft in Geschäftschancen verwandeln' })}
            </p>
        </div>

        <div class="sport-blocks">
            ${SERVICES.map((srv, i) => `
            <div class="sport-block ${i % 2 === 0 ? 'block-ltr' : 'block-rtl'} fade-in-up stagger-${(i%3)+1}">
                <div class="sport-block-icon-side" style="background:${srv.color}1a; border-color:${srv.color}33;">
                    <span style="font-size:3.5rem; line-height:1;">${srv.icon}</span>
                </div>
                <div class="sport-block-content">
                    <h3 style="color:${srv.color}">${t(srv.title)}</h3>
                    <p>${t(srv.desc)}</p>
                </div>
            </div>`).join('')}
        </div>

        <div class="sport-flexible-note fade-in-up">
            <i class="fas fa-info-circle"></i>
            <div>
                <strong>${t({ fr:'Approche Flexible', en:'Flexible Approach', ru:'Гибкий подход', de:'Flexibler Ansatz' })}</strong>
                <p>${t({ fr:'Bien que je n\'aie pas encore de formation certifiée, je propose mes services avec flexibilité et adaptation aux besoins spécifiques de chaque client. Mon expérience pratique et ma passion compensent les formations formelles.', en:'Although I don\'t yet have certified training, I offer my services with flexibility and adaptation to each client\'s specific needs. My practical experience and passion compensate for formal training.', ru:'Хотя у меня нет сертифицированного обучения, я предлагаю услуги с гибкостью. Практический опыт и страсть компенсируют формальное обучение.', de:'Obwohl ich noch keine zertifizierte Ausbildung habe, biete ich flexible Dienste an. Praktische Erfahrung und Leidenschaft gleichen formale Ausbildung aus.' })}</p>
            </div>
        </div>

        <!-- ══ APP FOOTBALL UY1 ══════════════════════════ -->
        <div class="sport-app-section fade-in-up">
            <div class="sport-app-header">
                <div class="sport-app-icon">📱</div>
                <h2>${t({ fr:'Application de Gestion de Compétitions Football', en:'Football Competition Management Application', ru:'Приложение для управления соревнованиями', de:'Fußballwettbewerbs-Management-App' })}</h2>
                <p>${t({ fr:'J\'ai développé une application web permettant d\'administrer des compétitions de football dans les lycées et collèges. Cette solution s\'adapte aux besoins spécifiques de chaque établissement et peut gérer de grandes compétitions.', en:'I developed a web application to manage football competitions in high schools and colleges. This solution adapts to each institution\'s needs and can handle large competitions.', ru:'Разработал веб-приложение для управления футбольными соревнованиями в школах и колледжах.', de:'Ich entwickelte eine Webanwendung zur Verwaltung von Fußballwettbewerben in Schulen.' })}</p>
            </div>

            <!-- Screenshots -->
            <div class="sport-app-shots">
                ${APP_SHOTS.map(s => `
                <div class="sport-app-shot">
                    <img src="${s.src}" alt="${t(s.title)}" loading="lazy"
                         onerror="this.closest('.sport-app-shot').classList.add('shot-error')">
                    <div class="sport-app-shot-caption">
                        <strong>${t(s.title)}</strong>
                        <span>${t(s.desc)}</span>
                    </div>
                </div>`).join('')}
            </div>

            <!-- Features grid -->
            <div class="sport-app-features">
                ${APP_FEATURES.map(f => `
                <div class="sport-app-feature">
                    <i class="${f.icon}" style="color:#10B981"></i>
                    <div>
                        <strong>${t(f.title)}</strong>
                        <p>${t(f.desc)}</p>
                    </div>
                </div>`).join('')}
            </div>

            <div class="sport-app-note">
                <i class="fas fa-rocket"></i>
                <div>
                    <strong>${t({ fr:'Innovation & Flexibilité', en:'Innovation & Flexibility', ru:'Инновации и гибкость', de:'Innovation & Flexibilität' })}</strong>
                    <p>${t({ fr:'L\'application est entièrement personnalisable selon les besoins spécifiques de chaque établissement. Interface intuitive, fonctionnalités modulaires et capacité à s\'adapter aux différents formats de compétition.', en:'The app is fully customizable to each institution\'s needs. Intuitive interface, modular features and ability to adapt to different competition formats.', ru:'Приложение полностью настраивается под нужды каждого учебного заведения. Интуитивный интерфейс и модульные функции.', de:'Die App ist vollständig anpassbar. Intuitive Benutzeroberfläche und modulare Funktionen.' })}</p>
                </div>
            </div>
        </div>

        <!-- ══ AUTRES SPORTS ═════════════════════════════ -->
        <div class="about-section-header fade-in-up" style="margin-top:3.5rem;">
            <span class="section-tag">
                ${t({ fr:'AUTRES', en:'OTHER', ru:'ДРУГОЕ', de:'WEITERE' })}
            </span>
            <h2>${t({ fr:'Autres Activités Sportives', en:'Other Sporting Activities', ru:'Другие спортивные занятия', de:'Weitere sportliche Aktivitäten' })}</h2>
        </div>

        <div class="loisirs-grid">
            ${AUTRES.map((s, i) => `
            <div class="loisir-card stagger-${i+1}">
                <div class="loisir-icon">${s.icon}</div>
                <h3>${t(s.title)}</h3>
                <p>${t(s.desc)}</p>
            </div>`).join('')}
        </div>

        <!-- ══ CONTACT CTA ═══════════════════════════════ -->
        <div class="sport-cta fade-in-up">
            <h3>${t({ fr:'Collaborons Ensemble', en:'Let\'s Collaborate', ru:'Давайте сотрудничать', de:'Zusammenarbeiten' })}</h3>
            <p>${t({ fr:'Intéressé par mes services sportifs ou souhaitez organiser une compétition ? Contactez-moi pour discuter de votre projet.', en:'Interested in my sports services or want to organize a competition? Contact me to discuss your project.', ru:'Интересует сотрудничество или организация соревнования? Свяжитесь со мной.', de:'Interesse an meinen Sportdiensten oder einem Turnier? Kontaktieren Sie mich.' })}</p>
            <div class="sport-cta-btns">
                <a href="https://wa.me/237673485193" class="cta-btn cta-whatsapp" target="_blank" rel="noopener">
                    <i class="fab fa-whatsapp"></i> WhatsApp
                </a>
                <a href="mailto:contact@services-ztf.com" class="cta-btn cta-email">
                    <i class="fas fa-envelope"></i> Email
                </a>
                <a href="../contact.html" class="cta-btn cta-form">
                    <i class="fas fa-paper-plane"></i>
                    ${t({ fr:'Formulaire', en:'Form', ru:'Форма', de:'Formular' })}
                </a>
            </div>
        </div>

    </div><!-- /about-body -->

    <!-- ══ LIGHTBOX ═══════════════════════════════════════ -->
    <div class="sport-lightbox" id="sportLightbox">
        <button class="slb-close" id="slbClose"><i class="fas fa-times"></i></button>
        <button class="slb-prev"  id="slbPrev"><i class="fas fa-chevron-left"></i></button>
        <button class="slb-next"  id="slbNext"><i class="fas fa-chevron-right"></i></button>
        <div class="slb-inner">
            <img src="" alt="" id="slbImg">
            <p id="slbCap"></p>
        </div>
    </div>`;

    /* ════════════════════════════════════════════════════════
       INTERSECTION OBSERVER
    ════════════════════════════════════════════════════════ */
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    main.querySelectorAll('.fade-in-up, .at-item, .loisir-card').forEach(el => obs.observe(el));

    /* ════════════════════════════════════════════════════════
       STAT COUNTERS
    ════════════════════════════════════════════════════════ */
    const heroObs = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        heroObs.disconnect();
        main.querySelectorAll('.shs-val[data-target]').forEach(el => {
            const target = +el.dataset.target;
            const suffix = el.dataset.suffix || '';
            let cur = 0;
            const step = Math.ceil(target / 40);
            const t = setInterval(() => {
                cur = Math.min(cur + step, target);
                el.textContent = cur + suffix;
                if (cur >= target) clearInterval(t);
            }, 28);
        });
    }, { threshold: 0.4 });
    const statsEl = main.querySelector('.sport-hero-stats');
    if (statsEl) heroObs.observe(statsEl);

    /* ════════════════════════════════════════════════════════
       LIGHTBOX — toutes les images cliquables
    ════════════════════════════════════════════════════════ */
    const lb    = document.getElementById('sportLightbox');
    const lbImg = document.getElementById('slbImg');
    const lbCap = document.getElementById('slbCap');
    const lbCl  = document.getElementById('slbClose');
    const lbPv  = document.getElementById('slbPrev');
    const lbNx  = document.getElementById('slbNext');

    let imgs = [], lbIdx = 0;

    const openLb = (i) => {
        lbIdx = ((i % imgs.length) + imgs.length) % imgs.length;
        lbImg.src = imgs[lbIdx].src;
        lbCap.textContent = imgs[lbIdx].alt;
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
    };
    const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };

    lbCl?.addEventListener('click', closeLb);
    lbPv?.addEventListener('click', () => openLb(lbIdx - 1));
    lbNx?.addEventListener('click', () => openLb(lbIdx + 1));
    lb?.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', e => {
        if (!lb?.classList.contains('open')) return;
        if (e.key === 'Escape') closeLb();
        if (e.key === 'ArrowLeft') openLb(lbIdx - 1);
        if (e.key === 'ArrowRight') openLb(lbIdx + 1);
    });

    setTimeout(() => {
        imgs = [...main.querySelectorAll('img')].filter(img => img.complete && img.naturalWidth > 0 && img.style.display !== 'none');
        main.querySelectorAll('img').forEach(img => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => {
                const i = imgs.findIndex(x => x === img);
                if (i !== -1) openLb(i);
            });
        });
    }, 1200);

    /* ════════════════════════════════════════════════════════
       TRADUCTIONS
    ════════════════════════════════════════════════════════ */
    document.addEventListener('languageChanged', e => {
        const nl = e.detail.language;
        const tl = obj => obj[nl] || obj.fr;

        /* Hero */
        const setT = (sel, obj) => { const el = main.querySelector(sel); if (el) el.textContent = tl(obj); };
        setT('[data-i18n="sport.hero.title"]', { fr:'Ma Passion Football', en:'My Football Passion', ru:'Моя страсть к футболу', de:'Meine Fußballleidenschaft' });
        setT('[data-i18n="sport.hero.sub"]',   { fr:'8 années d\'expérience • Milieu récupérateur droit • Entrepreneur sportif', en:'8 years of experience • Right defensive midfielder • Sports entrepreneur', ru:'8 лет опыта • Правый опорный полузащитник', de:'8 Jahre Erfahrung • Rechter defensiver Mittelfeldspieler' });
        setT('[data-i18n="sport.hero.badge"]', { fr:'Milieu de terrain récupérateur droit — N°11', en:'Right defensive midfielder — N°11', ru:'Правый опорный — №11', de:'Rechter Defensiver — Nr. 11' });

        /* Stats labels */
        main.querySelectorAll('.shs-lbl').forEach((el, i) => { if (STATS[i]) el.textContent = tl(STATS[i].label); });

        /* Hero img captions */
        main.querySelectorAll('.sport-hero-img-caption span').forEach((el, i) => { if (HERO_IMGS[i]) el.textContent = tl(HERO_IMGS[i].caption); });

        /* Timeline */
        TIMELINE.forEach(item => {
            const el = main.querySelector(`#tl-${item.id}`);
            if (!el) return;
            const yr = el.querySelector('.at-year'), tt = el.querySelector('.at-title'), bd = el.querySelector('.at-body'), ll = el.querySelector('.at-list-label');
            if (yr) yr.textContent = tl(item.year);
            if (tt) tt.textContent = tl(item.title);
            if (bd) bd.textContent = tl(item.desc);
            if (ll) ll.textContent = tl(item.acLabel);
            const ul = el.querySelector('.at-list');
            if (ul) {
                const its = item.items[nl] || item.items.fr;
                ul.innerHTML = its.map(it => `<li><span style="color:${item.color}">⚽</span> ${it}</li>`).join('');
            }
        });

        /* Blocs impact */
        main.querySelectorAll('.sport-blocks .sport-block').forEach((blk, i) => {
            const src = [...IMPACTS, ...SERVICES][i];
            if (!src) return;
            const h3 = blk.querySelector('h3'), p = blk.querySelector('p');
            if (h3) h3.textContent = tl(src.title);
            if (p)  p.textContent  = tl(src.desc);
        });

        /* Section headers */
        const secHdrs = main.querySelectorAll('.about-section-header');
        const hdData = [
            { tag:{ fr:'IMPACT',en:'IMPACT',ru:'ВЛИЯНИЕ',de:'WIRKUNG' }, title:{ fr:'Impact Social du Football',en:'Social Impact of Football',ru:'Социальное влияние',de:'Soziale Auswirkungen' } },
            { tag:{ fr:'PARCOURS',en:'JOURNEY',ru:'ПУТЬ',de:'WEG' }, title:{ fr:'Mon Parcours Footballistique',en:'My Football Journey',ru:'Мой футбольный путь',de:'Mein Fußballweg' } },
            { tag:{ fr:'ENTREPRENEURIAT',en:'ENTREPRENEURSHIP',ru:'БИЗНЕС',de:'UNTERNEHMERTUM' }, title:{ fr:'Football & Entrepreneuriat',en:'Football & Entrepreneurship',ru:'Футбол и бизнес',de:'Fußball & Unternehmertum' } },
            { tag:{ fr:'AUTRES',en:'OTHER',ru:'ДРУГОЕ',de:'WEITERE' }, title:{ fr:'Autres Activités Sportives',en:'Other Sporting Activities',ru:'Другие занятия',de:'Weitere Aktivitäten' } },
        ];
        secHdrs.forEach((hdr, i) => {
            const d = hdData[i]; if (!d) return;
            const tg = hdr.querySelector('.section-tag'), h2 = hdr.querySelector('h2');
            if (tg) tg.textContent = tl(d.tag);
            if (h2) h2.textContent = tl(d.title);
        });

        /* Autres sports */
        main.querySelectorAll('.loisirs-grid .loisir-card').forEach((card, i) => {
            const s = AUTRES[i]; if (!s) return;
            const h3 = card.querySelector('h3'), p = card.querySelector('p');
            if (h3) h3.textContent = tl(s.title);
            if (p)  p.textContent  = tl(s.desc);
        });
    });
});
