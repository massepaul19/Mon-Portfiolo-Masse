/* ============================================================
   js/pages/domains/securite.js
   Enrichissements spécifiques au domaine Sécurité Système & Réseau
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

            hero_title: 'Sécurité Système & Réseau',
            hero_subtitle: 'Firewall, IDS/IPS, audits de vulnérabilité, hardening Linux et authentification robuste.',
            hero_stats_projects: 'projets',
            hero_stats_deployed: 'déployés',
            projects_tag: 'PROJETS CLÉS',
            projects_title: 'Mes réalisations en Sécurité',
            projects_subtitle: 'De la protection réseau à la sécurisation des applications, une approche proactive.',
            experiences_tag: 'EXPÉRIENCES',
            experiences_title: 'Apprentissages et défis techniques',
            experiences_subtitle: 'Ce que j\'ai appris en sécurisant des systèmes en production.',
            cta_title: 'Un projet sécurité ? Discutons-en.',
            cta_subtitle: 'Je suis disponible pour des collaborations sur la sécurité réseau, système ou applicative.',
            cta_contact: 'Me contacter',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Voir mes compétences',

            // Experiences
            exp_pfsense_title: 'pfSense & Firewalling',
            exp_pfsense_summary: 'Configuration complète de firewalls réseau pour une protection périmétrique optimale.',
            exp_pfsense_item_1: 'pfSense — firewall réseau complet, règles NAT, VPN site-to-site, IDS/IPS Snort',
            exp_pfsense_item_2: 'Mise en place de règles de filtrage avancées et de gestion du trafic',
            exp_pfsense_item_3: 'Configuration de VPN pour un accès sécurisé aux ressources internes',
            exp_pfsense_error: 'Bloqué hors du VPS après une mauvaise règle UFW (port SSH fermé par accident) — importance de la prudence avec les règles firewall.',

            exp_audits_title: 'Audits de Sécurité & Hardening',
            exp_audits_summary: 'Identification des vulnérabilités et renforcement des systèmes Linux.',
            exp_audits_item_1: 'OpenVAS — scanner de vulnérabilités réseau, rapports CVE, remédiation',
            exp_audits_item_2: 'Lynis — audit sécurité Linux, hardening checklist, score de sécurité système',
            exp_audits_item_3: 'Mise en œuvre des meilleures pratiques de hardening pour les serveurs',
            exp_audits_error: 'Injection SQL potentielle détectée sur un ancien projet (formulaire sans validation) — sensibilisation à la validation des entrées utilisateur.',

            exp_auth_title: 'Authentification & Contrôle d\'Accès',
            exp_auth_summary: 'Implémentation de mécanismes d\'authentification robustes et de gestion des permissions.',
            exp_auth_item_1: 'bcrypt — hachage mots de passe, pattern unlock 3×3 sécurisé, salage',
            exp_auth_item_2: 'RBAC — contrôle d\'accès basé rôles, 5 niveaux VoyageIQ-Pro, héritage permissions',
            exp_auth_item_3: 'PAM Linux — mécanismes authentification système, politique de mots de passe',
            exp_auth_error: 'WebAuthn abandonné (rpID ne peut pas être une IP) — contraintes des technologies d\'authentification modernes.',

            exp_ssh_hardening_title: 'SSH & Sécurité Réseau',
            exp_ssh_hardening_summary: 'Sécurisation des accès distants et protection contre les attaques courantes.',
            exp_ssh_hardening_item_1: 'SSH hardening : port 8022 non standard, désactivation login root direct, clés SSH',
            exp_ssh_hardening_item_2: 'fail2ban — protection contre les attaques par force brute SSH',
            exp_ssh_hardening_item_3: 'CSRF Flask-WTF — protection formulaires, tokens anti-CSRF',
            exp_ssh_hardening_error: 'Attaques brute-force SSH détectées dans journalctl (résolu avec fail2ban + port non standard) — importance de la surveillance des logs.',
        },
        en: {
            home: 'Home',
            domains: 'Domains',
            view_live: 'View live',
            view_demo: 'View demo',
            view_report: 'View report',
            errors_lessons: 'Real errors & lessons',

            hero_title: 'System & Network Security',
            hero_subtitle: 'Firewall, IDS/IPS, vulnerability audits, Linux hardening and robust authentication.',
            hero_stats_projects: 'projects',
            hero_stats_deployed: 'deployed',
            projects_tag: 'KEY PROJECTS',
            projects_title: 'My Security Achievements',
            projects_subtitle: 'From network protection to application security, a proactive approach.',
            experiences_tag: 'EXPERIENCES',
            experiences_title: 'Learnings and Technical Challenges',
            experiences_subtitle: 'What I learned securing production systems.',
            cta_title: 'A security project? Let\'s discuss.',
            cta_subtitle: 'I am available for collaborations on network, system or application security.',
            cta_contact: 'Contact me',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'View my skills',

            // Experiences
            exp_pfsense_title: 'pfSense & Firewalling',
            exp_pfsense_summary: 'Complete network firewall configuration for optimal perimeter protection.',
            exp_pfsense_item_1: 'pfSense — complete network firewall, NAT rules, site-to-site VPN, Snort IDS/IPS',
            exp_pfsense_item_2: 'Implementation of advanced filtering rules and traffic management',
            exp_pfsense_item_3: 'VPN configuration for secure access to internal resources',
            exp_pfsense_error: 'Locked out of VPS after a bad UFW rule (SSH port accidentally closed) — importance of caution with firewall rules.',

            exp_audits_title: 'Security Audits & Hardening',
            exp_audits_summary: 'Vulnerability identification and strengthening of Linux systems.',
            exp_audits_item_1: 'OpenVAS — network vulnerability scanner, CVE reports, remediation',
            exp_audits_item_2: 'Lynis — Linux security audit, hardening checklist, system security score',
            exp_audits_item_3: 'Implementation of best hardening practices for servers',
            exp_audits_error: 'Potential SQL injection detected on an old project (form without validation) — awareness of user input validation.',

            exp_auth_title: 'Authentication & Access Control',
            exp_auth_summary: 'Implementation of robust authentication mechanisms and permission management.',
            exp_auth_item_1: 'bcrypt — password hashing, secure 3×3 pattern unlock, salting',
            exp_auth_item_2: 'RBAC — role-based access control, 5 levels VoyageIQ-Pro, permission inheritance',
            exp_auth_item_3: 'PAM Linux — system authentication mechanisms, password policy',
            exp_auth_error: 'WebAuthn abandoned (rpID cannot be an IP) — constraints of modern authentication technologies.',

            exp_ssh_hardening_title: 'SSH & Network Security',
            exp_ssh_hardening_summary: 'Securing remote access and protecting against common attacks.',
            exp_ssh_hardening_item_1: 'SSH hardening: non-standard port 8022, disable direct root login, SSH keys',
            exp_ssh_hardening_item_2: 'fail2ban — protection against SSH brute-force attacks',
            exp_ssh_hardening_item_3: 'CSRF Flask-WTF — form protection, anti-CSRF tokens',
            exp_ssh_hardening_error: 'SSH brute-force attack logs detected in journalctl (resolved with fail2ban + non-standard port) — importance of log monitoring.',
        },
        ru: {
            home: 'Главная',
            domains: 'Домены',
            view_live: 'Смотреть онлайн',
            view_demo: 'Смотреть демо',
            view_report: 'Смотреть отчёт',
            errors_lessons: 'Реальные ошибки и уроки',

            hero_title: 'Безопасность Систем и Сетей',
            hero_subtitle: 'Межсетевой экран, IDS/IPS, аудит уязвимостей, усиление Linux и надёжная аутентификация.',
            hero_stats_projects: 'проектов',
            hero_stats_deployed: 'развёрнуто',
            projects_tag: 'КЛЮЧЕВЫЕ ПРОЕКТЫ',
            projects_title: 'Мои достижения в области безопасности',
            projects_subtitle: 'От защиты сети до безопасности приложений, проактивный подход.',
            experiences_tag: 'ОПЫТ',
            experiences_title: 'Обучение и технические вызовы',
            experiences_subtitle: 'Что я узнал, обеспечивая безопасность производственных систем.',
            cta_title: 'Проект по безопасности? Обсудим.',
            cta_subtitle: 'Я доступен для сотрудничества по сетевой, системной или прикладной безопасности.',
            cta_contact: 'Связаться со мной',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Посмотреть мои навыки',

            // Experiences
            exp_pfsense_title: 'pfSense и Межсетевое Экранирование',
            exp_pfsense_summary: 'Полная настройка сетевых межсетевых экранов для оптимальной защиты периметра.',
            exp_pfsense_item_1: 'pfSense — полный сетевой межсетевой экран, правила NAT, VPN site-to-site, IDS/IPS Snort',
            exp_pfsense_item_2: 'Внедрение расширенных правил фильтрации и управления трафиком',
            exp_pfsense_item_3: 'Настройка VPN для безопасного доступа к внутренним ресурсам',
            exp_pfsense_error: 'Заблокирован доступ к VPS после неправильного правила UFW (порт SSH случайно закрыт) — важность осторожности с правилами брандмауэра.',

            exp_audits_title: 'Аудиты Безопасности и Усиление',
            exp_audits_summary: 'Идентификация уязвимостей и усиление систем Linux.',
            exp_audits_item_1: 'OpenVAS — сканер уязвимостей сети, отчёты CVE, исправление',
            exp_audits_item_2: 'Lynis — аудит безопасности Linux, контрольный список усиления, оценка безопасности системы',
            exp_audits_item_3: 'Внедрение лучших практик усиления для серверов',
            exp_audits_error: 'Обнаружена потенциальная SQL-инъекция в старом проекте (форма без валидации) — осведомлённость о валидации пользовательского ввода.',

            exp_auth_title: 'Аутентификация и Контроль Доступа',
            exp_auth_summary: 'Внедрение надёжных механизмов аутентификации и управления разрешениями.',
            exp_auth_item_1: 'bcrypt — хеширование паролей, безопасная разблокировка по шаблону 3×3, соление',
            exp_auth_item_2: 'RBAC — контроль доступа на основе ролей, 5 уровней VoyageIQ-Pro, наследование разрешений',
            exp_auth_item_3: 'PAM Linux — механизмы системной аутентификации, политика паролей',
            exp_auth_error: 'WebAuthn отменён (rpID не может быть IP) — ограничения современных технологий аутентификации.',

            exp_ssh_hardening_title: 'SSH и Сетевая Безопасность',
            exp_ssh_hardening_summary: 'Защита удалённого доступа и защита от распространённых атак.',
            exp_ssh_hardening_item_1: 'Усиление SSH: нестандартный порт 8022, отключение прямого входа root, SSH-ключи',
            exp_ssh_hardening_item_2: 'fail2ban — защита от атак методом перебора SSH',
            exp_ssh_hardening_item_3: 'CSRF Flask-WTF — защита форм, токены анти-CSRF',
            exp_ssh_hardening_error: 'Обнаружены логи атак методом перебора SSH в journalctl (решено с помощью fail2ban + нестандартный порт) — важность мониторинга логов.',
        },
        de: {
            home: 'Startseite',
            domains: 'Domänen',
            view_live: 'Live ansehen',
            view_demo: 'Demo ansehen',
            view_report: 'Bericht ansehen',
            errors_lessons: 'Echte Fehler & Lektionen',

            hero_title: 'System- & Netzwerksicherheit',
            hero_subtitle: 'Firewall, IDS/IPS, Schwachstellenanalysen, Linux-Härtung und robuste Authentifizierung.',
            hero_stats_projects: 'Projekte',
            hero_stats_deployed: 'bereitgestellt',
            projects_tag: 'SCHLÜSSELPROJEKTE',
            projects_title: 'Meine Sicherheitsprojekte',
            projects_subtitle: 'Vom Netzwerkschutz bis zur Anwendungssicherheit, ein proaktiver Ansatz.',
            experiences_tag: 'ERFAHRUNGEN',
            experiences_title: 'Lernprozesse und technische Herausforderungen',
            experiences_subtitle: 'Was ich beim Sichern von Produktionssystemen gelernt habe.',
            cta_title: 'Ein Sicherheitsprojekt? Lassen Sie uns sprechen.',
            cta_subtitle: 'Ich stehe für Kooperationen in den Bereichen Netzwerk-, System- oder Anwendungssicherheit zur Verfügung.',
            cta_contact: 'Kontaktieren Sie mich',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Meine Fähigkeiten ansehen',

            // Experiences
            exp_pfsense_title: 'pfSense & Firewalling',
            exp_pfsense_summary: 'Vollständige Konfiguration von Netzwerk-Firewalls für optimalen Perimeterschutz.',
            exp_pfsense_item_1: 'pfSense — vollständige Netzwerk-Firewall, NAT-Regeln, Site-to-Site-VPN, Snort IDS/IPS',
            exp_pfsense_item_2: 'Implementierung erweiterter Filterregeln und Verkehrsmanagement',
            exp_pfsense_item_3: 'Konfiguration von VPNs für sicheren Zugriff auf interne Ressourcen',
            exp_pfsense_error: 'Ausschluss vom VPS nach einer falschen UFW-Regel (SSH-Port versehentlich geschlossen) — Wichtigkeit der Vorsicht bei Firewall-Regeln.',

            exp_audits_title: 'Sicherheitsaudits & Härtung',
            exp_audits_summary: 'Identifizierung von Schwachstellen und Stärkung von Linux-Systemen.',
            exp_audits_item_1: 'OpenVAS — Netzwerk-Schwachstellen-Scanner, CVE-Berichte, Behebung',
            exp_audits_item_2: 'Lynis — Linux-Sicherheitsaudit, Härtungs-Checkliste, System-Sicherheitsbewertung',
            exp_audits_item_3: 'Implementierung bewährter Härtungspraktiken für Server',
            exp_audits_error: 'Potenzielle SQL-Injection in einem alten Projekt entdeckt (Formular ohne Validierung) — Bewusstsein für Benutzereingabevalidierung.',

            exp_auth_title: 'Authentifizierung & Zugriffskontrolle',
            exp_auth_summary: 'Implementierung robuster Authentifizierungsmechanismen und Berechtigungsverwaltung.',
            exp_auth_item_1: 'bcrypt — Passwort-Hashing, sichere 3×3-Musterentsperrung, Salting',
            exp_auth_item_2: 'RBAC — rollenbasierte Zugriffskontrolle, 5 Ebenen VoyageIQ-Pro, Berechtigungsvererbung',
            exp_auth_item_3: 'PAM Linux — Systemauthentifizierungsmechanismen, Passwortrichtlinie',
            exp_auth_error: 'WebAuthn aufgegeben (rpID kann keine IP sein) — Einschränkungen moderner Authentifizierungstechnologien.',

            exp_ssh_hardening_title: 'SSH & Netzwerksicherheit',
            exp_ssh_hardening_summary: 'Sicherung des Fernzugriffs und Schutz vor gängigen Angriffen.',
            exp_ssh_hardening_item_1: 'SSH-Härtung: nicht standardmäßiger Port 8022, Deaktivierung des direkten Root-Logins, SSH-Schlüssel',
            exp_ssh_hardening_item_2: 'fail2ban — Schutz vor SSH-Brute-Force-Angriffen',
            exp_ssh_hardening_item_3: 'CSRF Flask-WTF — Formularschutz, Anti-CSRF-Tokens',
            exp_ssh_hardening_error: 'SSH-Brute-Force-Angriffsprotokolle in journalctl entdeckt (gelöst mit fail2ban + nicht standardmäßigem Port) — Wichtigkeit der Protokollüberwachung.',
        }
    };

    const getLang = () => window.translator?.getCurrentLanguage() || 'fr';
    const t = (key) => i18n[getLang()][key] || i18n.fr[key] || key;

    /* ----------------------------------------------------------
       DONNÉES SPÉCIFIQUES AU DOMAINE SECURITE
    ---------------------------------------------------------- */
    const domainInfo = window.DOMAINS.find(d => d.id === 'securite');
    const securiteProjects = window.PROJECTS.filter(p => p.domain === 'securite');

    const SECURITE_EXPERIENCES = [
        {
            id: 'pfsense',
            icon: '🛡️',
            color: '#F59E0B',
            title: 'exp_pfsense_title',
            summary: 'exp_pfsense_summary',
            experiences: [
                'exp_pfsense_item_1',
                'exp_pfsense_item_2',
                'exp_pfsense_item_3',
            ],
            tools: ['pfSense', 'NAT', 'VPN', 'Snort', 'IDS/IPS'],
            errors: 'exp_pfsense_error',
        },
        {
            id: 'audits',
            icon: '🔍',
            color: '#00D4FF',
            title: 'exp_audits_title',
            summary: 'exp_audits_summary',
            experiences: [
                'exp_audits_item_1',
                'exp_audits_item_2',
                'exp_audits_item_3',
            ],
            tools: ['OpenVAS', 'Lynis', 'CVE', 'Hardening'],
            errors: 'exp_audits_error',
        },
        {
            id: 'auth',
            icon: '🔐',
            color: '#7B61FF',
            title: 'exp_auth_title',
            summary: 'exp_auth_summary',
            experiences: [
                'exp_auth_item_1',
                'exp_auth_item_2',
                'exp_auth_item_3',
            ],
            tools: ['bcrypt', 'RBAC', 'PAM', 'Pattern Unlock'],
            errors: 'exp_auth_error',
        },
        {
            id: 'ssh-hardening',
            icon: '🔒',
            color: '#10B981',
            title: 'exp_ssh_hardening_title',
            summary: 'exp_ssh_hardening_summary',
            experiences: [
                'exp_ssh_hardening_item_1',
                'exp_ssh_hardening_item_2',
                'exp_ssh_hardening_item_3',
            ],
            tools: ['SSH', 'UFW', 'fail2ban', 'CSRF', 'Flask-WTF'],
            errors: 'exp_ssh_hardening_error',
        },
    ];

    /* ----------------------------------------------------------
       FONCTIONS DE RENDU HTML
    ---------------------------------------------------------- */

    function makeHeroSection() {
        const projectsCount = securiteProjects.length;
        const deployedCount = securiteProjects.filter(p => p.status === 'deployed').length;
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
                        ${SECURITE_EXPERIENCES.map((exp, i) => `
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
                        ${securiteProjects.map((p, i) => makeProjectBlock(p, i)).join('')}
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