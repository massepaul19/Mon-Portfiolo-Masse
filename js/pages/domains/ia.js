/* ============================================================
   js/pages/domains/ia.js
   Enrichissements spécifiques au domaine IA & Vision par Ordinateur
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

            hero_title: 'IA & Vision par Ordinateur',
            hero_subtitle: 'Algorithmes custom, reconnaissance faciale, traitement audio, IA embarquée et NLP.',
            hero_stats_projects: 'projets',
            hero_stats_deployed: 'déployés',
            projects_tag: 'PROJETS CLÉS',
            projects_title: 'Mes réalisations en IA & Vision',
            projects_subtitle: 'De la biométrie par cicatrices aux assistants vocaux, des solutions intelligentes et innovantes.',
            experiences_tag: 'EXPÉRIENCES',
            experiences_title: 'Apprentissages et défis techniques',
            experiences_subtitle: 'Ce que j\'ai appris en développant des systèmes d\'IA et de vision.',
            cta_title: 'Un projet IA ? Discutons-en.',
            cta_subtitle: 'Je suis disponible pour des collaborations sur l\'IA, la vision par ordinateur ou le traitement audio.',
            cta_contact: 'Me contacter',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Voir mes compétences',

            // Experiences
            exp_mlbph_title: 'MLBPH Custom & Biométrie',
            exp_mlbph_summary: 'Développement d\'algorithmes de reconnaissance faciale innovants et performants.',
            exp_mlbph_item_1: 'MLBPH custom (C++) — extension de LBPH avec cicatrices comme feature biométrique, compilé libmlbph.so',
            exp_mlbph_item_2: 'ctypes bridge Python → C++ — appel de bibliothèque native .so depuis Python sans wrapper',
            exp_mlbph_item_3: 'LBPH facial recognition — seuils de reconnaissance, variabilité éclairage, ROI extraction',
            exp_mlbph_error: 'Threshold MLBPH trop bas (faux positifs massifs) — optimisation des paramètres de reconnaissance.',

            exp_audio_title: 'Traitement Audio & Assistants Vocaux',
            exp_audio_summary: 'Implémentation de solutions de traitement du langage naturel et d\'interaction vocale.',
            exp_audio_item_1: 'Web Speech API — STT français, mots d\'activation ("Paulo", "écoute"), assistant vocal embarqué',
            exp_audio_item_2: 'Deepgram STT + DeepL + ElevenLabs TTS — architecture traduction audio temps réel explorée',
            exp_audio_item_3: 'Lingua MMPB AI — STT, traduction, PDF, dictée vocale',
            exp_audio_error: 'Latence ctypes sur gros modèle (résolu avec mise en cache du modèle chargé) — optimisation des performances.',

            exp_ml_title: 'Machine Learning & XGBoost',
            exp_ml_summary: 'Compréhension approfondie des algorithmes de Machine Learning et de leurs applications.',
            exp_ml_item_1: 'XGBoost — étude : fonction objectif, approximation Taylor, régularisation L1/L2',
            exp_ml_item_2: 'Marielle AI — apprentissage langue Bassa 🇨🇲, détection d\'intention',
            exp_ml_item_3: 'Optimisation des modèles pour la performance et la précision',
            exp_ml_error: 'ROI inconsistant selon l\'éclairage (80% en plein jour, 20% en faible lumière) — gestion des conditions environnementales.',

            exp_ia_embarquee_title: 'IA Embarquée',
            exp_ia_embarquee_summary: 'Déploiement d\'algorithmes d\'IA directement sur des systèmes embarqués.',
            exp_ia_embarquee_item_1: 'Intégration de MLBPH custom dans Smart Home AI en production',
            exp_ia_embarquee_item_2: 'Optimisation des algorithmes pour les ressources limitées des microcontrôleurs',
            exp_ia_embarquee_item_3: 'Développement de solutions autonomes et réactives',
            exp_ia_embarquee_error: 'Problèmes de performance sur ESP32 avec des modèles complexes — optimisation du code et des ressources.',
        },
        en: {
            home: 'Home',
            domains: 'Domains',
            view_live: 'View live',
            view_demo: 'View demo',
            view_report: 'View report',
            errors_lessons: 'Real errors & lessons',

            hero_title: 'AI & Computer Vision',
            hero_subtitle: 'Custom algorithms, facial recognition, audio processing, embedded AI and NLP.',
            hero_stats_projects: 'projects',
            hero_stats_deployed: 'deployed',
            projects_tag: 'KEY PROJECTS',
            projects_title: 'My AI & Vision Achievements',
            projects_subtitle: 'From scar biometrics to voice assistants, intelligent and innovative solutions.',
            experiences_tag: 'EXPERIENCES',
            experiences_title: 'Learnings and Technical Challenges',
            experiences_subtitle: 'What I learned developing AI and vision systems.',
            cta_title: 'An AI project? Let\'s discuss.',
            cta_subtitle: 'I am available for collaborations on AI, computer vision or audio processing.',
            cta_contact: 'Contact me',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'View my skills',

            // Experiences
            exp_mlbph_title: 'Custom MLBPH & Biometrics',
            exp_mlbph_summary: 'Development of innovative and high-performance facial recognition algorithms.',
            exp_mlbph_item_1: 'Custom MLBPH (C++) — LBPH extension with scars as biometric feature, compiled libmlbph.so',
            exp_mlbph_item_2: 'Python → C++ ctypes bridge — calling native .so library from Python without wrapper',
            exp_mlbph_item_3: 'LBPH facial recognition — recognition thresholds, lighting variability, ROI extraction',
            exp_mlbph_error: 'MLBPH threshold too low (massive false positives) — optimization of recognition parameters.',

            exp_audio_title: 'Audio Processing & Voice Assistants',
            exp_audio_summary: 'Implementation of natural language processing and voice interaction solutions.',
            exp_audio_item_1: 'Web Speech API — French STT, activation words ("Paulo", "listen"), embedded voice assistant',
            exp_audio_item_2: 'Deepgram STT + DeepL + ElevenLabs TTS — real-time audio translation architecture explored',
            exp_audio_item_3: 'Lingua MMPB AI — STT, translation, PDF, voice dictation',
            exp_audio_error: 'Ctypes latency on large model (resolved with loaded model caching) — performance optimization.',

            exp_ml_title: 'Machine Learning & XGBoost',
            exp_ml_summary: 'Deep understanding of Machine Learning algorithms and their applications.',
            exp_ml_item_1: 'XGBoost — study: objective function, Taylor approximation, L1/L2 regularization',
            exp_ml_item_2: 'Marielle AI — Bassa language learning 🇨🇲, intent detection',
            exp_ml_item_3: 'Optimization of models for performance and accuracy',
            exp_ml_error: 'Inconsistent ROI by lighting (80% in daylight, 20% in low light) — management of environmental conditions.',

            exp_ia_embarquee_title: 'Embedded AI',
            exp_ia_embarquee_summary: 'Deployment of AI algorithms directly on embedded systems.',
            exp_ia_embarquee_item_1: 'Integration of custom MLBPH into Smart Home AI in production',
            exp_ia_embarquee_item_2: 'Optimization of algorithms for limited microcontroller resources',
            exp_ia_embarquee_item_3: 'Development of autonomous and reactive solutions',
            exp_ia_embarquee_error: 'Performance issues on ESP32 with complex models — code and resource optimization.',
        },
        ru: {
            home: 'Главная',
            domains: 'Домены',
            view_live: 'Смотреть онлайн',
            view_demo: 'Смотреть демо',
            view_report: 'Смотреть отчёт',
            errors_lessons: 'Реальные ошибки и уроки',

            hero_title: 'ИИ и Компьютерное Зрение',
            hero_subtitle: 'Пользовательские алгоритмы, распознавание лиц, обработка аудио, встроенный ИИ и NLP.',
            hero_stats_projects: 'проектов',
            hero_stats_deployed: 'развёрнуто',
            projects_tag: 'КЛЮЧЕВЫЕ ПРОЕКТЫ',
            projects_title: 'Мои достижения в ИИ и Зрении',
            projects_subtitle: 'От биометрии по шрамам до голосовых помощников, интеллектуальные и инновационные решения.',
            experiences_tag: 'ОПЫТ',
            experiences_title: 'Обучение и технические вызовы',
            experiences_subtitle: 'Что я узнал, разрабатывая системы ИИ и зрения.',
            cta_title: 'Проект ИИ? Обсудим.',
            cta_subtitle: 'Я доступен для сотрудничества по ИИ, компьютерному зрению или обработке аудио.',
            cta_contact: 'Связаться со мной',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Посмотреть мои навыки',

            // Experiences
            exp_mlbph_title: 'Пользовательский MLBPH и Биометрия',
            exp_mlbph_summary: 'Разработка инновационных и высокопроизводительных алгоритмов распознавания лиц.',
            exp_mlbph_item_1: 'Пользовательский MLBPH (C++) — расширение LBPH с шрамами как биометрической особенностью, скомпилированный libmlbph.so',
            exp_mlbph_item_2: 'Мост Python → C++ ctypes — вызов нативной библиотеки .so из Python без обёртки',
            exp_mlbph_item_3: 'Распознавание лиц LBPH — пороги распознавания, изменчивость освещения, извлечение ROI',
            exp_mlbph_error: 'Порог MLBPH слишком низкий (массовые ложные срабатывания) — оптимизация параметров распознавания.',

            exp_audio_title: 'Обработка Аудио и Голосовые Помощники',
            exp_audio_summary: 'Внедрение решений для обработки естественного языка и голосового взаимодействия.',
            exp_audio_item_1: 'Web Speech API — французский STT, слова активации ("Paulo", "écoute"), встроенный голосовой помощник',
            exp_audio_item_2: 'Deepgram STT + DeepL + ElevenLabs TTS — исследована архитектура перевода аудио в реальном времени',
            exp_audio_item_3: 'Lingua MMPB AI — STT, перевод, PDF, голосовой набор',
            exp_audio_error: 'Задержка ctypes на большой модели (решено кэшированием загруженной модели) — оптимизация производительности.',

            exp_ml_title: 'Машинное Обучение и XGBoost',
            exp_ml_summary: 'Глубокое понимание алгоритмов машинного обучения и их применений.',
            exp_ml_item_1: 'XGBoost — исследование: целевая функция, аппроксимация Тейлора, регуляризация L1/L2',
            exp_ml_item_2: 'Marielle AI — изучение языка Басса 🇨🇲, определение намерения',
            exp_ml_item_3: 'Оптимизация моделей для производительности и точности',
            exp_ml_error: 'Непостоянный ROI в зависимости от освещения (80% при дневном свете, 20% при слабом освещении) — управление условиями окружающей среды.',

            exp_ia_embarquee_title: 'Встроенный ИИ',
            exp_ia_embarquee_summary: 'Развёртывание алгоритмов ИИ непосредственно на встраиваемых системах.',
            exp_ia_embarquee_item_1: 'Интеграция пользовательского MLBPH в Smart Home AI в продакшне',
            exp_ia_embarquee_item_2: 'Оптимизация алгоритмов для ограниченных ресурсов микроконтроллеров',
            exp_ia_embarquee_item_3: 'Разработка автономных и реактивных решений',
            exp_ia_embarquee_error: 'Проблемы с производительностью на ESP32 со сложными моделями — оптимизация кода и ресурсов.',
        },
        de: {
            home: 'Startseite',
            domains: 'Domänen',
            view_live: 'Live ansehen',
            view_demo: 'Demo ansehen',
            view_report: 'Bericht ansehen',
            errors_lessons: 'Echte Fehler & Lektionen',

            hero_title: 'KI & Computer Vision',
            hero_subtitle: 'Benutzerdefinierte Algorithmen, Gesichtserkennung, Audioverarbeitung, eingebettete KI und NLP.',
            hero_stats_projects: 'Projekte',
            hero_stats_deployed: 'bereitgestellt',
            projects_tag: 'SCHLÜSSELPROJEKTE',
            projects_title: 'Meine KI- & Vision-Projekte',
            projects_subtitle: 'Von der Narbenbiometrie bis zu Sprachassistenten, intelligente und innovative Lösungen.',
            experiences_tag: 'ERFAHRUNGEN',
            experiences_title: 'Lernprozesse und technische Herausforderungen',
            experiences_subtitle: 'Was ich beim Entwickeln von KI- und Vision-Systemen gelernt habe.',
            cta_title: 'Ein KI-Projekt? Lassen Sie uns sprechen.',
            cta_subtitle: 'Ich stehe für Kooperationen in den Bereichen KI, Computer Vision oder Audioverarbeitung zur Verfügung.',
            cta_contact: 'Kontaktieren Sie mich',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Meine Fähigkeiten ansehen',

            // Experiences
            exp_mlbph_title: 'Benutzerdefiniertes MLBPH & Biometrie',
            exp_mlbph_summary: 'Entwicklung innovativer und leistungsstarker Gesichtserkennungsalgorithmen.',
            exp_mlbph_item_1: 'Benutzerdefiniertes MLBPH (C++) — LBPH-Erweiterung mit Narben als biometrisches Merkmal, kompiliert libmlbph.so',
            exp_mlbph_item_2: 'Python → C++ ctypes Bridge — Aufruf nativer .so-Bibliothek aus Python ohne Wrapper',
            exp_mlbph_item_3: 'LBPH-Gesichtserkennung — Erkennungsschwellen, Beleuchtungsvariabilität, ROI-Extraktion',
            exp_mlbph_error: 'MLBPH-Schwellenwert zu niedrig (massive Fehlalarme) — Optimierung der Erkennungsparameter.',

            exp_audio_title: 'Audioverarbeitung & Sprachassistenten',
            exp_audio_summary: 'Implementierung von Lösungen zur Verarbeitung natürlicher Sprache und Sprachinteraktion.',
            exp_audio_item_1: 'Web Speech API — Französisch STT, Aktivierungswörter ("Paulo", "écoute"), eingebetteter Sprachassistent',
            exp_audio_item_2: 'Deepgram STT + DeepL + ElevenLabs TTS — Architektur für Echtzeit-Audioübersetzung erforscht',
            exp_mlbph_item_3: 'Lingua MMPB AI — STT, Übersetzung, PDF, Spracheingabe',
            exp_audio_error: 'Ctypes-Latenz bei großem Modell (gelöst durch Caching des geladenen Modells) — Leistungsoptimierung.',

            exp_ml_title: 'Maschinelles Lernen & XGBoost',
            exp_ml_summary: 'Tiefes Verständnis von Machine-Learning-Algorithmen und deren Anwendungen.',
            exp_ml_item_1: 'XGBoost — Studie: Zielfunktion, Taylor-Approximation, L1/L2-Regularisierung',
            exp_ml_item_2: 'Marielle AI — Bassa-Sprachlernen 🇨🇲, Absichtserkennung',
            exp_ml_item_3: 'Optimierung von Modellen für Leistung und Genauigkeit',
            exp_ml_error: 'Inkonsistenter ROI je nach Beleuchtung (80% bei Tageslicht, 20% bei schwachem Licht) — Verwaltung der Umgebungsbedingungen.',

            exp_ia_embarquee_title: 'Eingebettete KI',
            exp_ia_embarquee_summary: 'Bereitstellung von KI-Algorithmen direkt auf eingebetteten Systemen.',
            exp_ia_embarquee_item_1: 'Integration von benutzerdefiniertem MLBPH in Smart Home AI in Produktion',
            exp_ia_embarquee_item_2: 'Optimierung von Algorithmen für begrenzte Mikrocontroller-Ressourcen',
            exp_ia_embarquee_item_3: 'Entwicklung autonomer und reaktiver Lösungen',
            exp_ia_embarquee_error: 'Leistungsprobleme auf ESP32 mit komplexen Modellen — Code- und Ressourcenoptimierung.',
        }
    };

    const getLang = () => window.translator?.getCurrentLanguage() || 'fr';
    const t = (key) => i18n[getLang()][key] || i18n.fr[key] || key;

    /* ----------------------------------------------------------
       DONNÉES SPÉCIFIQUES AU DOMAINE IA
    ---------------------------------------------------------- */
    const domainInfo = window.DOMAINS.find(d => d.id === 'ia');
    const iaProjects = window.PROJECTS.filter(p => p.domain === 'ia');

    const IA_EXPERIENCES = [
        {
            id: 'mlbph',
            icon: '👁️',
            color: '#8B5CF6',
            title: 'exp_mlbph_title',
            summary: 'exp_mlbph_summary',
            experiences: [
                'exp_mlbph_item_1',
                'exp_mlbph_item_2',
                'exp_mlbph_item_3',
            ],
            tools: ['MLBPH', 'LBPH', 'C++', 'Python', 'ctypes'],
            errors: 'exp_mlbph_error',
        },
        {
            id: 'audio',
            icon: '🗣️',
            color: '#FF6B35',
            title: 'exp_audio_title',
            summary: 'exp_audio_summary',
            experiences: [
                'exp_audio_item_1',
                'exp_audio_item_2',
                'exp_audio_item_3',
            ],
            tools: ['Web Speech API', 'Deepgram', 'DeepL', 'ElevenLabs', 'NLP'],
            errors: 'exp_audio_error',
        },
        {
            id: 'ml',
            icon: '📊',
            color: '#EC4899',
            title: 'exp_ml_title',
            summary: 'exp_ml_summary',
            experiences: [
                'exp_ml_item_1',
                'exp_ml_item_2',
                'exp_ml_item_3',
            ],
            tools: ['XGBoost', 'Machine Learning', 'NLP'],
            errors: 'exp_ml_error',
        },
        {
            id: 'ia-embarquee',
            icon: '🔌',
            color: '#10B981',
            title: 'exp_ia_embarquee_title',
            summary: 'exp_ia_embarquee_summary',
            experiences: [
                'exp_ia_embarquee_item_1',
                'exp_ia_embarquee_item_2',
                'exp_ia_embarquee_item_3',
            ],
            tools: ['ESP32', 'C++', 'MLBPH', 'IoT'],
            errors: 'exp_ia_embarquee_error',
        },
    ];

    /* ----------------------------------------------------------
       FONCTIONS DE RENDU HTML
    ---------------------------------------------------------- */

    function makeHeroSection() {
        const projectsCount = iaProjects.length;
        const deployedCount = iaProjects.filter(p => p.status === 'deployed').length;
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
                        ${IA_EXPERIENCES.map((exp, i) => `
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
                        ${iaProjects.map((p, i) => makeProjectBlock(p, i)).join('')}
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