/* ============================================================
   js/pages/skills.js — v4
   Domaines par expérience réelle — design premium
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
            badge: 'devops',
            badgeLabel: { fr: 'DevOps', en: 'DevOps', ru: 'DevOps', de: 'DevOps' },
            title: {
                fr: 'VPS & Infrastructure Cloud',
                en: 'VPS & Cloud Infrastructure',
                ru: 'VPS и Облачная Инфраструктура',
                de: 'VPS & Cloud-Infrastruktur'
            },
            duration: { fr: '1+ an en production', en: '1+ year in production', ru: '1+ год в продакшне', de: '1+ Jahr in Produktion' },
            summary: {
                fr: `Depuis plus d'un an, j'administre <b>en autonomie complète</b> un VPS Contabo Ubuntu 22.04 hébergeant <b>15+ applications réelles</b> sur <code>*.services-ztf.com</code>. Avant ce saut vers le dédié, j'ai posé mes bases sur des hébergements mutualisés (o2switch, OVH) — chaque niveau franchi m'a appris ce que les tutoriels ne montrent pas.`,
                en: `For over a year, I've been <b>fully independently</b> administering a Contabo VPS Ubuntu 22.04 hosting <b>15+ real applications</b> on <code>*.services-ztf.com</code>. Before jumping to dedicated, I built my foundations on shared hosting (o2switch, OVH) — each step up taught me what tutorials never show.`,
                ru: `Более года <b>полностью самостоятельно</b> администрирую VPS Contabo Ubuntu 22.04 с <b>15+ реальными приложениями</b> на <code>*.services-ztf.com</code>. До этого строил фундамент на общем хостинге — каждый уровень учил тому, чего не показывают туториалы.`,
                de: `Seit über einem Jahr verwalte ich <b>vollständig eigenständig</b> einen Contabo VPS Ubuntu 22.04 mit <b>15+ echten Anwendungen</b> auf <code>*.services-ztf.com</code>. Vorher baute ich meine Grundlagen auf Shared Hosting (o2switch, OVH).`
            },
            experiences: [
                { fr: 'VPS Contabo dédié Ubuntu 22.04 — administration complète (user paulo, SSH port 8022)', en: 'Dedicated Contabo VPS Ubuntu 22.04 — full administration (user paulo, SSH port 8022)' },
                { fr: 'Hébergement mutualisé o2switch — panneau cPanel, déploiement PHP/MySQL', en: 'o2switch shared hosting — cPanel, PHP/MySQL deployment' },
                { fr: 'OVH — achat et gestion DNS, zones A/CNAME, propagation, sous-domaines wildcard *.services-ztf.com', en: 'OVH — DNS management, A/CNAME zones, wildcard subdomains *.services-ztf.com' },
                { fr: 'XCP-ng hyperviseur — installation bare metal, création VMs via XO Lite (Xen/XenServer)', en: 'XCP-ng hypervisor — bare metal install, VM creation via XO Lite' },
                { fr: 'VPN auto-hébergé sur VPS — accès sécurisé depuis n\'importe où, bypass restrictions réseau local', en: 'Self-hosted VPN on VPS — secure remote access, bypass local network restrictions' },
            ],
            tools: ['Contabo VPS', 'OVH DNS', 'o2switch', 'XCP-ng', 'VPN', 'SSH', 'SCP', 'rsync'],
            errors: {
                fr: 'Erreurs vécues : propagation DNS bloquée (TTL trop long), certificat SSL expiré en prod à 3h du matin, VPS inaccessible après mauvaise règle UFW — leçon : toujours tester les règles firewall sur une session SSH ouverte.',
                en: 'Real errors: DNS propagation stuck (TTL too long), SSL cert expired in prod at 3am, VPS locked after bad UFW rule — lesson: always test firewall rules on an open SSH session.',
            }
        },

        /* ── 2. NGINX, PROXY & DÉPLOIEMENT ──────────────────── */
        {
            id: 'nginx-deploy',
            icon: '🔀',
            color: '#10B981',
            badge: 'devops',
            badgeLabel: { fr: 'DevOps', en: 'DevOps', ru: 'DevOps', de: 'DevOps' },
            title: {
                fr: 'Nginx, Reverse Proxy & Déploiement',
                en: 'Nginx, Reverse Proxy & Deployment',
                ru: 'Nginx, Обратный Прокси и Деплой',
                de: 'Nginx, Reverse Proxy & Deployment'
            },
            duration: { fr: '1+ an — 15 sites actifs simultanément', en: '1+ year — 15 active sites simultaneously', ru: '1+ год — 15 активных сайтов', de: '1+ Jahr — 15 aktive Sites' },
            summary: {
                fr: `Nginx est mon outil du quotidien. Je gère <b>15+ virtual hosts simultanément</b> sur un seul VPS — chacun avec son fichier de config, son certificat SSL, ses règles de proxy. J'ai migré d'Apache quand j'ai compris empiriquement la différence de consommation mémoire. J'ai fini par écrire un <b>script bash de déploiement en une commande</b> pour ne plus jamais refaire les mêmes gestes.`,
                en: `Nginx is my daily tool. I manage <b>15+ virtual hosts simultaneously</b> on a single VPS — each with its own config, SSL cert, proxy rules. I migrated from Apache after empirically understanding the memory consumption difference. I ended up writing a <b>one-command bash deployment script</b> to never repeat the same steps again.`,
                ru: `Nginx — мой ежедневный инструмент. Управляю <b>15+ виртуальными хостами одновременно</b> на одном VPS. Мигрировал с Apache, поняв разницу в потреблении памяти. Написал <b>скрипт развёртывания в одну команду</b>.`,
                de: `Nginx ist mein tägliches Werkzeug. Ich verwalte <b>15+ Virtual Hosts gleichzeitig</b> auf einem VPS. Migrierte von Apache nach empirischem Verständnis des Speicherverbrauchs. Schrieb ein <b>Ein-Befehl-Deployment-Skript</b>.`
            },
            experiences: [
                { fr: 'Reverse proxy Nginx → Node.js (PM2), Flask (Gunicorn), Next.js — gestion des ports internes', en: 'Nginx reverse proxy → Node.js (PM2), Flask (Gunicorn), Next.js — internal port management' },
                { fr: 'SSL/TLS Let\'s Encrypt avec Certbot — renouvellement automatique, redirection HTTP → HTTPS', en: 'Let\'s Encrypt SSL with Certbot — auto-renewal, HTTP → HTTPS redirect' },
                { fr: 'Apache — utilisé avant Nginx, comparaison des deux architectures (event-driven vs process-based)', en: 'Apache — used before Nginx, comparing architectures (event-driven vs process-based)' },
                { fr: 'PM2 — gestion processus Node.js, restart automatique, logs, démarrage au boot', en: 'PM2 — Node.js process management, auto-restart, logs, boot startup' },
                { fr: 'deploy_one_click.sh — rsync + nginx reload + certbot + pm2 restart en une commande', en: 'deploy_one_click.sh — rsync + nginx reload + certbot + pm2 restart in one command' },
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
                fr: 'Erreurs vécues : 502 Bad Gateway (PM2 down, port mal configuré), 413 Request Entity Too Large (upload sans client_max_body_size), boucle de redirection SSL (HTTPS forcé deux fois), conflit de ports entre deux apps Node.js.',
                en: 'Real errors: 502 Bad Gateway (PM2 down, wrong port), 413 Entity Too Large (upload without client_max_body_size), SSL redirect loop (HTTPS forced twice), port conflict between two Node.js apps.',
            }
        },

        /* ── 3. SSH, SCP & OUTILS RÉSEAU ─────────────────────── */
        {
            id: 'ssh-reseau',
            icon: '🔐',
            color: '#F59E0B',
            badge: 'securite',
            badgeLabel: { fr: 'Sécurité', en: 'Security', ru: 'Безопасность', de: 'Sicherheit' },
            title: {
                fr: 'SSH, SCP & Outils Réseau',
                en: 'SSH, SCP & Network Tools',
                ru: 'SSH, SCP и Сетевые Инструменты',
                de: 'SSH, SCP & Netzwerk-Tools'
            },
            duration: { fr: 'Usage quotidien', en: 'Daily use', ru: 'Ежедневное использование', de: 'Tägliche Nutzung' },
            summary: {
                fr: `SSH est ma porte d'entrée sur le serveur, utilisée tous les jours. J'ai durci la configuration (port <b>8022</b>, clés, root désactivé) et automatisé les transferts avec <b>rsync + sshpass</b>. Chaque incident réseau a été une occasion de mieux comprendre ce qui se passe réellement sous la surface — et je trouve cela fascinant.`,
                en: `SSH is my daily server entry point. I hardened the config (port <b>8022</b>, keys, root disabled) and automated transfers with <b>rsync + sshpass</b>. Every network incident was a chance to better understand what actually happens under the surface — and I find that fascinating.`,
                ru: `SSH — мои ежедневные ворота на сервер. Усилил конфигурацию (порт <b>8022</b>, ключи, root отключён) и автоматизировал передачи через <b>rsync + sshpass</b>. Каждый сетевой инцидент — возможность лучше понять, что происходит под поверхностью.`,
                de: `SSH ist mein täglicher Server-Einstieg. Härtete Konfiguration (Port <b>8022</b>, Keys, Root deaktiviert) und automatisierte Transfers mit <b>rsync + sshpass</b>. Jeder Netzwerkvorfall war eine Gelegenheit, die Tiefenstruktur besser zu verstehen.`
            },
            experiences: [
                { fr: 'SSH hardening : port 8022, désactivation root direct, clés SSH, fail2ban', en: 'SSH hardening: port 8022, disable root login, SSH keys, fail2ban' },
                { fr: 'SCP — copie sécurisée de fichiers entre local et VPS, dans les deux sens', en: 'SCP — secure file copy between local and VPS, both directions' },
                { fr: 'rsync + sshpass — synchronisation automatisée dans les scripts bash', en: 'rsync + sshpass — automated sync in bash scripts' },
                { fr: 'UFW — règles entrantes/sortantes, ouverture de ports applicatifs', en: 'UFW — inbound/outbound rules, application port opening' },
                { fr: 'Diagnostic réseau : ping, netstat, ss, curl, wget, nmap', en: 'Network diagnostics: ping, netstat, ss, curl, wget, nmap' },
                { fr: 'Mosquitto MQTT broker — topics, QoS, test avec mosquitto_pub/sub', en: 'Mosquitto MQTT broker — topics, QoS, testing with mosquitto_pub/sub' },
                { fr: 'Tunnels SSH — port forwarding pour accéder à des services internes', en: 'SSH tunnels — port forwarding for internal services' },
            ],
            tools: ['SSH', 'SCP', 'rsync', 'sshpass', 'UFW', 'nmap', 'netstat', 'ss', 'curl', 'Mosquitto'],
            errors: {
                fr: 'Erreurs vécues : VPS verrouillé après mauvaise règle UFW (port SSH fermé par accident), SSH timeout (MTU trop grand), clé SSH invalide après changement de machine.',
                en: 'Real errors: VPS locked after bad UFW rule (SSH port closed by accident), SSH timeout (MTU too large), invalid SSH key after machine change.',
            }
        },

        /* ── 4. ADMINISTRATION LINUX ─────────────────────────── */
        {
            id: 'linux-admin',
            icon: '🐧',
            color: '#00D4FF',
            badge: 'devops',
            badgeLabel: { fr: 'DevOps', en: 'DevOps', ru: 'DevOps', de: 'DevOps' },
            title: {
                fr: 'Administration Système Linux',
                en: 'Linux System Administration',
                ru: 'Системное Администрирование Linux',
                de: 'Linux-Systemadministration'
            },
            duration: { fr: '2+ ans — Ubuntu, Debian, Lubuntu', en: '2+ years — Ubuntu, Debian, Lubuntu', ru: '2+ года', de: '2+ Jahre' },
            summary: {
                fr: `J'apprends Linux en faisant — chaque service crashé, chaque log analysé, chaque permission mal configurée m'a rendu plus précis. Cette progression m'a naturellement conduit à créer un <b>outil d'administration bash de 49 fichiers / 13 modules</b> : non pas parce qu'on me l'a demandé, mais parce que j'avais besoin de ce niveau d'automatisation pour travailler efficacement.`,
                en: `I learn Linux by doing — every crashed service, every analyzed log, every misconfigured permission made me more precise. This progression naturally led me to build a <b>49-file / 13-module bash admin tool</b>: not because someone asked, but because I needed that level of automation to work efficiently.`,
                ru: `Linux изучаю на практике — каждый сбой, каждый лог, каждая ошибка прав сделали меня точнее. Это привело к созданию <b>bash-инструмента из 49 файлов / 13 модулей</b> — не по заданию, а из потребности.`,
                de: `Ich lerne Linux durch Tun — jeder Absturz, jedes Log, jede Fehlkonfiguration machte mich präziser. Das führte mich zum Bau eines <b>49-Datei / 13-Modul Bash-Tools</b> — nicht weil jemand es verlangte, sondern aus eigenem Bedarf.`
            },
            experiences: [
                { fr: 'systemd — start/stop/restart/enable/disable, lecture journalctl en temps réel', en: 'systemd — service management, real-time journalctl reading' },
                { fr: 'Gestion utilisateurs/groupes/permissions — chmod, chown, sudo, PAM, /etc/sudoers', en: 'User/group/permissions management — chmod, chown, sudo, PAM, /etc/sudoers' },
                { fr: 'Cron jobs — tâches planifiées automatiques : backup, rotation logs, sync incrémental', en: 'Cron jobs — automated tasks: backup, log rotation, incremental sync' },
                { fr: 'Monitoring ressources — htop, top, free, df, du, iostat — surveillance CPU/RAM/disque', en: 'Resource monitoring — htop, top, free, df, du, iostat' },
                { fr: 'Backup stratégie 3-2-1 — rsync incrémental, cron, archivage automatique', en: '3-2-1 backup strategy — incremental rsync, cron, auto-archiving' },
                { fr: 'Administration System Pro — outil bash 49 fichiers, 13 modules : users, groups, services, databases, deployment, monitoring, audit, SIEM', en: 'Administration System Pro — 49-file bash tool, 13 modules: users, groups, services, databases, deployment, monitoring, audit, SIEM' },
            ],
            tools: ['Ubuntu 22.04', 'Debian', 'Lubuntu', 'systemd', 'cron', 'Bash', 'htop', 'journalctl', 'chmod', 'PAM'],
            errors: {
                fr: 'Erreurs vécues : processus zombie récalcitrants (kill -9 + vérif parent), disque plein à 100% (logs non rotatés), service systemd refusant de démarrer après reboot (mauvais ExecStart), permission denied sur socket PM2.',
                en: 'Real errors: stubborn zombie processes, 100% full disk (non-rotated logs), systemd service refusing to start after reboot (wrong ExecStart path), PM2 socket permission denied.',
            }
        },

        /* ── 5. DÉVELOPPEMENT BACKEND ─────────────────────────── */
        {
            id: 'backend-dev',
            icon: '⚙️',
            color: '#534AB7',
            badge: 'web',
            badgeLabel: { fr: 'Backend', en: 'Backend', ru: 'Бэкенд', de: 'Backend' },
            title: {
                fr: 'Développement Backend',
                en: 'Backend Development',
                ru: 'Бэкенд-разработка',
                de: 'Backend-Entwicklung'
            },
            duration: { fr: '3+ ans — projets déployés en production', en: '3+ years — deployed production projects', ru: '3+ года — продакшн проекты', de: '3+ Jahre — deployte Produktionsprojekte' },
            summary: {
                fr: `Je construis des backends pour des problèmes réels, pas pour des exercices. Flask pour les projets Python, Express/Node.js pour le temps réel. J'ai découvert l'architecture MVC en refactorant mon propre code — et depuis, chaque nouveau projet est une opportunité de faire mieux que le précédent. J'aime la maintenabilité autant que la fonctionnalité.`,
                en: `I build backends for real problems, not exercises. Flask for Python, Express/Node.js for real-time. I discovered MVC architecture by refactoring my own code — and since then, every new project is a chance to do better than the last. I value maintainability as much as functionality.`,
                ru: `Создаю бэкенды для реальных задач. Flask для Python, Express/Node.js для реального времени. Архитектуру MVC открыл, рефакторя собственный код — с тех пор каждый проект лучше предыдущего.`,
                de: `Ich baue Backends für echte Probleme. Flask für Python, Express/Node.js für Echtzeit. MVC-Architektur entdeckte ich beim Refactoring eigenen Codes — seitdem ist jedes Projekt besser als das vorherige.`
            },
            experiences: [
                { fr: 'Flask (Python) — Blueprints, SQLAlchemy ORM, Flask-Login, Flask-WTF CSRF, Werkzeug PBKDF2, Gunicorn', en: 'Flask (Python) — Blueprints, SQLAlchemy ORM, Flask-Login, CSRF, Gunicorn' },
                { fr: 'Node.js / Express — routes, middleware, namespaces Socket.IO, gestion erreurs async', en: 'Node.js / Express — routes, middleware, Socket.IO namespaces, async error handling' },
                { fr: 'Strapi v5 — CMS headless, types de contenu custom, API REST auto-générée', en: 'Strapi v5 — headless CMS, custom content types, auto-generated REST API' },
                { fr: 'Architecture MVC — séparation routes/controllers/models, appris en refactorant chat_estlc', en: 'MVC architecture — routes/controllers/models separation, learned by refactoring' },
                { fr: 'RBAC multi-niveaux — 5 niveaux VoyageIQ-Pro, héritage permissions, décorateurs Python', en: 'Multi-level RBAC — 5 levels, permission inheritance, Python decorators' },
                { fr: 'Bases de données : SQLite (dev), PostgreSQL (prod), MySQL — migrations, seeds, relations', en: 'Databases: SQLite (dev), PostgreSQL (prod), MySQL — migrations, seeds, relations' },
                { fr: 'APIs REST — conception, versioning, codes HTTP, pagination, validation', en: 'REST APIs — design, versioning, HTTP codes, pagination, validation' },
            ],
            tools: ['Flask', 'Express.js', 'Node.js', 'SQLAlchemy', 'Strapi v5', 'Next.js 16', 'SQLite', 'PostgreSQL', 'MySQL', 'JWT'],
            errors: {
                fr: 'Erreurs vécues : N+1 queries SQLAlchemy (résolu avec joinedload), CORS bloqué en production, session Flask expirée silencieusement, circular import Flask (résolu avec Application Factory pattern).',
                en: 'Real errors: N+1 SQLAlchemy queries (fixed with joinedload), CORS blocked in production, Flask session silently expired, Flask circular import (fixed with Application Factory).',
            }
        },

        /* ── 6. TEMPS RÉEL & WEBRTC ───────────────────────────── */
        {
            id: 'temps-reel',
            icon: '📡',
            color: '#FF6B35',
            badge: 'streaming',
            badgeLabel: { fr: 'Temps Réel', en: 'Real-Time', ru: 'Реальное время', de: 'Echtzeit' },
            title: {
                fr: 'Temps Réel, WebRTC & Streaming',
                en: 'Real-Time, WebRTC & Streaming',
                ru: 'Реальное Время, WebRTC и Стриминг',
                de: 'Echtzeit, WebRTC & Streaming'
            },
            duration: { fr: '1+ an — projets en production', en: '1+ year — production projects', ru: '1+ год — продакшн', de: '1+ Jahr — Produktionsprojekte' },
            summary: {
                fr: `C'est un domaine que j'ai exploré cette année et qui est rapidement devenu une spécialité. J'ai étudié WebRTC de bout en bout — signaling, ICE, STUN/TURN, SDP — et plongé dans les internals de <b>Mediasoup</b> (Worker, Router, Transport, Producer, Consumer, PipeTransport) pour comprendre et implémenter un <b>SFU fédéré cascadé supportant 250+ utilisateurs simultanés</b>.`,
                en: `A domain I explored this year that quickly became a specialty. I studied WebRTC end-to-end — signaling, ICE, STUN/TURN, SDP — and dived into <b>Mediasoup</b> internals (Worker, Router, Transport, Producer, Consumer, PipeTransport) to understand and implement a <b>federated cascaded SFU supporting 250+ simultaneous users</b>.`,
                ru: `Область, которую исследовал в этом году и которая быстро стала специализацией. Изучил WebRTC от начала до конца и погрузился во внутренности <b>Mediasoup</b> для реализации <b>каскадного федеративного SFU на 250+ пользователей</b>.`,
                de: `Ein Bereich, den ich dieses Jahr erforschte und der schnell zur Spezialität wurde. Studierte WebRTC von A bis Z und tauchte in die <b>Mediasoup</b>-Interna ein, um ein <b>federiertes kaskadiertes SFU für 250+ gleichzeitige Nutzer</b> zu implementieren.`
            },
            experiences: [
                { fr: 'Mediasoup SFU — Worker, Router, Transport (WebRTC/Plain), Producer, Consumer, PipeTransport', en: 'Mediasoup SFU — Worker, Router, Transport (WebRTC/Plain), Producer, Consumer, PipeTransport' },
                { fr: 'WebRTC — signaling custom, ICE candidates, STUN/TURN, SDP offer/answer, DataChannel', en: 'WebRTC — custom signaling, ICE candidates, STUN/TURN, SDP offer/answer, DataChannel' },
                { fr: 'MediaRecorder API → Socket.IO chunks → serveur → MediaSource API — streaming navigateur', en: 'MediaRecorder API → Socket.IO chunks → server → MediaSource API — browser streaming' },
                { fr: 'Fix late-join buffering — viewers rejoignant après le début du stream', en: 'Late-join buffering fix — viewers joining after stream start' },
                { fr: 'Fix autoplay policy — gestion de "The play() request was interrupted"', en: 'Browser autoplay policy fix — handling "The play() request was interrupted"' },
                { fr: 'Architecture SFU cascadée fédérée via pipeToRouter() — 250+ utilisateurs simultanés', en: 'Federated cascaded SFU via pipeToRouter() — 250+ simultaneous users' },
                { fr: 'Socket.IO — namespaces /webtv et /call, rooms, events, reconnexion automatique', en: 'Socket.IO — /webtv and /call namespaces, rooms, events, auto-reconnection' },
            ],
            tools: ['Mediasoup', 'Socket.IO', 'WebRTC', 'MQTT', 'MediaRecorder', 'MediaSource API', 'STUN/TURN', 'Node.js'],
            errors: {
                fr: 'Erreurs vécues : ICE connection failed (STUN non accessible en local), écho audio (sans echo cancellation), mémoire Mediasoup Worker qui monte (producers non consommés), déconnexion VoIP causée par un redirect inutile.',
                en: 'Real errors: ICE connection failed (STUN not accessible locally), audio echo (no cancellation), Mediasoup Worker memory rising (unconsumed producers), VoIP disconnection from unnecessary redirect.',
            }
        },

        /* ── 7. IOT & EMBARQUÉ ────────────────────────────────── */
        {
            id: 'iot-embarque',
            icon: '🔌',
            color: '#10B981',
            badge: 'iot',
            badgeLabel: { fr: 'IoT / Embarqué', en: 'IoT / Embedded', ru: 'IoT / Встраиваемые', de: 'IoT / Embedded' },
            title: {
                fr: 'IoT & Systèmes Embarqués',
                en: 'IoT & Embedded Systems',
                ru: 'IoT и Встраиваемые Системы',
                de: 'IoT & Eingebettete Systeme'
            },
            duration: { fr: 'Cette année — montée en compétence rapide', en: 'This year — rapid skill ramp-up', ru: 'Этот год — быстрое освоение', de: 'Dieses Jahr — schneller Kompetenzaufbau' },
            summary: {
                fr: `Je me suis lancé dans l'embarqué cette année et le coup de cœur a été immédiat. Les forums officiels Espressif, PlatformIO et FreeRTOS sont devenus mes références quotidiennes. Chaque capteur récalcitrant, chaque firmware planté, chaque bug hardware m'a appris à lire des datasheets et à penser comme le matériel — une façon de raisonner qui a changé ma vision du développement logiciel.`,
                en: `I got into embedded systems this year and the passion was instant. Official Espressif, PlatformIO and FreeRTOS forums became my daily references. Every stubborn sensor, every crashed firmware, every hardware bug taught me to read datasheets and think like the hardware — a mindset shift that changed how I approach software development.`,
                ru: `Занялся встраиваемыми системами в этом году — и сразу же влюбился. Форумы Espressif, PlatformIO и FreeRTOS стали ежедневными источниками. Каждый сбой научил думать как железо — это изменило мой подход к разработке ПО.`,
                de: `Ich stieg dieses Jahr in Embedded ein und war sofort begeistert. Espressif-, PlatformIO- und FreeRTOS-Foren wurden meine täglichen Referenzen. Jeder Hardwarefehler lehrte mich, wie Hardware denkt — das veränderte meinen Software-Ansatz grundlegend.`
            },
            experiences: [
                { fr: 'ESP32-CAM — firmware C++, caméra OV2640 (DOA diagnostiqué via scan I2C), serveur web embarqué 4 pages', en: 'ESP32-CAM — C++ firmware, OV2640 camera (DOA diagnosed via I2C scan), 4-page embedded web server' },
                { fr: 'Arduino UNO — capteurs, actionneurs, communication série avec ESP32', en: 'Arduino UNO — sensors, actuators, serial communication with ESP32' },
                { fr: 'FreeRTOS — tâches concurrentes, scheduling préemptif, heap memory, mutexes', en: 'FreeRTOS — concurrent tasks, preemptive scheduling, heap memory, mutexes' },
                { fr: 'PlatformIO — build professionnel, gestion dépendances, débogage JTAG/Serial', en: 'PlatformIO — professional build system, dependency management, JTAG/Serial debugging' },
                { fr: 'Espressif IDF — APIs WiFi (station/AP/BLE), NVS storage, caméra, événements système', en: 'Espressif IDF — WiFi APIs (station/AP/BLE), NVS storage, camera, system events' },
                { fr: 'BLE (Bluetooth Low Energy) — config WiFi sans mode AP, service GATT custom', en: 'BLE — WiFi config without AP mode, custom GATT service' },
                { fr: 'MQTT sur ESP32 — publish/subscribe vers Mosquitto VPS, reconnexion automatique', en: 'MQTT on ESP32 — publish/subscribe to VPS Mosquitto, auto-reconnect' },
                { fr: 'MLBPH libmlbph.so (C++) — algorithme custom bridgé Python via ctypes pour Smart Home AI', en: 'MLBPH libmlbph.so (C++) — custom algorithm bridged in Python via ctypes for Smart Home AI' },
            ],
            tools: ['ESP32-CAM', 'Arduino UNO', 'FreeRTOS', 'PlatformIO', 'Espressif IDF', 'BLE', 'MQTT', 'C++', 'I2C'],
            errors: {
                fr: 'Erreurs vécues : OV2640 DOA (diagnostiqué via scan I2C), Guru Meditation Error (stack overflow FreeRTOS), brownout reset (alimentation insuffisante WiFi + caméra), WDT timeout (boucle bloquante dans une task).',
                en: 'Real errors: OV2640 DOA (diagnosed via I2C scan), Guru Meditation Error (FreeRTOS stack overflow), brownout reset (insufficient power WiFi + camera), WDT timeout (blocking loop in task).',
            }
        },

        /* ── 8. SÉCURITÉ ──────────────────────────────────────── */
        {
            id: 'securite',
            icon: '🛡️',
            color: '#F59E0B',
            badge: 'securite',
            badgeLabel: { fr: 'Sécurité', en: 'Security', ru: 'Безопасность', de: 'Sicherheit' },
            title: {
                fr: 'Sécurité Système & Réseau',
                en: 'System & Network Security',
                ru: 'Системная и Сетевая Безопасность',
                de: 'System- und Netzwerksicherheit'
            },
            duration: { fr: '1+ an — apprentissage continu', en: '1+ year — continuous learning', ru: '1+ год', de: '1+ Jahr' },
            summary: {
                fr: `La sécurité m'intéresse précisément parce que j'ai quelque chose à protéger : 15 applications en production sur un VPS réel. C'est une motivation qui va bien au-delà de la théorie. J'applique le principe de <b>comprendre d'abord comment attaquer</b> pour ensuite défendre avec pertinence — pas juste suivre une checklist.`,
                en: `Security interests me precisely because I have something to protect: 15 production applications on a real VPS. That motivation goes well beyond theory. I apply the principle of <b>understanding how to attack first</b>, then defending with relevance — not just following a checklist.`,
                ru: `Безопасность интересует меня именно потому, что есть что защищать: 15 приложений в продакшне. Применяю принцип <b>сначала понять, как атаковать</b> — потом грамотно защищать, а не просто следовать чеклисту.`,
                de: `Sicherheit interessiert mich, weil ich etwas zu schützen habe: 15 Produktionsanwendungen. Ich wende das Prinzip an, <b>zuerst zu verstehen, wie man angreift</b> — dann gezielt zu verteidigen, nicht nur Checklisten abzuhaken.`
            },
            experiences: [
                { fr: 'pfSense — firewall réseau complet, règles NAT, VPN site-to-site, IDS/IPS Snort', en: 'pfSense — complete network firewall, NAT rules, site-to-site VPN, Snort IDS/IPS' },
                { fr: 'OpenVAS — scanner de vulnérabilités réseau, rapports CVE, remédiation', en: 'OpenVAS — network vulnerability scanner, CVE reports, remediation' },
                { fr: 'Lynis — audit sécurité Linux, hardening checklist, score de sécurité', en: 'Lynis — Linux security audit, hardening checklist, security score' },
                { fr: 'bcrypt — hachage mots de passe, pattern unlock 3×3 sécurisé, salage', en: 'bcrypt — password hashing, secure 3×3 pattern unlock, salting' },
                { fr: 'RBAC — contrôle d\'accès 5 niveaux VoyageIQ-Pro, héritage permissions', en: 'RBAC — 5-level access control VoyageIQ-Pro, permission inheritance' },
                { fr: 'UFW + SSH hardening — port 8022, fail2ban, désactivation root SSH', en: 'UFW + SSH hardening — port 8022, fail2ban, root SSH disabled' },
                { fr: 'CSRF Flask-WTF — tokens anti-CSRF sur tous les formulaires', en: 'Flask-WTF CSRF — anti-CSRF tokens on all forms' },
                { fr: 'PAM Linux — mécanismes d\'authentification système, politique de mots de passe', en: 'Linux PAM — system authentication, password policy' },
            ],
            tools: ['pfSense', 'OpenVAS', 'Lynis', 'UFW', 'fail2ban', 'bcrypt', 'RBAC', 'PAM', 'SSL/TLS'],
            errors: {
                fr: 'Erreurs vécues : WebAuthn abandonné (rpID ne peut pas être une IP), injection SQL potentielle sur ancien projet (formulaire sans validation), attaques brute-force SSH détectées dans journalctl (résolu : fail2ban + port non standard).',
                en: 'Real errors: WebAuthn abandoned (rpID can\'t be an IP), potential SQL injection on old project (no validation), SSH brute-force detected in journalctl (fixed: fail2ban + non-standard port).',
            }
        },

        /* ── 9. IA, VISION & AUDIO ────────────────────────────── */
        {
            id: 'ia-vision',
            icon: '🤖',
            color: '#8B5CF6',
            badge: 'ia',
            badgeLabel: { fr: 'IA / Vision', en: 'AI / Vision', ru: 'ИИ / Зрение', de: 'KI / Vision' },
            title: {
                fr: 'IA, Vision par Ordinateur & Audio',
                en: 'AI, Computer Vision & Audio',
                ru: 'ИИ, Компьютерное Зрение и Аудио',
                de: 'KI, Computer Vision & Audio'
            },
            duration: { fr: 'Cette année — algorithmes personnalisés', en: 'This year — custom algorithms', ru: 'Этот год — собственные алгоритмы', de: 'Dieses Jahr — eigene Algorithmen' },
            summary: {
                fr: `Je n'utilise pas l'IA comme une boîte noire. J'ai étudié les mathématiques de XGBoost (approximation Taylor, régularisation L1/L2) pour comprendre ce qui se passe réellement. <b>MLBPH est un algorithme que j'ai modifié moi-même</b>, compilé en bibliothèque partagée <code>.so</code> et intégré via ctypes dans un produit IoT réel — c'est de l'IA embarquée dans du matériel physique.`,
                en: `I don't use AI as a black box. I studied XGBoost mathematics (Taylor approximation, L1/L2 regularization) to understand what actually happens. <b>MLBPH is an algorithm I modified myself</b>, compiled into a shared <code>.so</code> library and integrated via ctypes into a real IoT product — that's AI embedded in physical hardware.`,
                ru: `Не использую ИИ как чёрный ящик. Изучил математику XGBoost. <b>MLBPH — алгоритм, который я сам модифицировал</b>, скомпилировал в <code>.so</code> и интегрировал через ctypes в реальный IoT-продукт.`,
                de: `Ich nutze KI nicht als Black Box. Studierte XGBoost-Mathematik. <b>MLBPH ist ein Algorithmus, den ich selbst modifizierte</b>, zu <code>.so</code> kompilierte und über ctypes in ein echtes IoT-Produkt integrierte.`
            },
            experiences: [
                { fr: 'MLBPH custom (C++) — extension de LBPH avec cicatrices comme feature biométrique, compilé libmlbph.so', en: 'Custom MLBPH (C++) — LBPH extension with scars as biometric feature, compiled libmlbph.so' },
                { fr: 'ctypes bridge Python → C++ — appel bibliothèque native .so depuis Python sans wrapper', en: 'Python → C++ ctypes bridge — native .so library call from Python without wrapper' },
                { fr: 'LBPH facial recognition — seuils, variabilité éclairage, ROI extraction', en: 'LBPH facial recognition — thresholds, lighting variability, ROI extraction' },
                { fr: 'Web Speech API — STT français, mots d\'activation ("Paulo", "écoute"), assistant vocal', en: 'Web Speech API — French STT, activation words ("Paulo", "listen"), voice assistant' },
                { fr: 'XGBoost — fonction objectif, approximation Taylor, régularisation L1/L2', en: 'XGBoost — objective function, Taylor approximation, L1/L2 regularization' },
                { fr: 'Deepgram STT + DeepL + ElevenLabs TTS — architecture traduction audio temps réel', en: 'Deepgram STT + DeepL + ElevenLabs TTS — real-time audio translation architecture' },
            ],
            tools: ['C++', 'LBPH', 'MLBPH', 'ctypes', 'Web Speech API', 'XGBoost', 'Python', 'Deepgram', 'ElevenLabs'],
            errors: {
                fr: 'Erreurs vécues : MLBPH threshold trop bas (faux positifs massifs), ROI instable selon l\'éclairage (80% en plein jour, 20% en faible lumière), latence ctypes sur gros modèle (résolu par mise en cache).',
                en: 'Real errors: MLBPH threshold too low (massive false positives), unstable ROI by lighting (80% daylight, 20% low light), ctypes latency on large model (fixed with caching).',
            }
        },

        /* ── 10. APPRENTISSAGE AUTONOME & MINDSET ─────────────── */
        {
            id: 'dev-perso',
            icon: '🧠',
            color: '#EC4899',
            badge: 'web',
            badgeLabel: { fr: 'Mindset', en: 'Mindset', ru: 'Мышление', de: 'Mindset' },
            title: {
                fr: 'Apprentissage Autonome & Méthode',
                en: 'Self-Learning & Method',
                ru: 'Самообучение и Методология',
                de: 'Selbstlernen & Methodik'
            },
            duration: { fr: 'En permanence', en: 'Continuously', ru: 'Непрерывно', de: 'Kontinuierlich' },
            summary: {
                fr: `Ma façon d'apprendre : aller jusqu'au bout des problèmes. Quand quelque chose ne fonctionne pas, je veux comprendre <b>exactement pourquoi</b> — pas trouver un contournement. C'est cette curiosité méthodique qui m'a conduit à des domaines que je n'aurais jamais explorés autrement. Je travaille sur plusieurs projets en parallèle et j'ai développé une vraie discipline pour passer de l'un à l'autre sans perdre le fil.`,
                en: `My way of learning: going to the bottom of problems. When something doesn't work, I want to understand <b>exactly why</b> — not find a workaround. This methodical curiosity led me to domains I'd never have explored otherwise. I work on multiple projects in parallel and developed real discipline to switch between them without losing context.`,
                ru: `Мой способ учиться: докапываться до сути. Когда что-то не работает, хочу понять <b>точно почему</b> — а не найти обходной путь. Эта методичная любознательность привела меня в области, которые иначе я бы никогда не исследовал.`,
                de: `Meine Lernweise: Probleme bis zum Grund verfolgen. Wenn etwas nicht funktioniert, will ich <b>genau verstehen warum</b> — keinen Workaround finden. Diese methodische Neugier führte mich in Bereiche, die ich sonst nie erkundet hätte.`
            },
            experiences: [
                { fr: 'Forums officiels quotidiens : Espressif Community, PlatformIO, FreeRTOS, Stack Overflow', en: 'Daily official forums: Espressif Community, PlatformIO, FreeRTOS, Stack Overflow' },
                { fr: 'Gestion de projets multiples — stratégie de switch sans perte de contexte', en: 'Managing multiple projects — context-switching strategy without losing thread' },
                { fr: 'Scrum Master sur Radio TV Web N°14 — équipe 15 membres, sprints, cérémonies', en: 'Scrum Master on Radio TV Web N°14 — 15-member team, sprints, ceremonies' },
                { fr: 'UML — diagrammes cas d\'utilisation, classes, modélisation avec Modelio/StarUML', en: 'UML — use case diagrams, class diagrams, Modelio/StarUML modeling' },
                { fr: 'LaTeX — cahiers des charges, rapports académiques, guides de déploiement', en: 'LaTeX — specifications, academic reports, deployment guides' },
                { fr: 'Canva, GIMP — visuels, logos, posters, supports de communication', en: 'Canva, GIMP — visuals, logos, posters, communication materials' },
                { fr: 'Sérigraphie & production physique — impression textile, découpe vinyle, presse à chaud', en: 'Screen printing & physical production — textile printing, vinyl cutting, heat press' },
            ],
            tools: ['Scrum', 'UML', 'LaTeX', 'Modelio', 'Canva', 'GIMP', 'Figma', 'PptxGenJS', 'Gnuplot'],
            errors: {
                fr: 'Leçons apprises : ne jamais déployer le vendredi soir, toujours avoir un backup avant une mise à jour majeure, tester en local avant de push en prod, lire les logs AVANT de chercher sur Google.',
                en: 'Lessons learned: never deploy Friday evening, always backup before major update, test locally before pushing to prod, read logs BEFORE searching on Google.',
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
        const blabel   = exp.badgeLabel ? (exp.badgeLabel[l] || exp.badgeLabel.fr) : exp.badge;

        const expHTML = exp.experiences.map(e => {
            const txt = e[l] || e.fr || Object.values(e)[0];
            return `<li class="exp-item">
                        <span class="exp-bullet">▸</span>
                        <span>${txt}</span>
                    </li>`;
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
                   <div class="exp-error-title">⚠️ Erreurs réelles & leçons</div>
                   <p>${errText}</p>
               </div>`
            : '';

        return `
        <div class="exp-card fade-in-up" id="exp-${exp.id}" data-badge="${exp.badge}"
             style="--exp-color:${exp.color}">
            <div class="exp-header">
                <div class="exp-icon">${exp.icon}</div>
                <div class="exp-meta">
                    <h3 class="exp-title">${title}</h3>
                    <span class="exp-duration">${duration}</span>
                </div>
                <span class="exp-badge ${exp.badge}">${blabel}</span>
            </div>
            <div class="exp-body">
                <p class="exp-summary">${summary}</p>
                <ul class="exp-list">${expHTML}</ul>
                ${deployedHTML}
                <div class="tech-badges">${toolsHTML}</div>
                ${errHTML}
            </div>
        </div>`;
    }

    /* ============================================================
       INJECTION HTML
       ============================================================ */
    target.innerHTML = `

    <!-- ── EXPÉRIENCES PAR DOMAINE ─────────────────────────── -->
    <section class="section">
        <div class="section-inner">
            <div class="section-header">
                <div class="section-tag">EXPÉRIENCES RÉELLES</div>
                <h2 class="fade-in">Ce que je sais faire — et pourquoi</h2>
                <p class="fade-in stagger-1" style="color:var(--text-secondary)">
                    Chaque compétence est ancrée dans un projet réel, une erreur rencontrée, une leçon retenue.
                </p>
            </div>
            <div class="exp-grid" id="exp-grid">
                ${EXPERIENCES.map(e => makeExp(e)).join('')}
            </div>
        </div>
    </section>

    <!-- ── APPS EN PRODUCTION ─────────────────────────────── -->
    <section class="section" style="background:var(--bg-card)">
        <div class="section-inner">
            <div class="section-header">
                <div class="section-tag">PRODUCTION</div>
                <h2 class="fade-in">15+ Apps sur *.services-ztf.com</h2>
                <p class="fade-in stagger-1" style="color:var(--text-secondary)">
                    Toutes gérées via Nginx + PM2 + Let's Encrypt — VPS Contabo Ubuntu 22.04.
                </p>
            </div>
            <div class="prod-grid fade-in-up">
                <div class="prod-card"><span class="prod-icon">📺</span><div class="prod-name">zoomia-mmpb-tv.services-ztf.com</div><a href="https://zoomia-mmpb-tv.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🔌</span><div class="prod-name">smart-h-paulo-ai.services-ztf.com</div><a href="https://smart-h-paulo-ai.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🖥️</span><div class="prod-name">share-screen.services-ztf.com</div><a href="https://share-screen.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🤖</span><div class="prod-name">emy-bassa.services-ztf.com</div><a href="https://emy-bassa.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">⚽</span><div class="prod-name">football-uy1.services-ztf.com</div><a href="https://football-uy1.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">⛪</span><div class="prod-name">cmci-obili.services-ztf.com</div><a href="https://cmci-obili.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">📊</span><div class="prod-name">matomo.services-ztf.com</div><a href="https://matomo.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🗣️</span><div class="prod-name">Lingua AI (mmpb-l.ai)</div><a href="https://mmpb-l.ai.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">☁️</span><div class="prod-name">mmpb-cloud.services-ztf.com</div><div class="prod-private"><i class="fas fa-lock"></i> Privé</div></div>
                <div class="prod-card"><span class="prod-icon">🕊️</span><div class="prod-name">obseques-gpk.services-ztf.com</div><a href="https://obseques-gpk.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🛒</span><div class="prod-name">bnm-integrity.services-ztf.com</div><a href="https://bnm-integrity.services-ztf.com" target="_blank" rel="noopener"><i class="fas fa-external-link-alt"></i></a></div>
                <div class="prod-card"><span class="prod-icon">🌐</span><div class="prod-name">other-paulo-* (4 sites clients)</div><div class="prod-private"><i class="fas fa-lock"></i> Clients</div></div>
            </div>
        </div>
    </section>

    <!-- ── CTA ─────────────────────────────────────────────── -->
    <section class="section section-cta">
        <div class="section-inner">
            <div class="cta-box fade-in">
                <h2>Tu as un projet ? Parlons-en. 🚀</h2>
                <p>
                    Disponible pour des missions freelance, des collaborations académiques
                    ou des projets d'entreprise depuis Yaoundé 🇨🇲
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

    /* ============================================================
       FILTRES PAR CATÉGORIE
       ============================================================ */
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            document.querySelectorAll('.exp-card').forEach(card => {
                if (filter === 'all' || card.dataset.badge === filter) {
                    card.style.display = '';
                    card.style.animation = 'none';
                    requestAnimationFrame(() => {
                        card.style.animation = '';
                        card.classList.remove('visible');
                        setTimeout(() => card.classList.add('visible'), 30);
                    });
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ============================================================
       ANIMATIONS
       ============================================================ */
    if (window.translator) window.translator._apply(lang);

    const fadeObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                fadeObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => fadeObs.observe(el));

    /* Compteurs hero */
    const countObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target;
            const goal = parseInt(el.dataset.count) || 0;
            const sfx  = el.dataset.suffix || '';
            let cur = 0;
            const step = goal / 60;
            const t = setInterval(() => {
                cur = Math.min(cur + step, goal);
                el.textContent = Math.floor(cur) + sfx;
                if (cur >= goal) { el.textContent = goal + sfx; clearInterval(t); }
            }, 20);
            countObs.unobserve(el);
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => countObs.observe(el));

    /* Délai cascade sur les cartes */
    document.querySelectorAll('.exp-card').forEach((card, i) => {
        card.style.transitionDelay = `${(i % 2) * 80}ms`;
    });

    /* ============================================================
       RECHARGEMENT LANGUE
       ============================================================ */
    document.addEventListener('languageChanged', (e) => {
        const nl = e.detail.language;
        EXPERIENCES.forEach(exp => {
            const card = document.getElementById(`exp-${exp.id}`);
            if (!card) return;
            const titleEl   = card.querySelector('.exp-title');
            const durEl     = card.querySelector('.exp-duration');
            const summaryEl = card.querySelector('.exp-summary');
            const badgeEl   = card.querySelector('.exp-badge');
            if (titleEl)   titleEl.textContent  = exp.title[nl]    || exp.title.fr;
            if (durEl)     durEl.textContent     = exp.duration[nl] || exp.duration.fr;
            if (summaryEl) summaryEl.innerHTML   = exp.summary[nl]  || exp.summary.fr;
            if (badgeEl && exp.badgeLabel) badgeEl.textContent = exp.badgeLabel[nl] || exp.badgeLabel.fr;

            const errEl = card.querySelector('.exp-error p');
            if (errEl && exp.errors) errEl.textContent = exp.errors[nl] || exp.errors.fr;

            const items = card.querySelectorAll('.exp-item span:last-child');
            items.forEach((item, i) => {
                if (exp.experiences[i])
                    item.textContent = exp.experiences[i][nl] || exp.experiences[i].fr || Object.values(exp.experiences[i])[0];
            });
        });
    });
});
