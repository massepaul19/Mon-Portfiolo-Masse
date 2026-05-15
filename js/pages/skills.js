/* ============================================================
   js/pages/skills.js — v4
   Compétences par domaine — expériences réelles
   Injecte dans #skills-dynamic
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

    const target = document.getElementById('skills-dynamic');
    if (!target) return;

    const lang = window.translator
        ? window.translator.getCurrentLanguage()
        : 'fr';

    /* ============================================================
       EXPÉRIENCES PAR DOMAINE
       ============================================================ */
    const EXPERIENCES = [

        /* ── 1. VPS & INFRASTRUCTURE ─────────────────────────── */
        {
            id: 'vps-infra',
            icon: '🖥️',
            color: '#7B61FF',
            badge: { cls: 'devops' },
            title: {
                fr: 'VPS & Infrastructure Cloud',
                en: 'VPS & Cloud Infrastructure',
                ru: 'VPS и Облачная Инфраструктура',
                de: 'VPS & Cloud-Infrastruktur'
            },
            duration: { fr: '1+ an d\'expérience', en: '1+ year experience', ru: '1+ год опыта', de: '1+ Jahr Erfahrung' },
            summary: {
                fr: `Administration d'un <b>VPS Contabo Ubuntu 22.04</b> en production depuis plus d'un an — hébergeant <b>15+ applications réelles</b> sur <code>*.services-ztf.com</code>. Avant ça : hébergements mutualisés o2switch et OVH pour les premiers déploiements.`,
                en: `Managing a <b>Contabo VPS Ubuntu 22.04</b> in production for over a year — hosting <b>15+ real applications</b> on <code>*.services-ztf.com</code>. Before that: o2switch and OVH shared hosting for first deployments.`,
                ru: `Администрирование <b>VPS Contabo Ubuntu 22.04</b> в продакшне более года — хостит <b>15+ реальных приложений</b> на <code>*.services-ztf.com</code>. До этого: o2switch, OVH.`,
                de: `Verwaltung eines <b>Contabo VPS Ubuntu 22.04</b> in Produktion seit über einem Jahr — hostet <b>15+ echte Anwendungen</b> auf <code>*.services-ztf.com</code>.`
            },
            experiences: [
                {
                    fr: 'VPS Contabo dédié Ubuntu 22.04 — administration complète (user paulo, SSH port 8022)',
                    en: 'Dedicated Contabo VPS Ubuntu 22.04 — full administration (user paulo, SSH port 8022)',
                },
                {
                    fr: 'Hébergement mutualisé o2switch — panneau cPanel, déploiement PHP/MySQL',
                    en: 'o2switch shared hosting — cPanel, PHP/MySQL deployment',
                },
                {
                    fr: 'OVH — achat et gestion DNS, zones A/CNAME, propagation, sous-domaines wildcard *.services-ztf.com',
                    en: 'OVH — DNS purchase and management, A/CNAME zones, propagation, wildcard subdomains *.services-ztf.com',
                },
                {
                    fr: 'XCP-ng hyperviseur — installation bare metal, création VMs via XO Lite (Xen/XenServer)',
                    en: 'XCP-ng hypervisor — bare metal install, VM creation via XO Lite (Xen/XenServer)',
                },
                {
                    fr: 'VPN auto-hébergé sur VPS — accès sécurisé, bypass restrictions réseau local',
                    en: 'Self-hosted VPN on VPS — secure access, bypass local network restrictions',
                },
            ],
            tools: ['Contabo VPS', 'OVH DNS', 'o2switch', 'XCP-ng', 'VPN', 'SSH', 'SCP', 'rsync'],
            errors: {
                fr: 'Erreurs rencontrées : propagation DNS bloquée (TTL trop long), certificat SSL expiré en prod à 3h du matin, VPS inaccessible après une mauvaise règle UFW — leçon : toujours tester les règles firewall sur une session SSH déjà ouverte.',
                en: 'Errors encountered: DNS propagation stuck (TTL too long), SSL certificate expired in prod at 3am, VPS inaccessible after bad UFW rule — lesson: always test firewall rules on an already open SSH session.',
            }
        },

        /* ── 2. NGINX, PROXY & DÉPLOIEMENT ──────────────────── */
        {
            id: 'nginx-deploy',
            icon: '🔀',
            color: '#10B981',
            badge: { cls: 'devops' },
            title: {
                fr: 'Nginx, Reverse Proxy & Déploiement',
                en: 'Nginx, Reverse Proxy & Deployment',
                ru: 'Nginx, Обратный Прокси и Деплой',
                de: 'Nginx, Reverse Proxy & Deployment'
            },
            duration: { fr: '1+ an — 15 sites actifs', en: '1+ year — 15 active sites', ru: '1+ год — 15 активных сайтов', de: '1+ Jahr — 15 aktive Sites' },
            summary: {
                fr: `Gestion de <b>15+ virtual hosts</b> Nginx simultanément sur un seul VPS. Chaque application a son fichier dans <code>sites-available/</code>, son lien dans <code>sites-enabled/</code> et son certificat SSL. Migration depuis Apache réalisée après comparaison des architectures. Déploiement automatisé via scripts bash.`,
                en: `Managing <b>15+ Nginx virtual hosts</b> simultaneously on a single VPS. Each app has its config in <code>sites-available/</code>, symlink in <code>sites-enabled/</code>, and its SSL cert. Migrated from Apache after comparing architectures. Automated deployment via bash scripts.`,
                ru: `Управление <b>15+ виртуальными хостами</b> Nginx на одном VPS. У каждого приложения конфиг в <code>sites-available/</code>, симлинк в <code>sites-enabled/</code> и SSL-сертификат. Деплой автоматизирован bash-скриптами.`,
                de: `Verwaltung von <b>15+ Nginx-Virtual-Hosts</b> gleichzeitig auf einem VPS. Jede App hat ihre Konfiguration in <code>sites-available/</code>, Symlink in <code>sites-enabled/</code> und SSL-Zertifikat. Automatisiertes Deployment per Bash-Skript.`
            },
            experiences: [
                { fr: 'Reverse proxy Nginx → Node.js (PM2), Flask (Gunicorn), Next.js — gestion des ports internes', en: 'Nginx reverse proxy → Node.js (PM2), Flask (Gunicorn), Next.js — internal port management' },
                { fr: 'SSL/TLS Let\'s Encrypt avec Certbot — renouvellement automatique, redirection HTTP → HTTPS', en: 'Let\'s Encrypt SSL with Certbot — auto-renewal, HTTP → HTTPS redirect' },
                { fr: 'Apache — utilisé avant Nginx, comparaison des deux architectures (event-driven vs process-based)', en: 'Apache — used before Nginx, comparing both architectures (event-driven vs process-based)' },
                { fr: 'PM2 — gestion processus Node.js, restart automatique, logs, démarrage au boot avec pm2 startup', en: 'PM2 — Node.js process management, auto-restart, logs, boot startup with pm2 startup' },
                { fr: 'deploy_one_click.sh — script bash : rsync + nginx reload + certbot + pm2 restart en une commande', en: 'deploy_one_click.sh — bash script: rsync + nginx reload + certbot + pm2 restart in one command' },
                { fr: 'Gunicorn — serveur WSGI pour Flask en production (workers, bind, timeout)', en: 'Gunicorn — WSGI server for Flask in production (workers, bind, timeout)' },
            ],
            deployed: [
                'zoomia-mmpb-tv.services-ztf.com', 'smart-h-paulo-ai.services-ztf.com',
                'share-screen.services-ztf.com', 'emy-bassa.services-ztf.com',
                'football-uy1.conf', 'cmci-obili.conf', 'matomo.conf',
                'lingua-mmpb', 'mmpb-cloud.conf', 'bnm-backend / bnm-frontend',
                'obseques-gpk', 'other-paulo-* (4 sites clients)',
            ],
            tools: ['Nginx', 'Apache', 'Certbot', 'Let\'s Encrypt', 'PM2', 'Gunicorn', 'rsync', 'sshpass'],
            errors: {
                fr: 'Erreurs rencontrées : 502 Bad Gateway (PM2 down, port mal configuré), 413 Request Entity Too Large (upload sans client_max_body_size), boucle de redirection SSL (HTTPS forcé deux fois — nginx + app), conflit de ports entre deux apps Node.js.',
                en: 'Errors encountered: 502 Bad Gateway (PM2 down, wrong port), 413 Request Entity Too Large (upload without client_max_body_size), SSL redirect loop (HTTPS forced twice — nginx + app), port conflict between two Node.js apps.',
            }
        },

        /* ── 3. SSH, SCP & OUTILS RÉSEAU ─────────────────────── */
        {
            id: 'ssh-reseau',
            icon: '🔐',
            color: '#F59E0B',
            badge: { cls: 'securite' },
            title: {
                fr: 'SSH, SCP & Outils Réseau',
                en: 'SSH, SCP & Network Tools',
                ru: 'SSH, SCP и Сетевые Инструменты',
                de: 'SSH & Netzwerk-Tools'
            },
            duration: { fr: 'Usage quotidien', en: 'Daily use', ru: 'Ежедневное использование', de: 'Tägliche Nutzung' },
            summary: {
                fr: `Connexion quotidienne au VPS via SSH sur le port <b>8022</b> (port non standard pour limiter les attaques brute-force). Transferts de fichiers avec <b>SCP</b>, synchronisations différentielles avec <b>rsync</b>, automatisation via scripts.`,
                en: `Daily connection to the VPS via SSH on port <b>8022</b> (non-standard port to limit brute-force attacks). File transfers with <b>SCP</b>, differential synchronization with <b>rsync</b>, automation via scripts.`,
                ru: `Ежедневное подключение к VPS через SSH порт <b>8022</b>. Передача файлов через <b>SCP</b>, дифференциальная синхронизация через <b>rsync</b>, автоматизация скриптами.`,
                de: `Tägliche VPS-Verbindung über SSH auf Port <b>8022</b>. Dateiübertragung mit <b>SCP</b>, differentielle Synchronisation mit <b>rsync</b>, Automatisierung per Skript.`
            },
            experiences: [
                { fr: 'SSH hardening : port 8022 non standard, désactivation login root direct, clés SSH', en: 'SSH hardening: non-standard port 8022, disable direct root login, SSH keys' },
                { fr: 'SCP — copie sécurisée de fichiers entre local et VPS, dans les deux sens', en: 'SCP — secure file copy between local and VPS, both directions' },
                { fr: 'rsync + sshpass — synchronisation automatisée sans interaction dans les scripts bash', en: 'rsync + sshpass — automated synchronization without interaction in bash scripts' },
                { fr: 'UFW (Uncomplicated Firewall) — règles entrantes/sortantes, ouverture de ports applicatifs', en: 'UFW — inbound/outbound rules, opening application ports' },
                { fr: 'Diagnostic réseau : ping, netstat, ss, curl, wget, nmap (scan local)', en: 'Network diagnostics: ping, netstat, ss, curl, wget, nmap (local scan)' },
                { fr: 'Mosquitto MQTT broker — configuration, topics, QoS, test avec mosquitto_pub/sub', en: 'Mosquitto MQTT broker — configuration, topics, QoS, testing with mosquitto_pub/sub' },
                { fr: 'Tunnels SSH — port forwarding pour accéder à des services internes en développement', en: 'SSH tunnels — port forwarding to access internal services during development' },
            ],
            tools: ['SSH', 'SCP', 'rsync', 'sshpass', 'UFW', 'nmap', 'netstat', 'ss', 'curl', 'Mosquitto'],
            errors: {
                fr: 'Erreurs rencontrées : bloqué hors du VPS après une mauvaise règle UFW (port SSH fermé par accident), SSH timeout (MTU trop grand sur le réseau local), clé SSH invalide après changement de machine.',
                en: 'Errors encountered: locked out of VPS after bad UFW rule (SSH port accidentally closed), SSH timeout (MTU too large on local network), invalid SSH key after machine change.',
            }
        },

        /* ── 4. ADMINISTRATION LINUX ─────────────────────────── */
        {
            id: 'linux-admin',
            icon: '🐧',
            color: '#00D4FF',
            badge: { cls: 'devops' },
            title: {
                fr: 'Administration Système Linux',
                en: 'Linux System Administration',
                ru: 'Системное Администрирование Linux',
                de: 'Linux-Systemadministration'
            },
            duration: { fr: '2+ ans — Ubuntu, Debian, Lubuntu', en: '2+ years — Ubuntu, Debian, Lubuntu', ru: '2+ года', de: '2+ Jahre' },
            summary: {
                fr: `Apprentissage Linux par la pratique — chaque crash de service, chaque log lu, chaque permission mal configurée a été une occasion de comprendre. Construction d'un <b>outil d'administration bash de 49 fichiers / 13 modules</b> pour automatiser les tâches répétitives du quotidien.`,
                en: `Learning Linux through practice — every crashing service, every log read, every misconfigured permission was a chance to understand. Built a <b>49-file / 13-module bash admin tool</b> to automate repetitive daily tasks.`,
                ru: `Linux — обучение на практике. Каждый сбой сервиса, каждый лог — возможность понять. Создан <b>bash-инструмент из 49 файлов / 13 модулей</b> для автоматизации ежедневных задач.`,
                de: `Linux lernen durch Praxis — jeder Absturz, jedes Log, jede fehlerhafte Berechtigung war eine Lerngelegenheit. Entwickelt ein <b>49-Datei / 13-Modul Bash-Tool</b> für tägliche Aufgaben.`
            },
            experiences: [
                { fr: 'systemd — gestion services (start/stop/restart/enable/disable), lecture journalctl', en: 'systemd — service management (start/stop/restart/enable/disable), journalctl reading' },
                { fr: 'Gestion utilisateurs/groupes/permissions — chmod, chown, sudo, PAM, /etc/sudoers', en: 'User/group/permissions management — chmod, chown, sudo, PAM, /etc/sudoers' },
                { fr: 'Cron jobs — tâches planifiées automatiques (backup, rotation logs, sync)', en: 'Cron jobs — automated scheduled tasks (backup, log rotation, sync)' },
                { fr: 'Logs système — /var/log/, journalctl, tail -f pour débogage en temps réel', en: 'System logs — /var/log/, journalctl, tail -f for real-time debugging' },
                { fr: 'Monitoring ressources — htop, top, free, df, du, iostat — surveillance CPU/RAM/disque', en: 'Resource monitoring — htop, top, free, df, du, iostat — CPU/RAM/disk monitoring' },
                { fr: 'Backup stratégie 3-2-1 — rsync incrémental, cron, archivage automatique avec manager.sh', en: '3-2-1 backup strategy — incremental rsync, cron, auto-archiving with manager.sh' },
                { fr: 'Administration System Pro — outil bash 49 fichiers, 13 modules : users, groups, permissions, services, databases, deployment, monitoring, audit, resources (cgroups), sudo, SIEM', en: 'Administration System Pro — 49-file bash tool, 13 modules: users, groups, permissions, services, databases, deployment, monitoring, audit, resources (cgroups), sudo, SIEM' },
            ],
            tools: ['Ubuntu 22.04', 'Debian', 'Lubuntu', 'systemd', 'cron', 'Bash', 'htop', 'journalctl', 'chmod', 'PAM'],
            errors: {
                fr: 'Erreurs rencontrées : processus zombie persistants (kill -9 + vérification parent), disque plein à 100% (logs non rotatés), service systemd qui ne démarre pas après reboot (chemin ExecStart incorrect), permission denied sur socket PM2 (groupe mal configuré).',
                en: 'Errors encountered: persistent zombie processes (kill -9 + parent check), 100% full disk (non-rotated logs), systemd service not starting after reboot (wrong ExecStart path), permission denied on PM2 socket (wrong group).',
            }
        },

        /* ── 5. DÉVELOPPEMENT BACKEND ─────────────────────────── */
        {
            id: 'backend-dev',
            icon: '⚙️',
            color: '#534AB7',
            badge: { cls: 'web' },
            title: {
                fr: 'Développement Backend',
                en: 'Backend Development',
                ru: 'Бэкенд-разработка',
                de: 'Backend-Entwicklung'
            },
            duration: { fr: '3+ ans — projets déployés', en: '3+ years — deployed projects', ru: '3+ года — деплой проектов', de: '3+ Jahre — deployte Projekte' },
            summary: {
                fr: `Backends développés pour des projets concrets : Flask pour Python, Express/Node.js pour le temps réel. Architecture MVC adoptée progressivement en refactorant des projets existants. Accent sur la structure et la maintenabilité.`,
                en: `Backends built for real projects: Flask for Python, Express/Node.js for real-time. MVC architecture adopted progressively by refactoring existing projects. Focus on structure and maintainability.`,
                ru: `Бэкенды для реальных проектов: Flask (Python), Express/Node.js (реальное время). Архитектура MVC — освоена в процессе рефакторинга. Акцент на структуру и поддерживаемость.`,
                de: `Backends für echte Projekte: Flask für Python, Express/Node.js für Echtzeit. MVC-Architektur schrittweise durch Refactoring eingeführt. Fokus auf Struktur und Wartbarkeit.`
            },
            experiences: [
                { fr: 'Flask (Python) — Blueprints, SQLAlchemy ORM, Flask-Login, Flask-WTF CSRF, Werkzeug PBKDF2, Gunicorn', en: 'Flask (Python) — Blueprints, SQLAlchemy ORM, Flask-Login, Flask-WTF CSRF, Werkzeug PBKDF2, Gunicorn' },
                { fr: 'Node.js / Express — routes, middleware, namespaces Socket.IO, gestion erreurs async', en: 'Node.js / Express — routes, middleware, Socket.IO namespaces, async error handling' },
                { fr: 'Strapi v5 — CMS headless, types de contenu custom, API REST auto-générée, gestion médias', en: 'Strapi v5 — headless CMS, custom content types, auto-generated REST API, media management' },
                { fr: 'Architecture MVC — séparation routes/controllers/models, appris en refactorant chat_estlc', en: 'MVC architecture — routes/controllers/models separation, learned by refactoring chat_estlc' },
                { fr: 'RBAC multi-niveaux — 5 niveaux VoyageIQ-Pro, héritage permissions, décorateurs Python', en: 'Multi-level RBAC — 5 levels VoyageIQ-Pro, permission inheritance, Python decorators' },
                { fr: 'Bases de données : SQLite (dev), PostgreSQL (prod), MySQL — migrations, seeds, relations', en: 'Databases: SQLite (dev), PostgreSQL (prod), MySQL — migrations, seeds, relations' },
                { fr: 'APIs REST — conception, versioning, codes HTTP, pagination, validation', en: 'REST APIs — design, versioning, HTTP codes, pagination, validation' },
            ],
            tools: ['Flask', 'Express.js', 'Node.js', 'SQLAlchemy', 'Strapi v5', 'Next.js 16', 'SQLite', 'PostgreSQL', 'MySQL', 'JWT'],
            errors: {
                fr: 'Erreurs rencontrées : N+1 queries SQLAlchemy (résolu avec joinedload), CORS bloqué en production, session Flask expirée silencieusement, circular import Flask (résolu avec Application Factory pattern).',
                en: 'Errors encountered: N+1 SQLAlchemy queries (fixed with joinedload), CORS blocked in production, Flask session silently expired, Flask circular import (fixed with Application Factory pattern).',
            }
        },

        /* ── 6. TEMPS RÉEL & WEBRTC ───────────────────────────── */
        {
            id: 'temps-reel',
            icon: '📡',
            color: '#FF6B35',
            badge: { cls: 'streaming' },
            title: {
                fr: 'Temps Réel, WebRTC & Streaming',
                en: 'Real-Time, WebRTC & Streaming',
                ru: 'Реальное время, WebRTC и Стриминг',
                de: 'Echtzeit, WebRTC & Streaming'
            },
            duration: { fr: '1+ an — projets déployés en prod', en: '1+ year — production projects', ru: '1+ год — продакшн', de: '1+ Jahr — Produktionsprojekte' },
            summary: {
                fr: `Découverte et approfondissement de WebRTC cette année : signaling, ICE, STUN/TURN, SDP. Étude des internals de Mediasoup (Worker, Router, Transport, Producer, Consumer, PipeTransport) pour implémenter un SFU cascadé fédéré à <b>250+ utilisateurs simultanés</b>.`,
                en: `WebRTC discovered and deepened this year: signaling, ICE, STUN/TURN, SDP. Studied Mediasoup internals (Worker, Router, Transport, Producer, Consumer, PipeTransport) to implement a federated cascaded SFU for <b>250+ simultaneous users</b>.`,
                ru: `WebRTC — изучен в этом году: сигналинг, ICE, STUN/TURN, SDP. Изучены внутренности Mediasoup для реализации каскадного SFU на <b>250+ пользователей</b>.`,
                de: `WebRTC dieses Jahr entdeckt und vertieft: Signaling, ICE, STUN/TURN, SDP. Mediasoup-Interna für federated SFU Cascading mit <b>250+ simultanen Nutzern</b> studiert.`
            },
            experiences: [
                { fr: 'Mediasoup SFU — Worker, Router, Transport (WebRTC/Plain), Producer, Consumer, PipeTransport', en: 'Mediasoup SFU — Worker, Router, Transport (WebRTC/Plain), Producer, Consumer, PipeTransport' },
                { fr: 'WebRTC — signaling custom, ICE candidates, STUN/TURN, SDP offer/answer, DataChannel', en: 'WebRTC — custom signaling, ICE candidates, STUN/TURN, SDP offer/answer, DataChannel' },
                { fr: 'MediaRecorder API → Socket.IO chunks → serveur → MediaSource API — architecture streaming navigateur', en: 'MediaRecorder API → Socket.IO chunks → server → MediaSource API — browser streaming architecture' },
                { fr: 'Fix late-join buffering — gestion des viewers qui arrivent après le début du stream', en: 'Late-join buffering fix — handling viewers who join after stream start' },
                { fr: 'Fix autoplay policy navigateur — gestion de l\'erreur "The play() request was interrupted"', en: 'Browser autoplay policy fix — handling "The play() request was interrupted" error' },
                { fr: 'Architecture SFU cascadée fédérée via pipeToRouter() — 250+ utilisateurs simultanés', en: 'Federated cascaded SFU architecture via pipeToRouter() — 250+ simultaneous users' },
                { fr: 'Socket.IO — namespaces /webtv et /call, rooms, events, reconnexion automatique', en: 'Socket.IO — /webtv and /call namespaces, rooms, events, auto-reconnection' },
            ],
            tools: ['Mediasoup', 'Socket.IO', 'WebRTC', 'MQTT', 'MediaRecorder', 'MediaSource API', 'STUN/TURN', 'Node.js'],
            errors: {
                fr: 'Erreurs rencontrées : ICE connection failed (STUN non accessible en réseau local), écho audio (absence de echo cancellation), mémoire Worker Mediasoup qui monte (producers non consommés), déconnexion VoIP causée par un redirect de page inutile.',
                en: 'Errors encountered: ICE connection failed (STUN not accessible on local network), audio echo (no echo cancellation), Mediasoup Worker memory rising (unconsumed producers), VoIP disconnection caused by unnecessary page redirect.',
            }
        },

        /* ── 7. IOT & EMBARQUÉ ────────────────────────────────── */
        {
            id: 'iot-embarque',
            icon: '🔌',
            color: '#10B981',
            badge: { cls: 'iot' },
            title: {
                fr: 'IoT & Systèmes Embarqués',
                en: 'IoT & Embedded Systems',
                ru: 'IoT и Встраиваемые Системы',
                de: 'IoT & Eingebettete Systeme'
            },
            duration: { fr: 'Cette année — ESP32, FreeRTOS, MQTT', en: 'This year — ESP32, FreeRTOS, MQTT', ru: 'Этот год — ESP32, FreeRTOS, MQTT', de: 'Dieses Jahr — ESP32, FreeRTOS, MQTT' },
            summary: {
                fr: `Début de l'embarqué cette année — ESP32, FreeRTOS, protocoles IoT. Apprentissage sur les forums officiels Espressif, PlatformIO et FreeRTOS. Chaque problème hardware (capteur muet, firmware planté, alimentation insuffisante) a nécessité la lecture de datasheets et un diagnostic méthodique.`,
                en: `Started embedded this year — ESP32, FreeRTOS, IoT protocols. Learning on official Espressif, PlatformIO and FreeRTOS forums. Each hardware issue (silent sensor, crashed firmware, insufficient power) required datasheet reading and methodical diagnosis.`,
                ru: `Начало работы с встраиваемыми системами в этом году — ESP32, FreeRTOS, IoT-протоколы. Обучение на официальных форумах. Каждая аппаратная проблема требовала чтения даташитов и методичной диагностики.`,
                de: `Embedded dieses Jahr begonnen — ESP32, FreeRTOS, IoT-Protokolle. Lernen auf offiziellen Foren. Jedes Hardware-Problem erforderte Datenblatt-Lektüre und methodische Diagnose.`
            },
            experiences: [
                { fr: 'ESP32-CAM — firmware C++, caméra OV2640 (DOA diagnostiqué via scan I2C), serveur web embarqué 4 pages', en: 'ESP32-CAM — C++ firmware, OV2640 camera (DOA diagnosed via I2C scan), 4-page embedded web server' },
                { fr: 'Arduino UNO — capteurs, actionneurs, communication série avec ESP32', en: 'Arduino UNO — sensors, actuators, serial communication with ESP32' },
                { fr: 'FreeRTOS — tâches concurrentes, scheduling préemptif, gestion mémoire heap, mutexes', en: 'FreeRTOS — concurrent tasks, preemptive scheduling, heap memory management, mutexes' },
                { fr: 'PlatformIO — système de build professionnel, gestion dépendances, débogage JTAG/Serial', en: 'PlatformIO — professional build system, dependency management, JTAG/Serial debugging' },
                { fr: 'Espressif IDF — APIs WiFi (station/AP/BLE), NVS storage, caméra, événements système', en: 'Espressif IDF — WiFi APIs (station/AP/BLE), NVS storage, camera, system events' },
                { fr: 'BLE (Bluetooth Low Energy) — configuration WiFi sans mode AP, service GATT custom', en: 'BLE (Bluetooth Low Energy) — WiFi config without AP mode, custom GATT service' },
                { fr: 'MQTT sur ESP32 — publish/subscribe vers Mosquitto VPS, reconnexion automatique', en: 'MQTT on ESP32 — publish/subscribe to Mosquitto VPS, automatic reconnection' },
                { fr: 'MLBPH custom compilé en libmlbph.so (C++) — bridgé Python via ctypes pour Smart Home AI', en: 'Custom MLBPH compiled as libmlbph.so (C++) — bridged in Python via ctypes for Smart Home AI' },
            ],
            tools: ['ESP32-CAM', 'Arduino UNO', 'FreeRTOS', 'PlatformIO', 'Espressif IDF', 'BLE', 'MQTT', 'C++', 'I2C'],
            errors: {
                fr: 'Erreurs rencontrées : OV2640 DOA (caméra morte à la livraison, diagnostiquée via scan I2C), Guru Meditation Error sur ESP32 (stack overflow dans une tâche FreeRTOS), brownout reset (alimentation insuffisante pour WiFi + caméra), WDT timeout (boucle bloquante dans task FreeRTOS).',
                en: 'Errors encountered: OV2640 DOA (camera dead at delivery, diagnosed via I2C scan), Guru Meditation Error on ESP32 (stack overflow in FreeRTOS task), brownout reset (insufficient power for WiFi + camera), WDT timeout (blocking loop in FreeRTOS task).',
            }
        },

        /* ── 8. SÉCURITÉ ──────────────────────────────────────── */
        {
            id: 'securite',
            icon: '🛡️',
            color: '#F59E0B',
            badge: { cls: 'securite' },
            title: {
                fr: 'Sécurité Système & Réseau',
                en: 'System & Network Security',
                ru: 'Системная и Сетевая Безопасность',
                de: 'System- und Netzwerksicherheit'
            },
            duration: { fr: '1+ an — apprentissage continu', en: '1+ year — continuous learning', ru: '1+ год — непрерывное обучение', de: '1+ Jahr — kontinuierliches Lernen' },
            summary: {
                fr: `La sécurité est devenue une priorité parce que j'administre de vraies applications en production. Approche orientée compréhension : étudier comment les attaques fonctionnent pour mieux sécuriser les systèmes.`,
                en: `Security became a priority because I administer real production applications. Understanding-first approach: studying how attacks work to better secure systems.`,
                ru: `Безопасность стала приоритетом в связи с администрированием реальных продакшн-приложений. Подход через понимание атак — чтобы лучше защищать системы.`,
                de: `Sicherheit wurde Priorität durch die Verwaltung echter Produktionsanwendungen. Ansatz: Angriffe verstehen, um Systeme besser zu schützen.`
            },
            experiences: [
                { fr: 'pfSense — firewall réseau complet, règles NAT, VPN site-to-site, IDS/IPS Snort', en: 'pfSense — complete network firewall, NAT rules, site-to-site VPN, Snort IDS/IPS' },
                { fr: 'OpenVAS — scanner de vulnérabilités réseau, rapports CVE, remédiation', en: 'OpenVAS — network vulnerability scanner, CVE reports, remediation' },
                { fr: 'Lynis — audit sécurité Linux, hardening checklist, score de sécurité système', en: 'Lynis — Linux security audit, hardening checklist, system security score' },
                { fr: 'bcrypt — hachage mots de passe, pattern unlock 3×3 sécurisé, salage', en: 'bcrypt — password hashing, secure 3×3 pattern unlock, salting' },
                { fr: 'RBAC — contrôle d\'accès basé rôles, 5 niveaux VoyageIQ-Pro, héritage permissions', en: 'RBAC — role-based access control, 5 levels VoyageIQ-Pro, permission inheritance' },
                { fr: 'UFW + SSH hardening — port non standard 8022, fail2ban, désactivation root SSH', en: 'UFW + SSH hardening — non-standard port 8022, fail2ban, root SSH disabled' },
                { fr: 'CSRF Flask-WTF — protection formulaires, tokens anti-CSRF', en: 'Flask-WTF CSRF — form protection, anti-CSRF tokens' },
                { fr: 'PAM Linux — mécanismes authentification système, politique de mots de passe', en: 'Linux PAM — system authentication mechanisms, password policy' },
            ],
            tools: ['pfSense', 'OpenVAS', 'Lynis', 'UFW', 'fail2ban', 'bcrypt', 'RBAC', 'PAM', 'SSL/TLS'],
            errors: {
                fr: 'Erreurs rencontrées : WebAuthn abandonné (rpID ne peut pas être une IP), injection SQL potentielle détectée sur un ancien projet (formulaire sans validation), logs d\'attaque brute-force SSH détectés dans journalctl (résolu avec fail2ban + port non standard).',
                en: 'Errors encountered: WebAuthn abandoned (rpID can\'t be an IP), potential SQL injection on old project (form without validation), SSH brute-force attack logs detected in journalctl (fixed with fail2ban + non-standard port).',
            }
        },

        /* ── 9. IA, VISION & AUDIO ────────────────────────────── */
        {
            id: 'ia-vision',
            icon: '🤖',
            color: '#8B5CF6',
            badge: { cls: 'ia' },
            title: {
                fr: 'IA, Vision par Ordinateur & Audio',
                en: 'AI, Computer Vision & Audio',
                ru: 'ИИ, Компьютерное Зрение и Аудио',
                de: 'KI, Computer Vision & Audio'
            },
            duration: { fr: 'Cette année — algorithmes custom', en: 'This year — custom algorithms', ru: 'Этот год — собственные алгоритмы', de: 'Dieses Jahr — eigene Algorithmen' },
            summary: {
                fr: `Travail sur des algorithmes concrets : étude des mathématiques de XGBoost (approximation de Taylor, régularisation L1/L2), modification de l'algorithme MLBPH, compilation en bibliothèque partagée et intégration Python via ctypes — pour un produit IoT réel.`,
                en: `Work on concrete algorithms: study of XGBoost mathematics (Taylor approximation, L1/L2 regularization), MLBPH algorithm modification, compiled as shared library and integrated in Python via ctypes — for a real IoT product.`,
                ru: `Работа с конкретными алгоритмами: математика XGBoost, модификация MLBPH, компиляция в .so и интеграция через ctypes — для реального IoT-продукта.`,
                de: `Arbeit an konkreten Algorithmen: XGBoost-Mathematik, MLBPH-Modifikation, als .so kompiliert und via ctypes integriert — für ein echtes IoT-Produkt.`
            },
            experiences: [
                { fr: 'MLBPH custom (C++) — extension de LBPH avec cicatrices comme feature biométrique, compilé libmlbph.so', en: 'Custom MLBPH (C++) — LBPH extension with scars as biometric feature, compiled libmlbph.so' },
                { fr: 'ctypes bridge Python → C++ — appel de bibliothèque native .so depuis Python sans wrapper', en: 'Python → C++ ctypes bridge — calling native .so library from Python without wrapper' },
                { fr: 'LBPH facial recognition — seuils de reconnaissance, variabilité éclairage, ROI extraction', en: 'LBPH facial recognition — recognition thresholds, lighting variability, ROI extraction' },
                { fr: 'Web Speech API — STT français, mots d\'activation ("Paulo", "écoute"), assistant vocal embarqué', en: 'Web Speech API — French STT, activation words ("Paulo", "listen"), embedded voice assistant' },
                { fr: 'XGBoost — étude : fonction objectif, approximation Taylor, régularisation L1/L2', en: 'XGBoost — study: objective function, Taylor approximation, L1/L2 regularization' },
                { fr: 'Deepgram STT + DeepL + ElevenLabs TTS — architecture traduction audio temps réel explorée', en: 'Deepgram STT + DeepL + ElevenLabs TTS — real-time audio translation architecture explored' },
            ],
            tools: ['C++', 'LBPH', 'MLBPH', 'ctypes', 'Web Speech API', 'XGBoost', 'Python', 'Deepgram', 'ElevenLabs'],
            errors: {
                fr: 'Erreurs rencontrées : threshold MLBPH trop bas (faux positifs massifs), ROI inconsistant selon l\'éclairage (80% en plein jour, 20% en faible lumière), latence ctypes sur gros modèle (résolu avec mise en cache du modèle chargé).',
                en: 'Errors encountered: MLBPH threshold too low (massive false positives), inconsistent ROI by lighting (80% in daylight, 20% in low light), ctypes latency on large model (fixed with loaded model caching).',
            }
        },

        /* ── 10. DÉVELOPPEMENT PERSONNEL ─────────────────────── */
        {
            id: 'dev-perso',
            icon: '🧠',
            color: '#EC4899',
            badge: { cls: 'web' },
            title: {
                fr: 'Apprentissage & Méthodes de Travail',
                en: 'Learning & Work Methods',
                ru: 'Обучение и Методы Работы',
                de: 'Lernen & Arbeitsmethoden'
            },
            duration: { fr: 'Toujours', en: 'Always', ru: 'Всегда', de: 'Immer' },
            summary: {
                fr: `Formation principalement autodidacte : forums officiels, documentation, expérimentation directe. Quand quelque chose ne fonctionne pas, la priorité est de comprendre la cause — pas seulement de trouver un contournement. Cette méthode a conduit vers des domaines comme l'embarqué ou la sécurité réseau.`,
                en: `Mainly self-taught: official forums, documentation, direct experimentation. When something doesn't work, the priority is understanding the cause — not just finding a workaround. This approach led to domains like embedded systems or network security.`,
                ru: `В основном самообучение: официальные форумы, документация, прямые эксперименты. Когда что-то не работает — приоритет понять причину, а не найти обходной путь.`,
                de: `Hauptsächlich autodidaktisch: offizielle Foren, Dokumentation, direkte Experimente. Wenn etwas nicht funktioniert, Priorität: Ursache verstehen, nicht nur Umgehung finden.`
            },
            experiences: [
                { fr: 'Forums officiels consultés régulièrement : Espressif Community, PlatformIO, FreeRTOS, Stack Overflow', en: 'Official forums consulted regularly: Espressif Community, PlatformIO, FreeRTOS, Stack Overflow' },
                { fr: 'Gestion de projets multiples simultanément — stratégie de switch quand bloqué sur un projet', en: 'Managing multiple projects simultaneously — switching strategy when blocked on a project' },
                { fr: 'Scrum Master sur Radio TV Web N°14 — coordination équipe 15 membres, sprints, cérémonies', en: 'Scrum Master on Radio TV Web N°14 — 15-member team coordination, sprints, ceremonies' },
                { fr: 'UML — diagrammes cas d\'utilisation, classes, description textuelle, modélisation avec Modelio/StarUML', en: 'UML — use case diagrams, class diagrams, textual description, modeling with Modelio/StarUML' },
                { fr: 'LaTeX — production de documents professionnels : cahiers des charges, rapports académiques, guides déploiement', en: 'LaTeX — professional document production: specifications, academic reports, deployment guides' },
                { fr: 'Canva, GIMP — création visuels, logos, posters, supports de communication', en: 'Canva, GIMP — visuals creation, logos, posters, communication materials' },
                { fr: 'Sérigraphie & production physique — impression textile, découpe vinyle, presse à chaud', en: 'Screen printing & physical production — textile printing, vinyl cutting, heat press' },
            ],
            tools: ['Scrum', 'UML', 'LaTeX', 'Modelio', 'Canva', 'GIMP', 'Figma', 'PptxGenJS', 'Gnuplot'],
            errors: {
                fr: 'Leçons retenues : ne pas déployer le vendredi soir, toujours avoir un backup avant une mise à jour majeure, tester en local avant de push en prod, lire les logs avant de chercher sur Google.',
                en: 'Lessons learned: never deploy on Friday evening, always have a backup before a major update, test locally before pushing to prod, read logs before searching on Google.',
            }
        },
    ];

    /* ============================================================
       GÉNÉRATEUR — UN BLOC EXPÉRIENCE
       ============================================================ */
    function makeExp(exp) {
        const l = lang;
        const title    = exp.title[l]    || exp.title.fr;
        const duration = exp.duration[l] || exp.duration.fr;
        const summary  = exp.summary[l]  || exp.summary.fr;
        const errText  = exp.errors ? (exp.errors[l] || exp.errors.fr) : null;

        const expHTML = exp.experiences.map(e => {
            const txt = e[l] || e.fr || Object.values(e)[0];
            return `<li class="exp-item"><span class="exp-bullet">▸</span><span>${txt}</span></li>`;
        }).join('');

        const toolsHTML = exp.tools.map(t =>
            `<span class="tech-badge">${t}</span>`
        ).join('');

        const deployedHTML = exp.deployed
            ? `<div class="exp-deployed">
                   <div class="exp-deployed-title">🚀 Sites actifs</div>
                   <div class="exp-deployed-list">
                       ${exp.deployed.map(d => `<code class="exp-domain">${d}</code>`).join('')}
                   </div>
               </div>`
            : '';

        const errHTML = errText
            ? `<div class="exp-error">
                   <div class="exp-error-title">⚠️ Erreurs & leçons</div>
                   <p>${errText}</p>
               </div>`
            : '';

        return `
        <div class="exp-card fade-in-up" id="exp-${exp.id}">
            <div class="exp-header" style="--exp-color:${exp.color}">
                <div class="exp-icon">${exp.icon}</div>
                <div class="exp-meta">
                    <h3 class="exp-title">${title}</h3>
                    <span class="exp-duration">${duration}</span>
                </div>
            </div>
            <div class="exp-body">
                <p class="exp-summary">${summary}</p>
                <ul class="exp-list">${expHTML}</ul>
                ${deployedHTML}
                <div class="tech-badges" style="margin-top:1rem">${toolsHTML}</div>
                ${errHTML}
            </div>
        </div>`;
    }

    /* ============================================================
       INJECTION
       ============================================================ */
    target.innerHTML = `

    <!-- ── EXPÉRIENCES PAR DOMAINE ─────────────────────────── -->
    <section class="section">
        <div class="section-inner">
            <div class="section-header">
                <div class="section-tag">EXPÉRIENCES RÉELLES</div>
                <h2 class="fade-in">Ce que je sais faire — et comment je l'ai appris</h2>
                <p class="fade-in stagger-1" style="color:var(--text-secondary)">
                    Chaque compétence est ancrée dans un projet concret, une erreur rencontrée, une leçon retenue.
                </p>
            </div>
            <div class="exp-grid">
                ${EXPERIENCES.map(e => makeExp(e)).join('')}
            </div>
        </div>
    </section>

    <!-- ── APPS EN PRODUCTION ─────────────────────────────── -->
    <section class="section" style="background:var(--bg-alt)">
        <div class="section-inner">
            <div class="section-header">
                <div class="section-tag">PRODUCTION</div>
                <h2 class="fade-in">15+ Apps sur *.services-ztf.com</h2>
                <p class="fade-in stagger-1" style="color:var(--text-secondary)">
                    Toutes gérées via Nginx + PM2 + Let's Encrypt — Contabo VPS Ubuntu 22.04.
                </p>
            </div>
            <div class="prod-grid fade-in-up">
                <div class="prod-card"><span class="prod-icon">📺</span><div class="prod-name">zoomia-mmpb-tv.services-ztf.com</div><a href="https://zoomia-mmpb-tv.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🔌</span><div class="prod-name">smart-h-paulo-ai.services-ztf.com</div><a href="https://smart-h-paulo-ai.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🖥️</span><div class="prod-name">share-screen.services-ztf.com</div><a href="https://share-screen.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🤖</span><div class="prod-name">emy-bassa.services-ztf.com</div><a href="https://emy-bassa.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">⚽</span><div class="prod-name">football-uy1.conf</div><a href="https://football-uy1.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">⛪</span><div class="prod-name">cmci-obili.conf</div><a href="https://cmci-obili.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">📊</span><div class="prod-name">matomo.conf</div><a href="https://matomo.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🗣️</span><div class="prod-name">lingua-mmpb (Lingua AI)</div><a href="https://mmpb-l.ai.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">☁️</span><div class="prod-name">mmpb-cloud.conf</div><div class="prod-private"><i class="fas fa-lock"></i> Privé</div></div>
                <div class="prod-card"><span class="prod-icon">🕊️</span><div class="prod-name">obseques-gpk</div><a href="https://obseques-gpk.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🛒</span><div class="prod-name">bnm-backend / bnm-frontend</div><a href="https://bnm-integrity.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🌐</span><div class="prod-name">other-paulo-* (4 sites clients)</div><div class="prod-private"><i class="fas fa-lock"></i> Clients</div></div>
            </div>
        </div>
    </section>

    <!-- ── CTA ─────────────────────────────────────────────── -->
    <section class="section section-cta">
        <div class="section-inner">
            <div class="cta-box fade-in">
                <h2>Un projet ? Discutons-en.</h2>
                <p>
                    Disponible pour des collaborations, missions freelance ou projets académiques
                    depuis Yaoundé 🇨🇲
                </p>
                <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:2rem">
                    <a class="btn-primary" href="contact.html">
                        <i class="fas fa-paper-plane"></i> Me contacter
                    </a>
                    <a class="btn-outline" href="https://wa.me/237673485193" target="_blank" rel="noopener">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </a>
                    <a class="btn-outline" href="domains/devops.html">
                        <i class="fas fa-server"></i> Voir mon infra →
                    </a>
                </div>
            </div>
        </div>
    </section>`;

    /* ── Animations ───────────────────────────────────────── */
    if (window.translator) window.translator._apply(lang);

    const fadeObs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); } });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => fadeObs.observe(el));

    const countObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target, goal = parseInt(el.dataset.count)||0, sfx = el.dataset.suffix||'';
            let cur = 0; const step = goal/60;
            const t = setInterval(() => { cur = Math.min(cur+step,goal); el.textContent=Math.floor(cur)+sfx; if(cur>=goal){el.textContent=goal+sfx;clearInterval(t);} }, 20);
            countObs.unobserve(el);
        });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

    /* ── Rechargement langue ──────────────────────────────── */
    document.addEventListener('languageChanged', (e) => {
        const nl = e.detail.language;
        EXPERIENCES.forEach(exp => {
            const card = document.getElementById(`exp-${exp.id}`);
            if (!card) return;
            const titleEl    = card.querySelector('.exp-title');
            const durEl      = card.querySelector('.exp-duration');
            const summaryEl  = card.querySelector('.exp-summary');
            if (titleEl)   titleEl.textContent  = exp.title[nl]    || exp.title.fr;
            if (durEl)     durEl.textContent     = exp.duration[nl] || exp.duration.fr;
            if (summaryEl) summaryEl.innerHTML   = exp.summary[nl]  || exp.summary.fr;
            /* Erreurs */
            const errEl = card.querySelector('.exp-error p');
            if (errEl && exp.errors) errEl.textContent = exp.errors[nl] || exp.errors.fr;
            /* Expériences individuelles */
            const items = card.querySelectorAll('.exp-item span:last-child');
            items.forEach((item, i) => {
                if (exp.experiences[i]) item.textContent = exp.experiences[i][nl] || exp.experiences[i].fr || Object.values(exp.experiences[i])[0];
            });
        });
    });
});
