/* ============================================================
   js/data/projects.js — v2
   Chaque projet peut avoir :
     - screenshot  : image principale (gauche de la book-card)
     - gallery[]   : screenshots supplémentaires sous la card
     - demo_video  : vidéo mp4
     - report      : lien PDF rapport/cahier des charges
     - live_url    : lien vers le site déployé
   ============================================================ */
const PROJECTS = [

    /* ══════════════════════════════════════════════════════════
       DOMAINE : WEB
    ══════════════════════════════════════════════════════════ */
    {
        id: 'voyageiq',
        domain: 'web',
        status: 'developed',
        title: 'VoyageIQ-Pro — ERP Transport Interurbain',
        description: {
            fr: 'Système ERP complet pour agence de transport interurbain. 5 niveaux RBAC (Admin, DG, Chef d\'agence, Superviseur, Auditeur), dashboard KPIs temps réel, gestion flotte/lignes/finances/chauffeurs, espace chauffeur avec carte Leaflet.js, rapports PDF WeasyPrint. Auth par numéro de téléphone (+237). Projet ESTLC × Département Transport & Logistique.',
            en: 'Complete ERP system for intercity transport agency. 5 RBAC levels, real-time KPI dashboard, fleet/finance/driver management, Leaflet.js map, WeasyPrint PDF reports. Phone number auth (+237). ESTLC × Transport & Logistics project.',
            ru: 'Комплексная ERP-система для транспортного агентства. 5 уровней RBAC, дашборд KPI, управление автопарком и финансами, карта Leaflet.js, PDF-отчёты WeasyPrint.',
            de: 'Komplettes ERP-System für Transportunternehmen. 5 RBAC-Ebenen, KPI-Dashboard, Fuhrpark/Finanz-/Fahrerbereich, Leaflet.js-Karte, WeasyPrint-PDF-Berichte.'
        },
        highlights: {
            fr: [
                '5 niveaux RBAC avec héritage de permissions et décorateurs Python',
                'Espace chauffeur complet — historique, stats, localisation Leaflet.js',
                'Moteur d\'alertes automatiques (maintenance, documents expirés)',
                'Rapports PDF générés par WeasyPrint + envoi WhatsApp'
            ],
            en: [
                '5 RBAC levels with permission inheritance and Python decorators',
                'Full driver space — history, stats, Leaflet.js location',
                'Automatic alert engine (maintenance, expired documents)',
                'PDF reports via WeasyPrint + WhatsApp sending'
            ]
        },
        stack: ['Flask', 'SQLAlchemy', 'Leaflet.js', 'WeasyPrint', 'PostgreSQL', 'RBAC', 'Jinja2'],
        screenshot:  'assets/images/projects/voyageiq/cover.png',
        gallery: [],
        demo_video:  'assets/videos/demos/demo-mgp.mp4',
        report:      null,
        live_url:    null
    },

    {
        id: 'football-uy1',
        domain: 'web',
        status: 'deployed',
        title: 'Football UY1 — Gestion Compétition Universitaire',
        description: {
            fr: 'Application de gestion de compétition de football pour l\'Université de Yaoundé I, en phase pilote. Design dark navy/orange, vues publiques et admin complètes. Fix CSS zoom pour le rendu du terrain sur mobile. Galerie matchs, classements, statistiques par équipe.',
            en: 'Football competition management for University of Yaoundé I, pilot phase. Dark navy/orange design, full public + admin views. CSS zoom fix for mobile pitch. Match gallery, standings, team stats.',
            ru: 'Управление футбольными соревнованиями в Университете Яунде I. Дизайн dark navy/orange. Пилотная фаза.',
            de: 'Fußball-Wettbewerbsmanagement für Universität Yaoundé I. Dark navy/orange Design. Pilotphase.'
        },
        highlights: {
            fr: [
                'Phase pilote à l\'Université de Yaoundé I',
                'Fix CSS zoom pour rendu terrain de football sur mobile',
                'Classements et statistiques en temps réel'
            ],
            en: [
                'Pilot phase at University of Yaoundé I',
                'CSS zoom fix for mobile football pitch rendering',
                'Real-time standings and statistics'
            ]
        },
        stack: ['Flask', 'Jinja2', 'SQLite', 'CSS Custom'],
        screenshot:  'assets/images/projects/football-uy1/cover.png',
        gallery: [
            { src: 'assets/images/projects/football-uy1/foot1.png', label: { fr: 'Accueil', en: 'Home', ru: 'Главная', de: 'Startseite' } },
            { src: 'assets/images/projects/football-uy1/foot3.png', label: { fr: 'Classement', en: 'Standings', ru: 'Таблица', de: 'Tabelle' } },
            { src: 'assets/images/projects/football-uy1/foot4.png', label: { fr: 'Équipes', en: 'Teams', ru: 'Команды', de: 'Teams' } },
            { src: 'assets/images/projects/football-uy1/foot5.png', label: { fr: 'Stats', en: 'Stats', ru: 'Статистика', de: 'Statistiken' } },
        ],
        demo_video:  'assets/videos/demos/demo-football.mp4',
        report:      null,
        live_url:    'https://football-uy1.services-ztf.com'
    },

    {
        id: 'cmci-obili',
        domain: 'web',
        status: 'deployed',
        title: 'CMCI Obili — Système Publication Multimédia',
        description: {
            fr: 'Plateforme de publication multimédia pour une église. Upload simultané photos/vidéos/audio/PDF, grille style Facebook, glisser-déposer pour réorganiser, badge miniature. 5 rôles admin, code d\'accès sécurisé, limite 20 publications en accueil avec rotation automatique.',
            en: 'Multimedia publishing platform for a church. Simultaneous photo/video/audio/PDF upload, Facebook-style grid, drag-and-drop reordering. 5 admin roles, secure access code, 20-post limit with auto-rotation.',
            ru: 'Мультимедийная платформа для церкви. Загрузка фото/видео/аудио/PDF, сетка в стиле Facebook, перетаскивание.',
            de: 'Multimedia-Publikationsplattform für eine Kirche. Upload von Fotos/Videos/Audio/PDF, Facebook-ähnliche Galerie.'
        },
        highlights: {
            fr: [
                'Upload multi-fichiers avec aperçu grille style Facebook',
                'Glisser-déposer pour réorganiser + badge miniature automatique',
                'Rotation automatique des 20 publications en page d\'accueil',
                '5 rôles admin avec codes d\'accès sécurisés'
            ],
            en: [
                'Multi-file upload with Facebook-style grid preview',
                'Drag-and-drop reordering + automatic thumbnail badge',
                'Auto-rotation of 20 homepage publications',
                '5 admin roles with secure access codes'
            ]
        },
        stack: ['Flask', 'SQLite', 'JavaScript', 'CSS Grid', 'Drag & Drop API'],
        screenshot:  'assets/images/projects/cmci-obili/cover.png',
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    'https://cmci-obili.services-ztf.com'
    },

    {
        id: 'bnm-integrity',
        domain: 'web',
        status: 'deployed',
        title: 'BNM Integrity — E-commerce Strapi v5 + Next.js 16',
        description: {
            fr: 'Plateforme e-commerce avec architecture CMS headless. Strapi v5 en backend (types de contenu custom, API REST auto-générée), Next.js 16 en frontend avec SSR/SSG. Roadmap intégration CinetPay pour le paiement camerounais (Orange Money, MTN Mobile Money). Guide déploiement LaTeX/PDF produit.',
            en: 'E-commerce with headless CMS architecture. Strapi v5 backend (custom content types, auto REST API), Next.js 16 frontend with SSR/SSG. CinetPay payment roadmap for Cameroonian market. LaTeX/PDF deployment guide.',
            ru: 'E-commerce с headless CMS архитектурой. Strapi v5 бэкенд, Next.js 16 фронтенд. CinetPay для оплаты на камерунском рынке.',
            de: 'E-Commerce mit Headless-CMS. Strapi v5 Backend, Next.js 16 Frontend. CinetPay-Zahlungsintegration für Kamerun.'
        },
        highlights: {
            fr: [
                'Architecture headless : Strapi v5 API + Next.js 16 SSR/SSG',
                'Types de contenu custom (Technologie, Shooting, Alimentation)',
                'Roadmap CinetPay — Orange Money + MTN Mobile Money',
                'Guide déploiement complet produit en LaTeX'
            ],
            en: [
                'Headless architecture: Strapi v5 API + Next.js 16 SSR/SSG',
                'Custom content types (Technology, Shooting, Food)',
                'CinetPay roadmap — Orange Money + MTN Mobile Money',
                'Full deployment guide in LaTeX'
            ]
        },
        stack: ['Strapi v5', 'Next.js 16', 'React', 'Node.js', 'CinetPay', 'LaTeX'],
        screenshot:  'assets/images/projects/bnm-integrity/cover.png',
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    'https://bnm-integrity.services-ztf.com'
    },

    {
        id: 'cacao',
        domain: 'web',
        status: 'deployed',
        title: 'Suivi & Coopérative Cacao',
        description: {
            fr: 'Deux applications pour producteurs de cacao africains. V1 — Calculateur : prix des récoltes en temps réel (humidité, impuretés, prix marché). V2 — Gestion coopérative : suivi production, stocks, calculs automatiques. Développée pour l\'organisation de mon père. Mobile-first, accessible en connexion limitée.',
            en: 'Two apps for African cocoa farmers. V1 — Calculator: real-time harvest price (humidity, impurities, market price). V2 — Cooperative management: production tracking, stock, auto calculations. Built for my father\'s organization.',
            ru: 'Два приложения для производителей какао. V1 — Калькулятор. V2 — Управление кооперативом.',
            de: 'Zwei Apps für Kakaobauern. V1 — Rechner. V2 — Genossenschaftsverwaltung.'
        },
        highlights: {
            fr: [
                'V1 : calcul instantané prix récolte — humidité, impuretés, prix marché',
                'V2 : gestion coopérative de mon père — production + stocks',
                'Mobile-first, accessible en connexion limitée (Cameroun)',
            ],
            en: [
                'V1: instant harvest price — humidity, impurities, market price',
                'V2: management of my father\'s cooperative — production + stocks',
                'Mobile-first, accessible with limited connectivity (Cameroon)',
            ]
        },
        stack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'SQLite'],
        screenshot:  'assets/images/projects/cacao/cacao.png',
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    null
    },

    {
        id: 'cmci-obili', domain: 'web', status: 'deployed',
        title: 'MMPB Cloud Services — Hébergement Automatisé',
        description: {
            fr: 'Plateforme Flask d\'hébergement web automatisé. Blueprints par type de projet, Nginx auto-configuré, SSL Let\'s Encrypt séparé du déploiement. Script sync.sh avec sshpass pour rsync sans interaction. Gère l\'intégralité des sites *.services-ztf.com.',
            en: 'Flask automated web hosting. Blueprints by project type, auto-configured Nginx, Let\'s Encrypt SSL separate from deployment. sync.sh with sshpass for unattended rsync. Manages all *.services-ztf.com sites.',
            ru: 'Автоматизированная Flask-платформа хостинга. Управляет всеми сайтами *.services-ztf.com.',
            de: 'Automatisierte Flask-Hosting-Plattform. Verwaltet alle *.services-ztf.com-Seiten.'
        },
        highlights: {
            fr: [
                'Blueprints Flask par type de projet (Node.js, Flask, PHP...)',
                'Nginx + SSL automatisés par script bash',
                'sync.sh avec sshpass — déploiement sans interaction'
            ],
            en: [
                'Flask Blueprints by project type',
                'Automated Nginx + SSL via bash script',
                'sync.sh with sshpass — unattended deployment'
            ]
        },
        stack: ['Flask', 'Nginx', 'Certbot', 'rsync', 'sshpass', 'PM2', 'Bash'],
        screenshot:  'assets/images/projects/mmpb-cloud/cover.png',
        gallery: [], demo_video: null, report: null, live_url: null
    },

    /* ══════════════════════════════════════════════════════════
       DOMAINE : STREAMING
    ══════════════════════════════════════════════════════════ */
    {
        id: 'mmpb-tv',
        domain: 'streaming',
        status: 'deployed',
        title: 'MMPB TV v3 — WebTV & Appels Vidéo',
        description: {
            fr: 'Plateforme de streaming navigateur sans plugin. Architecture MediaRecorder → Socket.IO → serveur → MediaSource API. Deux Routers Mediasoup SFU isolés (webtvRouter / callRouter), jusqu\'à 20 participants par salle. Fix late-join buffering, fix politique autoplay audio, SSL auto-signé au démarrage.',
            en: 'Plugin-free browser streaming. MediaRecorder → Socket.IO → server → MediaSource API. Two isolated Mediasoup SFU Routers, up to 20 participants. Late-join buffering fix, audio autoplay fix, auto-generated SSL.',
            ru: 'Браузерный стриминг без плагинов. Два изолированных Mediasoup SFU роутера, до 20 участников.',
            de: 'Plugin-freies Browser-Streaming. Zwei isolierte Mediasoup SFU Router, bis zu 20 Teilnehmer.'
        },
        highlights: {
            fr: [
                'Deux Routers Mediasoup SFU isolés : webtvRouter / callRouter',
                'Fix late-join buffering — viewers arrivant après le début du stream',
                'Fix autoplay policy navigateur — "The play() request was interrupted"',
                'SSL auto-signé généré au démarrage (dossier certs/)'
            ],
            en: [
                'Two isolated Mediasoup SFU Routers: webtvRouter / callRouter',
                'Late-join buffering fix — viewers joining after stream start',
                'Browser autoplay policy fix',
                'Auto-generated self-signed SSL at startup'
            ]
        },
        stack: ['Mediasoup', 'Socket.IO', 'Node.js', 'WebRTC', 'MediaRecorder', 'MSE'],
        screenshot:  'assets/images/projects/mmpb-tv/cover.png',
        gallery: [],
        demo_video:  'assets/videos/demos/demo_app.mp4',
        report:      null,
        live_url:    'https://zoomia-mmpb-tv.services-ztf.com'
    },

    {
        id: 'radio-tv-web',
        domain: 'streaming',
        status: 'progress',
        title: 'Radio Télévision Web N°14 — 6 Chaînes Live',
        description: {
            fr: 'Plateforme de diffusion institutionnelle 24h/24 7j/7. Chef de projet & Scrum Master sur une équipe de 15 membres (ESTLC 2025–2026). 6 chaînes indépendantes : TAMBA TV (n°10), ESTLC TV (n°20), MESSI TV (n°25) + 3 radios. Live depuis smartphone/webcam/OBS, bibliothèque multimédia, playlist automatique, 4 rôles admin. Modèle SaaS : abonnements + publicité + lives payants.',
            en: '24/7 institutional broadcast platform. Project lead & Scrum Master for 15 members (ESTLC 2025–2026). 6 channels: TAMBA TV, ESTLC TV, MESSI TV + 3 radios. SaaS model: subscriptions + ads + paid lives.',
            ru: 'Вещательная платформа 24/7. Руководитель проекта в команде 15 человек. 6 каналов. SaaS-модель.',
            de: '24/7-Sendeplattform. Projektleiter für 15 Mitglieder. 6 Kanäle. SaaS-Modell.'
        },
        highlights: {
            fr: [
                'Chef de projet + Scrum Master — équipe 15 membres, 3 sous-groupes',
                '6 chaînes indépendantes numérotées (TV + Radio)',
                'Live depuis smartphone, webcam ou OBS — sans infrastructure lourde',
                'Propriété totale des contenus, sans dépendance YouTube/Twitch'
            ],
            en: [
                'Project lead + Scrum Master — 15-member team, 3 subgroups',
                '6 independent numbered channels (TV + Radio)',
                'Live from smartphone, webcam or OBS',
                'Full content ownership, no YouTube/Twitch dependency'
            ]
        },
        stack: ['Node.js', 'Mediasoup', 'WebRTC', 'Socket.IO', 'OBS', 'Scrum', 'UML'],
        screenshot:  'assets/images/projects/radio-tv-web/cover.png',
        gallery: [],
        demo_video:  null,
        report:      'assets/docs/rapports/rapport_voip_webrtc.pdf',
        live_url:    null
    },

    {
        id: 'voip-p2p',
        domain: 'streaming',
        status: 'deployed',
        title: 'VoIP P2P & Share Screen',
        description: {
            fr: 'Application VoIP pair-à-pair avec mode broadcast (1 speaker → N listeners muets). Fix déconnexion causée par redirects inutiles, refacto modulaire. Architecture traduction audio temps réel explorée (Deepgram STT → DeepL → ElevenLabs TTS). Share Screen WebRTC déployé sur share-screen.services-ztf.com.',
            en: 'P2P VoIP with broadcast mode (1 speaker → N muted listeners). Disconnection fix, modular refactoring. Real-time audio translation explored (Deepgram → DeepL → ElevenLabs). WebRTC screen sharing deployed.',
            ru: 'VoIP с режимом вещания. Исследована архитектура аудио-перевода в реальном времени. Share Screen на WebRTC.',
            de: 'P2P-VoIP mit Broadcast-Modus. Echtzeit-Audio-Übersetzungsarchitektur erkundet. WebRTC-Bildschirmübertragung.'
        },
        highlights: {
            fr: [
                'Mode broadcast — 1 speaker, N listeners automatiquement muets',
                'Fix déconnexion VoIP (redirects inutiles supprimés)',
                'Pipeline Deepgram STT → DeepL → ElevenLabs TTS exploré',
                'Share Screen WebRTC déployé sur share-screen.services-ztf.com'
            ],
            en: [
                'Broadcast mode — 1 speaker, N auto-muted listeners',
                'VoIP disconnection fix (unnecessary redirects removed)',
                'Deepgram STT → DeepL → ElevenLabs TTS pipeline explored',
                'WebRTC screen sharing deployed'
            ]
        },
        stack: ['WebRTC', 'Socket.IO', 'Node.js', 'Deepgram', 'DeepL', 'ElevenLabs'],
        screenshot:  'assets/images/projects/chat-estlc/discussion.png',
        gallery: [
            { src: 'assets/images/projects/chat-estlc/discussion1.png', label: { fr: 'Interface', en: 'Interface', ru: 'Интерфейс', de: 'Interface' } },
            { src: 'assets/images/projects/chat-estlc/discussion3.png', label: { fr: 'Chat', en: 'Chat', ru: 'Чат', de: 'Chat' } },
        ],
        demo_video:  'assets/videos/demos/discussion.mp4',
        report:      null,
        live_url:    'https://share-screen.services-ztf.com'
    },

    {
        id: 'obseques-gpk',
        domain: 'streaming',
        status: 'deployed',
        title: 'Obseques GPK — Premier Live Streaming Déployé',
        description: {
            fr: 'Premier déploiement live streaming en production. Diffusion d\'offices funèbres et cérémonies religieuses pour familles à distance. C\'est le projet qui m\'a appris le streaming navigateur de bout en bout avant MMPB TV. Déployé sur obseques-gpk.services-ztf.com.',
            en: 'First live streaming deployment in production. Broadcasting funeral services and religious ceremonies for remote families. This project taught me browser streaming end-to-end before MMPB TV.',
            ru: 'Первый деплой live-стриминга. Трансляция похоронных служб. Научил browser-стримингу до MMPB TV.',
            de: 'Erstes Live-Streaming-Deployment. Übertragung von Trauerfeiern. Lehrte Browser-Streaming vor MMPB TV.'
        },
        highlights: {
            fr: [
                'Premier projet live streaming déployé en production',
                'Diffusion pour familles géographiquement éloignées',
                'Base d\'apprentissage avant MMPB TV v3'
            ],
            en: [
                'First live streaming project deployed in production',
                'Broadcasting for geographically distant families',
                'Learning base before MMPB TV v3'
            ]
        },
        stack: ['WebRTC', 'Socket.IO', 'Node.js', 'Flask'],
        screenshot:  'assets/images/projects/obseques/cover.png',
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    'https://obseques-gpk.services-ztf.com'
    },

    /* ══════════════════════════════════════════════════════════
       DOMAINE : IOT
    ══════════════════════════════════════════════════════════ */
    {
        id: 'smart-home-ai',
        domain: 'iot',
        status: 'deployed',
        title: 'Smart Home AI — Système IoT Distribué',
        description: {
            fr: 'Système IoT distribué complet : ESP32-CAM + Arduino UNO, FreeRTOS, pipeline MQTT de l\'ESP32 jusqu\'au VPS Contabo. Algorithme MLBPH custom compilé en libmlbph.so (C++/ctypes), assistant vocal Paulo en français, configuration WiFi via BLE, architecture multi-maison avec auto-discovery. Triple authentification + pattern unlock tactile 3×3 (bcrypt).',
            en: 'Full distributed IoT system: ESP32-CAM + Arduino UNO, FreeRTOS, MQTT pipeline from ESP32 to Contabo VPS. Custom MLBPH compiled as libmlbph.so (C++/ctypes), French voice assistant Paulo, BLE WiFi config, multi-house architecture.',
            ru: 'Полная распределённая IoT-система. ESP32-CAM, FreeRTOS, MQTT pipeline. MLBPH → libmlbph.so.',
            de: 'Vollständiges verteiltes IoT-System. ESP32-CAM, FreeRTOS, MQTT-Pipeline. MLBPH → libmlbph.so.'
        },
        highlights: {
            fr: [
                'MLBPH custom compilé en libmlbph.so (C++), bridgé Python/ctypes',
                'Interface web ESP32 — 4 pages en C++ (web_server_local.cpp)',
                'Configuration WiFi via BLE sans mode AP',
                'Assistant vocal Paulo — Web Speech API, mots-clés français',
                'Pipeline MQTT : ESP32 → HTTP POST → Mosquitto VPS → webapp Node.js',
                'Architecture multi-maison avec MQTT auto-discovery'
            ],
            en: [
                'Custom MLBPH compiled to libmlbph.so (C++), Python/ctypes bridge',
                '4-page ESP32 web interface in C++ (web_server_local.cpp)',
                'BLE WiFi config without AP mode',
                'Paulo voice assistant — Web Speech API, French keywords',
                'MQTT pipeline: ESP32 → HTTP POST → VPS Mosquitto → Node.js app',
                'Multi-house architecture with MQTT auto-discovery'
            ]
        },
        stack: ['ESP32-CAM', 'FreeRTOS', 'PlatformIO', 'Espressif IDF', 'MQTT', 'C++', 'Python', 'Node.js', 'BLE'],
        screenshot:  'assets/images/projects/smart-home-ai/cover.png',
        gallery: [],
        demo_video:  'assets/videos/demos/demo_app.mp4',
        report:      null,
        live_url:    'https://smart-h-paulo-ai.services-ztf.com'
    },

    /* ══════════════════════════════════════════════════════════
       DOMAINE : DEVOPS
    ══════════════════════════════════════════════════════════ */
    {
        id: 'admin-system',
        domain: 'devops',
        status: 'deployed',
        title: 'Administration System Pro — 49 Modules Bash',
        description: {
            fr: 'Outil d\'administration serveur Linux en bash — 49 fichiers, 13 modules : utilisateurs, groupes, permissions, services systemd, bases de données (MySQL/PostgreSQL/SQLite), déploiement, monitoring, audit, ressources (cgroups), sudo, SIEM. Interface terminal colorée. Déployé sur Contabo VPS Ubuntu 22.04.',
            en: 'Linux server bash admin tool — 49 files, 13 modules: users, groups, permissions, systemd, databases, deployment, monitoring, audit, cgroups, sudo, SIEM. Colored terminal interface. Deployed on Contabo VPS.',
            ru: 'Bash-инструмент администрирования Linux — 49 файлов, 13 модулей. Цветной терминальный интерфейс.',
            de: 'Linux-Bash-Administrationstool — 49 Dateien, 13 Module. Farbige Terminal-Oberfläche.'
        },
        highlights: {
            fr: [
                '13 modules couvrant tous les besoins admin Linux',
                'Interface terminal graphique colorée avec menus interactifs',
                'Gestion multi-structures : CMCI / ESTLC / UY1',
                'SIEM embarqué — détection et logs tentatives intrusion'
            ],
            en: [
                '13 modules covering all Linux admin needs',
                'Colored graphical terminal with interactive menus',
                'Multi-structure management: CMCI / ESTLC / UY1',
                'Embedded SIEM — intrusion attempt detection and logging'
            ]
        },
        stack: ['Bash', 'Linux', 'Nginx', 'PM2', 'systemd', 'MySQL', 'PostgreSQL', 'SQLite', 'cgroups'],
        screenshot:  'assets/images/projects/admin-system/cover.png',
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    null
    },

    /* ══════════════════════════════════════════════════════════
       DOMAINE : SECURITE
    ══════════════════════════════════════════════════════════ */
    {
        id: 'pfsense',
        domain: 'securite',
        status: 'developed',
        title: 'pfSense — Firewall Réseau & Sécurité',
        description: {
            fr: 'Configuration complète du firewall réseau pfSense. Règles NAT, VPN site-to-site, IDS/IPS Snort. En parallèle, exploration OpenVAS (scanner de vulnérabilités CVE) et Lynis (audit sécurité Linux, hardening checklist). Rapport détaillé produit.',
            en: 'Complete pfSense network firewall configuration. NAT rules, site-to-site VPN, Snort IDS/IPS. Also: OpenVAS (CVE vulnerability scanner) and Lynis (Linux security audit, hardening checklist). Detailed report.',
            ru: 'Настройка межсетевого экрана pfSense. NAT, VPN, IDS/IPS. OpenVAS и Lynis для аудита.',
            de: 'Vollständige pfSense-Konfiguration. NAT, VPN, IDS/IPS. OpenVAS und Lynis für Audits.'
        },
        highlights: {
            fr: [
                'pfSense — règles firewall, NAT, VPN, IDS/IPS Snort',
                'OpenVAS — scanner CVE, rapports de vulnérabilités',
                'Lynis — audit Linux, hardening checklist, score sécurité',
                'Rapport détaillé produit sur la configuration'
            ],
            en: [
                'pfSense — firewall rules, NAT, VPN, Snort IDS/IPS',
                'OpenVAS — CVE scanner, vulnerability reports',
                'Lynis — Linux audit, hardening checklist, security score',
                'Detailed configuration report produced'
            ]
        },
        stack: ['pfSense', 'Snort', 'OpenVAS', 'Lynis', 'VPN', 'NAT', 'BSD'],
        screenshot:  'assets/images/projects/pfsense/cover.png', // Assuming a cover.png for consistency
        gallery: [
            { src: 'assets/images/domains/pfsense/pfsense.png',  label: { fr: 'Dashboard', en: 'Dashboard', ru: 'Панель', de: 'Dashboard' } },
            { src: 'assets/images/domains/pfsense/pfsense2.png', label: { fr: 'Règles', en: 'Rules', ru: 'Правила', de: 'Regeln' } },
            { src: 'assets/images/domains/pfsense/pfsense_livre.png', label: { fr: 'Documentation', en: 'Docs', ru: 'Документация', de: 'Docs' } },
        ],
        demo_video:  null,
        report:      'assets/docs/rapports/rapport_pfsense.pdf',
        live_url:    null
    },

    /* ══════════════════════════════════════════════════════════
       DOMAINE : ANALYSE
    ══════════════════════════════════════════════════════════ */
    {
        id: 'matomo',
        domain: 'analyse',
        status: 'deployed',
        title: 'Matomo Analytics — Auto-hébergé sur VPS',
        description: {
            fr: 'Déploiement et configuration Matomo Analytics auto-hébergé sur VPS Contabo. RGPD-compliant, sans dépendance Google. Cahier des charges LaTeX complet (scénario DigitaLab SARL, RGPD, 5 phases). Rapport de présentation Groupe INF 362 — ESTLC 2025.',
            en: 'Self-hosted Matomo Analytics on Contabo VPS. GDPR-compliant, no Google dependency. Full LaTeX specification (DigitaLab SARL scenario, GDPR, 5 phases). INF 362 Group presentation report — ESTLC 2025.',
            ru: 'Matomo Analytics на VPS. GDPR-совместимость. Полная LaTeX-спецификация. Отчёт группы INF 362.',
            de: 'Matomo Analytics auf Contabo VPS. DSGVO-konform. LaTeX-Spezifikation. INF 362 Gruppenbericht.'
        },
        highlights: {
            fr: [
                'Auto-hébergé sur Contabo VPS — RGPD, 0 Google',
                'Cahier des charges LaTeX — scénario DigitaLab SARL, 5 phases',
                'Rapport de présentation Groupe INF 362 — ESTLC 2025',
                'Configuration Nginx + SSL + domaine dédié matomo.services-ztf.com'
            ],
            en: [
                'Self-hosted on Contabo VPS — GDPR, 0 Google',
                'LaTeX specification — DigitaLab SARL scenario, 5 phases',
                'INF 362 Group presentation report — ESTLC 2025',
                'Nginx + SSL + dedicated domain matomo.services-ztf.com'
            ]
        },
        stack: ['Matomo', 'PHP', 'MySQL', 'Nginx', 'LaTeX', 'VPS', 'Certbot'],
        screenshot:  'assets/images/projects/matomo/cover.png', // Assuming a cover.png for consistency
        gallery: [
            { src: 'assets/images/domains/matomo/matomo.png',       label: { fr: 'Logo', en: 'Logo', ru: 'Логотип', de: 'Logo' } },
            { src: 'assets/images/domains/matomo/matomo2.png',      label: { fr: 'Statistiques', en: 'Stats', ru: 'Статистика', de: 'Statistiken' } },
            { src: 'assets/images/domains/matomo/matomo3.png',      label: { fr: 'Rapports', en: 'Reports', ru: 'Отчёты', de: 'Berichte' } },
            { src: 'assets/images/domains/matomo/matomo_livre.png', label: { fr: 'Documentation', en: 'Docs', ru: 'Документация', de: 'Docs' } },
        ],
        demo_video:  null,
        report:      'assets/docs/rapports/Rapport_Matomo_Analytics.pdf',
        live_url:    'https://matomo.services-ztf.com'
    },

    /* ══════════════════════════════════════════════════════════
       DOMAINE : IA
    ══════════════════════════════════════════════════════════ */
    {
        id: 'lingua-ai',
        domain: 'ia',
        status: 'deployed',
        title: 'Lingua MMPB AI — Voix, Traduction & Rapports',
        description: {
            fr: 'Plateforme IA déployée. Speech-to-text en français (Web Speech API) avec mots-clés d\'activation. Traduction automatique multilingue. Génération de rapports PDF avec templates customisables et preview temps réel. Dictée vocale intégrée dans les formulaires.',
            en: 'Deployed AI platform. French speech-to-text (Web Speech API) with activation keywords. Multilingual auto-translation. PDF report generation with custom templates and real-time preview. Voice dictation in forms.',
            ru: 'STT на французском. Многоязычный перевод. PDF-отчёты с шаблонами. Голосовой ввод в формах.',
            de: 'Spracherkennung auf Französisch. Mehrsprachige Übersetzung. PDF-Berichte mit Vorlagen.'
        },
        highlights: {
            fr: [
                'STT français — mots-clés : "Paulo", "écoute", activation vocale',
                'Génération PDF — templates customisables, preview temps réel',
                'Dictée vocale intégrée dans les formulaires',
                'Déployé sur mmpb-l.ai.services-ztf.com'
            ],
            en: [
                'French STT — keywords: "Paulo", "listen", voice activation',
                'PDF generation — custom templates, real-time preview',
                'Voice dictation integrated in forms',
                'Deployed at mmpb-l.ai.services-ztf.com'
            ]
        },
        stack: ['Flask', 'Web Speech API', 'Python', 'JavaScript', 'PDF', 'NLP'],
        screenshot:  'assets/images/projects/lingua-ai/cover.png',
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    'https://mmpb-l.ai.services-ztf.com'
    },

    {
        id: 'marielle-ai',
        domain: 'ia',
        status: 'deployed',
        title: 'Marielle AI — Apprendre la Langue Bassa 🇨🇲',
        description: {
            fr: 'Plateforme d\'apprentissage de la langue Bassa (Cameroun). Marielle analyse vos messages, détecte l\'intention et construit des réponses personnalisées. Dictionnaire intelligent Bassa-Français, conjugaison, modules thématiques. Préserve le patrimoine culturel Bassa via la technologie.',
            en: 'Bassa language learning platform (Cameroon). Marielle analyzes your messages, detects intent, builds personalized responses. Bassa-French dictionary, conjugation, thematic modules.',
            ru: 'Платформа изучения языка Басса. ИИ-ассистент Marielle анализирует сообщения.',
            de: 'Bassa-Sprachlernplattform. KI-Assistent Marielle analysiert Nachrichten.'
        },
        highlights: {
            fr: [
                'IA conversationnelle — détection d\'intention en langue Bassa',
                'Dictionnaire Bassa-Français intelligent',
                'Modules thématiques : famille, salutations, vocabulaire courant',
                'Préserve le patrimoine culturel camerounais via la technologie'
            ],
            en: [
                'Conversational AI — intent detection in Bassa language',
                'Intelligent Bassa-French dictionary',
                'Thematic modules: family, greetings, everyday vocabulary',
                'Preserves Cameroonian cultural heritage through technology'
            ]
        },
        stack: ['Flask', 'Python', 'NLP', 'JavaScript', 'SQLite'],
        screenshot:  'assets/images/projects/marielle-ai/cover.png',
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    'https://emy-bassa.services-ztf.com'
    },

    {
        id: 'biometrie-cicatrices',
        domain: 'ia',
        status: 'developed',
        title: 'Biométrie par Cicatrices — MLBPH Custom',
        description: {
            fr: 'Recherche originale : cicatrices comme feature biométrique pour la reconnaissance faciale avec LBPH. Rare dans l\'espace consumer — la plupart des systèmes ignorent les cicatrices. Compilé en libmlbph.so (C++), bridgé Python/ctypes. Intégré dans Smart Home AI.',
            en: 'Original research: scars as biometric feature for LBPH facial recognition. Rare in consumer space — most systems ignore scars. Compiled as libmlbph.so (C++), Python/ctypes bridge. Integrated in Smart Home AI.',
            ru: 'Биометрия по шрамам для распознавания лиц LBPH. Скомпилировано в libmlbph.so.',
            de: 'Narben als biometrisches Merkmal für LBPH-Gesichtserkennung. Kompiliert zu libmlbph.so.'
        },
        highlights: {
            fr: [
                'Algorithme MLBPH — extension de LBPH avec cicatrices comme feature',
                'Compilé en libmlbph.so (C++), bridgé Python via ctypes',
                'Seuils de reconnaissance tuned pour faible lumière',
                'Intégré dans Smart Home AI en production'
            ],
            en: [
                'MLBPH algorithm — LBPH extension with scars as biometric feature',
                'Compiled to libmlbph.so (C++), bridged via Python ctypes',
                'Recognition thresholds tuned for low light',
                'Integrated in Smart Home AI in production'
            ]
        },
        stack: ['C++', 'LBPH', 'MLBPH', 'Python', 'ctypes', 'Feature Engineering'],
        screenshot:  'assets/images/projects/biometrie-cicatrices/cover.png', // Assuming a cover.png for consistency
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    null
    },

    /* ══════════════════════════════════════════════════════════
       DOMAINE : ACADEMIQUE
    ══════════════════════════════════════════════════════════ */
    {
        id: 'rapport-matomo-latex',
        domain: 'academique',
        status: 'deployed',
        title: 'Cahier des Charges Matomo Analytics — LaTeX',
        description: {
            fr: 'Document LaTeX complet — scénario fictif DigitaLab SARL, déploiement VPS, conformité RGPD, plan projet 5 phases. Rapport de présentation Groupe INF 362, ESTLC 2025. Livrables académiques professionnels.',
            en: 'Full LaTeX document — fictional DigitaLab SARL scenario, VPS deployment, GDPR compliance, 5-phase project plan. INF 362 Group presentation report, ESTLC 2025.',
            ru: 'Полный LaTeX-документ — сценарий DigitaLab SARL, VPS, GDPR, 5-фазный план.',
            de: 'Vollständiges LaTeX-Dokument — DigitaLab SARL, VPS, DSGVO, 5-Phasen-Plan.'
        },
        highlights: {
            fr: [
                'Cahier des charges complet en LaTeX — mise en page professionnelle',
                'Scénario entreprise fictive DigitaLab SARL',
                'Conformité RGPD détaillée',
                'Plan projet 5 phases avec jalons et livrables'
            ],
            en: [
                'Full LaTeX specification — professional layout',
                'Fictional DigitaLab SARL company scenario',
                'Detailed GDPR compliance',
                '5-phase project plan with milestones and deliverables'
            ]
        },
        stack: ['LaTeX', 'PDF', 'Matomo', 'VPS'],
        screenshot:  'assets/images/projects/rapport-matomo-latex/cover.png', // Assuming a cover.png for consistency
        gallery: [],
        demo_video:  null,
        report:      'assets/docs/rapports/Rapport_Matomo_Analytics.pdf',
        live_url:    null
    },

    {
        id: 'radio-tv-web-uml',
        domain: 'academique',
        status: 'progress',
        title: 'UML & Scrum — Radio TV Web N°14',
        description: {
            fr: 'Document LaTeX de modélisation UML et méthode Scrum pour le Projet N°14 (Radio TV Web). Diagrammes cas d\'utilisation, classes, description textuelle "Diffuser un flux live", Product Backlog, Sprints. Chef de projet & Scrum Master sur 15 membres.',
            en: 'LaTeX document on UML modeling and Scrum for Project N°14 (Radio TV Web). Use case diagrams, class diagrams, "Broadcast live flux" textual description, Product Backlog, Sprints. Project lead & Scrum Master for 15 members.',
            ru: 'LaTeX-документ UML и Scrum для Проекта №14. Диаграммы, Product Backlog.',
            de: 'LaTeX-Dokument UML und Scrum für Projekt Nr. 14. Diagramme, Product Backlog.'
        },
        highlights: {
            fr: [
                'Diagrammes UML — cas d\'utilisation, classes, description textuelle',
                'Product Backlog et Sprint Backlog définis',
                'Cycles Scrum : Sprint Planning, Daily, Review, Retrospective',
                'Chef de projet + Scrum Master — équipe 15 membres, 3 sous-groupes'
            ],
            en: [
                'UML diagrams — use cases, classes, textual description',
                'Product Backlog and Sprint Backlog defined',
                'Scrum cycles: Sprint Planning, Daily, Review, Retrospective',
                'Project lead + Scrum Master — 15-member team, 3 subgroups'
            ]
        },
        stack: ['LaTeX', 'UML', 'Scrum', 'PDF', 'WebRTC'],
        screenshot:  'assets/images/projects/radio-tv-web/cover.png',
        gallery: [],
        demo_video:  null,
        report:      null,
        live_url:    null
    },

    {
        id: 'rapport-pfsense',
        domain: 'academique',
        status: 'developed',
        title: 'Rapport pfSense — Sécurité Réseau',
        description: {
            fr: 'Rapport académique complet sur la configuration pfSense. Règles firewall, NAT, VPN, IDS/IPS. Documentation technique détaillée avec captures d\'écran et justifications des choix de sécurité.',
            en: 'Full academic report on pfSense configuration. Firewall rules, NAT, VPN, IDS/IPS. Detailed technical documentation with screenshots and security choice justifications.',
            ru: 'Полный академический отчёт по конфигурации pfSense.',
            de: 'Vollständiger akademischer Bericht zur pfSense-Konfiguration.'
        },
        highlights: {
            fr: [
                'Documentation complète règles firewall pfSense',
                'Configuration NAT et VPN détaillée',
                'Captures d\'écran annotées',
                'Justification des choix de sécurité'
            ],
            en: [
                'Complete pfSense firewall rules documentation',
                'Detailed NAT and VPN configuration',
                'Annotated screenshots',
                'Security choice justifications'
            ]
        },
        stack: ['pfSense', 'LaTeX', 'Snort', 'VPN'],
        screenshot:  'assets/images/projects/rapport-pfsense/cover.png', // Assuming a cover.png for consistency
        gallery: [
            { src: 'assets/images/domains/pfsense/pfsense.png',  label: { fr: 'Interface', en: 'Interface', ru: 'Интерфейс', de: 'Interface' } },
            { src: 'assets/images/domains/pfsense/pfsense1.png', label: { fr: 'Règles', en: 'Rules', ru: 'Правила', de: 'Regeln' } },
        ],
        demo_video:  null,
        report:      'assets/docs/rapports/rapport_pfsense.pdf',
        live_url:    null
    },
];

window.PROJECTS = PROJECTS;
