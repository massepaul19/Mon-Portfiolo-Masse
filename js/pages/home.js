/* ============================================================
   js/pages/home.js — v2
   Injecte UNIQUEMENT dans #home-dynamic :
     - Blocs alternés gauche/droite
     - Grille domaines
     - CTA final
   Le hero, les stats et la section sociale sont statiques
   dans index.html et ne sont PAS touchés ici.
   ============================================================ */

/* ============================================================
   COULEURS DE BADGES — Référence complète
   Utiliser dans badge: { cls: 'NOM' } pour chaque bloc.
   Les styles vivent dans home.css → .bloc-badge--NOM

   CLS DISPONIBLES :
   ─ web          Violet/indigo    #667eea → #764ba2
   ─ streaming    Orange           #F97316 → #ea580c
   ─ iot          Vert émeraude    #10B981 → #059669
   ─ devops       Violet           #8B5CF6 → #7C3AED
   ─ securite     Vert forêt       #2d5016 → #4CAF50
   ─ ia           Rose/violet      #FA709A → #A855F7
   ─ cacao        Marron           #5C4033 → #A0522D
   ─ sport        Rouge/rose       #FF6B6B → #FF8E8E
   ─ creative     Rose/or          #FA709A → #FEE140
   ─ entrepreneur Jaune/or         #F7971E → #FFD200
   ─ analytic     Violet/indigo    #667eea → #764ba2
   ─ reseau       Rouge vif        #EF4444 → #DC2626
   ─ data         Cyan/bleu        #06B6D4 → #0284C7
   ─ business     Ambre/or         #F59E0B → #D97706
   ─ design       Rose chaud       #EC4899 → #DB2777
   ============================================================ */
   
