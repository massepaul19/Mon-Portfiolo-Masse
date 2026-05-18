/* ============================================================
   js/pages/domains/academique.js
   Enrichissements spécifiques au domaine Projets Académiques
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

            hero_title: 'Projets Académiques',
            hero_subtitle: 'Application des méthodes agiles (Scrum), modélisation UML et rédaction de rapports techniques en LaTeX.',
            hero_stats_projects: 'projets',
            hero_stats_deployed: 'déployés',
            projects_tag: 'PROJETS CLÉS',
            projects_title: 'Mes réalisations Académiques',
            projects_subtitle: 'Des projets d\'équipe aux rapports détaillés, une approche rigoureuse et structurée.',
            experiences_tag: 'EXPÉRIENCES',
            experiences_title: 'Apprentissages et défis académiques',
            experiences_subtitle: 'Ce que j\'ai appris en menant des projets et recherches universitaires.',
            cta_title: 'Un projet académique ? Discutons-en.',
            cta_subtitle: 'Je suis disponible pour des collaborations sur des projets universitaires, de recherche ou de documentation.',
            cta_contact: 'Me contacter',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Voir mes compétences',

            // Experiences
            exp_scrum_title: 'Scrum & Gestion de Projet',
            exp_scrum_summary: 'Application des méthodes agiles pour la coordination d\'équipes et la livraison de projets.',
            exp_scrum_item_1: 'Scrum Master sur Radio TV Web N°14 — coordination équipe 15 membres, sprints, cérémonies',
            exp_scrum_item_2: 'Product Backlog et Sprint Backlog définis',
            exp_scrum_item_3: 'Cycles Scrum : Sprint Planning, Daily, Review, Retrospective',
            exp_scrum_error: 'Difficulté à maintenir l\'engagement de tous les membres de l\'équipe — importance de la communication et de la motivation.',

            exp_uml_title: 'UML & Modélisation',
            exp_uml_summary: 'Conception et documentation des architectures logicielles avec UML.',
            exp_uml_item_1: 'Diagrammes UML — cas d\'utilisation, classes, description textuelle, modélisation avec Modelio/StarUML',
            exp_uml_item_2: 'Modélisation des systèmes complexes pour une meilleure compréhension',
            exp_uml_item_3: 'Utilisation d\'outils de modélisation professionnels',
            exp_uml_error: 'Incohérences entre les diagrammes UML et l\'implémentation réelle — nécessité d\'une mise à jour continue de la documentation.',

            exp_latex_title: 'LaTeX & Documentation Technique',
            exp_latex_summary: 'Rédaction de documents professionnels et académiques de haute qualité.',
            exp_latex_item_1: 'LaTeX — production de documents professionnels : cahiers des charges, rapports académiques, guides déploiement',
            exp_latex_item_2: 'Cahier des charges Matomo Analytics — LaTeX complet (scénario DigitaLab SARL, RGPD, 5 phases)',
            exp_latex_item_3: 'Rapport de présentation Groupe INF 362 — ESTLC 2025',
            exp_latex_error: 'Problèmes de compilation LaTeX avec des packages complexes — maîtrise des dépendances et des environnements.',

            exp_research_title: 'Recherche & Analyse',
            exp_research_summary: 'Approfondissement des connaissances techniques et résolution de problèmes complexes.',
            exp_research_item_1: 'Étude approfondie de XGBoost (fonction objectif, Taylor, régularisation)',
            exp_research_item_2: 'Comparaison OS Ubuntu/Windows/Android — analyse des performances et des fonctionnalités',
            exp_research_item_3: 'Benchmarks C (produit vectoriel, mesures temps exécution) — évaluation des performances',
            exp_research_error: 'Difficulté à trouver des sources fiables pour certaines recherches — importance de la vérification des informations.',
        },
        en: {
            home: 'Home',
            domains: 'Domains',
            view_live: 'View live',
            view_demo: 'View demo',
            view_report: 'View report',
            errors_lessons: 'Real errors & lessons',

            hero_title: 'Academic Projects',
            hero_subtitle: 'Application of agile methods (Scrum), UML modeling and writing technical reports in LaTeX.',
            hero_stats_projects: 'projects',
            hero_stats_deployed: 'deployed',
            projects_tag: 'KEY PROJECTS',
            projects_title: 'My Academic Achievements',
            projects_subtitle: 'From team projects to detailed reports, a rigorous and structured approach.',
            experiences_tag: 'EXPERIENCES',
            experiences_title: 'Academic Learnings and Challenges',
            experiences_subtitle: 'What I learned leading university projects and research.',
            cta_title: 'An academic project? Let\'s discuss.',
            cta_subtitle: 'I am available for collaborations on university, research or documentation projects.',
            cta_contact: 'Contact me',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'View my skills',

            // Experiences
            exp_scrum_title: 'Scrum & Project Management',
            exp_scrum_summary: 'Application of agile methods for team coordination and project delivery.',
            exp_scrum_item_1: 'Scrum Master on Radio TV Web N°14 — 15-member team coordination, sprints, ceremonies',
            exp_scrum_item_2: 'Product Backlog and Sprint Backlog defined',
            exp_scrum_item_3: 'Scrum Cycles: Sprint Planning, Daily, Review, Retrospective',
            exp_scrum_error: 'Difficulty maintaining commitment from all team members — importance of communication and motivation.',

            exp_uml_title: 'UML & Modeling',
            exp_uml_summary: 'Design and documentation of software architectures with UML.',
            exp_uml_item_1: 'UML diagrams — use cases, class diagrams, textual description, modeling with Modelio/StarUML',
            exp_uml_item_2: 'Modeling complex systems for better understanding',
            exp_uml_item_3: 'Use of professional modeling tools',
            exp_uml_error: 'Inconsistencies between UML diagrams and actual implementation — need for continuous documentation updates.',

            exp_latex_title: 'LaTeX & Technical Documentation',
            exp_latex_summary: 'Writing high-quality professional and academic documents.',
            exp_latex_item_1: 'LaTeX — professional document production: specifications, academic reports, deployment guides',
            exp_latex_item_2: 'Matomo Analytics Specification — full LaTeX (DigitaLab SARL scenario, GDPR, 5 phases)',
            exp_latex_item_3: 'INF 362 Group presentation report — ESTLC 2025',
            exp_latex_error: 'LaTeX compilation issues with complex packages — mastery of dependencies and environments.',

            exp_research_title: 'Research & Analysis',
            exp_research_summary: 'Deepening technical knowledge and solving complex problems.',
            exp_research_item_1: 'In-depth study of XGBoost (objective function, Taylor, regularization)',
            exp_research_item_2: 'OS comparison Ubuntu/Windows/Android — performance and feature analysis',
            exp_research_item_3: 'C benchmarks (vector product, execution time measurements) — performance evaluation',
            exp_research_error: 'Difficulty finding reliable sources for some research — importance of information verification.',
        },
        ru: {
            home: 'Главная',
            domains: 'Домены',
            view_live: 'Смотреть онлайн',
            view_demo: 'Смотреть демо',
            view_report: 'Смотреть отчёт',
            errors_lessons: 'Реальные ошибки и уроки',

            hero_title: 'Академические Проекты',
            hero_subtitle: 'Применение гибких методологий (Scrum), моделирование UML и написание технических отчётов в LaTeX.',
            hero_stats_projects: 'проектов',
            hero_stats_deployed: 'развёрнуто',
            projects_tag: 'КЛЮЧЕВЫЕ ПРОЕКТЫ',
            projects_title: 'Мои Академические Достижения',
            projects_subtitle: 'От командных проектов до подробных отчётов, строгий и структурированный подход.',
            experiences_tag: 'ОПЫТ',
            experiences_title: 'Академические обучения и вызовы',
            experiences_subtitle: 'Что я узнал, руководя университетскими проектами и исследованиями.',
            cta_title: 'Академический проект? Обсудим.',
            cta_subtitle: 'Я доступен для сотрудничества по университетским, исследовательским или документационным проектам.',
            cta_contact: 'Связаться со мной',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Посмотреть мои навыки',

            // Experiences
            exp_scrum_title: 'Scrum и Управление Проектами',
            exp_scrum_summary: 'Применение гибких методологий для координации команд и реализации проектов.',
            exp_scrum_item_1: 'Scrum Master на Radio TV Web N°14 — координация команды из 15 человек, спринты, церемонии',
            exp_scrum_item_2: 'Определены Product Backlog и Sprint Backlog',
            exp_scrum_item_3: 'Циклы Scrum: Sprint Planning, Daily, Review, Retrospective',
            exp_scrum_error: 'Трудности с поддержанием вовлечённости всех членов команды — важность общения и мотивации.',

            exp_uml_title: 'UML и Моделирование',
            exp_uml_summary: 'Проектирование и документирование архитектур программного обеспечения с помощью UML.',
            exp_uml_item_1: 'Диаграммы UML — варианты использования, классы, текстовое описание, моделирование с Modelio/StarUML',
            exp_uml_item_2: 'Моделирование сложных систем для лучшего понимания',
            exp_uml_item_3: 'Использование профессиональных инструментов моделирования',
            exp_uml_error: 'Несоответствия между диаграммами UML и фактической реализацией — необходимость постоянного обновления документации.',

            exp_latex_title: 'LaTeX и Техническая Документация',
            exp_latex_summary: 'Написание высококачественных профессиональных и академических документов.',
            exp_latex_item_1: 'LaTeX — создание профессиональных документов: технические задания, академические отчёты, руководства по развёртыванию',
            exp_latex_item_2: 'Техническое задание Matomo Analytics — полный LaTeX (сценарий DigitaLab SARL, GDPR, 5 фаз)',
            exp_latex_item_3: 'Отчёт о презентации группы INF 362 — ESTLC 2025',
            exp_latex_error: 'Проблемы с компиляцией LaTeX со сложными пакетами — освоение зависимостей и сред.',

            exp_research_title: 'Исследования и Анализ',
            exp_research_summary: 'Углубление технических знаний и решение сложных проблем.',
            exp_research_item_1: 'Углублённое изучение XGBoost (целевая функция, Тейлор, регуляризация)',
            exp_research_item_2: 'Сравнение ОС Ubuntu/Windows/Android — анализ производительности и функций',
            exp_research_item_3: 'Бенчмарки C (векторное произведение, измерения времени выполнения) — оценка производительности',
            exp_research_error: 'Трудности с поиском надёжных источников для некоторых исследований — важность проверки информации.',
        },
        de: {
            home: 'Startseite',
            domains: 'Domänen',
            view_live: 'Live ansehen',
            view_demo: 'Demo ansehen',
            view_report: 'Bericht ansehen',
            errors_lessons: 'Echte Fehler & Lektionen',

            hero_title: 'Akademische Projekte',
            hero_subtitle: 'Anwendung agiler Methoden (Scrum), UML-Modellierung und Erstellung technischer Berichte in LaTeX.',
            hero_stats_projects: 'Projekte',
            hero_stats_deployed: 'bereitgestellt',
            projects_tag: 'SCHLÜSSELPROJEKTE',
            projects_title: 'Meine akademischen Leistungen',
            projects_subtitle: 'Von Teamprojekten bis zu detaillierten Berichten, ein rigoroser und strukturierter Ansatz.',
            experiences_tag: 'ERFAHRUNGEN',
            experiences_title: 'Akademische Lernprozesse und Herausforderungen',
            experiences_subtitle: 'Was ich bei der Leitung von Universitätsprojekten und Forschungen gelernt habe.',
            cta_title: 'Ein akademisches Projekt? Lassen Sie uns sprechen.',
            cta_subtitle: 'Ich stehe für Kooperationen bei Universitäts-, Forschungs- oder Dokumentationsprojekten zur Verfügung.',
            cta_contact: 'Kontaktieren Sie mich',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Meine Fähigkeiten ansehen',

            // Experiences
            exp_scrum_title: 'Scrum & Projektmanagement',
            exp_scrum_summary: 'Anwendung agiler Methoden zur Teamkoordination und Projektlieferung.',
            exp_scrum_item_1: 'Scrum Master bei Radio TV Web N°14 — Koordination eines 15-köpfigen Teams, Sprints, Zeremonien',
            exp_scrum_item_2: 'Product Backlog und Sprint Backlog definiert',
            exp_scrum_item_3: 'Scrum-Zyklen: Sprint Planning, Daily, Review, Retrospective',
            exp_scrum_error: 'Schwierigkeiten, das Engagement aller Teammitglieder aufrechtzuerhalten — Wichtigkeit von Kommunikation und Motivation.',

            exp_uml_title: 'UML & Modellierung',
            exp_uml_summary: 'Entwurf und Dokumentation von Softwarearchitekturen mit UML.',
            exp_uml_item_1: 'UML-Diagramme — Anwendungsfälle, Klassen, Textbeschreibung, Modellierung mit Modelio/StarUML',
            exp_uml_item_2: 'Modellierung komplexer Systeme für besseres Verständnis',
            exp_uml_item_3: 'Verwendung professioneller Modellierungswerkzeuge',
            exp_uml_error: 'Inkonsistenzen zwischen UML-Diagrammen und tatsächlicher Implementierung — Notwendigkeit einer kontinuierlichen Aktualisierung der Dokumentation.',

            exp_latex_title: 'LaTeX & Technische Dokumentation',
            exp_latex_summary: 'Erstellung hochwertiger professioneller und akademischer Dokumente.',
            exp_latex_item_1: 'LaTeX — Erstellung professioneller Dokumente: Spezifikationen, akademische Berichte, Bereitstellungshandbücher',
            exp_latex_item_2: 'Matomo Analytics Spezifikation — vollständiges LaTeX (DigitaLab SARL Szenario, DSGVO, 5 Phasen)',
            exp_latex_item_3: 'INF 362 Gruppenpräsentationsbericht — ESTLC 2025',
            exp_latex_error: 'LaTeX-Kompilierungsprobleme mit komplexen Paketen — Beherrschung von Abhängigkeiten und Umgebungen.',

            exp_research_title: 'Forschung & Analyse',
            exp_research_summary: 'Vertiefung des technischen Wissens und Lösung komplexer Probleme.',
            exp_research_item_1: 'Vertiefte Studie von XGBoost (Zielfunktion, Taylor, Regularisierung)',
            exp_research_item_2: 'OS-Vergleich Ubuntu/Windows/Android — Leistungs- und Funktionsanalyse',
            exp_research_item_3: 'C-Benchmarks (Vektorprodukt, Ausführungszeitmessungen) — Leistungsbewertung',
            exp_research_error: 'Schwierigkeiten, zuverlässige Quellen für bestimmte Forschungen zu finden — Wichtigkeit der Informationsüberprüfung.',
        }
    };

    const getLang = () => window.translator?.getCurrentLanguage() || 'fr';
    const t = (key) => i18n[getLang()][key] || i18n.fr[key] || key;

    /* ----------------------------------------------------------
       DONNÉES SPÉCIFIQUES AU DOMAINE ACADEMIQUE
    ---------------------------------------------------------- */
    const domainInfo = window.DOMAINS.find(d => d.id === 'academique');
    const academiqueProjects = window.PROJECTS.filter(p => p.domain === 'academique');

    const ACADEMIQUE_EXPERIENCES = [
        {
            id: 'scrum',
            icon: ' agile',
            color: '#06B6D4',
            title: 'exp_scrum_title',
            summary: 'exp_scrum_summary',
            experiences: [
                'exp_scrum_item_1',
                'exp_scrum_item_2',
                'exp_scrum_item_3',
            ],
            tools: ['Scrum', 'Agile', 'Jira', 'Trello'],
            errors: 'exp_scrum_error',
        },
        {
            id: 'uml',
            icon: '📐',
            color: '#7B61FF',
            title: 'exp_uml_title',
            summary: 'exp_uml_summary',
            experiences: [
                'exp_uml_item_1',
                'exp_uml_item_2',
                'exp_uml_item_3',
            ],
            tools: ['UML', 'Modelio', 'StarUML', 'Conception Logicielle'],
            errors: 'exp_uml_error',
        },
        {
            id: 'latex',
            icon: '📄',
            color: '#EC4899',
            title: 'exp_latex_title',
            summary: 'exp_latex_summary',
            experiences: [
                'exp_latex_item_1',
                'exp_latex_item_2',
                'exp_latex_item_3',
            ],
            tools: ['LaTeX', 'PDF', 'Documentation', 'Rapports'],
            errors: 'exp_latex_error',
        },
        {
            id: 'research',
            icon: '🔬',
            color: '#F59E0B',
            title: 'exp_research_title',
            summary: 'exp_research_summary',
            experiences: [
                'exp_research_item_1',
                'exp_research_item_2',
                'exp_research_item_3',
            ],
            tools: ['XGBoost', 'Benchmarks', 'Analyse de Données'],
            errors: 'exp_research_error',
        },
    ];

    /* ----------------------------------------------------------
       FONCTIONS DE RENDU HTML
    ---------------------------------------------------------- */

    function makeHeroSection() {
        const projectsCount = academiqueProjects.length;
        const deployedCount = academiqueProjects.filter(p => p.status === 'deployed').length;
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
                        ${ACADEMIQUE_EXPERIENCES.map((exp, i) => `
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
                        ${academiqueProjects.map((p, i) => makeProjectBlock(p, i)).join('')}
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