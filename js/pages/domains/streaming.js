/* ============================================================
   js/pages/domains/streaming.js
   Enrichissements spécifiques au domaine STREAMING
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

            hero_title: 'Streaming & WebRTC',
            hero_subtitle: 'Diffusion temps réel, appels vidéo, SFU Mediasoup, sans dépendances externes.',
            hero_stats_projects: 'projets',
            hero_stats_deployed: 'déployés',
            projects_tag: 'PROJETS CLÉS',
            projects_title: 'Mes réalisations en Streaming & WebRTC',
            projects_subtitle: 'Des plateformes de diffusion aux appels P2P, l\'innovation en temps réel.',
            experiences_tag: 'EXPÉRIENCES',
            experiences_title: 'Apprentissages et défis techniques',
            experiences_subtitle: 'Ce que j\'ai appris en construisant des systèmes temps réel.',
            cta_title: 'Un projet temps réel ? Discutons-en.',
            cta_subtitle: 'Je suis disponible pour des collaborations sur des architectures de streaming ou WebRTC.',
            cta_contact: 'Me contacter',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Voir mes compétences',

            // Experiences
            exp_mediasoup_title: 'Mediasoup SFU',
            exp_mediasoup_summary: 'Maîtrise des composants de Mediasoup pour des architectures SFU complexes.',
            exp_mediasoup_item_1: 'Worker, Router, Transport (WebRTC/Plain), Producer, Consumer, PipeTransport',
            exp_mediasoup_item_2: 'Architecture SFU cascadée fédérée via pipeToRouter() — 250+ utilisateurs simultanés',
            exp_mediasoup_item_3: 'Gestion des ressources et optimisation des flux',
            exp_mediasoup_error: 'Mémoire Worker Mediasoup qui monte (producers non consommés) — résolu par une gestion rigoureuse du cycle de vie des Producers/Consumers.',

            exp_webrtc_title: 'WebRTC Core',
            exp_webrtc_summary: 'Compréhension approfondie des mécanismes sous-jacents de WebRTC.',
            exp_webrtc_item_1: 'Signaling custom, ICE candidates, STUN/TURN, SDP offer/answer, DataChannel',
            exp_webrtc_item_2: 'Implémentation de la négociation de session et de la connectivité P2P',
            exp_webrtc_item_3: 'Diagnostic et résolution des problèmes de connectivité (NAT, firewall)',
            exp_webrtc_error: 'ICE connection failed (STUN non accessible en réseau local) — résolu par l\'utilisation de serveurs STUN/TURN publics et privés.',

            exp_streaming_arch_title: 'Architectures Streaming Navigateur',
            exp_streaming_arch_summary: 'Conception et implémentation de pipelines de streaming sans plugin.',
            exp_streaming_arch_item_1: 'MediaRecorder API → Socket.IO chunks → serveur → MediaSource API',
            exp_streaming_arch_item_2: 'Optimisation pour la faible latence et la qualité vidéo/audio',
            exp_streaming_arch_item_3: 'Gestion des flux multiples et de la synchronisation',
            exp_streaming_arch_error: 'Fix late-join buffering (viewers arrivant après le début du stream) — résolu par un mécanisme de re-synchronisation côté client.',

            exp_fixes_title: 'Gestion des Politiques Navigateur',
            exp_fixes_summary: 'Adaptation aux contraintes des navigateurs modernes pour une expérience utilisateur fluide.',
            exp_fixes_item_1: 'Fix autoplay policy navigateur — gestion de l\'erreur "The play() request was interrupted"',
            exp_fixes_item_2: 'Optimisation de la lecture automatique des médias',
            exp_fixes_item_3: 'Contournement des restrictions de sécurité et de confidentialité',
            exp_fixes_error: 'Déconnexion VoIP causée par un redirect de page inutile — résolu par une gestion plus fine des événements de navigation et de l\'état de la connexion WebRTC.',

            exp_socketio_title: 'Socket.IO & Temps Réel',
            exp_socketio_summary: 'Utilisation avancée de Socket.IO pour la signalisation et la communication bidirectionnelle.',
            exp_socketio_item_1: 'Namespaces /webtv et /call, rooms, events, reconnexion automatique',
            exp_socketio_item_2: 'Gestion des événements de présence et de l\'état des utilisateurs',
            exp_socketio_item_3: 'Scalabilité des serveurs Socket.IO pour supporter de nombreux clients',
            exp_socketio_error: 'Écho audio (absence de echo cancellation) — résolu par l\'intégration de traitements audio côté client et serveur.',
        },
        en: {
            home: 'Home',
            domains: 'Domains',
            view_live: 'View live',
            view_demo: 'View demo',
            view_report: 'View report',
            errors_lessons: 'Real errors & lessons',

            hero_title: 'Streaming & WebRTC',
            hero_subtitle: 'Real-time broadcasting, video calls, Mediasoup SFU, without external dependencies.',
            hero_stats_projects: 'projects',
            hero_stats_deployed: 'deployed',
            projects_tag: 'KEY PROJECTS',
            projects_title: 'My Streaming & WebRTC Achievements',
            projects_subtitle: 'From broadcasting platforms to P2P calls, real-time innovation.',
            experiences_tag: 'EXPERIENCES',
            experiences_title: 'Learnings and Technical Challenges',
            experiences_subtitle: 'What I learned building real-time systems.',
            cta_title: 'A real-time project? Let\'s discuss.',
            cta_subtitle: 'I am available for collaborations on streaming or WebRTC architectures.',
            cta_contact: 'Contact me',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'View my skills',

            // Experiences
            exp_mediasoup_title: 'Mediasoup SFU',
            exp_mediasoup_summary: 'Mastery of Mediasoup components for complex SFU architectures.',
            exp_mediasoup_item_1: 'Worker, Router, Transport (WebRTC/Plain), Producer, Consumer, PipeTransport',
            exp_mediasoup_item_2: 'Federated cascaded SFU architecture via pipeToRouter() — 250+ simultaneous users',
            exp_mediasoup_item_3: 'Resource management and stream optimization',
            exp_mediasoup_error: 'Mediasoup Worker memory rising (unconsumed producers) — resolved by rigorous Producer/Consumer lifecycle management.',

            exp_webrtc_title: 'WebRTC Core',
            exp_webrtc_summary: 'Deep understanding of WebRTC underlying mechanisms.',
            exp_webrtc_item_1: 'Custom signaling, ICE candidates, STUN/TURN, SDP offer/answer, DataChannel',
            exp_webrtc_item_2: 'Session negotiation and P2P connectivity implementation',
            exp_webrtc_item_3: 'Diagnosis and resolution of connectivity issues (NAT, firewall)',
            exp_webrtc_error: 'ICE connection failed (STUN not accessible on local network) — resolved by using public and private STUN/TURN servers.',

            exp_streaming_arch_title: 'Browser Streaming Architectures',
            exp_streaming_arch_summary: 'Design and implementation of plugin-free streaming pipelines.',
            exp_streaming_arch_item_1: 'MediaRecorder API → Socket.IO chunks → server → MediaSource API',
            exp_streaming_arch_item_2: 'Optimization for low latency and video/audio quality',
            exp_streaming_arch_item_3: 'Management of multiple streams and synchronization',
            exp_streaming_arch_error: 'Late-join buffering fix (viewers joining after stream start) — resolved by a client-side re-synchronization mechanism.',

            exp_fixes_title: 'Browser Policy Management',
            exp_fixes_summary: 'Adapting to modern browser constraints for a smooth user experience.',
            exp_fixes_item_1: 'Browser autoplay policy fix — handling "The play() request was interrupted" error',
            exp_fixes_item_2: 'Optimization of automatic media playback',
            exp_fixes_item_3: 'Bypassing security and privacy restrictions',
            exp_fixes_error: 'VoIP disconnection caused by unnecessary page redirect — resolved by finer management of navigation events and WebRTC connection state.',

            exp_socketio_title: 'Socket.IO & Real-Time',
            exp_socketio_summary: 'Advanced use of Socket.IO for signaling and bidirectional communication.',
            exp_socketio_item_1: 'Namespaces /webtv and /call, rooms, events, auto-reconnection',
            exp_socketio_item_2: 'Management of presence events and user status',
            exp_socketio_item_3: 'Scalability of Socket.IO servers to support many clients',
            exp_socketio_error: 'Audio echo (no echo cancellation) — resolved by integrating client and server-side audio processing.',
        },
        ru: {
            home: 'Главная',
            domains: 'Домены',
            view_live: 'Смотреть онлайн',
            view_demo: 'Смотреть демо',
            view_report: 'Смотреть отчёт',
            errors_lessons: 'Реальные ошибки и уроки',

            hero_title: 'Стриминг и WebRTC',
            hero_subtitle: 'Трансляции в реальном времени, видеозвонки, Mediasoup SFU, без внешних зависимостей.',
            hero_stats_projects: 'проектов',
            hero_stats_deployed: 'развёрнуто',
            projects_tag: 'КЛЮЧЕВЫЕ ПРОЕКТЫ',
            projects_title: 'Мои достижения в стриминге и WebRTC',
            projects_subtitle: 'От платформ вещания до P2P-звонков, инновации в реальном времени.',
            experiences_tag: 'ОПЫТ',
            experiences_title: 'Обучение и технические вызовы',
            experiences_subtitle: 'Что я узнал, создавая системы реального времени.',
            cta_title: 'Проект в реальном времени? Обсудим.',
            cta_subtitle: 'Я доступен для сотрудничества по архитектурам стриминга или WebRTC.',
            cta_contact: 'Связаться со мной',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Посмотреть мои навыки',

            // Experiences
            exp_mediasoup_title: 'Mediasoup SFU',
            exp_mediasoup_summary: 'Освоение компонентов Mediasoup для сложных SFU-архитектур.',
            exp_mediasoup_item_1: 'Worker, Router, Transport (WebRTC/Plain), Producer, Consumer, PipeTransport',
            exp_mediasoup_item_2: 'Федеративная каскадная SFU-архитектура через pipeToRouter() — 250+ одновременных пользователей',
            exp_mediasoup_item_3: 'Управление ресурсами и оптимизация потоков',
            exp_mediasoup_error: 'Растущая память Mediasoup Worker (непотребляемые продюсеры) — решено строгим управлением жизненным циклом Producer/Consumer.',

            exp_webrtc_title: 'WebRTC Core',
            exp_webrtc_summary: 'Глубокое понимание базовых механизмов WebRTC.',
            exp_webrtc_item_1: 'Пользовательская сигнализация, ICE-кандидаты, STUN/TURN, SDP offer/answer, DataChannel',
            exp_webrtc_item_2: 'Реализация согласования сеансов и P2P-связи',
            exp_webrtc_item_3: 'Диагностика и устранение проблем с подключением (NAT, брандмауэр)',
            exp_webrtc_error: 'Сбой ICE-соединения (STUN недоступен в локальной сети) — решено использованием публичных и частных STUN/TURN-серверов.',

            exp_streaming_arch_title: 'Архитектуры браузерного стриминга',
            exp_streaming_arch_summary: 'Проектирование и реализация потоковых конвейеров без плагинов.',
            exp_streaming_arch_item_1: 'MediaRecorder API → Socket.IO чанки → сервер → MediaSource API',
            exp_streaming_arch_item_2: 'Оптимизация для низкой задержки и качества видео/аудио',
            exp_streaming_arch_item_3: 'Управление несколькими потоками и синхронизацией',
            exp_streaming_arch_error: 'Исправление буферизации при позднем присоединении (зрители, приходящие после начала потока) — решено механизмом повторной синхронизации на стороне клиента.',

            exp_fixes_title: 'Управление политиками браузера',
            exp_fixes_summary: 'Адаптация к ограничениям современных браузеров для плавного пользовательского опыта.',
            exp_fixes_item_1: 'Исправление политики автовоспроизведения браузера — обработка ошибки "The play() request was interrupted"',
            exp_fixes_item_2: 'Оптимизация автоматического воспроизведения медиа',
            exp_fixes_item_3: 'Обход ограничений безопасности и конфиденциальности',
            exp_fixes_error: 'Отключение VoIP, вызванное ненужным перенаправлением страницы — решено более тонким управлением событиями навигации и состоянием WebRTC-соединения.',

            exp_socketio_title: 'Socket.IO и реальное время',
            exp_socketio_summary: 'Расширенное использование Socket.IO для сигнализации и двунаправленной связи.',
            exp_socketio_item_1: 'Пространства имён /webtv и /call, комнаты, события, автоматическое переподключение',
            exp_socketio_item_2: 'Управление событиями присутствия и статусом пользователей',
            exp_socketio_item_3: 'Масштабируемость серверов Socket.IO для поддержки множества клиентов',
            exp_socketio_error: 'Эхо звука (отсутствие подавления эха) — решено интеграцией обработки звука на стороне клиента и сервера.',
        },
        de: {
            home: 'Startseite',
            domains: 'Domänen',
            view_live: 'Live ansehen',
            view_demo: 'Demo ansehen',
            view_report: 'Bericht ansehen',
            errors_lessons: 'Echte Fehler & Lektionen',

            hero_title: 'Streaming & WebRTC',
            hero_subtitle: 'Echtzeit-Übertragung, Videoanrufe, Mediasoup SFU, ohne externe Abhängigkeiten.',
            hero_stats_projects: 'Projekte',
            hero_stats_deployed: 'bereitgestellt',
            projects_tag: 'SCHLÜSSELPROJEKTE',
            projects_title: 'Meine Streaming- & WebRTC-Projekte',
            projects_subtitle: 'Von Broadcast-Plattformen bis zu P2P-Anrufen, Echtzeit-Innovation.',
            experiences_tag: 'ERFAHRUNGEN',
            experiences_title: 'Lernprozesse und technische Herausforderungen',
            experiences_subtitle: 'Was ich beim Aufbau von Echtzeitsystemen gelernt habe.',
            cta_title: 'Ein Echtzeit-Projekt? Lassen Sie uns sprechen.',
            cta_subtitle: 'Ich stehe für Kooperationen an Streaming- oder WebRTC-Architekturen zur Verfügung.',
            cta_contact: 'Kontaktieren Sie mich',
            cta_whatsapp: 'WhatsApp',
            cta_skills: 'Meine Fähigkeiten ansehen',

            // Experiences
            exp_mediasoup_title: 'Mediasoup SFU',
            exp_mediasoup_summary: 'Beherrschung der Mediasoup-Komponenten für komplexe SFU-Architekturen.',
            exp_mediasoup_item_1: 'Worker, Router, Transport (WebRTC/Plain), Producer, Consumer, PipeTransport',
            exp_mediasoup_item_2: 'Föderierte kaskadierte SFU-Architektur über pipeToRouter() — 250+ gleichzeitige Benutzer',
            exp_mediasoup_item_3: 'Ressourcenmanagement und Stream-Optimierung',
            exp_mediasoup_error: 'Mediasoup Worker-Speicher steigt (nicht konsumierte Producer) — gelöst durch rigoroses Producer/Consumer-Lebenszyklusmanagement.',

            exp_webrtc_title: 'WebRTC Core',
            exp_webrtc_summary: 'Tiefes Verständnis der zugrunde liegenden WebRTC-Mechanismen.',
            exp_webrtc_item_1: 'Benutzerdefinierte Signalisierung, ICE-Kandidaten, STUN/TURN, SDP offer/answer, DataChannel',
            exp_webrtc_item_2: 'Implementierung der Sitzungsverhandlung und P2P-Konnektivität',
            exp_webrtc_item_3: 'Diagnose und Behebung von Konnektivitätsproblemen (NAT, Firewall)',
            exp_webrtc_error: 'ICE-Verbindung fehlgeschlagen (STUN im lokalen Netzwerk nicht erreichbar) — gelöst durch die Verwendung öffentlicher und privater STUN/TURN-Server.',

            exp_streaming_arch_title: 'Browser-Streaming-Architekturen',
            exp_streaming_arch_summary: 'Entwurf und Implementierung von Plugin-freien Streaming-Pipelines.',
            exp_streaming_arch_item_1: 'MediaRecorder API → Socket.IO Chunks → Server → MediaSource API',
            exp_streaming_arch_item_2: 'Optimierung für geringe Latenz und Video-/Audioqualität',
            exp_streaming_arch_item_3: 'Verwaltung mehrerer Streams und Synchronisation',
            exp_streaming_arch_error: 'Fix für Late-Join-Buffering (Zuschauer, die nach Stream-Start beitreten) — gelöst durch einen clientseitigen Re-Synchronisationsmechanismus.',

            exp_fixes_title: 'Browser-Richtlinienverwaltung',
            exp_fixes_summary: 'Anpassung an moderne Browser-Einschränkungen für ein reibungsloses Benutzererlebnis.',
            exp_fixes_item_1: 'Fix für Browser-Autoplay-Richtlinie — Umgang mit dem Fehler "The play() request was interrupted"',
            exp_fixes_item_2: 'Optimierung der automatischen Medienwiedergabe',
            exp_fixes_item_3: 'Umgehung von Sicherheits- und Datenschutzbeschränkungen',
            exp_fixes_error: 'VoIP-Trennung durch unnötige Seitenumleitung — gelöst durch feinere Verwaltung von Navigationsereignissen und des WebRTC-Verbindungsstatus.',

            exp_socketio_title: 'Socket.IO & Echtzeit',
            exp_socketio_summary: 'Fortgeschrittene Nutzung von Socket.IO für Signalisierung und bidirektionale Kommunikation.',
            exp_socketio_item_1: 'Namespaces /webtv und /call, Räume, Ereignisse, automatische Wiederverbindung',
            exp_socketio_item_2: 'Verwaltung von Präsenzereignissen und Benutzerstatus',
            exp_socketio_item_3: 'Skalierbarkeit der Socket.IO-Server zur Unterstützung vieler Clients',
            exp_socketio_error: 'Audio-Echo (keine Echounterdrückung) — gelöst durch die Integration von client- und serverseitiger Audioverarbeitung.',
        }
    };

    const getLang = () => window.translator?.getCurrentLanguage() || 'fr';
    const t = (key) => i18n[getLang()][key] || i18n.fr[key] || key;

    /* ----------------------------------------------------------
       DONNÉES SPÉCIFIQUES AU DOMAINE STREAMING
    ---------------------------------------------------------- */
    /* -- Guard : attendre que DOMAINS et PROJECTS soient disponibles ------ */
    function waitForData(callback, retries = 20) {
        if (window.DOMAINS && window.PROJECTS) {
            callback();
        } else if (retries > 0) {
            setTimeout(() => waitForData(callback, retries - 1), 50);
        } else {
            console.error('[streaming.js] DOMAINS/PROJECTS toujours indisponibles.');
            document.getElementById('main-content').innerHTML =
                '<p style="padding:6rem;text-align:center;color:red">Données non chargées.</p>';
        }
    }

    waitForData(() => {

    const domainInfo = window.DOMAINS.find(d => d.id === 'streaming');
    const streamingProjects = window.PROJECTS.filter(p => p.domain === 'streaming');

    if (!domainInfo) {
        console.error('[streaming.js] Domaine "streaming" introuvable dans window.DOMAINS.');
        document.getElementById('main-content').innerHTML =
            '<p style="padding:6rem;text-align:center;color:red">Domaine streaming introuvable dans DOMAINS.</p>';
        return;
    }

    const STREAMING_EXPERIENCES = [
        {
            id: 'mediasoup',
            icon: '⚙️',
            color: '#FF6B35',
            title: 'exp_mediasoup_title',
            summary: 'exp_mediasoup_summary',
            experiences: [
                'exp_mediasoup_item_1',
                'exp_mediasoup_item_2',
                'exp_mediasoup_item_3',
            ],
            tools: ['Mediasoup', 'Node.js', 'WebRTC', 'SFU'],
            errors: 'exp_mediasoup_error',
        },
        {
            id: 'webrtc-core',
            icon: '🔗',
            color: '#00D4FF',
            title: 'exp_webrtc_title',
            summary: 'exp_webrtc_summary',
            experiences: [
                'exp_webrtc_item_1',
                'exp_webrtc_item_2',
                'exp_webrtc_item_3',
            ],
            tools: ['WebRTC', 'STUN/TURN', 'SDP', 'ICE'],
            errors: 'exp_webrtc_error',
        },
        {
            id: 'streaming-arch',
            icon: '📺',
            color: '#10B981',
            title: 'exp_streaming_arch_title',
            summary: 'exp_streaming_arch_summary',
            experiences: [
                'exp_streaming_arch_item_1',
                'exp_streaming_arch_item_2',
                'exp_streaming_arch_item_3',
            ],
            tools: ['MediaRecorder', 'MediaSource API', 'Socket.IO', 'Node.js'],
            errors: 'exp_streaming_arch_error',
        },
        {
            id: 'browser-fixes',
            icon: '🛠️',
            color: '#F59E0B',
            title: 'exp_fixes_title',
            summary: 'exp_fixes_summary',
            experiences: [
                'exp_fixes_item_1',
                'exp_fixes_item_2',
                'exp_fixes_item_3',
            ],
            tools: ['JavaScript', 'HTML5', 'Browser APIs'],
            errors: 'exp_fixes_error',
        },
        {
            id: 'socketio-realtime',
            icon: '⚡',
            color: '#7B61FF',
            title: 'exp_socketio_title',
            summary: 'exp_socketio_summary',
            experiences: [
                'exp_socketio_item_1',
                'exp_socketio_item_2',
                'exp_socketio_item_3',
            ],
            tools: ['Socket.IO', 'Node.js', 'WebSockets'],
            errors: 'exp_socketio_error',
        },
    ];

    /* ----------------------------------------------------------
       FONCTIONS DE RENDU HTML
    ---------------------------------------------------------- */

    function makeHeroSection() {
        const projectsCount = streamingProjects.length;
        const deployedCount = streamingProjects.filter(p => p.status === 'deployed').length;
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
                        ${STREAMING_EXPERIENCES.map((exp, i) => `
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
                        ${streamingProjects.map((p, i) => makeProjectBlock(p, i)).join('')}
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
    try {
        renderContent();
    } catch(e) {
        console.error('[streaming.js] Erreur renderContent():', e);
        document.getElementById('main-content').innerHTML =
            '<p style="padding:6rem;text-align:center;color:red">Erreur de rendu : ' + e.message + '</p>';
    }

    /* ----------------------------------------------------------
       RECHARGEMENT MULTILINGUE
    ---------------------------------------------------------- */
    document.addEventListener('languageChanged', renderContent);
    }); // fin waitForData
});