document.addEventListener('DOMContentLoaded', () => {

    const target = document.getElementById('home-dynamic');
    if (!target) return;

    const lang = window.translator
        ? window.translator.getCurrentLanguage()
        : 'fr';

    /* ============================================================
       DONNÉES — BLOCS ALTERNÉS
       ============================================================ */
    const BLOCS = [
        {
            id: 'smart-home',
            side: 'right',
            badge: { icon: '🔌', label: { fr: 'IoT & Embarqué', en: 'IoT & Embedded', ru: 'IoT и Встраиваемые', de: 'IoT & Eingebettet' }, cls: 'iot' },
            title: { fr: 'Smart Home AI — Maison Intelligente', en: 'Smart Home AI — Intelligent Home', ru: 'Smart Home AI — Умный дом', de: 'Smart Home AI — Intelligentes Heim' },
            text: {
                fr: `Système IoT distribué complet : <b>ESP32-CAM + Arduino UNO</b>, <b>FreeRTOS</b>, pipeline MQTT de l'ESP32 jusqu'au VPS Contabo. Algorithme de reconnaissance faciale <b>MLBPH custom</b> compilé en <code>libmlbph.so</code> (C++/ctypes), assistant vocal Paulo en français, configuration WiFi via BLE, architecture multi-maison avec auto-discovery. Authentification triple couche + pattern unlock tactile 3×3.`,
                en: `Full distributed IoT system: <b>ESP32-CAM + Arduino UNO</b>, <b>FreeRTOS</b>, MQTT pipeline from ESP32 to Contabo VPS. Custom <b>MLBPH facial recognition</b> compiled as <code>libmlbph.so</code> (C++/ctypes), French voice assistant Paulo, BLE WiFi config, multi-house architecture with auto-discovery. Triple-layer auth + 3×3 touch pattern unlock.`,
                ru: `Полная распределенная система IoT: <b>ESP32-CAM + Arduino UNO</b>, <b>FreeRTOS</b>, конвейер MQTT от ESP32 до VPS Contabo. Собственный алгоритм распознавания лиц <b>MLBPH</b>, скомпилированный в <code>libmlbph.so</code> (C++/ctypes), французский голосовой помощник Paulo, настройка WiFi через BLE.`,
                de: `Vollständiges verteiltes IoT-System: <b>ESP32-CAM + Arduino UNO</b>, <b>FreeRTOS</b>, MQTT-Pipeline vom ESP32 zum Contabo VPS. Eigener <b>MLBPH-Gesichtserkennungsalgorithmus</b>, kompiliert als <code>libmlbph.so</code> (C++/ctypes), französischer Sprachassistent Paulo, WiFi-Konfiguration über BLE.`
            },
            stack: ['ESP32-CAM', 'FreeRTOS', 'PlatformIO', 'MQTT', 'C++', 'Python'],
            image: 'assets/images/projects/smart-home-ai/smart-home.png',
            link: { url: 'https://smart-h-paulo-ai.services-ztf.com', label: { fr: 'Voir le projet live', en: 'See live project', ru: 'Открыть проект', de: 'Live-Projekt ansehen' } },
            domain_link: { url: 'domains/iot.html', label: { fr: 'Tous les projets IoT →', en: 'All IoT projects →', ru: 'Все проекты IoT →', de: 'Alle IoT-Projekte →' } }
        },
        {
            id: 'mmpb-tv',
            side: 'left',
            badge: { icon: '📡', label: { fr: 'Streaming & WebRTC', en: 'Streaming & WebRTC', ru: 'Стриминг и WebRTC', de: 'Streaming & WebRTC' }, cls: 'streaming' },
            title: { fr: 'MMPB TV v3 — WebTV & Appels Vidéo', en: 'MMPB TV v3 — WebTV & Video Calls', ru: 'MMPB TV v3 — WebTV и видеозвонки', de: 'MMPB TV v3 — WebTV & Videoanrufe' },
            text: {
                fr: `Plateforme de streaming navigateur sans plugin. Architecture <b>MediaRecorder → Socket.IO → serveur → MediaSource API</b>. Deux Routers Mediasoup SFU isolés (<code>webtvRouter</code> / <code>callRouter</code>), jusqu'à <b>20 participants</b> par salle. Fix late-join buffering, fix politique autoplay audio, SSL auto-signé. Projet académique <b>Radio TV Web N°14</b> : chef d'équipe de 15 membres, 6 chaînes (3 TV + 3 Radio).`,
                en: `Plugin-free browser streaming. Architecture <b>MediaRecorder → Socket.IO → server → MediaSource API</b>. Two isolated Mediasoup SFU Routers (<code>webtvRouter</code> / <code>callRouter</code>), up to <b>20 participants</b> per room. Late-join buffering fix, audio autoplay fix, auto-generated SSL. Academic project <b>Radio TV Web N°14</b>: team lead of 15, 6 channels (3 TV + 3 Radio).`,
                ru: `Браузерная стриминговая платформа без плагинов. Архитектура <b>MediaRecorder → Socket.IO → сервер → MediaSource API</b>. Два изолированных роутера Mediasoup SFU (<code>webtvRouter</code> / <code>callRouter</code>), до <b>20 участников</b> в комнате. Исправлена буферизация при позднем подключении и политика автозапуска аудио.`,
                de: `Plugin-freies Browser-Streaming. Architektur <b>MediaRecorder → Socket.IO → Server → MediaSource API</b>. Zwei isolierte Mediasoup SFU Router (<code>webtvRouter</code> / <code>callRouter</code>), bis zu <b>20 Teilnehmer</b> pro Raum. Fix für Late-Join-Buffering und Audio-Autoplay-Richtlinien.`
            },
            stack: ['Mediasoup', 'Socket.IO', 'Node.js', 'WebRTC', 'MediaRecorder', 'MSE'],
            image: 'assets/images/projects/mmpb-tv/mmpb-tv.png',
            link: { url: 'https://zoomia-mmpb-tv.services-ztf.com', label: { fr: 'Voir Zoomia live', en: 'See Zoomia live', ru: 'Открыть Zoomia', de: 'Zoomia live ansehen' } },
            domain_link: { url: 'domains/streaming.html', label: { fr: 'Tous les projets Streaming →', en: 'All Streaming projects →', ru: 'Все проекты стриминга →', de: 'Alle Streaming-Projekte →' } }
        },
        {
            id: 'voyageiq',
            side: 'right',
            badge: { icon: '🌐', label: { fr: 'Web Full-Stack', en: 'Web Full-Stack', ru: 'Web Full-Stack', de: 'Web Full-Stack' }, cls: 'web' },
            title: { fr: 'VoyageIQ-Pro — ERP Transport Interurbain', en: 'VoyageIQ-Pro — Intercity Transport ERP', ru: 'VoyageIQ-Pro — ERP для междугородних перевозок', de: 'VoyageIQ-Pro — Fernverkehrs-ERP' },
            text: {
                fr: `Système ERP complet pour agence de transport. <b>5 niveaux RBAC</b> (Admin, DG, Chef d'agence, Superviseur, Auditeur). Dashboard KPIs temps réel, gestion flotte/lignes/finances, espace chauffeur avec carte <b>Leaflet.js</b>, rapports PDF WeasyPrint, moteur d'alertes automatiques. Auth par numéro de téléphone (+237). Projet ESTLC × Département Transport & Logistique.`,
                en: `Complete ERP for transport agency. <b>5 RBAC levels</b> (Admin, GM, Branch Manager, Supervisor, Auditor). Real-time KPI dashboard, fleet/line/finance management, driver space with <b>Leaflet.js</b> map, WeasyPrint PDF reports, automatic alert engine. Phone auth (+237). ESTLC × Transport & Logistics dept.`,
                ru: `Комплексная ERP-система для транспортного агентства. <b>5 уровней RBAC</b> (Админ, Гендиректор, Начальник филиала, Супервайзер, Аудитор). Дашборд KPI в реальном времени, управление автопарком, финансами, отчеты PDF WeasyPrint.`,
                de: `Komplettes ERP-System für Transportunternehmen. <b>5 RBAC-Ebenen</b> (Admin, GF, Filialleiter, Supervisor, Auditor). Echtzeit-KPI-Dashboard, Fuhrpark-/Finanzmanagement, Fahrerbereich mit <b>Leaflet.js</b>-Karte, WeasyPrint-PDF-Berichte.`
            },
            stack: ['Flask', 'SQLAlchemy', 'Leaflet.js', 'WeasyPrint', 'PostgreSQL', 'RBAC'],
            image: 'assets/images/projects/voyageiq/voyageiq.png',
            link: null,
            domain_link: { url: 'domains/web.html', label: { fr: 'Tous les projets Web →', en: 'All Web projects →', ru: 'Все веб-проекты →', de: 'Alle Web-Projekte →' } }
        },
        {
            id: 'admin-system',
            side: 'left',
            badge: { icon: '🖥️', label: { fr: 'DevOps & Admin Linux', en: 'DevOps & Linux Admin', ru: 'DevOps и Linux Админ', de: 'DevOps & Linux Admin' }, cls: 'devops' },
            title: { fr: 'Administration System Pro — 49 modules Bash', en: 'Administration System Pro — 49 Bash Modules', ru: 'Administration System Pro — 49 модулей Bash', de: 'Administration System Pro — 49 Bash-Module' },
            text: {
                fr: `Outil d'administration serveur Linux — <b>49 fichiers, 13 modules</b> : utilisateurs, groupes, permissions, services systemd, bases de données (MySQL/PostgreSQL/SQLite), déploiement, monitoring, audit, SIEM. Interface terminal colorée. Déployé sur <b>Contabo VPS Ubuntu 22.04</b> avec <code>deploy_one_click.sh</code>. 15+ applications actives sur <code>*.services-ztf.com</code> gérées via Nginx + PM2.`,
                en: `Linux server admin tool — <b>49 files, 13 modules</b>: users, groups, permissions, systemd, databases (MySQL/PostgreSQL/SQLite), deployment, monitoring, audit, SIEM. Colored terminal UI. Deployed on <b>Contabo VPS Ubuntu 22.04</b> with <code>deploy_one_click.sh</code>. 15+ active apps on <code>*.services-ztf.com</code> via Nginx + PM2.`,
                ru: `Инструмент администрирования серверов Linux — <b>49 файлов, 13 модулей</b>: пользователи, права доступа, службы systemd, БД, мониторинг, SIEM. Цветной терминальный интерфейс. Развернуто на <b>Contabo VPS</b>.`,
                de: `Linux-Server-Administrationstool — <b>49 Dateien, 13 Module</b>: Benutzer, Berechtigungen, systemd-Dienste, Datenbanken, Monitoring, SIEM. Farbige Terminal-UI. Bereitgestellt auf <b>Contabo VPS</b>.`
            },
            stack: ['Bash', 'Linux', 'Nginx', 'PM2', 'systemd', 'MySQL', 'PostgreSQL'],
            image: 'assets/images/projects/admin-system/admin.png',
            link: null,
            domain_link: { url: 'domains/devops.html', label: { fr: 'DevOps & Admin →', en: 'DevOps & Admin →', ru: 'DevOps и Админ →', de: 'DevOps & Admin →' } },
            screenshots: [
                { src: 'assets/images/projects/admin-system/admin.png', label: { fr: 'Menu principal', en: 'Main menu', ru: 'Главное меню', de: 'Hauptmenü' } }
            ]
        },
        {
            id: 'football-uy1',
            side: 'right',
            badge: { icon: '⚽', label: { fr: 'Web Full-Stack', en: 'Web Full-Stack', ru: 'Web Full-Stack', de: 'Web Full-Stack' }, cls: 'web' },
            title: { fr: 'Football UY1 — Compétition Universitaire', en: 'Football UY1 — University Competition', ru: 'Футбол UY1 — Университетские соревнования', de: 'Fußball UY1 — Universitätswettbewerb' },
            text: {
                fr: `Application de gestion de compétition pour l'<b>Université de Yaoundé I</b>, en <b>phase pilote</b>. Design dark navy/orange, vues publiques et admin. Galerie de matchs, classements en temps réel, statistiques par équipe. Fix CSS <code>zoom</code> pour le rendu du terrain sur mobile.`,
                en: `Competition management app for <b>University of Yaoundé I</b>, in <b>pilot phase</b>. Dark navy/orange design, full public + admin views. Match gallery, real-time standings, team stats. CSS <code>zoom</code> fix for mobile pitch rendering.`,
                ru: `Приложение для управления соревнованиями в <b>Университете Яунде I</b>. Дизайн в темно-синих и оранжевых тонах, публичные и админ-панели. Статистика в реальном времени.`,
                de: `Wettbewerbsmanagement-App für die <b>Universität Yaoundé I</b>, in der <b>Pilotphase</b>. Design in Dark Navy/Orange, öffentliche und Admin-Ansichten. Echtzeit-Tabellen.`
            },
            stack: ['Flask', 'Jinja2', 'CSS Custom', 'SQLite'],
            image: 'assets/images/projects/football-uy1/foot2.png',
            link: { url: 'https://foot-uy1.services-ztf.com', label: { fr: "Voir l'app live", en: 'See live app', ru: 'Открыть приложение', de: 'App live ansehen' } },
            domain_link: { url: 'domains/web.html', label: { fr: 'Tous les projets Web →', en: 'All Web projects →', ru: 'Все веб-проекты →', de: 'Alle Web-Projekte →' } },
            screenshots: [
                { src: 'assets/images/projects/football-uy1/foot1.png', label: { fr: 'Accueil', en: 'Home', ru: 'Главная', de: 'Startseite' } },
                { src: 'assets/images/projects/football-uy1/foot2.png', label: { fr: 'Classement', en: 'Standings', ru: 'Турнирная таблица', de: 'Tabelle' } },
                { src: 'assets/images/projects/football-uy1/foot3.png', label: { fr: 'Match', en: 'Match', ru: 'Матч', de: 'Spiel' } },
                { src: 'assets/images/projects/football-uy1/foot4.png', label: { fr: 'Équipes', en: 'Teams', ru: 'Команды', de: 'Teams' } },
                { src: 'assets/images/projects/football-uy1/foot5.png', label: { fr: 'Équipes', en: 'Teams', ru: 'Команды', de: 'Teams' } }
            ]
        },
        {
            id: 'marielle-ai',
            side: 'left',
            badge: { icon: '🤖', label: { fr: 'IA & Vision', en: 'AI & Vision', ru: 'ИИ и Зрение', de: 'KI & Vision' }, cls: 'ia' },
            title: { fr: 'Marielle AI — Apprendre la Langue Bassa 🇨🇲', en: 'Marielle AI — Learn the Bassa Language 🇨🇲', ru: 'Marielle AI — Изучение языка Басса 🇨🇲', de: 'Marielle AI — Die Bassa-Sprache lernen 🇨🇲' },
            text: {
                fr: `Plateforme d'apprentissage de la <b>langue Bassa</b> (Cameroun). Marielle analyse vos messages, détecte l'intention et construit des réponses personnalisées. Dictionnaire intelligent Bassa-Français, système de conjugaison, modules thématiques. Préserve et valorise le patrimoine culturel Bassa via la technologie.`,
                en: `Learning platform for the <b>Bassa language</b> (Cameroon). Marielle analyzes your messages, detects intent and builds personalized responses. Bassa-French intelligent dictionary, conjugation system, thematic modules. Preserves Bassa cultural heritage through technology.`,
                ru: `Платформа для изучения языка <b>Басса</b> (Камерун). Marielle анализирует ваши сообщения, определяет намерения и строит персонализированные ответы. Интеллектуальный словарь Басса-французский, система спряжения глаголов.`,
                de: `Lernplattform für die <b>Bassa-Sprache</b> (Kamerun). Marielle analysiert Ihre Nachrichten, erkennt Absichten und erstellt personalisierte Antworten. Intelligentes Bassa-Französisch-Wörterbuch, Konjugationssystem.`
            },
            stack: ['Flask', 'Python', 'NLP', 'JavaScript'],
            image: 'assets/images/projects/marielle-ai/marielle.png',
            link: { url: 'https://emy-bassa.services-ztf.com', label: { fr: 'Découvrir Marielle AI', en: 'Discover Marielle AI', ru: 'Попробовать Marielle AI', de: 'Marielle AI entdecken' } },
            domain_link: { url: 'domains/ia.html', label: { fr: 'Tous les projets IA →', en: 'All AI projects →', ru: 'Все проекты ИИ →', de: 'Alle KI-Projekte →' } }
        },
        {
            id: 'chatanonym',
            side: 'right',
            badge: { icon: '💬', label: { fr: 'Anonymat & Sécurité', en: 'Anonymity & Security', ru: 'Анонимность и Безопасность', de: 'Anonymität & Sicherheit' }, cls: 'securite' },
            title: { fr: 'ChatAnonym — Discussion Confidentielle', en: 'ChatAnonym — Confidential Discussion', ru: 'ChatAnonym — Конфиденциальное обсуждение', de: 'ChatAnonym — Vertrauliche Diskussion' },
            text: {
                fr: `Plateforme de messagerie garantissant un <b>anonymat complet</b>. Échanges privés ou en groupes thématiques sans collecte de données personnelles. Utilise un système de chiffrement avancé pour protéger les conversations. Idéal pour le partage d'idées libres sans contrainte.`,
                en: `Messaging platform guaranteeing <b>complete anonymity</b>. Private or group discussions without personal data collection. Uses advanced encryption to protect conversations. Ideal for free idea sharing without constraints.`,
                ru: `Платформа для обмена сообщениями, гарантирующая <b>полную анонимность</b>. Частные или групповые обсуждения без сбора персональных данных. Использует современные методы шифрования.`,
                de: `Messaging-Plattform, die <b>vollständige Anonymität</b> garantiert. Private oder Gruppengespräche ohne Erhebung personenbezogener Daten. Verwendet fortschrittliche Verschlüsselung.`
            },
            stack: ['WebRTC', 'Socket.IO', 'Node.js', 'Crypto JS'],
            image: 'assets/images/projects/chat-estlc/discussion.png',
            link: { url: 'https://chatanonym.services-ztf.com', label: { fr: 'Essayer ChatAnonym', en: 'Try ChatAnonym', ru: 'Открыть ChatAnonym', de: 'ChatAnonym ausprobieren' } },
            domain_link: { url: 'domains/streaming.html', label: { fr: 'Streaming & Chat →', en: 'Streaming & Chat →', ru: 'Стриминг и чат →', de: 'Streaming & Chat →' } }
        },
        {
            id: 'creativity',
            side: 'left',
            badge: { icon: '🎨', label: { fr: 'Design & UI/UX', en: 'Design & UI/UX', ru: 'Дизайн и UI/UX', de: 'Design & UI/UX' }, cls: 'web' },
            title: { fr: "L'Art de l'Innovation Visuelle", en: 'The Art of Visual Innovation', ru: 'Искусство визуальных инноваций', de: 'Die Kunst der visuellen Innovation' },
            text: {
                fr: `Expert <b>Canva</b> et passionné de design, je transforme chaque idée en expérience visuelle captivante. Mon approche créative, nourrie par ma formation technique, donne naissance à des interfaces et des supports qui marquent et inspirent.`,
                en: `<b>Canva</b> expert and design enthusiast, I transform every idea into a captivating visual experience. My creative approach, fueled by my technical background, gives birth to interfaces and materials that leave an impact.`,
                ru: `Эксперт <b>Canva</b> и увлеченный дизайнер. Я превращаю каждую идею в захватывающий визуальный опыт. Мой творческий подход создает интерфейсы, которые вдохновляют.`,
                de: `<b>Canva</b>-Experte und Designbegeisterter. Ich verwandle jede Idee in ein fesselndes visuelles Erlebnis. Mein kreativer Ansatz schafft Interfaces, die Eindruck hinterlassen.`
            },
            stack: ['Canva', 'Gimp', 'Figma', 'UI/UX Design'],
            image: 'assets/images/projects/creativity/design.png',
            link: null,
            domain_link: { url: 'skills.html', label: { fr: 'Mes compétences design →', en: 'My design skills →', ru: 'Мои навыки дизайна →', de: 'Meine Design-Fähigkeiten →' } }
        },
        
                // ── BLOC 12 : CMCI Obili ─────────────────────────────────
        {
            id: 'cmci-obili',
            side: 'rigth',
            badge: {
                icon: '⛪',
                label: { fr: 'Web Full-Stack — Client réel', en: 'Web Full-Stack — Real client', ru: 'Web Full-Stack — Реальный клиент', de: 'Web Full-Stack — Echter Kunde' },
                cls: 'web'
            },
            title: {
                fr: 'CMCI Obili — Plateforme Publication Multimédia',
                en: 'CMCI Obili — Multimedia Publishing Platform',
                ru: 'CMCI Обили — Мультимедийная платформа',
                de: 'CMCI Obili — Multimedia-Publikationsplattform'
            },
            text: {
                fr: `Système de publication multimédia complet pour une église. Upload simultané de <b>photos, vidéos, audio et PDF</b> avec grille de prévisualisation style <b>Facebook</b>, glisser-déposer pour réorganiser, badge miniature sur la première image. <b>5 rôles admin</b>, code d'accès sécurisé, limite de 20 publications en accueil avec rotation automatique. Table <code>accueil_apercu</code> avec décalage de position automatique à chaque nouvelle publication.`,
                en: `Complete multimedia publishing system for a church. Simultaneous upload of <b>photos, videos, audio and PDF</b> with <b>Facebook-style</b> preview grid, drag-and-drop reordering, thumbnail badge on first image. <b>5 admin roles</b>, secure access code, 20-post home limit with automatic rotation. <code>accueil_apercu</code> table with automatic position shifting on each new publication.`,
                ru: `Полная мультимедийная система для церкви. Загрузка <b>фото, видео, аудио и PDF</b> с сеткой в стиле <b>Facebook</b>, перетаскивание для сортировки. <b>5 ролей администратора</b>, защищённый код доступа, лимит 20 публикаций на главной с автоматической ротацией.`,
                de: `Komplettes Multimedia-Publikationssystem für eine Kirche. Gleichzeitiger Upload von <b>Fotos, Videos, Audio und PDF</b> mit <b>Facebook-ähnlicher</b> Vorschau-Galerie, Drag-and-Drop. <b>5 Admin-Rollen</b>, sicherer Zugangscode, 20-Beiträge-Limit mit automatischer Rotation.`
            },
            stack: ['Flask', 'SQLite', 'JavaScript', 'CSS Grid', 'Drag & Drop API'],
            image: 'assets/images/projects/cmci-obili/cmci.png',
            link: { url: 'https://cmci-obili.services-ztf.com', label: { fr: 'Voir CMCI live', en: 'See CMCI live', ru: 'Открыть CMCI', de: 'CMCI live ansehen' } },
            domain_link: { url: 'domains/web.html', label: { fr: 'Tous les projets Web →', en: 'All Web projects →', ru: 'Все веб-проекты →', de: 'Alle Web-Projekte →' } }
        },
        
        {
            id: 'cacao',
            side: 'left',
            badge: { icon: '🌱', label: { fr: 'Web Full-Stack', en: 'Web Full-Stack', ru: 'Web Full-Stack', de: 'Web Full-Stack' }, cls: 'web' },
            title: { fr: 'Suivi & Coopérative Cacao', en: 'Cocoa Cooperative Management', ru: 'Отслеживание и кооператив какао', de: 'Verfolgung & Kakaogenossenschaft' },
            text: {
                fr: `Deux apps pour les producteurs de cacao africains. <b>V1 — Calculateur</b> : prix des récoltes en temps réel (humidité, impuretés, prix marché). <b>V2 — Gestion coopérative</b> : suivi production, stocks, calculs automatiques. Développée pour l'organisation de mon père. Mobile-first, accessible en connexion limitée.`,
                en: `Two apps for African cocoa farmers. <b>V1 — Calculator</b>: real-time harvest price (humidity, impurities, market price). <b>V2 — Cooperative</b>: production tracking, stock management, automatic calculations. Built for my father's organization. Mobile-first, accessible with limited connectivity.`,
                ru: `Два приложения для африканских производителей какао. <b>V1 — Калькулятор</b>: цена урожая в реальном времени. <b>V2 — Управление кооперативом</b>: учет производства и запасов.`,
                de: `Zwei Apps für afrikanische Kakaobauern. <b>V1 — Rechner</b>: Erntepreise in Echtzeit. <b>V2 — Genossenschaftsverwaltung</b>: Verfolgung von Produktion und Lagerbeständen.`
            },
            stack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
            image: 'assets/images/projects/cacao/cacao.png',
            link: null,
            domain_link: { url: 'domains/web.html', label: { fr: 'Tous les projets Web →', en: 'All Web projects →', ru: 'Все веб-проекты →', de: 'Alle Web-Projekte →' } }
        },
        {
            id: 'pfsense-matomo',
            side: 'right',
            badge: { icon: '🛡️', label: { fr: 'Sécurité & Analyse', en: 'Security & Analytics', ru: 'Безопасность и Аналитика', de: 'Sicherheit & Analysen' }, cls: 'securite' },
            title: { fr: 'pfSense & Matomo — Sécurité & Analytics', en: 'pfSense & Matomo — Security & Analytics', ru: 'pfSense и Matomo — Безопасность и Аналитика', de: 'pfSense & Matomo — Sicherheit & Analysen' },
            text: {
                fr: `<b>pfSense</b> : firewall réseau complet, règles NAT, VPN, IDS/IPS. <b>Matomo Analytics</b> auto-hébergé sur VPS — RGPD-compliant sans Google. Cahier des charges LaTeX (scénario DigitaLab SARL, 5 phases). Exploration <b>OpenVAS</b> et <b>Lynis</b> pour l'audit de sécurité Linux.`,
                en: `<b>pfSense</b>: complete network firewall, NAT rules, VPN, IDS/IPS. <b>Matomo Analytics</b> self-hosted on VPS — GDPR-compliant without Google. LaTeX specification (DigitaLab SARL scenario, 5 phases). Exploring <b>OpenVAS</b> and <b>Lynis</b> for Linux security auditing.`,
                ru: `<b>pfSense</b>: комплексный сетевой экран, правила NAT, VPN. <b>Matomo Analytics</b>: аналитика на собственном VPS, соответствующая GDPR. Аудит безопасности с помощью <b>Lynis</b>.`,
                de: `<b>pfSense</b>: komplette Netzwerk-Firewall, NAT-Regeln, VPN. <b>Matomo Analytics</b>: selbstgehostete Analysen auf VPS, DSGVO-konform. Sicherheitsaudit mit <b>Lynis</b>.`
            },
            stack: ['pfSense', 'Matomo', 'OpenVAS', 'Lynis', 'LaTeX', 'Nginx'],
            image: 'assets/images/domains/pfsense/pfsense.png',
            link: { url: 'https://matomo.services-ztf.com', label: { fr: 'Voir Matomo live', en: 'See Matomo live', ru: 'Открыть Matomo', de: 'Matomo live ansehen' } },
            domain_link: { url: 'domains/securite.html', label: { fr: 'Sécurité & Analyse →', en: 'Security & Analytics →', ru: 'Безопасность и Аналитика →', de: 'Sicherheit & Analysen →' } },
            screenshots: [
                { src: 'assets/images/domains/pfsense/pfsense1.png',  label: { fr: 'pfSense dashboard', en: 'pfSense dashboard', ru: 'Дашборд pfSense', de: 'pfSense Dashboard' } },
                { src: 'assets/images/domains/matomo/matomo1.png',    label: { fr: 'Matomo analytics', en: 'Matomo analytics', ru: 'Аналитика Matomo', de: 'Matomo Analytics' } },
                { src: 'assets/images/domains/matomo/matomo2.png',    label: { fr: 'Statistiques', en: 'Statistics', ru: 'Статистика', de: 'Statistiken' } },
                { src: 'assets/images/domains/matomo/matomo3.png',    label: { fr: 'Rapports', en: 'Reports', ru: 'Отчеты', de: 'Berichte' } }
            ]
        },
   
        // ── BLOC 11 : Radio TV Web N°14 ──────────────────────────
        {
            id: 'radio-tv-web',
            side: 'left',
            badge: {
                icon: '📺',
                label: { fr: 'Projet Académique — Chef de Projet', en: 'Academic Project — Project Lead', ru: 'Академический проект — Руководитель', de: 'Akademisches Projekt — Projektleiter' },
                cls: 'streaming'
            },
            title: {
                fr: 'Radio Télévision Web N°14 — 6 Chaînes Live',
                en: 'Radio Television Web N°14 — 6 Live Channels',
                ru: 'Радио Телевидение Web №14 — 6 прямых эфиров',
                de: 'Radio Fernsehen Web N°14 — 6 Live-Kanäle'
            },
            text: {
                fr: `Plateforme de diffusion institutionnelle <b>24h/24 et 7j/7</b>, pilotée en tant que <b>Chef de projet & Scrum Master</b> sur une équipe de <b>15 membres</b> (ESTLC 2025–2026). <b>6 chaînes indépendantes</b> : TAMBA TV (n°10), ESTLC TV (n°20), MESSI TV (n°25) + 3 radios. Live depuis smartphone/webcam/OBS, bibliothèque multimédia, playlist automatique, 4 rôles admin. Modèle SaaS : abonnements + espaces publicitaires + lives payants. Propriété totale des contenus, sans dépendance YouTube/Twitch.`,
                en: `Institutional broadcast platform <b>24/7</b>, led as <b>Project Lead & Scrum Master</b> with a team of <b>15 members</b> (ESTLC 2025–2026). <b>6 independent channels</b>: TAMBA TV (n°10), ESTLC TV (n°20), MESSI TV (n°25) + 3 radios. Live from smartphone/webcam/OBS, multimedia library, automatic playlist, 4 admin roles. SaaS model: subscriptions + ad slots + paid lives. Full content ownership, no YouTube/Twitch dependency.`,
                ru: `Институциональная вещательная платформа <b>24/7</b>. Руководил проектом как <b>Scrum Master</b> в команде из <b>15 человек</b>. <b>6 каналов</b>: TAMBA TV, ESTLC TV, MESSI TV + 3 радиостанции. Прямые трансляции со смартфона/OBS, медиатека, авто-плейлист, 4 уровня доступа. SaaS-модель: подписки + реклама + платные трансляции.`,
                de: `Institutionelle <b>24/7</b>-Sendelösung als <b>Projektleiter & Scrum Master</b> mit einem Team von <b>15 Mitgliedern</b> (ESTLC 2025–2026). <b>6 unabhängige Kanäle</b>: TAMBA TV, ESTLC TV, MESSI TV + 3 Radios. Live über Smartphone/OBS, Mediathek, Auto-Playlist, 4 Admin-Rollen. SaaS-Modell: Abos + Werbeflächen + kostenpflichtige Lives.`
            },
            stack: ['Node.js', 'Mediasoup', 'WebRTC', 'Socket.IO', 'OBS', 'Scrum', 'UML'],
            image: 'assets/images/projects/radio-tv-web/radio-tv-web.png',
            link: null,
            domain_link: { url: 'domains/streaming.html', label: { fr: 'Voir Streaming & WebRTC →', en: 'See Streaming & WebRTC →', ru: 'Стриминг и WebRTC →', de: 'Streaming & WebRTC →' } }
        },


        // ── BLOC 13 : Lingua MMPB AI ─────────────────────────────
        {
            id: 'lingua-ai',
            side: 'right',
            badge: {
                icon: '🗣️',
                label: { fr: 'IA & Traitement du Langage', en: 'AI & Language Processing', ru: 'ИИ и Обработка языка', de: 'KI & Sprachverarbeitung' },
                cls: 'ia'
            },
            title: {
                fr: 'Lingua MMPB AI — Voix, Traduction & Rapports',
                en: 'Lingua MMPB AI — Voice, Translation & Reports',
                ru: 'Lingua MMPB AI — Голос, Перевод и Отчёты',
                de: 'Lingua MMPB AI — Sprache, Übersetzung & Berichte'
            },
            text: {
                fr: `Plateforme IA déployée sur <code>mmpb-l.ai.services-ztf.com</code>. <b>Speech-to-text</b> en français (Web Speech API) avec activation par mots-clés. <b>Traduction automatique</b> multilingue. <b>Génération de rapports PDF</b> avec templates customisables et preview temps réel. <b>Dictée vocale</b> intégrée directement dans les formulaires. Idéale pour professionnels pressés qui veulent dicter leurs comptes rendus plutôt que les taper.`,
                en: `AI platform deployed at <code>mmpb-l.ai.services-ztf.com</code>. French <b>speech-to-text</b> (Web Speech API) with keyword activation. <b>Multilingual automatic translation</b>. <b>PDF report generation</b> with customizable templates and real-time preview. <b>Voice dictation</b> built directly into forms. Perfect for busy professionals who prefer dictating reports over typing them.`,
                ru: `ИИ-платформа на <code>mmpb-l.ai.services-ztf.com</code>. <b>Преобразование речи в текст</b> на французском. <b>Многоязычный перевод</b>. <b>Генерация PDF-отчётов</b> с настраиваемыми шаблонами. <b>Голосовой ввод</b> в формах. Для профессионалов, предпочитающих диктовку отчётов.`,
                de: `KI-Plattform auf <code>mmpb-l.ai.services-ztf.com</code>. Französische <b>Spracherkennung</b> (Web Speech API) mit Schlüsselwort-Aktivierung. <b>Mehrsprachige Übersetzung</b>. <b>PDF-Berichtsgenerierung</b> mit anpassbaren Vorlagen. <b>Sprachdiktat</b> direkt in Formularen.`
            },
            stack: ['Flask', 'Web Speech API', 'Python', 'JavaScript', 'PDF', 'NLP'],
            image: 'assets/images/projects/lingua-ai/lingua.png',
            link: { url: 'https://mmpb-l.ai.services-ztf.com', label: { fr: 'Voir Lingua AI live', en: 'See Lingua AI live', ru: 'Открыть Lingua AI', de: 'Lingua AI live ansehen' } },
            domain_link: { url: 'domains/ia.html', label: { fr: 'Tous les projets IA →', en: 'All AI projects →', ru: 'Все проекты ИИ →', de: 'Alle KI-Projekte →' } }
        },

        // ── BLOC 14 : BNM Integrity ──────────────────────────────
        {
            id: 'bnm-integrity',
            side: 'left',
            badge: {
                icon: '🛒',
                label: { fr: 'E-commerce — CMS Headless', en: 'E-commerce — Headless CMS', ru: 'Электронная коммерция — Headless CMS', de: 'E-Commerce — Headless CMS' },
                cls: 'web'
            },
            title: {
                fr: 'BNM Integrity — E-commerce Strapi v5 + Next.js 16',
                en: 'BNM Integrity — E-commerce Strapi v5 + Next.js 16',
                ru: 'BNM Integrity — Интернет-магазин Strapi v5 + Next.js 16',
                de: 'BNM Integrity — E-Commerce Strapi v5 + Next.js 16'
            },
            text: {
                fr: `Plateforme e-commerce avec architecture <b>CMS headless</b>. <b>Strapi v5</b> en backend — types de contenu custom (Technologie, Shooting, Alimentation), API REST auto-générée, gestion médias. <b>Next.js 16</b> en frontend avec SSR/SSG. Roadmap intégration <b>CinetPay</b> pour le paiement adapté au marché camerounais (mobile money, Orange Money, MTN Mobile Money). Guide déploiement <b>LaTeX/PDF</b> produit.`,
                en: `E-commerce platform with <b>headless CMS</b> architecture. <b>Strapi v5</b> as backend — custom content types (Technology, Shooting, Food), auto-generated REST API, media management. <b>Next.js 16</b> as frontend with SSR/SSG. <b>CinetPay</b> payment integration roadmap for the Cameroonian market (mobile money, Orange Money, MTN). <b>LaTeX/PDF</b> deployment guide produced.`,
                ru: `Платформа e-commerce с архитектурой <b>headless CMS</b>. <b>Strapi v5</b> как бэкенд — пользовательские типы контента, REST API. <b>Next.js 16</b> как фронтенд с SSR/SSG. Интеграция <b>CinetPay</b> для оплаты на камерунском рынке.`,
                de: `E-Commerce-Plattform mit <b>Headless-CMS</b>-Architektur. <b>Strapi v5</b> als Backend — eigene Inhaltstypen, auto-generierte REST API. <b>Next.js 16</b> als Frontend mit SSR/SSG. <b>CinetPay</b>-Zahlungsintegration für den kamerunischen Markt.`
            },
            stack: ['Strapi v5', 'Next.js 16', 'React', 'Node.js', 'CinetPay', 'LaTeX'],
            image: 'assets/images/projects/bnm-integrity/bnm.png',
            link: { url: 'https://bnm-integrity.services-ztf.com', label: { fr: 'Voir BNM live', en: 'See BNM live', ru: 'Открыть BNM', de: 'BNM live ansehen' } },
            domain_link: { url: 'domains/web.html', label: { fr: 'Tous les projets Web →', en: 'All Web projects →', ru: 'Все веб-проекты →', de: 'Alle Web-Projekte →' } }
        },

	// ── BLOC 15a : Share Screen ──────────────────────────────
	{
	    id: 'share-screen',
	    side: 'right',
	    badge: {
		icon: '🖥️',
		label: { fr: 'WebRTC — Réseau Local', en: 'WebRTC — Local Network', ru: 'WebRTC — Локальная сеть', de: 'WebRTC — Lokales Netzwerk' },
		cls: 'streaming'
	    },
	    title: {
		fr: 'ESTLC Share Screen — Né d\'une panne de vidéoprojecteur',
		en: 'ESTLC Share Screen — Born from a Broken Projector',
		ru: 'ESTLC Share Screen — Рождён из поломки проектора',
		de: 'ESTLC Share Screen — Entstanden aus einem Projektorausfall'
	    },
	    text: {
		fr: `Problème réel en cours : le vidéoprojecteur tombe en panne. Solution immédiate : une application de <b>partage d'écran 100% local</b>, sans internet, via WebRTC. Chaque participant ouvre l'URL sur le réseau WiFi commun et voit l'écran en direct. <b>Aucune installation, aucune base de données.</b> Fonctionnalités avancées : <b>audio mesh P2P</b> (tout le monde s'entend), modération (couper les micros, mains levées), chat public/privé avec envoi de fichiers, <b>prise de notes avec export PDF</b>, streaming de fichiers locaux (vidéo, audio, images). Déployé sur <code>share-screen.services-ztf.com</code>.`,
		en: `Real problem in class: the projector breaks down. Immediate solution: a <b>100% local screen sharing</b> app, no internet needed, via WebRTC. Every participant opens the URL on the shared WiFi and sees the screen live. <b>No install, no database.</b> Advanced features: <b>P2P audio mesh</b> (everyone hears each other), moderation (mute mics, raise hands), public/private chat with file sharing, <b>note-taking with PDF export</b>, local file streaming (video, audio, images). Deployed at <code>share-screen.services-ztf.com</code>.`,
		ru: `Реальная проблема в классе: проектор сломался. Немедленное решение: приложение <b>локального показа экрана</b>, без интернета, через WebRTC. Все участники открывают URL в общем WiFi и видят экран в реальном времени. <b>Без установки, без базы данных.</b> Продвинутые функции: <b>P2P аудио меш</b>, модерация микрофонов, чат с файлами, <b>заметки с экспортом PDF</b>. Развёрнуто на <code>share-screen.services-ztf.com</code>.`,
		de: `Echtes Problem im Unterricht: Der Projektor fällt aus. Sofortige Lösung: eine <b>100% lokale Bildschirmfreigabe</b> per WebRTC, kein Internet nötig. Alle Teilnehmer öffnen die URL im gemeinsamen WLAN und sehen den Bildschirm live. <b>Keine Installation, keine Datenbank.</b> Erweiterte Funktionen: <b>P2P Audio-Mesh</b>, Mikrofonsteuerung, Chat mit Dateiübertragung, <b>Notizen mit PDF-Export</b>. Bereitgestellt auf <code>share-screen.services-ztf.com</code>.`
	    },
	    stack: ['WebRTC', 'Socket.IO', 'Node.js', 'Express', 'MediaStream API'],
	    image: 'assets/images/projects/share-screen/share-screen.png',
	    link: { url: 'https://share-screen.services-ztf.com', label: { fr: 'Voir Share Screen live', en: 'See Share Screen live', ru: 'Открыть Share Screen', de: 'Share Screen live ansehen' } },
	    domain_link: { url: 'domains/streaming.html', label: { fr: 'Tous les projets Streaming →', en: 'All Streaming projects →', ru: 'Все проекты стриминга →', de: 'Alle Streaming-Projekte →' } }
	},

	// ── BLOC 15b : VoIP P2P ──────────────────────────────────
	{
	    id: 'voip-p2p',
	    side: 'left',
	    badge: {
		icon: '📞',
		label: { fr: 'VoIP — TP Scolaire WebRTC', en: 'VoIP — WebRTC School Project', ru: 'VoIP — Учебный проект WebRTC', de: 'VoIP — WebRTC Schulprojekt' },
		cls: 'streaming'
	    },
	    title: {
		fr: 'VoIP P2P — Quand je découvre WebRTC au lieu d\'Asterisk',
		en: 'VoIP P2P — Discovering WebRTC Instead of Asterisk',
		ru: 'VoIP P2P — Открытие WebRTC вместо Asterisk',
		de: 'VoIP P2P — WebRTC entdeckt statt Asterisk'
	    },
	    text: {
		fr: `TP scolaire ESTLC (Groupe 6) : téléphonie d'entreprise. Tous utilisent <b>Asterisk</b> — moi je cherche, je tombe sur <b>WebRTC</b>, et je construis tout from scratch. Appels audio <b>1-to-1 peer-to-peer</b>, <b>mode broadcast</b> (1 speaker → N listeners muets, sans SFU), gestion des contacts, historique des appels (entrants, sortants, manqués), profils utilisateurs avec photo et sonnerie personnalisée, <b>statuts temps réel</b> (en ligne, en appel, hors ligne). Auth par identifiant unique. Base <b>SQLite</b> avec 4 tables. Fix de déconnexion sur redirects, refacto en architecture modulaire. Architecture de <b>traduction audio temps réel</b> explorée en roadmap : pipeline Deepgram STT → DeepL → ElevenLabs TTS.`,
		en: `ESTLC school project (Group 6): enterprise telephony. Everyone uses <b>Asterisk</b> — I research, discover <b>WebRTC</b>, and build everything from scratch. <b>1-to-1 P2P audio calls</b>, <b>broadcast mode</b> (1 speaker → N muted listeners, no SFU), contacts management, call history (incoming, outgoing, missed), user profiles with custom photo and ringtone, <b>real-time statuses</b> (online, in-call, offline). Unique ID auth. <b>SQLite</b> DB with 4 tables. Disconnection fix on redirects, refactored into modular architecture. <b>Real-time audio translation</b> explored in roadmap: Deepgram STT → DeepL → ElevenLabs TTS pipeline.`,
		ru: `Учебный TP ESTLC (Группа 6): корпоративная телефония. Все используют <b>Asterisk</b> — я исследую, нахожу <b>WebRTC</b> и строю всё с нуля. <b>P2P аудиозвонки 1-на-1</b>, <b>режим вещания</b> (1 говорящий → N слушателей, без SFU), управление контактами, история звонков, профили с фото и рингтоном, <b>статусы в реальном времени</b>. Auth по уникальному ID. БД <b>SQLite</b> с 4 таблицами. В роадмапе: <b>перевод аудио в реальном времени</b> — Deepgram STT → DeepL → ElevenLabs TTS.`,
		de: `ESTLC Schulprojekt (Gruppe 6): Unternehmenstelefonie. Alle nutzen <b>Asterisk</b> — ich recherchiere, entdecke <b>WebRTC</b> und baue alles von Grund auf. <b>1-zu-1 P2P-Audioanrufe</b>, <b>Broadcast-Modus</b> (1 Sprecher → N stille Zuhörer, kein SFU), Kontaktverwaltung, Anrufverlauf, Nutzerprofile mit Foto und Klingelton, <b>Echtzeit-Status</b>. Eindeutige ID-Authentifizierung. <b>SQLite</b>-DB mit 4 Tabellen. Geplant: <b>Echtzeit-Audio-Übersetzung</b> — Deepgram STT → DeepL → ElevenLabs TTS.`
	    },
	    stack: ['WebRTC', 'Socket.IO', 'Node.js', 'Express', 'SQLite', 'Multer'],
	    image: 'assets/images/projects/voip-p2p/voip.png',
	    link: null,
	    domain_link: { url: 'domains/streaming.html', label: { fr: 'Tous les projets Streaming →', en: 'All Streaming projects →', ru: 'Все проекты стриминга →', de: 'Alle Streaming-Projekte →' } }
	},

        // ── BLOC 16 : MMPB Cloud Services ────────────────────────
        {
            id: 'mmpb-cloud',
            side: 'right',
            badge: {
                icon: '☁️',
                label: { fr: 'Hébergement Automatisé', en: 'Automated Hosting', ru: 'Автоматизированный хостинг', de: 'Automatisiertes Hosting' },
                cls: 'devops'
            },
            title: {
                fr: 'MMPB Cloud Services — Hébergement Web Automatisé',
                en: 'MMPB Cloud Services — Automated Web Hosting',
                ru: 'MMPB Cloud Services — Автоматизированный веб-хостинг',
                de: 'MMPB Cloud Services — Automatisiertes Web-Hosting'
            },
            text: {
                fr: `Plateforme Flask d'hébergement web automatisé. Architecture <b>Blueprints Flask</b> par type de projet, modules partagés. <b>Nginx auto-configuré</b> par projet, <b>SSL Let's Encrypt</b> séparé du déploiement. Script <code>sync.sh</code> avec <b>sshpass</b> pour rsync automatisé sans interaction. Gère l'intégralité des sites de <code>*.services-ztf.com</code> — 15+ applications actives déployées et maintenues en production sur <b>Contabo VPS Ubuntu 22.04</b>, <b>OVH</b> et <b>o2switch</b>.`,
                en: `Flask automated web hosting platform. <b>Flask Blueprints</b> architecture by project type, shared modules. <b>Auto-configured Nginx</b> per project, <b>Let's Encrypt SSL</b> separate from deployment. <code>sync.sh</code> script with <b>sshpass</b> for unattended rsync. Manages all <code>*.services-ztf.com</code> sites — 15+ active apps deployed and maintained in production on <b>Contabo VPS Ubuntu 22.04</b>, <b>OVH</b> and <b>o2switch</b>.`,
                ru: `Платформа автоматизированного хостинга Flask. Архитектура <b>Flask Blueprints</b> по типу проекта. <b>Авто-настройка Nginx</b>, <b>SSL Let's Encrypt</b>. Скрипт <code>sync.sh</code> с <b>sshpass</b> для автоматической синхронизации. 15+ приложений на <b>Contabo VPS</b>, <b>OVH</b> и <b>o2switch</b>.`,
                de: `Automatisierte Flask-Web-Hosting-Plattform. <b>Flask-Blueprints</b>-Architektur nach Projekttyp. <b>Auto-konfiguriertes Nginx</b>, <b>Let's Encrypt SSL</b>. <code>sync.sh</code>-Skript mit <b>sshpass</b> für automatisches rsync. 15+ aktive Apps auf <b>Contabo VPS</b>, <b>OVH</b> und <b>o2switch</b>.`
            },
            stack: ['Flask', 'Nginx', 'Certbot', 'rsync', 'sshpass', 'PM2', 'Bash'],
            image: 'assets/images/projects/mmpb-cloud/cloud.png',
            link: null,
            domain_link: { url: 'domains/devops.html', label: { fr: 'DevOps & Admin Linux →', en: 'DevOps & Linux Admin →', ru: 'DevOps и Linux →', de: 'DevOps & Linux →' } }
        },

        // ── BLOC 17 : Obseques GPK + Module Pressing ────────────
        {
            id: 'services-locaux',
            side: 'right',
            badge: {
                icon: '🇨🇲',
                label: { fr: 'Services Locaux Cameroun', en: 'Local Cameroon Services', ru: 'Местные сервисы Камерун', de: 'Lokale Dienstleistungen Kamerun' },
                cls: 'web'
            },
            title: {
                fr: 'Services Locaux — Obseques GPK & Module Pressing',
                en: 'Local Services — Obseques GPK & Laundry Module',
                ru: 'Местные сервисы — Объявления и химчистка',
                de: 'Lokale Dienste — Traueranzeigen & Wäscherei'
            },
            text: {
                fr: `<b>Obseques GPK</b> : première application de streaming live que j'ai déployée en production — diffusion d'offices funèbres et de cérémonies religieuses pour des familles à distance. Déployée sur <code>obseques-gpk.services-ztf.com</code>. <b>Module Pressing/Laverie</b> : géolocalisation double (IP-based + GPS), algorithme <b>Haversine</b> pour calcul de distance, carte interactive <b>Leaflet.js + OpenStreetMap + Nominatim</b>, UI mobile à onglets. Vision : plateforme multi-services (location de véhicules, chambres, laverie).`,
                en: `<b>Obseques GPK</b>: my first live streaming app deployed in production — broadcasting funeral services and religious ceremonies for remote families. Deployed at <code>obseques-gpk.services-ztf.com</code>. <b>Laundry/Pressing Module</b>: dual geolocation (IP-based + GPS), <b>Haversine</b> distance calculation algorithm, interactive <b>Leaflet.js + OpenStreetMap + Nominatim</b> map, mobile tab UI. Vision: multi-service platform (vehicle rental, room rental, laundry).`,
                ru: `<b>Obseques GPK</b>: моё первое живое потоковое приложение в продакшне — трансляция похоронных служб. <b>Модуль химчистки</b>: двойная геолокация, алгоритм <b>Haversine</b>, интерактивная карта <b>Leaflet.js</b>. Видение: многосервисная платформа.`,
                de: `<b>Obseques GPK</b>: meine erste Live-Streaming-App in Produktion — Übertragung von Trauerfeiern. <b>Wäscherei-Modul</b>: doppelte Geolokalisierung, <b>Haversine</b>-Algorithmus, interaktive <b>Leaflet.js</b>-Karte. Vision: Multi-Service-Plattform.`
            },
            stack: ['Flask', 'WebRTC', 'Leaflet.js', 'OpenStreetMap', 'Nominatim', 'Haversine'],
            image: 'assets/images/projects/obseques/obseques.png',
            link: { url: 'https://obseques-gpk.services-ztf.com', label: { fr: 'Voir Obseques GPK', en: 'See Obseques GPK', ru: 'Открыть Obseques GPK', de: 'Obseques GPK ansehen' } },
            domain_link: { url: 'domains/web.html', label: { fr: 'Tous les projets Web →', en: 'All Web projects →', ru: 'Все проекты →', de: 'Alle Projekte →' } }
        }
   ];

    /* ============================================================
       DONNÉES — ACTIVITÉS & TIMELINE
       ============================================================ */
    const ACTIVITIES = [
        { icon: '💻', key: 'activities.web', color: '#3B82F6' },
        { icon: '🎨', key: 'activities.design', color: '#EC4899' },
        { icon: '🖥️', key: 'activities.admin', color: '#10B981' },
        { icon: '🤖', key: 'activities.iot', color: '#F59E0B' },
        { icon: '🎯', key: 'activities.consulting', color: '#8B5CF6' },
        { icon: '🚀', key: 'activities.innovation', color: '#EF4444' },
        { icon: '📊', key: 'activities.analytics', color: '#6366F1' },
        { icon: '🌐', key: 'activities.community', color: '#14B8A6' },
        { icon: '⚡', key: 'activities.multi_os', color: '#F43F5E' }
    ];

    const TIMELINE = [
        { year: '2003', icon: 'fas fa-baby', key: 'timeline.birth' },
        { year: '2014', icon: 'fas fa-school', key: 'timeline.primary' },
        { year: '2017', icon: 'fas fa-graduation-cap', key: 'timeline.middle' },
        { year: '2022', icon: 'fas fa-university', key: 'timeline.highschool' },
        { year: '2024', icon: 'fas fa-laptop-code', key: 'timeline.university' },
        { year: '2025+', icon: 'fas fa-rocket', key: 'timeline.future' }
    ];

    /* ============================================================
       GÉNÉRATEUR — UN BLOC
       ============================================================ */
    function makeBloc(bloc) {
        const l   = lang;
        // Fallback cascade: Selected Lang -> English -> French
        const t   = bloc.text[l]   || bloc.text.en  || bloc.text.fr;
        const tit = bloc.title[l]  || bloc.title.en || bloc.title.fr;
        const bdg = bloc.badge.label[l] || bloc.badge.label.en || bloc.badge.label.fr;

        const stackHTML = bloc.stack
            .map(s => `<span class="tech-badge">${s}</span>`)
            .join('');

        const liveBtn = bloc.link
            ? `<a href="${bloc.link.url}" class="bloc-link bloc-link-primary"
                  target="_blank" rel="noopener">
                   <span>${bloc.link.label[l] || bloc.link.label.fr}</span>
                   <i class="fas fa-external-link-alt"></i>
               </a>`
            : '';

        const domainBtn = bloc.domain_link
            ? `<a href="${bloc.domain_link.url}" class="bloc-link bloc-link-outline">
                   <span>${bloc.domain_link.label[l] || bloc.domain_link.label.fr}</span>
                   <i class="fas fa-arrow-right"></i>
               </a>`
            : '';

        const imageHTML = `
            <div class="bloc-image">
                <img src="${bloc.image}" alt="${tit}" loading="lazy"
                     onerror="this.parentElement.innerHTML='<div class=\\'bloc-image-placeholder\\'>${bloc.badge.icon}</div>'">
            </div>`;

        const contentHTML = `
            <div class="bloc-content">
                <div class="bloc-badge bloc-badge--${bloc.badge.cls}">
                    ${bloc.badge.icon} ${bdg}
                </div>
                <h3 class="bloc-title">${tit}</h3>
                <p class="bloc-text">${t}</p>
                <div class="tech-badges">${stackHTML}</div>
                <div class="bloc-actions">
                    ${liveBtn}
                    ${domainBtn}
                </div>
            </div>`;

        const screenshotsHTML = bloc.screenshots && bloc.screenshots.length
            ? `<div class="bloc-screenshots">
                   ${bloc.screenshots.map(s => `
                   <div class="screenshot-frame fade-in-up">
                       <img src="${s.src}" alt="${s.label[l] || s.label.fr}" loading="lazy"
                            onerror="this.parentElement.style.display='none'">
                       <div class="screenshot-label">${s.label[l] || s.label.fr}</div>
                   </div>`).join('')}
               </div>`
            : '';

        return `
        <div class="influence-bloc ${bloc.side === 'left' ? 'bloc-left' : 'bloc-right'} fade-in-up" id="bloc-${bloc.id}">
            ${imageHTML}
            ${contentHTML}
        </div>
        ${screenshotsHTML}`;
    }

    /* ============================================================
       GÉNÉRATEUR — DOMAIN CARD
       ============================================================ */
    function makeDomainsGrid() {
        const domains = window.DOMAINS || [];
        if (!domains.length) return '';
        return domains.map((d, i) => {
            const count = (window.PROJECTS || []).filter(p => p.domain === d.id).length;
            const name = d.name[lang] || d.name.fr;
            const desc = d.desc[lang] || d.desc.fr;
            return `
            <div class="domain-card fade-in-up stagger-${(i % 4) + 1}"
                 style="--domain-color:${d.color}"
                 onclick="location.href='${d.url}'"
                 role="button" tabindex="0"
                 aria-label="${name}">
                <div class="domain-icon">${d.icon}</div>
                <div class="domain-name">${name}</div>
                <div class="domain-count">${count} projet${count !== 1 ? 's' : ''}</div>
                <div class="domain-desc">${desc}</div>
            </div>`;
        }).join('');
    }

    function makeActivitiesGrid() {
        return ACTIVITIES.map((a, i) => {
            const title = (window.TRANSLATIONS[lang] && window.TRANSLATIONS[lang][a.key]) 
                        || (window.TRANSLATIONS.fr && window.TRANSLATIONS.fr[a.key]) || a.key;
            const desc  = (window.TRANSLATIONS[lang] && window.TRANSLATIONS[lang][`${a.key}_desc`]) 
                        || (window.TRANSLATIONS.fr && window.TRANSLATIONS.fr[`${a.key}_desc`]) || '';

            return `
            <div class="activity-card fade-in-up stagger-${(i % 3) + 1}">
                <div class="activity-icon" style="background:${a.color}15; color:${a.color}">${a.icon}</div>
                <h3 data-translate="${a.key}">${title}</h3>
                <p data-translate="${a.key}_desc" style="font-size:0.9rem; color:var(--text-secondary)">${desc}</p>
            </div>
        `;}).join('');
    }

    function makeTimeline() {
        return TIMELINE.map((item, i) => {
            const title = (window.TRANSLATIONS[lang] && window.TRANSLATIONS[lang][`${item.key}.title`]) 
                        || (window.TRANSLATIONS.fr && window.TRANSLATIONS.fr[`${item.key}.title`]) || '';
            const text  = (window.TRANSLATIONS[lang] && window.TRANSLATIONS[lang][`${item.key}.text`]) 
                        || (window.TRANSLATIONS.fr && window.TRANSLATIONS.fr[`${item.key}.text`]) || '';

            return `
            <div class="timeline-item fade-in-up">
                <div class="timeline-dot"><i class="${item.icon}"></i></div>
                <div class="timeline-content">
                    <div class="timeline-year">${item.year}</div>
                    <h4 data-translate="${item.key}.title">${title}</h4>
                    <p data-translate="${item.key}.text">${text}</p>
                </div>
            </div>
        `;}).join('');
    }

    /* ============================================================
       INJECTION DANS #home-dynamic SEULEMENT
       ============================================================ */
    target.innerHTML = `

    <!-- ── BLOCS ALTERNÉS ──────────────────────────────────── -->
    <section class="section section-blocs">
        <div class="section-inner">
            <div class="section-header">
                <div class="section-tag" data-translate="section.realisations_tag"></div>
                <h2 class="fade-in" data-translate="section.projects_expertise_title"></h2>
                <p class="fade-in stagger-1" data-translate="section.projects_expertise_subtitle"
                   style="color:var(--text-secondary)">
                </p>
            </div>
            <div class="influence-blocks">
                ${BLOCS.map(b => makeBloc(b)).join('')}
            </div>
        </div>
    </section>

    <!-- ── ACTIVITÉS ───────────────────────────────────────── -->
    <section class="section section-activities" style="background: var(--bg-alt)">
        <div class="section-inner">
            <div class="section-header">
                <div class="section-tag" data-translate="section.activities_tag"></div>
                <h2 class="fade-in" data-translate="activities.title">Mes Activités</h2>
            </div>
            <div class="activities-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:2rem;">
                ${makeActivitiesGrid()}
            </div>
        </div>
    </section>

    <!-- ── TIMELINE ────────────────────────────────────────── -->
    <section class="section">
        <div class="section-inner">
            <div class="section-header">
                <div class="section-tag" data-translate="section.history_tag"></div>
                <h2 class="fade-in" data-translate="timeline.title">Mon Parcours</h2>
            </div>
            <div class="timeline-v2">
                ${makeTimeline()}
            </div>
        </div>
    </section>

    <!-- ── DOMAINES ────────────────────────────────────────── -->
    <section class="section">
        <div class="section-inner">
            <div class="section-header">
                <div class="section-tag" data-translate="section.expertise_tag"></div>
                <h2 class="fade-in" data-translate="section.domains">Mes domaines</h2>
                <p class="fade-in stagger-1" data-translate="section.hint"
                   style="color:var(--text-secondary)">
                    Cliquez sur un domaine pour voir tous les projets associés
                </p>
            </div>
            <div class="domains-grid">${makeDomainsGrid()}</div>
        </div>
    </section>

    <!-- ── CTA ─────────────────────────────────────────────── -->
    <section class="section section-cta">
        <div class="section-inner">
            <div class="cta-box fade-in" data-translate-title="cta.title">
                <h2 data-translate="cta.title"></h2>
                <p data-translate="cta.subtitle"></p>
                <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:2rem">
                    <a class="btn-primary" href="contact.html">
                        <i class="fas fa-paper-plane"></i> <span data-translate="hero.cta2"></span>
                    </a>
                    <a class="btn-outline" href="https://wa.me/237673485193"
                       target="_blank" rel="noopener">
                        <i class="fab fa-whatsapp"></i> <span data-translate="contact.whatsapp"></span>
                    </a>
                </div>
            </div>
        </div>
    </section>`;

    /* ── Re-appliquer traductions sur les nouveaux éléments ── */
    if (window.translator) window.translator._apply(lang);

    /* ── IntersectionObserver — animations fade ──────────────── */
    const fadeObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                fadeObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    /* Observer aussi les éléments statiques (hero, stats, social) */
    document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => fadeObs.observe(el));

    /* ── Compteurs animés sur les stat-cards statiques ────────── */
    const countObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el     = e.target;
            const goal   = parseInt(el.dataset.count) || 0;
            const suffix = el.dataset.suffix || '';
            let cur = 0;
            const step = goal / 60;
            const timer = setInterval(() => {
                cur = Math.min(cur + step, goal);
                el.textContent = Math.floor(cur) + suffix;
                if (cur >= goal) {
                    el.textContent = goal + suffix;
                    clearInterval(timer);
                }
            }, 20);
            countObs.unobserve(el);
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

    /* ── Rechargement au changement de langue ─────────────────── */
    document.addEventListener('languageChanged', (e) => {
        const nl = e.detail.language;

        /* Blocs */
        BLOCS.forEach(bloc => {
            const el = document.getElementById(`bloc-${bloc.id}`);
            if (!el) return;
            const titleEl  = el.querySelector('.bloc-title');
            const textEl   = el.querySelector('.bloc-text');
            const badgeEl  = el.querySelector('.bloc-badge');
            const liveBtnEl   = el.querySelector('.bloc-link-primary span');
            const domainBtnEl = el.querySelector('.bloc-link-outline span');
            if (titleEl)    titleEl.textContent  = bloc.title[nl]             || bloc.title.fr;
            if (textEl)     textEl.innerHTML      = bloc.text[nl]              || bloc.text.fr;
            if (badgeEl)    badgeEl.innerHTML     = `${bloc.badge.icon} ${bloc.badge.label[nl] || bloc.badge.label.fr}`;
            if (liveBtnEl && bloc.link)
                liveBtnEl.textContent = bloc.link.label[nl]        || bloc.link.label.fr;
            if (domainBtnEl && bloc.domain_link)
                domainBtnEl.textContent = bloc.domain_link.label[nl] || bloc.domain_link.label.fr;

            /* Screenshots */
            if (bloc.screenshots) {
                el.querySelectorAll('.screenshot-label').forEach((lbl, i) => {
                    if (bloc.screenshots[i]) lbl.textContent = bloc.screenshots[i].label[nl] || bloc.screenshots[i].label.fr;
                });
            }
        });

        /* Domain cards */
        document.querySelectorAll('.domain-card').forEach((card, i) => {
            const d = (window.DOMAINS || [])[i];
            if (!d) return;
            const nameEl = card.querySelector('.domain-name');
            const descEl = card.querySelector('.domain-desc');
            if (nameEl) nameEl.textContent = d.name[nl] || d.name.fr;
            if (descEl) descEl.textContent = d.desc[nl] || d.desc.fr;
        });

        /* Activity cards */
        document.querySelectorAll('.activity-card').forEach((card, i) => {
            const a = ACTIVITIES[i];
            if (!a) return;
            const titleEl = card.querySelector('h3');
            const descEl  = card.querySelector('p');
            if (titleEl) titleEl.textContent = (window.TRANSLATIONS[nl] && window.TRANSLATIONS[nl][a.key]) 
                || (window.TRANSLATIONS.fr && window.TRANSLATIONS.fr[a.key]) || a.key;
            if (descEl)  descEl.textContent  = (window.TRANSLATIONS[nl] && window.TRANSLATIONS[nl][`${a.key}_desc`]) 
                || (window.TRANSLATIONS.fr && window.TRANSLATIONS.fr[`${a.key}_desc`]) || '';
        });

        /* Timeline items */
        document.querySelectorAll('.timeline-item').forEach((item, i) => {
            const t = TIMELINE[i];
            if (!t) return;
            const titleEl = item.querySelector('.timeline-content h4');
            const textEl  = item.querySelector('.timeline-content p');
            if (titleEl) titleEl.textContent = (window.TRANSLATIONS[nl] && window.TRANSLATIONS[nl][`${t.key}.title`]) 
                || (window.TRANSLATIONS.fr && window.TRANSLATIONS.fr[`${t.key}.title`]) || '';
            if (textEl)  textEl.textContent  = (window.TRANSLATIONS[nl] && window.TRANSLATIONS[nl][`${t.key}.text`]) 
                || (window.TRANSLATIONS.fr && window.TRANSLATIONS.fr[`${t.key}.text`]) || '';
        });
    });
});
