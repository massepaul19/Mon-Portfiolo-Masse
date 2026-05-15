/* ============================================================
   js/pages/about/loisirs.js — v5
   Page "Mes Loisirs & Activités"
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
        { value: 8,  suffix: '+', icon: '🎯', color: '#667eea',
          label: { fr:'Centres d\'intérêt', en:'Areas of interest', ru:'Сферы интересов', de:'Interessengebiete' } },
        { value: 8,  suffix: '+', icon: '⚽', color: '#10B981',
          label: { fr:'Ans de football', en:'Years of football', ru:'Лет футбола', de:'Jahre Fußball' } },
        { value: 6,  suffix: '',  icon: '💭', color: '#F59E0B',
          label: { fr:'Réflexions de vie', en:'Life reflections', ru:'Жизненных размышлений', de:'Lebensreflexionen' } },
        { value: 15, suffix: '+', icon: '🚀', color: '#4ECDC4',
          label: { fr:'Projets réalisés', en:'Projects built', ru:'Реализованных проектов', de:'Realisierte Projekte' } },
    ];

    const LOISIRS_BLOCKS = [
        {
            id: 'foi', icon: '✝️', color: '#F59E0B', bgColor: '#F59E0B1a',
            title:   { fr:'Foi Chrétienne', en:'Christian Faith', ru:'Христианская Вера', de:'Christlicher Glaube' },
            subtitle:{ fr:'Ma Fondation Spirituelle', en:'My Spiritual Foundation', ru:'Мой Духовный Фундамент', de:'Mein spirituelles Fundament' },
            desc1:   { fr:'Ma foi chrétienne est le pilier central de ma vie. Elle guide mes décisions, nourrit mes valeurs et m\'inspire dans tous mes projets.', en:'My Christian faith is the central pillar of my life. It guides my decisions, nurtures my values and inspires me in all my projects.', ru:'Вера — центральный столп. Направляет решения, питает ценности и вдохновляет все проекты.', de:'Mein christlicher Glaube ist die zentrale Säule meines Lebens.' },
            desc2:   { fr:'Cette dimension spirituelle influence ma façon d\'aborder les défis et de concevoir des solutions positives pour la communauté.', en:'This spiritual dimension influences how I approach challenges and design positive solutions for the community.', ru:'Это духовное измерение влияет на подход к вызовам и разработку позитивных решений.', de:'Diese spirituelle Dimension beeinflusst, wie ich Herausforderungen angehe.' },
            verse: {
                text: { fr:'"C\'est dans la tranquillité et le repos que sera votre salut, c\'est dans le calme et la confiance que sera votre force."', en:'"In returning and rest you will be saved; in quietness and trust is your strength."', ru:'"В возвращении и покое спасение ваше; в тишине и уповании сила ваша."', de:'"In der Umkehr und Ruhe werdet ihr gerettet; in der Stille und im Vertrauen liegt eure Kraft."' },
                ref:  { fr:'— Ésaïe 30:15 ✝️', en:'— Isaiah 30:15 ✝️', ru:'— Исаия 30:15 ✝️', de:'— Jesaja 30:15 ✝️' },
            },
            tags: [
                { label: { fr:'Prière quotidienne', en:'Daily prayer', ru:'Ежедневная молитва', de:'Tägliches Gebet' } },
                { label: { fr:'Valeurs chrétiennes', en:'Christian values', ru:'Христианские ценности', de:'Christliche Werte' } },
                { label: { fr:'Communauté', en:'Community', ru:'Сообщество', de:'Gemeinschaft' } },
                { label: { fr:'Guidance spirituelle', en:'Spiritual guidance', ru:'Духовное руководство', de:'Spirituelle Führung' } },
            ],
        },
        {
            id: 'football', icon: '⚽', color: '#10B981', bgColor: '#10B9811a',
            title:   { fr:'Football', en:'Football', ru:'Футбол', de:'Fußball' },
            subtitle:{ fr:'Le Terrain, Mon Terrain d\'Expression', en:'The Field, My Field of Expression', ru:'Поле — моё поле самовыражения', de:'Das Feld, mein Ausdrucksfeld' },
            desc1:   { fr:'Depuis 2016, le football est une école de vie : discipline, esprit d\'équipe et persévérance. Cette passion m\'a poussé à développer Football UY1 pour l\'Université de Yaoundé I.', en:'Since 2016, football has been a school of life: discipline, team spirit and perseverance. This passion pushed me to develop Football UY1 for the University of Yaoundé I.', ru:'С 2016 года футбол — школа жизни. Страсть привела к созданию Football UY1.', de:'Seit 2016 ist Fußball eine Lebensschule. Diese Leidenschaft trieb mich zur Entwicklung von Football UY1.' },
            desc2:   { fr:'Ce sport m\'aide à garder l\'équilibre entre mental et physique, et inspire directement mes projets technologiques comme la gestion de compétitions en temps réel.', en:'This sport helps me balance mind and body, and directly inspires my tech projects like real-time competition management.', ru:'Спорт помогает поддерживать баланс и вдохновляет технологические проекты.', de:'Dieser Sport hilft mir beim Gleichgewicht und inspiriert direkt meine Technologieprojekte.' },
            tags: [
                { label: { fr:'Matchs weekend', en:'Weekend matches', ru:'Матчи на выходных', de:'Wochenendspiele' } },
                { label: { fr:'Compétitions', en:'Competitions', ru:'Соревнования', de:'Wettkämpfe' } },
                { label: { fr:'Football UY1', en:'Football UY1', ru:'Football UY1', de:'Football UY1' } },
                { label: { fr:'Esprit d\'équipe', en:'Team spirit', ru:'Командный дух', de:'Teamgeist' } },
            ],
        },
        {
            id: 'iot', icon: '🔌', color: '#F59E0B', bgColor: '#F59E0B1a',
            title:   { fr:'IoT & Électronique', en:'IoT & Electronics', ru:'IoT и Электроника', de:'IoT & Elektronik' },
            subtitle:{ fr:'L\'Intelligence des Objets Connectés', en:'The Intelligence of Connected Objects', ru:'Интеллект подключённых устройств', de:'Die Intelligenz vernetzter Geräte' },
            desc1:   { fr:'Passionné d\'électronique embarquée : ESP32-CAM, Arduino UNO, FreeRTOS, capteurs. Je construis des systèmes IoT distribués complets, de la conception du circuit jusqu\'au déploiement sur VPS Contabo.', en:'Passionate about embedded electronics: ESP32-CAM, Arduino UNO, FreeRTOS, sensors. I build complete distributed IoT systems, from circuit design to VPS deployment.', ru:'Увлечён встраиваемой электроникой: ESP32-CAM, Arduino UNO, FreeRTOS. Создаю полные IoT-системы — от схем до VPS.', de:'Begeistert von eingebetteter Elektronik: ESP32-CAM, Arduino UNO, FreeRTOS. Ich baue vollständige IoT-Systeme bis zum VPS-Deployment.' },
            desc2:   { fr:'Mon projet Smart Home AI combine reconnaissance faciale MLBPH custom (libmlbph.so C++/ctypes), assistant vocal Paulo en français, configuration WiFi via BLE et architecture multi-maison avec auto-discovery.', en:'My Smart Home AI project combines custom MLBPH facial recognition (libmlbph.so C++/ctypes), French voice assistant Paulo, BLE WiFi config and multi-house architecture with auto-discovery.', ru:'Smart Home AI: распознавание лиц MLBPH, ассистент Paulo, BLE WiFi, архитектура для нескольких домов.', de:'Smart Home AI: MLBPH-Gesichtserkennung, Sprachassistent Paulo, BLE WiFi, Multi-Haus-Architektur.' },
            tags: [
                { label: { fr:'ESP32-CAM / Arduino', en:'ESP32-CAM / Arduino', ru:'ESP32-CAM / Arduino', de:'ESP32-CAM / Arduino' } },
                { label: { fr:'FreeRTOS / MQTT', en:'FreeRTOS / MQTT', ru:'FreeRTOS / MQTT', de:'FreeRTOS / MQTT' } },
                { label: { fr:'Smart Home AI', en:'Smart Home AI', ru:'Smart Home AI', de:'Smart Home AI' } },
                { label: { fr:'Reconnaissance faciale', en:'Facial recognition', ru:'Распознавание лиц', de:'Gesichtserkennung' } },
            ],
        },
        {
            id: 'streaming', icon: '📡', color: '#8B5CF6', bgColor: '#8B5CF61a',
            title:   { fr:'Streaming & WebRTC', en:'Streaming & WebRTC', ru:'Стриминг и WebRTC', de:'Streaming & WebRTC' },
            subtitle:{ fr:'Diffuser Sans Limites, Sans Dépendances', en:'Broadcasting Without Limits or Dependencies', ru:'Трансляции без ограничений и зависимостей', de:'Senden ohne Grenzen und Abhängigkeiten' },
            desc1:   { fr:'Le streaming temps réel est une vraie passion : MMPB TV v3, Radio TV Web N°14 (6 chaînes live, chef d\'une équipe de 15 membres), Share Screen né d\'une panne de vidéoprojecteur, VoIP P2P découvert en cherchant mieux qu\'Asterisk.', en:'Real-time streaming is a real passion: MMPB TV v3, Radio TV Web N°14 (6 live channels, leading 15 people), Share Screen born from a broken projector, VoIP P2P discovered while seeking better than Asterisk.', ru:'Стриминг — настоящая страсть: MMPB TV v3, Radio TV Web №14 (6 каналов, 15 человек), Share Screen, VoIP P2P.', de:'Streaming ist eine echte Leidenschaft: MMPB TV v3, Radio TV Web N°14 (6 Kanäle, 15-köpfiges Team), Share Screen, VoIP P2P.' },
            desc2:   { fr:'Maîtrise complète de la stack : Mediasoup SFU, Socket.IO, MediaRecorder, MediaSource API. Architecture P2P mesh audio, modération, historique d\'appels, export PDF. Propriété totale des contenus, sans YouTube ni Twitch.', en:'Full stack mastery: Mediasoup SFU, Socket.IO, MediaRecorder, MediaSource API. P2P audio mesh, moderation, call history, PDF export. Full content ownership, no YouTube or Twitch dependency.', ru:'Полный стек: Mediasoup SFU, Socket.IO, MediaRecorder, MSE. P2P аудио меш, модерация, экспорт PDF. Без YouTube и Twitch.', de:'Voller Stack: Mediasoup SFU, Socket.IO, MediaRecorder, MSE. P2P-Audio-Mesh, Moderation, PDF-Export. Kein YouTube oder Twitch.' },
            tags: [
                { label: { fr:'WebRTC / Mediasoup', en:'WebRTC / Mediasoup', ru:'WebRTC / Mediasoup', de:'WebRTC / Mediasoup' } },
                { label: { fr:'MMPB TV v3', en:'MMPB TV v3', ru:'MMPB TV v3', de:'MMPB TV v3' } },
                { label: { fr:'Radio TV Web N°14', en:'Radio TV Web N°14', ru:'Radio TV Web №14', de:'Radio TV Web N°14' } },
                { label: { fr:'VoIP P2P', en:'VoIP P2P', ru:'VoIP P2P', de:'VoIP P2P' } },
            ],
        },
        {
            id: 'cacao', icon: '🌱', color: '#92400e', bgColor: '#92400e1a',
            title:   { fr:'Travail dans le Cacao', en:'Cocoa Work', ru:'Работа с какао', de:'Kakao-Arbeit' },
            subtitle:{ fr:'Connexion avec la Terre & les Racines', en:'Connection with the Earth & Roots', ru:'Связь с землёй и корнями', de:'Verbindung zur Erde & Wurzeln' },
            desc1:   { fr:'Je travaille dans une cacaoyère familiale, une activité qui me connecte à mes racines et aux cycles naturels. J\'ai développé deux applications pour les producteurs de cacao africains : un calculateur de prix en temps réel et un système de gestion coopérative.', en:'I work in a family cocoa plantation, connecting me to my roots. I built two apps for African cocoa farmers: a real-time price calculator and a cooperative management system.', ru:'Работа на семейной плантации. Создал два приложения для производителей какао: калькулятор цен и управление кооперативом.', de:'Familien-Kakaoplantage. Zwei Apps für Kakaobauern: Preisrechner und Genossenschaftsverwaltung.' },
            desc2:   { fr:'Cette expérience développe ma patience, mon respect pour le travail manuel et enrichit ma vision du développement durable et de l\'économie locale africaine.', en:'This experience builds patience, respect for manual work and enriches my vision of sustainable development and the African local economy.', ru:'Этот опыт развивает терпение и обогащает видение устойчивого развития.', de:'Diese Erfahrung entwickelt Geduld und bereichert meine Vision nachhaltiger Entwicklung.' },
            tags: [
                { label: { fr:'Agriculture traditionnelle', en:'Traditional agriculture', ru:'Традиционное хозяйство', de:'Traditionelle Landwirtschaft' } },
                { label: { fr:'App Calculateur Cacao', en:'Cocoa Calculator App', ru:'Приложение-калькулятор', de:'Kakao-Rechner-App' } },
                { label: { fr:'Gestion coopérative', en:'Cooperative management', ru:'Управление кооперативом', de:'Genossenschaftsverwaltung' } },
                { label: { fr:'Développement durable', en:'Sustainable dev', ru:'Устойчивое развитие', de:'Nachhaltige Entwicklung' } },
            ],
        },
        {
            id: 'code', icon: '💻', color: '#4ECDC4', bgColor: '#4ECDC41a',
            title:   { fr:'Passion du Code & Design', en:'Code & Design Passion', ru:'Страсть к коду и дизайну', de:'Code- & Design-Leidenschaft' },
            subtitle:{ fr:'Créer, Observer, Reproduire, Innover', en:'Create, Observe, Reproduce, Innovate', ru:'Создавать, наблюдать, воспроизводить, инновировать', de:'Erstellen, Beobachten, Reproduzieren, Innovieren' },
            desc1:   { fr:'Le développement est mon loisir créatif principal : j\'analyse des applications et les reproduis avec innovation. Expert Canva, passionné Figma, je transforme chaque idée en expérience visuelle captivante. Mon loisir préféré se confond avec mon travail.', en:'Development is my main creative hobby: I analyze apps and reproduce them with innovation. Canva expert, Figma enthusiast, I turn every idea into a captivating visual experience. My favourite hobby blurs with my work.', ru:'Разработка — главное хобби. Эксперт Canva, увлечён Figma. Хобби сливается с работой.', de:'Entwicklung ist mein Haupthobby. Canva-Experte, Figma-Fan. Lieblingshobbby verschmilzt mit der Arbeit.' },
            desc2:   { fr:'15+ applications déployées en production sur *.services-ztf.com — chacune issue d\'un besoin réel observé dans mon environnement. Chaque projet est une opportunité d\'apprendre quelque chose de nouveau.', en:'15+ apps deployed in production on *.services-ztf.com — each born from a real need observed in my environment. Every project is an opportunity to learn something new.', ru:'15+ приложений в продакшне на *.services-ztf.com — каждое из реальной потребности.', de:'15+ Apps in Produktion auf *.services-ztf.com — jede aus einem echten Bedarf.' },
            tags: [
                { label: { fr:'Applications web', en:'Web applications', ru:'Веб-приложения', de:'Webanwendungen' } },
                { label: { fr:'Canva / Figma', en:'Canva / Figma', ru:'Canva / Figma', de:'Canva / Figma' } },
                { label: { fr:'15+ apps en prod', en:'15+ apps in prod', ru:'15+ приложений', de:'15+ Apps in Prod' } },
                { label: { fr:'UI/UX Design', en:'UI/UX Design', ru:'UI/UX дизайн', de:'UI/UX Design' } },
            ],
        },
        {
            id: 'learning', icon: '🎓', color: '#667eea', bgColor: '#667eea1a',
            title:   { fr:'Apprentissage Continu', en:'Continuous Learning', ru:'Непрерывное обучение', de:'Kontinuierliches Lernen' },
            subtitle:{ fr:'Aller Là Où Personne Ne Va', en:'Going Where No One Else Goes', ru:'Идти туда, куда никто не идёт', de:'Dahin gehen, wo niemand geht' },
            desc1:   { fr:'Ma soif d\'apprendre est insatiable : WebRTC, Mediasoup, IA, cybersécurité (pfSense, OpenVAS, Lynis), IoT, Strapi, Next.js. Quand tout le monde utilisait Asterisk pour les TP de VoIP, j\'ai découvert WebRTC et tout construit from scratch.', en:'My thirst for learning is insatiable: WebRTC, Mediasoup, AI, cybersecurity (pfSense, OpenVAS, Lynis), IoT, Strapi, Next.js. When everyone used Asterisk for VoIP, I discovered WebRTC and built everything from scratch.', ru:'Жажда знаний неутолима. Когда все использовали Asterisk для VoIP, я открыл WebRTC и построил всё с нуля.', de:'Mein Wissensdurst ist unersättlich. Als alle Asterisk nutzten, entdeckte ich WebRTC und baute alles neu.' },
            desc2:   { fr:'J\'aime connecter différents domaines : l\'électronique physique avec le cloud, le streaming avec la sécurité, l\'IA avec les langues locales. Chaque connexion ouvre de nouveaux horizons.', en:'I love connecting different domains: physical electronics with the cloud, streaming with security, AI with local languages. Each connection opens new horizons.', ru:'Люблю связывать домены: электроника с облаком, стриминг с безопасностью, ИИ с местными языками.', de:'Ich verbinde Domänen: Elektronik mit Cloud, Streaming mit Sicherheit, KI mit lokalen Sprachen.' },
            tags: [
                { label: { fr:'Veille technologique', en:'Tech watch', ru:'Технологический мониторинг', de:'Technologiebeobachtung' } },
                { label: { fr:'Cybersécurité', en:'Cybersecurity', ru:'Кибербезопасность', de:'Cybersicherheit' } },
                { label: { fr:'Auto-formation', en:'Self-training', ru:'Самообучение', de:'Selbststudium' } },
                { label: { fr:'Explorer l\'inconnu', en:'Explore the unknown', ru:'Исследовать неизвестное', de:'Das Unbekannte erforschen' } },
            ],
        },
    ];

    const EQUILIBRE = [
        { icon:'🙏', color:'#F59E0B', title:{fr:'Spiritualité',en:'Spirituality',ru:'Духовность',de:'Spiritualität'}, desc:{fr:'Ma foi guide mes valeurs et m\'inspire à créer des projets utiles.',en:'My faith guides my values and inspires useful projects.',ru:'Вера направляет ценности и вдохновляет полезные проекты.',de:'Glaube leitet meine Werte und inspiriert nützliche Projekte.'} },
        { icon:'⚽', color:'#10B981', title:{fr:'Sport',en:'Sport',ru:'Спорт',de:'Sport'}, desc:{fr:'Le football développe mon esprit d\'équipe, ma discipline et mon leadership.',en:'Football develops my team spirit, discipline and leadership.',ru:'Футбол развивает командный дух, дисциплину и лидерство.',de:'Fußball entwickelt Teamgeist, Disziplin und Führung.'} },
        { icon:'🔌', color:'#F59E0B', title:{fr:'IoT & Hardware',en:'IoT & Hardware',ru:'IoT и железо',de:'IoT & Hardware'}, desc:{fr:'L\'électronique physique complète la programmation et ouvre des domaines fascinants.',en:'Physical electronics complements programming and opens fascinating domains.',ru:'Физическая электроника дополняет программирование.',de:'Physische Elektronik ergänzt das Programmieren.'} },
        { icon:'📡', color:'#8B5CF6', title:{fr:'Streaming',en:'Streaming',ru:'Стриминг',de:'Streaming'}, desc:{fr:'La maîtrise du temps réel ouvre des opportunités uniques sans YouTube ni Twitch.',en:'Real-time mastery opens unique opportunities without YouTube or Twitch.',ru:'Мастерство реального времени открывает уникальные возможности.',de:'Echtzeit-Beherrschung eröffnet einzigartige Möglichkeiten.'} },
        { icon:'🌱', color:'#92400e', title:{fr:'Agriculture',en:'Agriculture',ru:'Сельское хозяйство',de:'Landwirtschaft'}, desc:{fr:'Le travail de la terre m\'enseigne la patience et le respect des cycles naturels.',en:'Working the land teaches patience and respect for natural cycles.',ru:'Работа на земле учит терпению и уважению к природным циклам.',de:'Die Arbeit auf dem Land lehrt Geduld.'} },
        { icon:'💡', color:'#4ECDC4', title:{fr:'Créativité',en:'Creativity',ru:'Творчество',de:'Kreativität'}, desc:{fr:'Le code et le design stimulent ma créativité et mon innovation au quotidien.',en:'Code and design stimulate my daily creativity and innovation.',ru:'Код и дизайн ежедневно стимулируют творчество.',de:'Code und Design stimulieren täglich Kreativität.'} },
    ];

    const PHILOSOPHIE = [
        { icon:'🎯', gradient:'linear-gradient(135deg,#667eea 0%,#764ba2 100%)', title:{fr:'Sur l\'Appréciation',en:'On Appreciation',ru:'Об оценке',de:'Über Wertschätzung'}, text:{fr:'"Quand on comprend que tout ce qu\'on fait ne plaira pas à tous, on libère son potentiel. Il suffira toujours d\'une personne pour apprécier notre travail."',en:'"When you understand that not everything you do will please everyone, you unlock your potential. There will always be at least one person who appreciates your work."',ru:'"Когда понимаешь, что не всё понравится всем, раскрываешь потенциал."',de:'"Wenn man versteht, dass nicht alles jedem gefällt, befreit man sein Potenzial."'} },
        { icon:'💪', gradient:'linear-gradient(135deg,#ff6b6b 0%,#ee5a52 100%)', title:{fr:'Sur la Force',en:'On Strength',ru:'О силе',de:'Über Stärke'}, text:{fr:'"Les critiques nous rendent forts. Ce n\'est pas ce qu\'on nous dit, mais notre réaction qui nous définit."',en:'"Criticism makes us stronger. It\'s not what we\'re told, but our reaction that defines us."',ru:'"Критика делает нас сильнее. Наша реакция определяет, кто мы."',de:'"Kritik macht uns stark. Unsere Reaktion definiert uns."'} },
        { icon:'🌱', gradient:'linear-gradient(135deg,#4ecdc4 0%,#44a08d 100%)', title:{fr:'Sur la Résilience',en:'On Resilience',ru:'О стойкости',de:'Über Resilienz'}, text:{fr:'"Les épreuves bâtissent notre force. Ceux qui les surmontent sourient face aux difficultés."',en:'"Trials build our strength. Those who overcome them smile in the face of difficulties."',ru:'"Испытания строят силу. Преодолевающие их улыбаются трудностям."',de:'"Prüfungen bauen Stärke. Die sie überwinden, lächeln den Schwierigkeiten."'} },
        { icon:'🎭', gradient:'linear-gradient(135deg,#a8e6cf 0%,#88d8a3 100%)', title:{fr:'Sur l\'Unicité',en:'On Uniqueness',ru:'Об уникальности',de:'Über Einzigartigkeit'}, text:{fr:'"Nos réactions aux nouvelles sont uniques, car nos passés le sont aussi. Cette diversité est une richesse."',en:'"Our reactions to news are unique, because our pasts are too. This diversity is a wealth."',ru:'"Наши реакции уникальны, как и наши прошлые опыты."',de:'"Unsere Reaktionen sind einzigartig, weil unsere Vergangenheit es auch ist."'} },
        { icon:'🚀', gradient:'linear-gradient(135deg,#ffd93d 0%,#ff6b35 100%)', title:{fr:'Sur la Persévérance',en:'On Perseverance',ru:'О настойчивости',de:'Über Beharrlichkeit'}, text:{fr:'"Si nous avions écouté les \'non\', nous n\'aurions jamais accompli ce que nous avons réalisé aujourd\'hui."',en:'"If we had listened to the \'nos\', we would never have accomplished what we have today."',ru:'"Если бы мы слушали «нет», мы не достигли бы сегодняшнего."',de:'"Wenn wir auf die \'Neins\' gehört hätten, hätten wir nicht erreicht, was wir heute haben."'} },
        { icon:'✝️', gradient:'linear-gradient(135deg,#ffd700 0%,#ffb347 100%)', title:{fr:'Sur la Foi',en:'On Faith',ru:'О вере',de:'Über den Glauben'}, text:{fr:'"Avec la confiance en Dieu, les difficultés deviennent des opportunités. Quand Il dit oui, personne ne peut dire non."',en:'"With trust in God, difficulties become opportunities. When He says yes, no one can say no."',ru:'"С доверием Богу трудности становятся возможностями."',de:'"Mit Vertrauen zu Gott werden Schwierigkeiten zu Chancen."'} },
    ];

    const QUICK_LINKS = [
        { href:'../about/sport.html',         icon:'fas fa-running',          label:{fr:'Mon parcours sportif',      en:'My sports journey',      ru:'Мой спортивный путь',   de:'Mein sportlicher Werdegang'} },
        { href:'../domains/iot.html',          icon:'fas fa-microchip',        label:{fr:'Projets IoT',               en:'IoT projects',           ru:'Проекты IoT',           de:'IoT-Projekte'} },
        { href:'../domains/streaming.html',    icon:'fas fa-broadcast-tower',  label:{fr:'Projets Streaming',         en:'Streaming projects',     ru:'Проекты стриминга',     de:'Streaming-Projekte'} },
        { href:'../contact.html',              icon:'fas fa-envelope',         label:{fr:'Échangeons sur nos passions',en:'Let\'s talk passions',   ru:'Давайте обменяемся',    de:'Lassen Sie uns austauschen'} },
    ];

    /* ════════════════════════════════════════════════════════
       HTML
    ════════════════════════════════════════════════════════ */
    main.innerHTML = `
    <div class="loisirs-hero-wrap">
        <div class="loisirs-hero-text">
            <h1><span class="heart-pulse">❤️</span> <span data-i18n="loisirs.hero.title">${t({fr:'Mes Loisirs & Activités',en:'My Hobbies & Activities',ru:'Мои Хобби и Занятия',de:'Meine Hobbys & Aktivitäten'})}</span></h1>
            <p data-i18n="loisirs.hero.sub">${t({fr:'Entre passion, travail et découvertes — les activités qui façonnent mon quotidien',en:'Between passion, work and discoveries — the activities that shape my daily life',ru:'Между страстью, работой и открытиями — занятия, формирующие мой день',de:'Zwischen Leidenschaft, Arbeit und Entdeckungen — die Aktivitäten die meinen Alltag prägen'})}</p>
            <div class="loisirs-hero-stats">
                ${STATS.map(s=>`<div class="lhs"><span class="lhs-icon">${s.icon}</span><span class="lhs-val" data-target="${s.value}" data-suffix="${s.suffix}" style="color:${s.color}">0${s.suffix}</span><span class="lhs-lbl">${t(s.label)}</span></div>`).join('')}
            </div>
        </div>
    </div>

    <div class="about-body">
        <div class="about-section-header fade-in-up">
            <span class="section-tag" data-i18n="sh.passions">${t({fr:'PASSIONS',en:'PASSIONS',ru:'УВЛЕЧЕНИЯ',de:'LEIDENSCHAFTEN'})}</span>
            <h2 data-i18n="sh.passions.h2">${t({fr:'Mes Centres d\'Intérêt',en:'My Areas of Interest',ru:'Мои интересы',de:'Meine Interessenbereiche'})}</h2>
            <p class="section-sub" data-i18n="sh.passions.sub">${t({fr:'Les activités qui nourrissent ma créativité, mes valeurs et mon équilibre',en:'The activities that nurture my creativity, values and balance',ru:'Занятия, питающие мою креативность, ценности и равновесие',de:'Die Aktivitäten, die meine Kreativität, Werte und Balance nähren'})}</p>
        </div>

        <div class="loisirs-blocks">
            ${LOISIRS_BLOCKS.map((lb,i)=>`
            <div class="loisir-block ${i%2===0?'block-ltr':'block-rtl'} fade-in-up stagger-${(i%3)+1}" id="lb-${lb.id}">
                <div class="loisir-block-icon-side" style="background:${lb.bgColor};border-color:${lb.color}44;">
                    <span style="font-size:3.5rem;line-height:1;">${lb.icon}</span>
                </div>
                <div class="loisir-block-content">
                    <h3 style="color:${lb.color};">${t(lb.title)}</h3>
                    <h4>${t(lb.subtitle)}</h4>
                    <p>${t(lb.desc1)}</p>
                    <p>${t(lb.desc2)}</p>
                    ${lb.verse?`<div class="loisir-verse" style="border-left-color:${lb.color};background:${lb.bgColor};"><p class="verse-text">${t(lb.verse.text)}</p><p class="verse-ref">${t(lb.verse.ref)}</p></div>`:''}
                    <div class="loisir-tags">${lb.tags.map(tag=>`<span class="loisir-tag" style="background:${lb.color}22;color:${lb.color};border:1px solid ${lb.color}44;">${t(tag.label)}</span>`).join('')}</div>
                </div>
            </div>`).join('')}
        </div>

        <div class="about-section-header fade-in-up" style="margin-top:3.5rem;">
            <span class="section-tag" data-i18n="sh.equil">${t({fr:'ÉQUILIBRE',en:'BALANCE',ru:'БАЛАНС',de:'GLEICHGEWICHT'})}</span>
            <h2 data-i18n="sh.equil.h2">${t({fr:'L\'Équilibre de Mes Activités',en:'The Balance of My Activities',ru:'Баланс моих занятий',de:'Das Gleichgewicht meiner Aktivitäten'})}</h2>
            <p class="section-sub" data-i18n="sh.equil.sub">${t({fr:'Chaque activité nourrit les autres dans un cercle vertueux de croissance.',en:'Each activity feeds the others in a virtuous circle of growth.',ru:'Каждое занятие питает другие в добродетельном кругу роста.',de:'Jede Aktivität nährt die anderen in einem tugendhaften Kreis.'})}</p>
        </div>

        <div class="loisirs-equil-grid">
            ${EQUILIBRE.map((eq,i)=>`
            <div class="equil-card stagger-${(i%3)+1} fade-in-up">
                <div class="equil-icon" style="color:${eq.color};">${eq.icon}</div>
                <h4 style="color:${eq.color};">${t(eq.title)}</h4>
                <p>${t(eq.desc)}</p>
            </div>`).join('')}
        </div>

        <div class="about-section-header fade-in-up" style="margin-top:3.5rem;">
            <span class="section-tag" data-i18n="sh.philo">${t({fr:'PHILOSOPHIE',en:'PHILOSOPHY',ru:'ФИЛОСОФИЯ',de:'PHILOSOPHIE'})}</span>
            <h2 data-i18n="sh.philo.h2">${t({fr:'Mes Pensées & Réflexions',en:'My Thoughts & Reflections',ru:'Мои Мысли и Размышления',de:'Meine Gedanken & Reflexionen'})}</h2>
        </div>

        <div class="loisirs-thoughts-grid">
            ${PHILOSOPHIE.map((ph,i)=>`
            <div class="thought-card stagger-${(i%3)+1} fade-in-up" style="background:${ph.gradient};">
                <div class="thought-icon">${ph.icon}</div>
                <h4>${t(ph.title)}</h4>
                <p>${t(ph.text)}</p>
            </div>`).join('')}
        </div>

        <div class="loisirs-life-quote fade-in-up">
            <div class="life-quote-icon">💭</div>
            <h3>${t({fr:'Ma Philosophie de Vie',en:'My Life Philosophy',ru:'Моя жизненная философия',de:'Meine Lebensphilosophie'})}</h3>
            <p class="life-quote-text" data-i18n="loisirs.life.quote">${t({fr:'"Que ce soit sur un terrain de football, dans une cacaoyère, devant un écran ESP32 ou en train de coder une plateforme de streaming, je cultive la même passion : donner le meilleur de moi-même et apprendre de chaque expérience."',en:'"Whether on a football field, in a cocoa plantation, in front of an ESP32 screen or coding a streaming platform, I cultivate the same passion: giving my best and learning from every experience."',ru:'"Будь то футбольное поле, какао-плантация, ESP32 или стриминг — одна страсть: отдавать максимум и учиться."',de:'"Ob Fußball, Kakao, ESP32 oder Streaming — ich pflege dieselbe Leidenschaft: mein Bestes geben."'})}</p>
            <p class="life-quote-author">— Paul-Basthylle MASSE MASSE</p>
        </div>

        <div class="about-section-header fade-in-up" style="margin-top:3.5rem;">
            <span class="section-tag" data-i18n="sh.explore">${t({fr:'EXPLORER',en:'EXPLORE',ru:'ИССЛЕДОВАТЬ',de:'ERKUNDEN'})}</span>
            <h2 data-i18n="sh.explore.h2">${t({fr:'Aller Plus Loin',en:'Go Further',ru:'Узнать больше',de:'Weitergehen'})}</h2>
        </div>

        <div class="loisirs-quick-links">
            ${QUICK_LINKS.map((ql,i)=>`
            <a href="${ql.href}" class="loisir-quick-link stagger-${i+1} fade-in-up">
                <div class="ql-icon-wrap"><i class="${ql.icon}"></i></div>
                <span>${t(ql.label)}</span>
                <i class="fas fa-arrow-right ql-arrow"></i>
            </a>`).join('')}
        </div>
    </div>`;

    /* ─── Observers ─── */
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.07, rootMargin: '0px 0px -30px 0px' });
    main.querySelectorAll('.fade-in-up, .equil-card, .thought-card, .loisir-quick-link').forEach(el => obs.observe(el));

    /* ─── Stat counters ─── */
    const heroObs = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        heroObs.disconnect();
        main.querySelectorAll('.lhs-val[data-target]').forEach(el => {
            const target = +el.dataset.target, suffix = el.dataset.suffix || '';
            let cur = 0;
            const step = Math.ceil(target / 40);
            const timer = setInterval(() => { cur = Math.min(cur + step, target); el.textContent = cur + suffix; if (cur >= target) clearInterval(timer); }, 28);
        });
    }, { threshold: 0.4 });
    const statsEl = main.querySelector('.loisirs-hero-stats');
    if (statsEl) heroObs.observe(statsEl);

    /* ─── Language change ─── */
    document.addEventListener('languageChanged', e => {
        const nl = e.detail.language;
        const tl = obj => obj[nl] || obj.fr;
        const setT = (sel, obj) => { const el = main.querySelector(sel); if (el) el.textContent = tl(obj); };

        setT('[data-i18n="loisirs.hero.title"]', {fr:'Mes Loisirs & Activités',en:'My Hobbies & Activities',ru:'Мои Хобби и Занятия',de:'Meine Hobbys & Aktivitäten'});
        setT('[data-i18n="loisirs.hero.sub"]',   {fr:'Entre passion, travail et découvertes — les activités qui façonnent mon quotidien',en:'Between passion, work and discoveries — the activities that shape my daily life',ru:'Между страстью, работой и открытиями — занятия, формирующие мой день',de:'Zwischen Leidenschaft, Arbeit und Entdeckungen'});
        main.querySelectorAll('.lhs-lbl').forEach((el,i) => { if (STATS[i]) el.textContent = tl(STATS[i].label); });

        LOISIRS_BLOCKS.forEach(lb => {
            const el = main.querySelector(`#lb-${lb.id}`); if (!el) return;
            const h3=el.querySelector('h3'), h4=el.querySelector('h4'), ps=el.querySelectorAll('.loisir-block-content > p');
            if (h3) h3.textContent = tl(lb.title);
            if (h4) h4.textContent = tl(lb.subtitle);
            if (ps[0]) ps[0].textContent = tl(lb.desc1);
            if (ps[1]) ps[1].textContent = tl(lb.desc2);
            if (lb.verse) { const vt=el.querySelector('.verse-text'), vr=el.querySelector('.verse-ref'); if(vt) vt.textContent=tl(lb.verse.text); if(vr) vr.textContent=tl(lb.verse.ref); }
            el.querySelectorAll('.loisir-tag').forEach((tag,ti) => { if (lb.tags[ti]) tag.textContent = tl(lb.tags[ti].label); });
        });

        main.querySelectorAll('.equil-card').forEach((card,i) => { const s=EQUILIBRE[i]; if(!s) return; const h4=card.querySelector('h4'), p=card.querySelector('p'); if(h4) h4.textContent=tl(s.title); if(p) p.textContent=tl(s.desc); });
        main.querySelectorAll('.thought-card').forEach((card,i) => { const s=PHILOSOPHIE[i]; if(!s) return; const h4=card.querySelector('h4'), p=card.querySelector('p'); if(h4) h4.textContent=tl(s.title); if(p) p.textContent=tl(s.text); });

        setT('[data-i18n="loisirs.life.quote"]', {fr:'"Que ce soit sur un terrain de football, dans une cacaoyère, devant un écran ESP32 ou en train de coder une plateforme de streaming, je cultive la même passion : donner le meilleur de moi-même et apprendre de chaque expérience."',en:'"Whether on a football field, in a cocoa plantation, in front of an ESP32 screen or coding a streaming platform, I cultivate the same passion: giving my best and learning from every experience."',ru:'"Будь то футбольное поле, какао-плантация, ESP32 или стриминг — одна страсть."',de:'"Ob Fußball, Kakao, ESP32 oder Streaming — ich pflege dieselbe Leidenschaft."'});

        main.querySelectorAll('.loisir-quick-link span').forEach((el,i) => { if (QUICK_LINKS[i]) el.textContent = tl(QUICK_LINKS[i].label); });

        const shMap = [
            {tag:{fr:'PASSIONS',en:'PASSIONS',ru:'УВЛЕЧЕНИЯ',de:'LEIDENSCHAFTEN'},h2:{fr:'Mes Centres d\'Intérêt',en:'My Areas of Interest',ru:'Мои интересы',de:'Meine Interessenbereiche'}},
            {tag:{fr:'ÉQUILIBRE',en:'BALANCE',ru:'БАЛАНС',de:'GLEICHGEWICHT'},h2:{fr:'L\'Équilibre de Mes Activités',en:'The Balance of My Activities',ru:'Баланс моих занятий',de:'Das Gleichgewicht meiner Aktivitäten'}},
            {tag:{fr:'PHILOSOPHIE',en:'PHILOSOPHY',ru:'ФИЛОСОФИЯ',de:'PHILOSOPHIE'},h2:{fr:'Mes Pensées & Réflexions',en:'My Thoughts & Reflections',ru:'Мои Мысли и Размышления',de:'Meine Gedanken & Reflexionen'}},
            {tag:{fr:'EXPLORER',en:'EXPLORE',ru:'ИССЛЕДОВАТЬ',de:'ERKUNDEN'},h2:{fr:'Aller Plus Loin',en:'Go Further',ru:'Узнать больше',de:'Weitergehen'}},
        ];
        main.querySelectorAll('.about-section-header').forEach((hdr,i) => {
            const d=shMap[i]; if(!d) return;
            const tg=hdr.querySelector('.section-tag'), h2=hdr.querySelector('h2');
            if(tg) tg.textContent=tl(d.tag); if(h2) h2.textContent=tl(d.h2);
        });
    });
});
