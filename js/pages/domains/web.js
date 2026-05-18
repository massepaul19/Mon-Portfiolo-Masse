/* ============================================================
   js/pages/domains/web.js
   Enrichissements spécifiques au domaine Web Full-Stack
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

            hero_title: 'Web Full-Stack',
            hero_subtitle: 'Développement d\'applications web robustes avec Flask, Node.js, Next.js et Strapi.',
            hero_stats_projects: 'projets',
            hero_stats_deployed: 'déployés',
            projects_tag: 'PROJETS CLÉS',
            projects_title: 'Mes réalisations en Web Full-Stack',
            projects_subtitle: 'Des ERP complexes aux plateformes e-commerce, des solutions web complètes.',
            experiences_tag: 'EXPÉRIENCES',
            experiences_title: 'Apprentissages et défis techniques',
            experiences_subtitle: 'Ce que j\'ai appris en construisant des applications web.',
            cta_title: 'Un projet web ? Discutons-en.',
            cta_subtitle: 'Je suis disponible pour des collaborations sur des architectures web, backend ou frontend.',
            cta_contact: 'Me contacter',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Voir mes compétences',

            // Experiences
            exp_backend_title: 'Développement Backend (Flask, Node.js)',
            exp_backend_summary: 'Conception et implémentation de logiques métier robustes et scalables.',
            exp_backend_item_1: 'Flask (Python) — Blueprints, SQLAlchemy ORM, Flask-Login, Flask-WTF CSRF, Werkzeug PBKDF2, Gunicorn',
            exp_backend_item_2: 'Node.js / Express — routes, middleware, namespaces Socket.IO, gestion erreurs async',
            exp_backend_item_3: 'Strapi v5 — CMS headless, types de contenu custom, API REST auto-générée, gestion médias',
            exp_backend_error: 'N+1 queries SQLAlchemy (résolu avec joinedload) — optimisation des requêtes base de données.',

            exp_mvc_title: 'Architecture MVC & RBAC',
            exp_mvc_summary: 'Structuration des applications pour la maintenabilité et la sécurité.',
            exp_mvc_item_1: 'Architecture MVC — séparation routes/controllers/models, appris en refactorant chat_estlc',
            exp_mvc_item_2: 'RBAC multi-niveaux — 5 niveaux VoyageIQ-Pro, héritage permissions, décorateurs Python',
            exp_mvc_item_3: 'Gestion des rôles et permissions complexes pour des applications d\'entreprise',
            exp_mvc_error: 'Circular import Flask (résolu avec Application Factory pattern) — gestion des dépendances circulaires.',

            exp_databases_title: 'Bases de Données & ORM',
            exp_databases_summary: 'Modélisation et gestion de données relationnelles et non-relationnelles.',
            exp_databases_item_1: 'SQLite (dev), PostgreSQL (prod), MySQL — migrations, seeds, relations',
            exp_databases_item_2: 'SQLAlchemy ORM — gestion des relations complexes et des requêtes optimisées',
            exp_databases_item_3: 'Optimisation des performances des bases de données',
            exp_databases_error: 'CORS bloqué en production — résolution des problèmes de sécurité inter-origines.',

            exp_api_title: 'APIs REST & Intégrations',
            exp_api_summary: 'Conception d\'APIs claires et intégration de services tiers.',
            exp_api_item_1: 'APIs REST — conception, versioning, codes HTTP, pagination, validation',
            exp_api_item_2: 'Intégration CinetPay — paiement camerounais (Orange Money, MTN Mobile Money)',
            exp_api_item_3: 'WeasyPrint PDF + envoi WhatsApp — génération et distribution de documents',
            exp_api_error: 'Session Flask expirée silencieusement — gestion des sessions utilisateur et de l\'authentification.',
        },
        en: {
            home: 'Home',
            domains: 'Domains',
            view_live: 'View live',
            view_demo: 'View demo',
            view_report: 'View report',
            errors_lessons: 'Real errors & lessons',

            hero_title: 'Web Full-Stack',
            hero_subtitle: 'Development of robust web applications with Flask, Node.js, Next.js and Strapi.',
            hero_stats_projects: 'projects',
            hero_stats_deployed: 'deployed',
            projects_tag: 'KEY PROJECTS',
            projects_title: 'My Web Full-Stack Achievements',
            projects_subtitle: 'From complex ERPs to e-commerce platforms, complete web solutions.',
            experiences_tag: 'EXPERIENCES',
            experiences_title: 'Learnings and Technical Challenges',
            experiences_subtitle: 'What I learned building web applications.',
            cta_title: 'A web project? Let\'s discuss.',
            cta_subtitle: 'I am available for collaborations on web architectures, backend or frontend.',
            cta_contact: 'Contact me',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'View my skills',

            // Experiences
            exp_backend_title: 'Backend Development (Flask, Node.js)',
            exp_backend_summary: 'Design and implementation of robust and scalable business logic.',
            exp_backend_item_1: 'Flask (Python) — Blueprints, SQLAlchemy ORM, Flask-Login, Flask-WTF CSRF, Werkzeug PBKDF2, Gunicorn',
            exp_backend_item_2: 'Node.js / Express — routes, middleware, Socket.IO namespaces, async error handling',
            exp_backend_item_3: 'Strapi v5 — headless CMS, custom content types, auto-generated REST API, media management',
            exp_backend_error: 'N+1 SQLAlchemy queries (resolved with joinedload) — database query optimization.',

            exp_mvc_title: 'MVC Architecture & RBAC',
            exp_mvc_summary: 'Structuring applications for maintainability and security.',
            exp_mvc_item_1: 'MVC architecture — routes/controllers/models separation, learned by refactoring chat_estlc',
            exp_mvc_item_2: 'Multi-level RBAC — 5 levels VoyageIQ-Pro, permission inheritance, Python decorators',
            exp_mvc_item_3: 'Management of complex roles and permissions for enterprise applications',
            exp_mvc_error: 'Flask circular import (resolved with Application Factory pattern) — handling circular dependencies.',

            exp_databases_title: 'Databases & ORM',
            exp_databases_summary: 'Modeling and managing relational and non-relational data.',
            exp_databases_item_1: 'SQLite (dev), PostgreSQL (prod), MySQL — migrations, seeds, relations',
            exp_databases_item_2: 'SQLAlchemy ORM — management of complex relationships and optimized queries',
            exp_databases_item_3: 'Database performance optimization',
            exp_databases_error: 'CORS blocked in production — resolving cross-origin security issues.',

            exp_api_title: 'REST APIs & Integrations',
            exp_api_summary: 'Designing clear APIs and integrating third-party services.',
            exp_api_item_1: 'REST APIs — design, versioning, HTTP codes, pagination, validation',
            exp_api_item_2: 'CinetPay integration — Cameroonian payment (Orange Money, MTN Mobile Money)',
            exp_api_item_3: 'WeasyPrint PDF + WhatsApp sending — document generation and distribution',
            exp_api_error: 'Flask session silently expired — user session and authentication management.',
        },
        ru: {
            home: 'Главная',
            domains: 'Домены',
            view_live: 'Смотреть онлайн',
            view_demo: 'Смотреть демо',
            view_report: 'Смотреть отчёт',
            errors_lessons: 'Реальные ошибки и уроки',

            hero_title: 'Веб Full-Stack',
            hero_subtitle: 'Разработка надёжных веб-приложений с Flask, Node.js, Next.js и Strapi.',
            hero_stats_projects: 'проектов',
            hero_stats_deployed: 'развёрнуто',
            projects_tag: 'КЛЮЧЕВЫЕ ПРОЕКТЫ',
            projects_title: 'Мои достижения в Веб Full-Stack',
            projects_subtitle: 'От сложных ERP до платформ электронной коммерции, комплексные веб-решения.',
            experiences_tag: 'ОПЫТ',
            experiences_title: 'Обучение и технические вызовы',
            experiences_subtitle: 'Что я узнал, создавая веб-приложения.',
            cta_title: 'Веб-проект? Обсудим.',
            cta_subtitle: 'Я доступен для сотрудничества по веб-архитектурам, бэкенду или фронтенду.',
            cta_contact: 'Связаться со мной',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Посмотреть мои навыки',

            // Experiences
            exp_backend_title: 'Бэкенд-разработка (Flask, Node.js)',
            exp_backend_summary: 'Проектирование и реализация надёжной и масштабируемой бизнес-логики.',
            exp_backend_item_1: 'Flask (Python) — Blueprints, SQLAlchemy ORM, Flask-Login, Flask-WTF CSRF, Werkzeug PBKDF2, Gunicorn',
            exp_backend_item_2: 'Node.js / Express — маршруты, промежуточное ПО, пространства имён Socket.IO, асинхронная обработка ошибок',
            exp_backend_item_3: 'Strapi v5 — headless CMS, пользовательские типы контента, автоматически генерируемый REST API, управление медиа',
            exp_backend_error: 'N+1 запросы SQLAlchemy (решено с помощью joinedload) — оптимизация запросов к базе данных.',

            exp_mvc_title: 'Архитектура MVC и RBAC',
            exp_mvc_summary: 'Структурирование приложений для удобства сопровождения и безопасности.',
            exp_mvc_item_1: 'Архитектура MVC — разделение маршрутов/контроллеров/моделей, изучено при рефакторинге chat_estlc',
            exp_mvc_item_2: 'Многоуровневый RBAC — 5 уровней VoyageIQ-Pro, наследование разрешений, декораторы Python',
            exp_mvc_item_3: 'Управление сложными ролями и разрешениями для корпоративных приложений',
            exp_mvc_error: 'Циклический импорт Flask (решено с помощью паттерна Application Factory) — управление циклическими зависимостями.',

            exp_databases_title: 'Базы Данных и ORM',
            exp_databases_summary: 'Моделирование и управление реляционными и нереляционными данными.',
            exp_databases_item_1: 'SQLite (dev), PostgreSQL (prod), MySQL — миграции, сиды, отношения',
            exp_databases_item_2: 'SQLAlchemy ORM — управление сложными отношениями и оптимизированными запросами',
            exp_databases_item_3: 'Оптимизация производительности баз данных',
            exp_databases_error: 'CORS заблокирован в продакшне — решение проблем безопасности между источниками.',

            exp_api_title: 'REST API и Интеграции',
            exp_api_summary: 'Проектирование чётких API и интеграция сторонних сервисов.',
            exp_api_item_1: 'REST API — проектирование, версионирование, HTTP-коды, пагинация, валидация',
            exp_api_item_2: 'Интеграция CinetPay — камерунская оплата (Orange Money, MTN Mobile Money)',
            exp_api_item_3: 'WeasyPrint PDF + отправка WhatsApp — генерация и распространение документов',
            exp_api_error: 'Сессия Flask истекла незаметно — управление пользовательскими сессиями и аутентификацией.',
        },
        de: {
            home: 'Startseite',
            domains: 'Domänen',
            view_live: 'Live ansehen',
            view_demo: 'Demo ansehen',
            view_report: 'Bericht ansehen',
            errors_lessons: 'Echte Fehler & Lektionen',

            hero_title: 'Web Full-Stack',
            hero_subtitle: 'Entwicklung robuster Webanwendungen mit Flask, Node.js, Next.js und Strapi.',
            hero_stats_projects: 'Projekte',
            hero_stats_deployed: 'bereitgestellt',
            projects_tag: 'SCHLÜSSELPROJEKTE',
            projects_title: 'Meine Web Full-Stack-Projekte',
            projects_subtitle: 'Von komplexen ERPs bis zu E-Commerce-Plattformen, komplette Weblösungen.',
            experiences_tag: 'ERFAHRUNGEN',
            experiences_title: 'Lernprozesse und technische Herausforderungen',
            experiences_subtitle: 'Was ich beim Aufbau von Webanwendungen gelernt habe.',
            cta_title: 'Ein Web-Projekt? Lassen Sie uns sprechen.',
            cta_subtitle: 'Ich stehe für Kooperationen an Web-Architekturen, Backend oder Frontend zur Verfügung.',
            cta_contact: 'Kontaktieren Sie mich',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Meine Fähigkeiten ansehen',

            // Experiences
            exp_backend_title: 'Backend-Entwicklung (Flask, Node.js)',
            exp_backend_summary: 'Design und Implementierung robuster und skalierbarer Geschäftslogik.',
            exp_backend_item_1: 'Flask (Python) — Blueprints, SQLAlchemy ORM, Flask-Login, Flask-WTF CSRF, Werkzeug PBKDF2, Gunicorn',
            exp_backend_item_2: 'Node.js / Express — Routen, Middleware, Socket.IO-Namespaces, asynchrone Fehlerbehandlung',
            exp_backend_item_3: 'Strapi v5 — Headless CMS, benutzerdefinierte Inhaltstypen, automatisch generierte REST-API, Medienverwaltung',
            exp_backend_error: 'N+1 SQLAlchemy-Abfragen (gelöst mit joinedload) — Optimierung von Datenbankabfragen.',

            exp_mvc_title: 'MVC-Architektur & RBAC',
            exp_mvc_summary: 'Strukturierung von Anwendungen für Wartbarkeit und Sicherheit.',
            exp_mvc_item_1: 'MVC-Architektur — Trennung von Routen/Controllern/Modellen, gelernt durch Refactoring von chat_estlc',
            exp_mvc_item_2: 'Mehrstufiges RBAC — 5 Ebenen VoyageIQ-Pro, Vererbung von Berechtigungen, Python-Dekoratoren',
            exp_mvc_item_3: 'Verwaltung komplexer Rollen und Berechtigungen für Unternehmensanwendungen',
            exp_mvc_error: 'Zirkulärer Flask-Import (gelöst mit Application Factory-Muster) — Umgang mit zirkulären Abhängigkeiten.',

            exp_databases_title: 'Datenbanken & ORM',
            exp_databases_summary: 'Modellierung und Verwaltung relationaler und nicht-relationaler Daten.',
            exp_databases_item_1: 'SQLite (Dev), PostgreSQL (Prod), MySQL — Migrationen, Seeds, Relationen',
            exp_databases_item_2: 'SQLAlchemy ORM — Verwaltung komplexer Beziehungen und optimierter Abfragen',
            exp_databases_item_3: 'Optimierung der Datenbankleistung',
            exp_databases_error: 'CORS in Produktion blockiert — Behebung von Cross-Origin-Sicherheitsproblemen.',

            exp_api_title: 'REST-APIs & Integrationen',
            exp_api_summary: 'Entwurf klarer APIs und Integration von Drittanbieterdiensten.',
            exp_api_item_1: 'REST-APIs — Design, Versionierung, HTTP-Codes, Paginierung, Validierung',
            exp_api_item_2: 'CinetPay-Integration — kamerunische Zahlung (Orange Money, MTN Mobile Money)',
            exp_api_item_3: 'WeasyPrint PDF + WhatsApp-Versand — Dokumentengenerierung und -verteilung',
            exp_api_error: 'Flask-Sitzung stillschweigend abgelaufen — Verwaltung von Benutzersitzungen und Authentifizierung.',
        }
    };

    const getLang = () => window.translator?.getCurrentLanguage() || 'fr';
    const t = (key) => i18n[getLang()][key] || i18n.fr[key] || key;

    /* ----------------------------------------------------------
       DONNÉES SPÉCIFIQUES AU DOMAINE WEB
    ---------------------------------------------------------- */
    const domainInfo = window.DOMAINS.find(d => d.id === 'web');
    const webProjects = window.PROJECTS.filter(p => p.domain === 'web');

    const WEB_EXPERIENCES = [
        {
            id: 'backend',
            icon: '⚙️',
            color: '#534AB7',
            title: 'exp_backend_title',
            summary: 'exp_backend_summary',
            experiences: [
                'exp_backend_item_1',
                'exp_backend_item_2',
                'exp_backend_item_3',
            ],
            tools: ['Flask', 'Node.js', 'Express.js', 'Strapi v5', 'Gunicorn'],
            errors: 'exp_backend_error',
        },
        {
            id: 'mvc-rbac',
            icon: '🏛️',
            color: '#00D4FF',
            title: 'exp_mvc_title',
            summary: 'exp_mvc_summary',
            experiences: [
                'exp_mvc_item_1',
                'exp_mvc_item_2',
                'exp_mvc_item_3',
            ],
            tools: ['MVC', 'RBAC', 'Python Decorators', 'Flask-WTF'],
            errors: 'exp_mvc_error',
        },
        {
            id: 'databases',
            icon: '🗄️',
            color: '#10B981',
            title: 'exp_databases_title',
            summary: 'exp_databases_summary',
            experiences: [
                'exp_databases_item_1',
                'exp_databases_item_2',
                'exp_databases_item_3',
            ],
            tools: ['SQLAlchemy', 'PostgreSQL', 'MySQL', 'SQLite'],
            errors: 'exp_databases_error',
        },
        {
            id: 'api-integrations',
            icon: '🔗',
            color: '#F59E0B',
            title: 'exp_api_title',
            summary: 'exp_api_summary',
            experiences: [
                'exp_api_item_1',
                'exp_api_item_2',
                'exp_api_item_3',
            ],
            tools: ['REST API', 'CinetPay', 'WeasyPrint', 'WhatsApp API'],
            errors: 'exp_api_error',
        },
    ];

    /* ----------------------------------------------------------
       FONCTIONS DE RENDU HTML
    ---------------------------------------------------------- */

    function makeHeroSection() {
        const projectsCount = webProjects.length;
        const deployedCount = webProjects.filter(p => p.status === 'deployed').length;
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
                        ${WEB_EXPERIENCES.map((exp, i) => `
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
                        ${webProjects.map((p, i) => makeProjectBlock(p, i)).join('')}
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