/* ============================================================
   js/pages/domains/analyse.js
   Enrichissements spécifiques au domaine Analyse & BI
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

            hero_title: 'Analyse & BI',
            hero_subtitle: 'Collecte, traitement et visualisation de données pour des décisions éclairées avec Matomo et XGBoost.',
            hero_stats_projects: 'projets',
            hero_stats_deployed: 'déployés',
            projects_tag: 'PROJETS CLÉS',
            projects_title: 'Mes réalisations en Analyse & BI',
            projects_subtitle: 'De l\'analytics auto-hébergé aux études de Machine Learning, une approche data-driven.',
            experiences_tag: 'EXPÉRIENCES',
            experiences_title: 'Apprentissages et défis techniques',
            experiences_subtitle: 'Ce que j\'ai appris en analysant et interprétant des données.',
            cta_title: 'Un projet data ? Discutons-en.',
            cta_subtitle: 'Je suis disponible pour des collaborations sur l\'analyse de données, la BI ou le Machine Learning.',
            cta_contact: 'Me contacter',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Voir mes compétences',

            // Experiences
            exp_matomo_title: 'Matomo Analytics & RGPD',
            exp_matomo_summary: 'Déploiement et configuration de solutions d\'analytics respectueuses de la vie privée.',
            exp_matomo_item_1: 'Déploiement et configuration Matomo Analytics auto-hébergé sur VPS Contabo',
            exp_matomo_item_2: 'RGPD-compliant, sans dépendance Google — respect de la vie privée des utilisateurs',
            exp_matomo_item_3: 'Cahier des charges LaTeX complet (scénario DigitaLab SARL, RGPD, 5 phases)',
            exp_matomo_error: 'Problèmes de configuration Nginx pour Matomo (redirections, sous-domaines) — maîtrise des serveurs web.',

            exp_xgboost_title: 'XGBoost & Machine Learning',
            exp_xgboost_summary: 'Compréhension approfondie des algorithmes de Machine Learning pour la prédiction et la classification.',
            exp_xgboost_item_1: 'XGBoost — étude : fonction objectif, approximation Taylor, régularisation L1/L2',
            exp_xgboost_item_2: 'Optimisation des hyperparamètres et évaluation des modèles',
            exp_xgboost_item_3: 'Applications pratiques dans la prédiction et l\'analyse de données',
            exp_xgboost_error: 'Overfitting des modèles (résolu par régularisation et validation croisée) — importance de la robustesse des modèles.',

            exp_gnuplot_title: 'Gnuplot & Visualisation de Données',
            exp_gnuplot_summary: 'Création de visualisations techniques pour l\'analyse de performances et de tendances.',
            exp_gnuplot_item_1: 'Gnuplot + benchmarks C (produit vectoriel, mesures temps exécution) — visualisation des performances',
            exp_gnuplot_item_2: 'Création de graphiques personnalisés pour des rapports techniques',
            exp_gnuplot_item_3: 'Interprétation des données pour identifier des patterns et des anomalies',
            exp_gnuplot_error: 'Difficulté à générer des graphiques complexes avec Gnuplot — apprentissage des commandes avancées.',

            exp_latex_reports_title: 'Rapports LaTeX & Communication',
            exp_latex_reports_summary: 'Rédaction de documents techniques et académiques clairs et professionnels.',
            exp_latex_reports_item_1: 'LaTeX — production de documents professionnels : cahiers des charges, rapports académiques, guides déploiement',
            exp_latex_reports_item_2: 'Rapport de présentation Groupe INF 362 — ESTLC 2025',
            exp_latex_reports_item_3: 'Documentation technique détaillée avec figures et tableaux',
            exp_latex_reports_error: 'Problèmes de mise en page avec des figures complexes en LaTeX — maîtrise des environnements graphiques.',
        },
        en: {
            home: 'Home',
            domains: 'Domains',
            view_live: 'View live',
            view_demo: 'View demo',
            view_report: 'View report',
            errors_lessons: 'Real errors & lessons',

            hero_title: 'Analytics & BI',
            hero_subtitle: 'Data collection, processing and visualization for informed decisions with Matomo and XGBoost.',
            hero_stats_projects: 'projects',
            hero_stats_deployed: 'deployed',
            projects_tag: 'KEY PROJECTS',
            projects_title: 'My Analytics & BI Achievements',
            projects_subtitle: 'From self-hosted analytics to Machine Learning studies, a data-driven approach.',
            experiences_tag: 'EXPERIENCES',
            experiences_title: 'Learnings and Technical Challenges',
            experiences_subtitle: 'What I learned analyzing and interpreting data.',
            cta_title: 'A data project? Let\'s discuss.',
            cta_subtitle: 'I am available for collaborations on data analysis, BI or Machine Learning.',
            cta_contact: 'Contact me',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'View my skills',

            // Experiences
            exp_matomo_title: 'Matomo Analytics & GDPR',
            exp_matomo_summary: 'Deployment and configuration of privacy-friendly analytics solutions.',
            exp_matomo_item_1: 'Deployment and configuration of self-hosted Matomo Analytics on Contabo VPS',
            exp_matomo_item_2: 'GDPR-compliant, no Google dependency — respect for user privacy',
            exp_matomo_item_3: 'Full LaTeX specification (DigitaLab SARL scenario, GDPR, 5 phases)',
            exp_matomo_error: 'Nginx configuration issues for Matomo (redirects, subdomains) — mastery of web servers.',

            exp_xgboost_title: 'XGBoost & Machine Learning',
            exp_xgboost_summary: 'Deep understanding of Machine Learning algorithms for prediction and classification.',
            exp_xgboost_item_1: 'XGBoost — study: objective function, Taylor approximation, L1/L2 regularization',
            exp_xgboost_item_2: 'Hyperparameter optimization and model evaluation',
            exp_xgboost_item_3: 'Practical applications in prediction and data analysis',
            exp_xgboost_error: 'Model overfitting (resolved by regularization and cross-validation) — importance of model robustness.',

            exp_gnuplot_title: 'Gnuplot & Data Visualization',
            exp_gnuplot_summary: 'Creation of technical visualizations for performance and trend analysis.',
            exp_gnuplot_item_1: 'Gnuplot + C benchmarks (vector product, execution time measurements) — performance visualization',
            exp_gnuplot_item_2: 'Creation of custom graphs for technical reports',
            exp_gnuplot_item_3: 'Interpretation of data to identify patterns and anomalies',
            exp_gnuplot_error: 'Difficulty generating complex graphs with Gnuplot — learning advanced commands.',

            exp_latex_reports_title: 'LaTeX Reports & Communication',
            exp_latex_reports_summary: 'Writing clear and professional technical and academic documents.',
            exp_latex_reports_item_1: 'LaTeX — professional document production: specifications, academic reports, deployment guides',
            exp_latex_reports_item_2: 'INF 362 Group presentation report — ESTLC 2025',
            exp_latex_reports_item_3: 'Detailed technical documentation with figures and tables',
            exp_latex_reports_error: 'Layout issues with complex figures in LaTeX — mastery of graphic environments.',
        },
        ru: {
            home: 'Главная',
            domains: 'Домены',
            view_live: 'Смотреть онлайн',
            view_demo: 'Смотреть демо',
            view_report: 'Смотреть отчёт',
            errors_lessons: 'Реальные ошибки и уроки',

            hero_title: 'Анализ и BI',
            hero_subtitle: 'Сбор, обработка и визуализация данных для принятия обоснованных решений с Matomo и XGBoost.',
            hero_stats_projects: 'проектов',
            hero_stats_deployed: 'развёрнуто',
            projects_tag: 'КЛЮЧЕВЫЕ ПРОЕКТЫ',
            projects_title: 'Мои достижения в Анализе и BI',
            projects_subtitle: 'От самохостингового анализа до исследований машинного обучения, подход, основанный на данных.',
            experiences_tag: 'ОПЫТ',
            experiences_title: 'Обучение и технические вызовы',
            experiences_subtitle: 'Что я узнал, анализируя и интерпретируя данные.',
            cta_title: 'Проект по данным? Обсудим.',
            cta_subtitle: 'Я доступен для сотрудничества по анализу данных, BI или машинному обучению.',
            cta_contact: 'Связаться со мной',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Посмотреть мои навыки',

            // Experiences
            exp_matomo_title: 'Matomo Analytics и GDPR',
            exp_matomo_summary: 'Развёртывание и настройка решений для аналитики, уважающих конфиденциальность.',
            exp_matomo_item_1: 'Развёртывание и настройка самохостингового Matomo Analytics на VPS Contabo',
            exp_matomo_item_2: 'Соответствие GDPR, без зависимости от Google — уважение конфиденциальности пользователей',
            exp_matomo_item_3: 'Полное техническое задание LaTeX (сценарий DigitaLab SARL, GDPR, 5 фаз)',
            exp_matomo_error: 'Проблемы с настройкой Nginx для Matomo (перенаправления, поддомены) — владение веб-серверами.',

            exp_xgboost_title: 'XGBoost и Машинное Обучение',
            exp_xgboost_summary: 'Глубокое понимание алгоритмов машинного обучения для прогнозирования и классификации.',
            exp_xgboost_item_1: 'XGBoost — исследование: целевая функция, аппроксимация Тейлора, регуляризация L1/L2',
            exp_xgboost_item_2: 'Оптимизация гиперпараметров и оценка моделей',
            exp_xgboost_item_3: 'Практические применения в прогнозировании и анализе данных',
            exp_xgboost_error: 'Переобучение моделей (решено регуляризацией и перекрёстной проверкой) — важность надёжности моделей.',

            exp_gnuplot_title: 'Gnuplot и Визуализация Данных',
            exp_gnuplot_summary: 'Создание технических визуализаций для анализа производительности и тенденций.',
            exp_gnuplot_item_1: 'Gnuplot + бенчмарки C (векторное произведение, измерения времени выполнения) — визуализация производительности',
            exp_gnuplot_item_2: 'Создание пользовательских графиков для технических отчётов',
            exp_gnuplot_item_3: 'Интерпретация данных для выявления закономерностей и аномалий',
            exp_gnuplot_error: 'Трудности с генерацией сложных графиков с Gnuplot — изучение расширенных команд.',

            exp_latex_reports_title: 'Отчёты LaTeX и Коммуникация',
            exp_latex_reports_summary: 'Написание чётких и профессиональных технических и академических документов.',
            exp_latex_reports_item_1: 'LaTeX — создание профессиональных документов: технические задания, академические отчёты, руководства по развёртыванию',
            exp_latex_reports_item_2: 'Отчёт о презентации группы INF 362 — ESTLC 2025',
            exp_latex_reports_item_3: 'Подробная техническая документация с рисунками и таблицами',
            exp_latex_reports_error: 'Проблемы с вёрсткой сложных фигур в LaTeX — владение графическими средами.',
        },
        de: {
            home: 'Startseite',
            domains: 'Domänen',
            view_live: 'Live ansehen',
            view_demo: 'Demo ansehen',
            view_report: 'Bericht ansehen',
            errors_lessons: 'Echte Fehler & Lektionen',

            hero_title: 'Analyse & BI',
            hero_subtitle: 'Datenerfassung, -verarbeitung und -visualisierung für fundierte Entscheidungen mit Matomo und XGBoost.',
            hero_stats_projects: 'Projekte',
            hero_stats_deployed: 'bereitgestellt',
            projects_tag: 'SCHLÜSSELPROJEKTE',
            projects_title: 'Meine Analyse- & BI-Projekte',
            projects_subtitle: 'Von selbst gehosteter Analytik bis zu Machine-Learning-Studien, ein datengesteuerter Ansatz.',
            experiences_tag: 'ERFAHRUNGEN',
            experiences_title: 'Lernprozesse und technische Herausforderungen',
            experiences_subtitle: 'Was ich beim Analysieren und Interpretieren von Daten gelernt habe.',
            cta_title: 'Ein Datenprojekt? Lassen Sie uns sprechen.',
            cta_subtitle: 'Ich stehe für Kooperationen in den Bereichen Datenanalyse, BI oder Machine Learning zur Verfügung.',
            cta_contact: 'Kontaktieren Sie mich',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Meine Fähigkeiten ansehen',

            // Experiences
            exp_matomo_title: 'Matomo Analytics & DSGVO',
            exp_matomo_summary: 'Bereitstellung und Konfiguration von datenschutzfreundlichen Analyselösungen.',
            exp_matomo_item_1: 'Bereitstellung und Konfiguration von selbst gehostetem Matomo Analytics auf Contabo VPS',
            exp_matomo_item_2: 'DSGVO-konform, keine Google-Abhängigkeit — Respekt der Benutzerdaten',
            exp_matomo_item_3: 'Vollständige LaTeX-Spezifikation (DigitaLab SARL Szenario, DSGVO, 5 Phasen)',
            exp_matomo_error: 'Nginx-Konfigurationsprobleme für Matomo (Weiterleitungen, Subdomains) — Beherrschung von Webservern.',

            exp_xgboost_title: 'XGBoost & Maschinelles Lernen',
            exp_xgboost_summary: 'Tiefes Verständnis von Machine-Learning-Algorithmen für Vorhersage und Klassifizierung.',
            exp_xgboost_item_1: 'XGBoost — Studie: Zielfunktion, Taylor-Approximation, L1/L2-Regularisierung',
            exp_xgboost_item_2: 'Optimierung von Hyperparametern und Modellbewertung',
            exp_xgboost_item_3: 'Praktische Anwendungen in Vorhersage und Datenanalyse',
            exp_xgboost_error: 'Modell-Overfitting (gelöst durch Regularisierung und Kreuzvalidierung) — Wichtigkeit der Modellrobustheit.',

            exp_gnuplot_title: 'Gnuplot & Datenvisualisierung',
            exp_gnuplot_summary: 'Erstellung technischer Visualisierungen für Leistungs- und Trendanalysen.',
            exp_gnuplot_item_1: 'Gnuplot + C-Benchmarks (Vektorprodukt, Ausführungszeitmessungen) — Leistungsvisualisierung',
            exp_gnuplot_item_2: 'Erstellung benutzerdefinierter Diagramme für technische Berichte',
            exp_gnuplot_item_3: 'Interpretation von Daten zur Identifizierung von Mustern und Anomalien',
            exp_gnuplot_error: 'Schwierigkeiten beim Generieren komplexer Diagramme mit Gnuplot — Erlernen fortgeschrittener Befehle.',

            exp_latex_reports_title: 'LaTeX-Berichte & Kommunikation',
            exp_latex_reports_summary: 'Erstellung klarer und professioneller technischer und akademischer Dokumente.',
            exp_latex_reports_item_1: 'LaTeX — Erstellung professioneller Dokumente: Spezifikationen, akademische Berichte, Bereitstellungshandbücher',
            exp_latex_reports_item_2: 'INF 362 Gruppenpräsentationsbericht — ESTLC 2025',
            exp_latex_reports_item_3: 'Detaillierte technische Dokumentation mit Abbildungen und Tabellen',
            exp_latex_reports_error: 'Layout-Probleme mit komplexen Abbildungen in LaTeX — Beherrschung grafischer Umgebungen.',
        }
    };

    const getLang = () => window.translator?.getCurrentLanguage() || 'fr';
    const t = (key) => i18n[getLang()][key] || i18n.fr[key] || key;

    /* ----------------------------------------------------------
       DONNÉES SPÉCIFIQUES AU DOMAINE ANALYSE
    ---------------------------------------------------------- */
    const domainInfo = window.DOMAINS.find(d => d.id === 'analyse');
    const analyseProjects = window.PROJECTS.filter(p => p.domain === 'analyse');

    const ANALYSE_EXPERIENCES = [
        {
            id: 'matomo',
            icon: '📈',
            color: '#EC4899',
            title: 'exp_matomo_title',
            summary: 'exp_matomo_summary',
            experiences: [
                'exp_matomo_item_1',
                'exp_matomo_item_2',
                'exp_matomo_item_3',
            ],
            tools: ['Matomo', 'RGPD', 'Nginx', 'VPS'],
            errors: 'exp_matomo_error',
        },
        {
            id: 'xgboost',
            icon: '🧠',
            color: '#8B5CF6',
            title: 'exp_xgboost_title',
            summary: 'exp_xgboost_summary',
            experiences: [
                'exp_xgboost_item_1',
                'exp_xgboost_item_2',
                'exp_xgboost_item_3',
            ],
            tools: ['XGBoost', 'Machine Learning', 'Python'],
            errors: 'exp_xgboost_error',
        },
        {
            id: 'gnuplot',
            icon: '📉',
            color: '#10B981',
            title: 'exp_gnuplot_title',
            summary: 'exp_gnuplot_summary',
            experiences: [
                'exp_gnuplot_item_1',
                'exp_gnuplot_item_2',
                'exp_gnuplot_item_3',
            ],
            tools: ['Gnuplot', 'C', 'Benchmarks', 'Visualisation'],
            errors: 'exp_gnuplot_error',
        },
        {
            id: 'latex-reports',
            icon: '📄',
            color: '#06B6D4',
            title: 'exp_latex_reports_title',
            summary: 'exp_latex_reports_summary',
            experiences: [
                'exp_latex_reports_item_1',
                'exp_latex_reports_item_2',
                'exp_latex_reports_item_3',
            ],
            tools: ['LaTeX', 'PDF', 'Rapports', 'Documentation'],
            errors: 'exp_latex_reports_error',
        },
    ];

    /* ----------------------------------------------------------
       FONCTIONS DE RENDU HTML
    ---------------------------------------------------------- */

    function makeHeroSection() {
        const projectsCount = analyseProjects.length;
        const deployedCount = analyseProjects.filter(p => p.status === 'deployed').length;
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
                        ${ANALYSE_EXPERIENCES.map((exp, i) => `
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
                        ${analyseProjects.map((p, i) => makeProjectBlock(p, i)).join('')}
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