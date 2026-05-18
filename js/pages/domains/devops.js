/* ============================================================
   js/pages/domains/devops.js
   Enrichissements spécifiques au domaine DevOps & Admin Linux
   Suit le pattern home.js pour les blocs alternés et expériences
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    /* ----------------------------------------------------------
       TRADUCTIONS — 4 langues
    ---------------------------------------------------------- */
    const i18n = {
        fr: {
            home: 'Accueil',
            domains: 'Domaines',
            view_live: 'Voir live',
            view_demo: 'Voir démo',
            view_report: 'Voir rapport',
            errors_lessons: 'Erreurs réelles & leçons',

            hero_title: 'DevOps & Admin Linux',
            hero_subtitle: 'Gestion de VPS, Nginx, PM2, scripts bash, automatisation et déploiement continu.',
            hero_stats_projects: 'projets',
            hero_stats_deployed: 'déployés',
            projects_tag: 'PROJETS CLÉS',
            projects_title: 'Mes réalisations en DevOps & Admin Linux',
            projects_subtitle: 'De l\'infrastructure cloud aux scripts d\'automatisation, des systèmes robustes et efficaces.',
            experiences_tag: 'EXPÉRIENCES',
            experiences_title: 'Apprentissages et défis techniques',
            experiences_subtitle: 'Ce que j\'ai appris en administrant des systèmes Linux en production.',
            cta_title: 'Un projet DevOps ? Discutons-en.',
            cta_subtitle: 'Je suis disponible pour des collaborations sur l\'infrastructure, le déploiement ou l\'automatisation.',
            cta_contact: 'Me contacter',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Voir mes compétences',

            // Experiences
            exp_vps_title: 'VPS & Infrastructure Cloud',
            exp_vps_summary: 'Administration autonome de serveurs virtuels en production.',
            exp_vps_item_1: 'VPS Contabo dédié Ubuntu 22.04 — administration complète (user paulo, SSH port 8022)',
            exp_vps_item_2: 'OVH — achat et gestion DNS, zones A/CNAME, propagation, sous-domaines wildcard *.services-ztf.com',
            exp_vps_item_3: 'XCP-ng hyperviseur — installation bare metal, création VMs via XO Lite (Xen/XenServer)',
            exp_vps_error: 'VPS inaccessible après une mauvaise règle UFW — leçon : toujours tester les règles firewall sur une session SSH déjà ouverte.',

            exp_nginx_title: 'Nginx, Reverse Proxy & Déploiement',
            exp_nginx_summary: 'Gestion de multiples applications web avec Nginx et automatisation des déploiements.',
            exp_nginx_item_1: 'Gestion de 15+ virtual hosts Nginx simultanément sur un seul VPS',
            exp_nginx_item_2: 'SSL/TLS Let\'s Encrypt avec Certbot — renouvellement automatique, redirection HTTP → HTTPS',
            exp_nginx_item_3: 'PM2 — gestion processus Node.js, restart automatique, logs, démarrage au boot avec pm2 startup',
            exp_nginx_error: '502 Bad Gateway (PM2 down, port mal configuré) — diagnostic et résolution des problèmes de service.',

            exp_ssh_title: 'SSH, SCP & Outils Réseau',
            exp_ssh_summary: 'Accès sécurisé et transferts de fichiers efficaces sur les serveurs.',
            exp_ssh_item_1: 'SSH hardening : port 8022 non standard, désactivation login root direct, clés SSH',
            exp_ssh_item_2: 'SCP — copie sécurisée de fichiers entre local et VPS, dans les deux sens',
            exp_ssh_item_3: 'rsync + sshpass — synchronisation automatisée sans interaction dans les scripts bash',
            exp_ssh_error: 'Bloqué hors du VPS après une mauvaise règle UFW (port SSH fermé par accident) — importance de la prudence avec les règles firewall.',

            exp_linux_admin_title: 'Administration Système Linux',
            exp_linux_admin_summary: 'Maîtrise des outils et concepts d\'administration Linux pour des systèmes stables.',
            exp_linux_admin_item_1: 'systemd — gestion services (start/stop/restart/enable/disable), lecture journalctl',
            exp_linux_admin_item_2: 'Gestion utilisateurs/groupes/permissions — chmod, chown, sudo, PAM, /etc/sudoers',
            exp_linux_admin_item_3: 'Cron jobs — tâches planifiées automatiques (backup, rotation logs, sync)',
            exp_linux_admin_error: 'Disque plein à 100% (logs non rotatés) — mise en place de stratégies de rotation des logs.',
        },
        en: {
            home: 'Home',
            domains: 'Domains',
            view_live: 'View live',
            view_demo: 'View demo',
            view_report: 'View report',
            errors_lessons: 'Real errors & lessons',

            hero_title: 'DevOps & Linux Admin',
            hero_subtitle: 'VPS management, Nginx, PM2, bash scripts, automation and continuous deployment.',
            hero_stats_projects: 'projects',
            hero_stats_deployed: 'deployed',
            projects_tag: 'KEY PROJECTS',
            projects_title: 'My DevOps & Linux Admin Achievements',
            projects_subtitle: 'From cloud infrastructure to automation scripts, robust and efficient systems.',
            experiences_tag: 'EXPERIENCES',
            experiences_title: 'Learnings and Technical Challenges',
            experiences_subtitle: 'What I learned administering Linux systems in production.',
            cta_title: 'A DevOps project? Let\'s discuss.',
            cta_subtitle: 'I am available for collaborations on infrastructure, deployment or automation.',
            cta_contact: 'Contact me',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'View my skills',

            // Experiences
            exp_vps_title: 'VPS & Cloud Infrastructure',
            exp_vps_summary: 'Autonomous administration of virtual servers in production.',
            exp_vps_item_1: 'Dedicated Contabo VPS Ubuntu 22.04 — full administration (user paulo, SSH port 8022)',
            exp_vps_item_2: 'OVH — DNS purchase and management, A/CNAME zones, propagation, wildcard subdomains *.services-ztf.com',
            exp_vps_item_3: 'XCP-ng hypervisor — bare metal install, VM creation via XO Lite (Xen/XenServer)',
            exp_vps_error: 'VPS inaccessible after a bad UFW rule — lesson: always test firewall rules on an already open SSH session.',

            exp_nginx_title: 'Nginx, Reverse Proxy & Deployment',
            exp_nginx_summary: 'Managing multiple web applications with Nginx and automating deployments.',
            exp_nginx_item_1: 'Managing 15+ Nginx virtual hosts simultaneously on a single VPS',
            exp_nginx_item_2: 'SSL/TLS Let\'s Encrypt with Certbot — auto-renewal, HTTP → HTTPS redirect',
            exp_nginx_item_3: 'PM2 — Node.js process management, auto-restart, logs, boot startup with pm2 startup',
            exp_nginx_error: '502 Bad Gateway (PM2 down, wrong port) — diagnosing and resolving service issues.',

            exp_ssh_title: 'SSH, SCP & Network Tools',
            exp_ssh_summary: 'Secure access and efficient file transfers on servers.',
            exp_ssh_item_1: 'SSH hardening: non-standard port 8022, disable direct root login, SSH keys',
            exp_ssh_item_2: 'SCP — secure file copy between local and VPS, both directions',
            exp_ssh_item_3: 'rsync + sshpass — automated synchronization without interaction in bash scripts',
            exp_ssh_error: 'Locked out of VPS after a bad UFW rule (SSH port accidentally closed) — importance of caution with firewall rules.',

            exp_linux_admin_title: 'Linux System Administration',
            exp_linux_admin_summary: 'Mastery of Linux administration tools and concepts for stable systems.',
            exp_linux_admin_item_1: 'systemd — service management (start/stop/restart/enable/disable), journalctl reading',
            exp_linux_admin_item_2: 'User/group/permissions management — chmod, chown, sudo, PAM, /etc/sudoers',
            exp_linux_admin_item_3: 'Cron jobs — automated scheduled tasks (backup, log rotation, sync)',
            exp_linux_admin_error: '100% full disk (non-rotated logs) — implementing log rotation strategies.',
        },
        ru: {
            home: 'Главная',
            domains: 'Домены',
            view_live: 'Смотреть онлайн',
            view_demo: 'Смотреть демо',
            view_report: 'Смотреть отчёт',
            errors_lessons: 'Реальные ошибки и уроки',

            hero_title: 'DevOps и Администрирование Linux',
            hero_subtitle: 'Управление VPS, Nginx, PM2, bash-скрипты, автоматизация и непрерывное развёртывание.',
            hero_stats_projects: 'проектов',
            hero_stats_deployed: 'развёрнуто',
            projects_tag: 'КЛЮЧЕВЫЕ ПРОЕКТЫ',
            projects_title: 'Мои достижения в DevOps и Администрировании Linux',
            projects_subtitle: 'От облачной инфраструктуры до скриптов автоматизации, надёжные и эффективные системы.',
            experiences_tag: 'ОПЫТ',
            experiences_title: 'Обучение и технические вызовы',
            experiences_subtitle: 'Что я узнал, администрируя системы Linux в продакшне.',
            cta_title: 'Проект DevOps? Обсудим.',
            cta_subtitle: 'Я доступен для сотрудничества по инфраструктуре, развёртыванию или автоматизации.',
            cta_contact: 'Связаться со мной',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Посмотреть мои навыки',

            // Experiences
            exp_vps_title: 'VPS и Облачная Инфраструктура',
            exp_vps_summary: 'Автономное администрирование виртуальных серверов в продакшне.',
            exp_vps_item_1: 'Выделенный VPS Contabo Ubuntu 22.04 — полное администрирование (пользователь paulo, SSH порт 8022)',
            exp_vps_item_2: 'OVH — покупка и управление DNS, зоны A/CNAME, распространение, поддомены wildcard *.services-ztf.com',
            exp_vps_item_3: 'Гипервизор XCP-ng — установка bare metal, создание ВМ через XO Lite (Xen/XenServer)',
            exp_vps_error: 'VPS недоступен после неправильного правила UFW — урок: всегда тестируйте правила брандмауэра на уже открытой SSH-сессии.',

            exp_nginx_title: 'Nginx, Обратный Прокси и Развёртывание',
            exp_nginx_summary: 'Управление несколькими веб-приложениями с Nginx и автоматизация развёртываний.',
            exp_nginx_item_1: 'Управление 15+ виртуальными хостами Nginx одновременно на одном VPS',
            exp_nginx_item_2: 'SSL/TLS Let\'s Encrypt с Certbot — автоматическое продление, перенаправление HTTP → HTTPS',
            exp_nginx_item_3: 'PM2 — управление процессами Node.js, автоматический перезапуск, логи, запуск при загрузке с pm2 startup',
            exp_nginx_error: '502 Bad Gateway (PM2 не работает, порт неправильно настроен) — диагностика и решение проблем с сервисом.',

            exp_ssh_title: 'SSH, SCP и Сетевые Инструменты',
            exp_ssh_summary: 'Безопасный доступ и эффективная передача файлов на серверы.',
            exp_ssh_item_1: 'Усиление SSH: нестандартный порт 8022, отключение прямого входа root, SSH-ключи',
            exp_ssh_item_2: 'SCP — безопасное копирование файлов между локальным компьютером и VPS, в обоих направлениях',
            exp_ssh_item_3: 'rsync + sshpass — автоматическая синхронизация без взаимодействия в bash-скриптах',
            exp_ssh_error: 'Заблокирован доступ к VPS после неправильного правила UFW (порт SSH случайно закрыт) — важность осторожности с правилами брандмауэра.',

            exp_linux_admin_title: 'Администрирование Систем Linux',
            exp_linux_admin_summary: 'Владение инструментами и концепциями администрирования Linux для стабильных систем.',
            exp_linux_admin_item_1: 'systemd — управление службами (start/stop/restart/enable/disable), чтение journalctl',
            exp_linux_admin_item_2: 'Управление пользователями/группами/разрешениями — chmod, chown, sudo, PAM, /etc/sudoers',
            exp_linux_admin_item_3: 'Cron jobs — автоматические запланированные задачи (резервное копирование, ротация логов, синхронизация)',
            exp_linux_admin_error: 'Диск заполнен на 100% (логи не ротируются) — внедрение стратегий ротации логов.',
        },
        de: {
            home: 'Startseite',
            domains: 'Domänen',
            view_live: 'Live ansehen',
            view_demo: 'Demo ansehen',
            view_report: 'Bericht ansehen',
            errors_lessons: 'Echte Fehler & Lektionen',

            hero_title: 'DevOps & Linux-Administration',
            hero_subtitle: 'VPS-Verwaltung, Nginx, PM2, Bash-Skripte, Automatisierung und kontinuierliche Bereitstellung.',
            hero_stats_projects: 'Projekte',
            hero_stats_deployed: 'bereitgestellt',
            projects_tag: 'SCHLÜSSELPROJEKTE',
            projects_title: 'Meine DevOps- & Linux-Administrationsprojekte',
            projects_subtitle: 'Von der Cloud-Infrastruktur bis zu Automatisierungsskripten, robuste und effiziente Systeme.',
            experiences_tag: 'ERFAHRUNGEN',
            experiences_title: 'Lernprozesse und technische Herausforderungen',
            experiences_subtitle: 'Was ich bei der Administration von Linux-Systemen in Produktion gelernt habe.',
            cta_title: 'Ein DevOps-Projekt? Lassen Sie uns sprechen.',
            cta_subtitle: 'Ich stehe für Kooperationen in den Bereichen Infrastruktur, Bereitstellung oder Automatisierung zur Verfügung.',
            cta_contact: 'Kontaktieren Sie mich',
            cta_whatsapp: 'WhatsApp',
cta_skills: 'Meine Fähigkeiten ansehen',

            // Experiences
            exp_vps_title: 'VPS & Cloud-Infrastruktur',
            exp_vps_summary: 'Autonome Administration virtueller Server in Produktion.',
            exp_vps_item_1: 'Dedizierter Contabo VPS Ubuntu 22.04 — vollständige Administration (Benutzer paulo, SSH-Port 8022)',
            exp_vps_item_2: 'OVH — DNS-Kauf und -Verwaltung, A/CNAME-Zonen, Propagation, Wildcard-Subdomains *.services-ztf.com',
            exp_vps_item_3: 'XCP-ng Hypervisor — Bare-Metal-Installation, VM-Erstellung über XO Lite (Xen/XenServer)',
            exp_vps_error: 'VPS nach falscher UFW-Regel unerreichbar — Lektion: Firewall-Regeln immer auf einer bereits geöffneten SSH-Sitzung testen.',

            exp_nginx_title: 'Nginx, Reverse Proxy & Bereitstellung',
            exp_nginx_summary: 'Verwaltung mehrerer Webanwendungen mit Nginx und Automatisierung von Bereitstellungen.',
            exp_nginx_item_1: 'Verwaltung von über 15 Nginx-Virtual Hosts gleichzeitig auf einem einzigen VPS',
            exp_nginx_item_2: 'SSL/TLS Let\'s Encrypt mit Certbot — automatische Verlängerung, HTTP → HTTPS-Umleitung',
            exp_nginx_item_3: 'PM2 — Node.js-Prozessverwaltung, automatischer Neustart, Logs, Start beim Booten mit pm2 startup',
            exp_nginx_error: '502 Bad Gateway (PM2 ausgefallen, Port falsch konfiguriert) — Diagnose und Behebung von Dienstproblemen.',

            exp_ssh_title: 'SSH, SCP & Netzwerk-Tools',
            exp_ssh_summary: 'Sicherer Zugriff und effiziente Dateiübertragungen auf Servern.',
            exp_ssh_item_1: 'SSH-Härtung: nicht standardmäßiger Port 8022, Deaktivierung des direkten Root-Logins, SSH-Schlüssel',
            exp_ssh_item_2: 'SCP — sicheres Kopieren von Dateien zwischen lokal und VPS, in beide Richtungen',
            exp_ssh_item_3: 'rsync + sshpass — automatisierte Synchronisierung ohne Interaktion in Bash-Skripten',
            exp_ssh_error: 'Ausschluss vom VPS nach einer falschen UFW-Regel (SSH-Port versehentlich geschlossen) — Wichtigkeit der Vorsicht bei Firewall-Regeln.',

            exp_linux_admin_title: 'Linux-Systemadministration',
            exp_linux_admin_summary: 'Beherrschung von Linux-Administrationstools und -Konzepten für stabile Systeme.',
            exp_linux_admin_item_1: 'systemd — Dienstverwaltung (start/stop/restart/enable/disable), journalctl-Lesen',
            exp_linux_admin_item_2: 'Benutzer-/Gruppen-/Berechtigungsverwaltung — chmod, chown, sudo, PAM, /etc/sudoers',
            exp_linux_admin_item_3: 'Cron-Jobs — automatisierte geplante Aufgaben (Backup, Log-Rotation, Synchronisierung)',
            exp_linux_admin_error: 'Festplatte zu 100% voll (nicht rotierte Logs) — Implementierung von Log-Rotationsstrategien.',
        }
    };

    const getLang = () => window.translator?.getCurrentLanguage() || 'fr';
    const t = (key) => i18n[getLang()][key] || i18n.fr[key] || key;

    /* ----------------------------------------------------------
       DONNÉES SPÉCIFIQUES AU DOMAINE DEVOPS
    ---------------------------------------------------------- */
    const domainInfo = window.DOMAINS.find(d => d.id === 'devops');
    const devopsProjects = window.PROJECTS.filter(p => p.domain === 'devops');

    const DEVOPS_EXPERIENCES = [
        {
            id: 'vps-infra',
            icon: '☁️',
            color: '#7B61FF',
            title: 'exp_vps_title',
            summary: 'exp_vps_summary',
            experiences: [
                'exp_vps_item_1',
                'exp_vps_item_2',
                'exp_vps_item_3',
            ],
            tools: ['Contabo VPS', 'OVH DNS', 'XCP-ng', 'VPN', 'SSH'],
            errors: 'exp_vps_error',
        },
        {
            id: 'nginx-deploy',
            icon: '🚀',
            color: '#10B981',
            title: 'exp_nginx_title',
            summary: 'exp_nginx_summary',
            experiences: [
                'exp_nginx_item_1',
                'exp_nginx_item_2',
                'exp_nginx_item_3',
            ],
            tools: ['Nginx', 'PM2', 'Certbot', 'Let\'s Encrypt', 'Gunicorn', 'Bash'],
            errors: 'exp_nginx_error',
        },
        {
            id: 'ssh-reseau',
            icon: '🔑',
            color: '#F59E0B',
            title: 'exp_ssh_title',
            summary: 'exp_ssh_summary',
            experiences: [
                'exp_ssh_item_1',
                'exp_ssh_item_2',
                'exp_ssh_item_3',
            ],
            tools: ['SSH', 'SCP', 'rsync', 'sshpass', 'UFW', 'nmap', 'Mosquitto'],
            errors: 'exp_ssh_error',
        },
        {
            id: 'linux-admin',
            icon: '🐧',
            color: '#00D4FF',
            title: 'exp_linux_admin_title',
            summary: 'exp_linux_admin_summary',
            experiences: [
                'exp_linux_admin_item_1',
                'exp_linux_admin_item_2',
                'exp_linux_admin_item_3',
            ],
            tools: ['systemd', 'cron', 'Bash', 'journalctl', 'chmod', 'PAM', 'htop'],
            errors: 'exp_linux_admin_error',
        },
    ];

    /* ----------------------------------------------------------
       FONCTIONS DE RENDU HTML
    ---------------------------------------------------------- */

    function makeHeroSection() {
        const projectsCount = devopsProjects.length;
        const deployedCount = devopsProjects.filter(p => p.status === 'deployed').length;
        return `
            <div class="domain-hero" style="--domain-color:${domainInfo.color}">
                <div class="domain-hero-inner">
                    <div class="domain-breadcrumb">
                        <a href="../index.html">${t('home')}</a>
                        <span>›</span>
                        <span>${t('domains')}</span>
                        <span>›</span>
                        <span>${t('hero_title')}</span>
                    </div>
                    <div class="domain-hero-icon fade-in">${domainInfo.icon}</div>
                    <h1 class="fade-in-up">${t('hero_title')}</h1>
                    <p class="fade-in-up stagger-1">${t('hero_subtitle')}</p>
                    <div class="domain-stats fade-in-up stagger-2">
                        <span><strong>${projectsCount}</strong> ${t('hero_stats_projects')}</span>
                        <span><strong>${deployedCount}</strong> ${t('hero_stats_deployed')}</span>
                    </div>
                </div>
            </div>
        `;
    }

    function makeProjectBlock(project, index) {
        const currentLang = getLang();
        const description = project.description[currentLang] || project.description.fr;
        const highlights = project.highlights[currentLang] || project.highlights.fr; // This is an array of strings
        const sideClass = index % 2 === 0 ? 'bloc-left' : 'bloc-right';
        const screenshotPath = project.screenshot ? `../${project.screenshot}` : '';
        const demoVideoPath = project.demo_video ? `../${project.demo_video}` : '';
        const reportPath = project.report ? `../${project.report}` : '';

        const statusLabels = {
            deployed: { fr: 'Déployé ✓', en: 'Deployed ✓', ru: 'Развёрнуто ✓', de: 'Bereitgestellt ✓' },
            progress: { fr: 'En cours...', en: 'In progress...', ru: 'В процессе...', de: 'In Arbeit...' },
            planned: { fr: 'Planifié', en: 'Planned', ru: 'Запланировано', de: 'Geplant' },
            developed: { fr: 'Développé', en: 'Developed', ru: 'Разработано', de: 'Entwickelt' }
        };
        const statusText = statusLabels[project.status]?.[currentLang] || statusLabels[project.status]?.fr || project.status;

        return `
            <div class="influence-bloc ${sideClass} fade-in-up stagger-${(index % 3) + 1}">
                <div class="bloc-image">
                    ${screenshotPath ? `<img src="${screenshotPath}" alt="${project.title}" loading="lazy">` : `<div class="bloc-image-placeholder">${domainInfo.icon}</div>`}
                </div>
                <div class="bloc-content">
                    <span class="bloc-badge bloc-badge--${domainInfo.id}">${domainInfo.name[currentLang] || domainInfo.name.fr}</span>
                    <h3 class="bloc-title">${project.title}</h3>
                    <p class="bloc-text">${description}</p>
                    <ul class="bloc-highlights">
                        ${highlights.map(h => `<li><i class="fas fa-check-circle"></i> ${h}</li>`).join('')}
                    </ul>
                    <div class="tech-badges">
                        ${project.stack.map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                    </div>
                    <div class="bloc-actions">
                        ${project.live_url ? `<a href="${project.live_url}" target="_blank" rel="noopener" class="bloc-link bloc-link-primary"><i class="fas fa-globe"></i> ${t('view_live')}</a>` : ''}
                        ${demoVideoPath ? `<a href="${demoVideoPath}" target="_blank" rel="noopener" class="bloc-link bloc-link-outline"><i class="fas fa-video"></i> ${t('view_demo')}</a>` : ''}
                        ${reportPath ? `<a href="${reportPath}" target="_blank" rel="noopener" class="bloc-link bloc-link-outline"><i class="fas fa-file-pdf"></i> ${t('view_report')}</a>` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    function makeExperiencesSection() {
        return `
            <section class="section domain-experiences-section" style="background:var(--bg-alt)">
                <div class="section-inner">
                    <div class="section-header">
                        <span class="section-tag">${t('experiences_tag')}</span>
                        <h2>${t('experiences_title')}</h2>
                        <p class="section-sub">${t('experiences_subtitle')}</p>
                    </div>
                    <div class="exp-grid">
                        ${DEVOPS_EXPERIENCES.map((exp, i) => `
                            <div class="exp-card fade-in-up stagger-${(i % 3) + 1}" id="exp-${exp.id}" style="--exp-color:${exp.color}">
                                <div class="exp-header">
                                    <div class="exp-icon">${exp.icon}</div>
                                    <div class="exp-meta">
                                        <h3 class="exp-title">${t(exp.title)}</h3>
                                    </div>
                                </div>
                                <div class="exp-body">
                                    <p class="exp-summary">${t(exp.summary)}</p>
                                    <ul class="exp-list">
                                        ${exp.experiences.map(item => `<li><span class="exp-bullet">▸</span><span>${t(item)}</span></li>`).join('')}
                                    </ul>
                                    <div class="tech-badges">
                                        ${exp.tools.map(tool => `<span class="tech-badge">${tool}</span>`).join('')}
                                    </div>
                                    ${exp.errors ? `<div class="exp-error"><div class="exp-error-title">⚠️ ${t('errors_lessons')}</div><p>${t(exp.errors)}</p></div>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    function makeCtaSection() {
        return `
            <section class="section section-cta">
                <div class="section-inner">
                    <div class="cta-box fade-in">
                        <h2>${t('cta_title')}</h2>
                        <p>${t('cta_subtitle')}</p>
                        <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:2rem">
                            <a class="btn-primary" href="../contact.html">
                                <i class="fas fa-paper-plane"></i> ${t('cta_contact')}
                            </a>
                            <a class="btn-outline" href="https://wa.me/237673485193" target="_blank" rel="noopener">
                                <i class="fab fa-whatsapp"></i> ${t('cta_whatsapp')}
                            </a>
                            <a class="btn-outline" href="../skills.html">
                                <i class="fas fa-tools"></i> ${t('cta_skills')} →
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    /* ----------------------------------------------------------
       INJECTION HTML DANS #main-content
    ---------------------------------------------------------- */
    const renderContent = () => {
        main.innerHTML = `
            ${makeHeroSection()}
            <section class="section domain-projects-section">
                <div class="section-inner">
                    <div class="section-header">
                        <span class="section-tag">${t('projects_tag')}</span>
                        <h2>${t('projects_title')}</h2>
                        <p class="section-sub">${t('projects_subtitle')}</p>
                    </div>
                    <div class="influence-blocks">
                        ${devopsProjects.map((p, i) => makeProjectBlock(p, i)).join('')}
                    </div>
                </div>
            </section>
            ${makeExperiencesSection()}
            ${makeCtaSection()}
        `;

        // Re-observe elements for animations after re-rendering
        const fadeObs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    fadeObs.unobserve(e.target);
                }
            });
        }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => fadeObs.observe(el));
    };

    // Initial render
    renderContent();

    /* ----------------------------------------------------------
       RECHARGEMENT MULTILINGUE
    ---------------------------------------------------------- */
    document.addEventListener('languageChanged', renderContent);
});