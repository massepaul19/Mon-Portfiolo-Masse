/* ============================================================
   js/pages/domains/iot.js
   Enrichissements spécifiques au domaine IoT & Embarqué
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

            hero_title: 'IoT & Embarqué',
            hero_subtitle: 'Systèmes distribués, ESP32, FreeRTOS, MQTT, IA embarquée, du capteur au cloud.',
            hero_stats_projects: 'projets',
            hero_stats_deployed: 'déployés',
            projects_tag: 'PROJETS CLÉS',
            projects_title: 'Mes réalisations en IoT & Embarqué',
            projects_subtitle: 'De la conception hardware au déploiement cloud, des solutions intelligentes et connectées.',
            experiences_tag: 'EXPÉRIENCES',
            experiences_title: 'Apprentissages et défis techniques',
            experiences_subtitle: 'Ce que j\'ai appris en construisant des systèmes embarqués.',
            cta_title: 'Un projet IoT ? Discutons-en.',
            cta_subtitle: 'Je suis disponible pour des collaborations sur des architectures IoT, firmware ou IA embarquée.',
            cta_contact: 'Me contacter',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Voir mes compétences',

            // Experiences
            exp_esp32_title: 'ESP32 & Microcontrôleurs',
            exp_esp32_summary: 'Maîtrise de l\'écosystème Espressif pour des solutions IoT robustes et performantes.',
            exp_esp32_item_1: 'ESP32-CAM — firmware C++, caméra OV2640 (DOA diagnostiqué via scan I2C)',
            exp_esp32_item_2: 'Serveur web embarqué 4 pages en C++ (web_server_local.cpp)',
            exp_esp32_item_3: 'Arduino UNO — capteurs, actionneurs, communication série avec ESP32',
            exp_esp32_error: 'OV2640 DOA (caméra morte à la livraison, diagnostiquée via scan I2C) — résolu par un diagnostic méthodique et remplacement.',

            exp_freertos_title: 'FreeRTOS & Temps Réel',
            exp_freertos_summary: 'Développement de firmwares concurrents et optimisés pour les contraintes des systèmes embarqués.',
            exp_freertos_item_1: 'Tâches concurrentes, scheduling préemptif, gestion mémoire heap, mutexes',
            exp_freertos_item_2: 'Optimisation de la consommation énergétique et des performances CPU',
            exp_freertos_item_3: 'Débogage avancé avec PlatformIO et JTAG/Serial',
            exp_freertos_error: 'Guru Meditation Error sur ESP32 (stack overflow dans une tâche FreeRTOS) — résolu par l\'optimisation de la taille des piles et la gestion des ressources.',

            exp_mqtt_title: 'MQTT & Communication IoT',
            exp_mqtt_summary: 'Mise en place de pipelines de données fiables et scalables du capteur au cloud.',
            exp_mqtt_item_1: 'MQTT sur ESP32 — publish/subscribe vers Mosquitto VPS, reconnexion automatique',
            exp_mqtt_item_2: 'Architecture multi-maison avec MQTT auto-discovery',
            exp_mqtt_item_3: 'Configuration WiFi via BLE sans mode AP, service GATT custom',
            exp_mqtt_error: 'Brownout reset (alimentation insuffisante pour WiFi + caméra) — résolu par l\'utilisation d\'une alimentation stable et suffisante.',

            exp_mlbph_title: 'IA Embarquée & Vision',
            exp_mlbph_summary: 'Intégration d\'algorithmes d\'intelligence artificielle directement sur le hardware pour des applications autonomes.',
            exp_mlbph_item_1: 'MLBPH custom compilé en libmlbph.so (C++) — bridgé Python via ctypes pour Smart Home AI',
            exp_mlbph_item_2: 'LBPH facial recognition — seuils de reconnaissance, variabilité éclairage, ROI extraction',
            exp_mlbph_item_3: 'Assistant vocal Paulo — Web Speech API, mots-clés français',
            exp_mlbph_error: 'WDT timeout (boucle bloquante dans task FreeRTOS) — résolu par l\'optimisation du code et l\'utilisation de vTaskDelay.',
        },
        en: {
            home: 'Home',
            domains: 'Domains',
            view_live: 'View live',
            view_demo: 'View demo',
            view_report: 'View report',
            errors_lessons: 'Real errors & lessons',

            hero_title: 'IoT & Embedded',
            hero_subtitle: 'Distributed systems, ESP32, FreeRTOS, MQTT, embedded AI, from sensor to cloud.',
            hero_stats_projects: 'projects',
            hero_stats_deployed: 'deployed',
            projects_tag: 'KEY PROJECTS',
            projects_title: 'My IoT & Embedded Achievements',
            projects_subtitle: 'From hardware design to cloud deployment, smart and connected solutions.',
            experiences_tag: 'EXPERIENCES',
            experiences_title: 'Learnings and Technical Challenges',
            experiences_subtitle: 'What I learned building embedded systems.',
            cta_title: 'An IoT project? Let\'s discuss.',
            cta_subtitle: 'I am available for collaborations on IoT architectures, firmware or embedded AI.',
            cta_contact: 'Contact me',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'View my skills',

            // Experiences
            exp_esp32_title: 'ESP32 & Microcontrollers',
            exp_esp32_summary: 'Mastery of the Espressif ecosystem for robust and high-performance IoT solutions.',
            exp_esp32_item_1: 'ESP32-CAM — C++ firmware, OV2640 camera (DOA diagnosed via I2C scan)',
            exp_esp32_item_2: '4-page embedded web server in C++ (web_server_local.cpp)',
            exp_esp32_item_3: 'Arduino UNO — sensors, actuators, serial communication with ESP32',
            exp_esp32_error: 'OV2640 DOA (camera dead on arrival, diagnosed via I2C scan) — resolved by methodical diagnosis and replacement.',

            exp_freertos_title: 'FreeRTOS & Real-Time',
            exp_freertos_summary: 'Development of concurrent and optimized firmwares for embedded system constraints.',
            exp_freertos_item_1: 'Concurrent tasks, preemptive scheduling, heap memory management, mutexes',
            exp_freertos_item_2: 'Optimization of energy consumption and CPU performance',
            exp_freertos_item_3: 'Advanced debugging with PlatformIO and JTAG/Serial',
            exp_freertos_error: 'Guru Meditation Error on ESP32 (stack overflow in a FreeRTOS task) — resolved by optimizing stack sizes and resource management.',

            exp_mqtt_title: 'MQTT & IoT Communication',
            exp_mqtt_summary: 'Implementation of reliable and scalable data pipelines from sensor to cloud.',
            exp_mqtt_item_1: 'MQTT on ESP32 — publish/subscribe to Mosquitto VPS, automatic reconnection',
            exp_mqtt_item_2: 'Multi-house architecture with MQTT auto-discovery',
            exp_mqtt_item_3: 'WiFi configuration via BLE without AP mode, custom GATT service',
            exp_mqtt_error: 'Brownout reset (insufficient power for WiFi + camera) — resolved by using a stable and sufficient power supply.',

            exp_mlbph_title: 'Embedded AI & Vision',
            exp_mlbph_summary: 'Integration of artificial intelligence algorithms directly on hardware for autonomous applications.',
            exp_mlbph_item_1: 'Custom MLBPH compiled as libmlbph.so (C++) — bridged Python via ctypes for Smart Home AI',
            exp_mlbph_item_2: 'LBPH facial recognition — recognition thresholds, lighting variability, ROI extraction',
            exp_mlbph_item_3: 'Paulo voice assistant — Web Speech API, French keywords',
            exp_mlbph_error: 'WDT timeout (blocking loop in FreeRTOS task) — resolved by code optimization and use of vTaskDelay.',
        },
        ru: {
            home: 'Главная',
            domains: 'Домены',
            view_live: 'Смотреть онлайн',
            view_demo: 'Смотреть демо',
            view_report: 'Смотреть отчёт',
            errors_lessons: 'Реальные ошибки и уроки',

            hero_title: 'IoT и Встраиваемые Системы',
            hero_subtitle: 'Распределённые системы, ESP32, FreeRTOS, MQTT, встроенный ИИ, от датчика до облака.',
            hero_stats_projects: 'проектов',
            hero_stats_deployed: 'развёрнуто',
            projects_tag: 'КЛЮЧЕВЫЕ ПРОЕКТЫ',
            projects_title: 'Мои достижения в IoT и Встраиваемых Системах',
            projects_subtitle: 'От аппаратного проектирования до облачного развёртывания, умные и подключенные решения.',
            experiences_tag: 'ОПЫТ',
            experiences_title: 'Обучение и технические вызовы',
            experiences_subtitle: 'Что я узнал, создавая встраиваемые системы.',
            cta_title: 'Проект IoT? Обсудим.',
            cta_subtitle: 'Я доступен для сотрудничества по архитектурам IoT, прошивкам или встроенному ИИ.',
            cta_contact: 'Связаться со мной',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Посмотреть мои навыки',

            // Experiences
            exp_esp32_title: 'ESP32 и Микроконтроллеры',
            exp_esp32_summary: 'Освоение экосистемы Espressif для надёжных и высокопроизводительных IoT-решений.',
            exp_esp32_item_1: 'ESP32-CAM — прошивка C++, камера OV2640 (DOA диагностирован через I2C-сканирование)',
            exp_esp32_item_2: 'Встроенный веб-сервер на 4 страницы на C++ (web_server_local.cpp)',
            exp_esp32_item_3: 'Arduino UNO — датчики, исполнительные механизмы, последовательная связь с ESP32',
            exp_esp32_error: 'OV2640 DOA (камера неисправна при доставке, диагностирована через I2C-сканирование) — решено методичной диагностикой и заменой.',

            exp_freertos_title: 'FreeRTOS и Реальное Время',
            exp_freertos_summary: 'Разработка параллельных и оптимизированных прошивок для ограничений встраиваемых систем.',
            exp_freertos_item_1: 'Параллельные задачи, вытесняющее планирование, управление памятью кучи, мьютексы',
            exp_freertos_item_2: 'Оптимизация энергопотребления и производительности ЦП',
            exp_freertos_item_3: 'Расширенная отладка с PlatformIO и JTAG/Serial',
            exp_freertos_error: 'Ошибка Guru Meditation на ESP32 (переполнение стека в задаче FreeRTOS) — решено оптимизацией размеров стека и управлением ресурсами.',

            exp_mqtt_title: 'MQTT и IoT-коммуникация',
            exp_mqtt_summary: 'Внедрение надёжных и масштабируемых конвейеров данных от датчика до облака.',
            exp_mqtt_item_1: 'MQTT на ESP32 — публикация/подписка на Mosquitto VPS, автоматическое переподключение',
            exp_mqtt_item_2: 'Многодомовая архитектура с автоматическим обнаружением MQTT',
            exp_mqtt_item_3: 'Настройка WiFi через BLE без режима AP, пользовательский сервис GATT',
            exp_mqtt_error: 'Сброс из-за пониженного напряжения (недостаточное питание для WiFi + камеры) — решено использованием стабильного и достаточного источника питания.',

            exp_mlbph_title: 'Встроенный ИИ и Зрение',
            exp_mlbph_summary: 'Интеграция алгоритмов искусственного интеллекта непосредственно в аппаратное обеспечение для автономных приложений.',
            exp_mlbph_item_1: 'Пользовательский MLBPH, скомпилированный в libmlbph.so (C++) — связанный с Python через ctypes для Smart Home AI',
            exp_mlbph_item_2: 'Распознавание лиц LBPH — пороги распознавания, изменчивость освещения, извлечение ROI',
            exp_mlbph_item_3: 'Голосовой помощник Paulo — Web Speech API, французские ключевые слова',
            exp_mlbph_error: 'Тайм-аут WDT (блокирующий цикл в задаче FreeRTOS) — решено оптимизацией кода и использованием vTaskDelay.',
        },
        de: {
            home: 'Startseite',
            domains: 'Domänen',
            view_live: 'Live ansehen',
            view_demo: 'Demo ansehen',
            view_report: 'Bericht ansehen',
            errors_lessons: 'Echte Fehler & Lektionen',

            hero_title: 'IoT & Eingebettete Systeme',
            hero_subtitle: 'Verteilte Systeme, ESP32, FreeRTOS, MQTT, eingebettete KI, vom Sensor zur Cloud.',
            hero_stats_projects: 'Projekte',
            hero_stats_deployed: 'bereitgestellt',
            projects_tag: 'SCHLÜSSELPROJEKTE',
            projects_title: 'Meine IoT- & Eingebettete Systeme-Projekte',
            projects_subtitle: 'Vom Hardware-Design bis zur Cloud-Bereitstellung, intelligente und vernetzte Lösungen.',
            experiences_tag: 'ERFAHRUNGEN',
            experiences_title: 'Lernprozesse und technische Herausforderungen',
            experiences_subtitle: 'Was ich beim Aufbau eingebetteter Systeme gelernt habe.',
            cta_title: 'Ein IoT-Projekt? Lassen Sie uns sprechen.',
            cta_subtitle: 'Ich stehe für Kooperationen an IoT-Architekturen, Firmware oder eingebetteter KI zur Verfügung.',
            cta_contact: 'Kontaktieren Sie mich',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Meine Fähigkeiten ansehen',

            // Experiences
            exp_esp32_title: 'ESP32 & Mikrocontroller',
            exp_esp32_summary: 'Beherrschung des Espressif-Ökosystems für robuste und leistungsstarke IoT-Lösungen.',
            exp_esp32_item_1: 'ESP32-CAM — C++-Firmware, OV2640-Kamera (DOA über I2C-Scan diagnostiziert)',
            exp_esp32_item_2: '4-seitiger eingebetteter Webserver in C++ (web_server_local.cpp)',
            exp_esp32_item_3: 'Arduino UNO — Sensoren, Aktoren, serielle Kommunikation mit ESP32',
            exp_esp32_error: 'OV2640 DOA (Kamera bei Lieferung defekt, über I2C-Scan diagnostiziert) — gelöst durch methodische Diagnose und Austausch.',

            exp_freertos_title: 'FreeRTOS & Echtzeit',
            exp_freertos_summary: 'Entwicklung von nebenläufigen und optimierten Firmwares für die Einschränkungen eingebetteter Systeme.',
            exp_freertos_item_1: 'Nebenläufige Aufgaben, präemptives Scheduling, Heap-Speicherverwaltung, Mutexe',
            exp_freertos_item_2: 'Optimierung des Energieverbrauchs und der CPU-Leistung',
            exp_freertos_item_3: 'Erweitertes Debugging mit PlatformIO und JTAG/Serial',
            exp_freertos_error: 'Guru Meditation Error auf ESP32 (Stack-Überlauf in einer FreeRTOS-Aufgabe) — gelöst durch Optimierung der Stack-Größen und Ressourcenverwaltung.',

            exp_mqtt_title: 'MQTT & IoT-Kommunikation',
            exp_mqtt_summary: 'Implementierung zuverlässiger und skalierbarer Datenpipelines vom Sensor zur Cloud.',
            exp_mqtt_item_1: 'MQTT auf ESP32 — Publish/Subscribe zu Mosquitto VPS, automatische Wiederverbindung',
            exp_mqtt_item_2: 'Multi-Haus-Architektur mit MQTT-Auto-Discovery',
            exp_mqtt_item_3: 'WiFi-Konfiguration über BLE ohne AP-Modus, benutzerdefinierter GATT-Dienst',
            exp_mqtt_error: 'Brownout-Reset (unzureichende Stromversorgung für WiFi + Kamera) — gelöst durch Verwendung einer stabilen und ausreichenden Stromversorgung.',

            exp_mlbph_title: 'Eingebettete KI & Vision',
            exp_mlbph_summary: 'Integration von Algorithmen der künstlichen Intelligenz direkt auf der Hardware für autonome Anwendungen.',
            exp_mlbph_item_1: 'Benutzerdefiniertes MLBPH, kompiliert als libmlbph.so (C++) — über ctypes mit Python für Smart Home AI verbunden',
            exp_mlbph_item_2: 'LBPH-Gesichtserkennung — Erkennungsschwellen, Beleuchtungsvariabilität, ROI-Extraktion',
            exp_mlbph_item_3: 'Sprachassistent Paulo — Web Speech API, französische Schlüsselwörter',
            exp_mlbph_error: 'WDT-Timeout (blockierende Schleife in FreeRTOS-Aufgabe) — gelöst durch Code-Optimierung und Verwendung von vTaskDelay.',
        }
    };

    const getLang = () => window.translator?.getCurrentLanguage() || 'fr';
    const t = (key) => i18n[getLang()][key] || i18n.fr[key] || key;

    /* ----------------------------------------------------------
       DONNÉES SPÉCIFIQUES AU DOMAINE IOT
    ---------------------------------------------------------- */
    const domainInfo = window.DOMAINS.find(d => d.id === 'iot');
    const iotProjects = window.PROJECTS.filter(p => p.domain === 'iot');

    const IOT_EXPERIENCES = [
        {
            id: 'esp32',
            icon: '⚡',
            color: '#10B981',
            title: 'exp_esp32_title',
            summary: 'exp_esp32_summary',
            experiences: [
                'exp_esp32_item_1',
                'exp_esp32_item_2',
                'exp_esp32_item_3',
            ],
            tools: ['ESP32-CAM', 'Arduino UNO', 'C++', 'I2C', 'PlatformIO'],
            errors: 'exp_esp32_error',
        },
        {
            id: 'freertos',
            icon: '🔄',
            color: '#7B61FF',
            title: 'exp_freertos_title',
            summary: 'exp_freertos_summary',
            experiences: [
                'exp_freertos_item_1',
                'exp_freertos_item_2',
                'exp_freertos_item_3',
            ],
            tools: ['FreeRTOS', 'C++', 'PlatformIO', 'Espressif IDF'],
            errors: 'exp_freertos_error',
        },
        {
            id: 'mqtt',
            icon: '📡',
            color: '#FF6B35',
            title: 'exp_mqtt_title',
            summary: 'exp_mqtt_summary',
            experiences: [
                'exp_mqtt_item_1',
                'exp_mqtt_item_2',
                'exp_mqtt_item_3',
            ],
            tools: ['MQTT', 'Mosquitto', 'BLE', 'Node.js'],
            errors: 'exp_mqtt_error',
        },
        {
            id: 'mlbph',
            icon: '🧠',
            color: '#8B5CF6',
            title: 'exp_mlbph_title',
            summary: 'exp_mlbph_summary',
            experiences: [
                'exp_mlbph_item_1',
                'exp_mlbph_item_2',
                'exp_mlbph_item_3',
            ],
            tools: ['MLBPH', 'LBPH', 'C++', 'Python', 'ctypes', 'Web Speech API'],
            errors: 'exp_mlbph_error',
        },
    ];

    /* ----------------------------------------------------------
       FONCTIONS DE RENDU HTML
    ---------------------------------------------------------- */

    function makeHeroSection() {
        const projectsCount = iotProjects.length;
        const deployedCount = iotProjects.filter(p => p.status === 'deployed').length;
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
                        ${IOT_EXPERIENCES.map((exp, i) => `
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
                        ${iotProjects.map((p, i) => makeProjectBlock(p, i)).join('')}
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