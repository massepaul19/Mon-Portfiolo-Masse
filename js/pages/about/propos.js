/* ============================================================
   js/pages/about/propos.js — v2
   Ma vision — qui je suis, pourquoi je construis, le portfolio
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    const lang = window.translator ? window.translator.getCurrentLanguage() : 'fr';

    /* ============================================================
       CARDS VISION — ce qui me définit
       ============================================================ */
    const VISION_CARDS = [
        {
            icon: '🏗️',
            title: { fr: 'Je construis, je ne teste pas', en: 'I build, I don\'t test', ru: 'Я строю, а не тестирую', de: 'Ich baue, ich teste nicht' },
            desc:  {
                fr: 'Chaque projet que je fais tourne en production sur un vrai VPS, avec un vrai domaine, de vrais utilisateurs. Pas de screenshots locaux — <strong>15+ applications actives</strong> sur <code>*.services-ztf.com</code>, gérées seul, 24h/24.',
                en: 'Every project I build runs in production on a real VPS, with a real domain, real users. No local screenshots — <strong>15+ active applications</strong> on <code>*.services-ztf.com</code>, managed alone, 24/7.',
                ru: 'Каждый проект работает в продакшне на реальном VPS с реальными пользователями. 15+ приложений на *.services-ztf.com.',
                de: 'Jedes Projekt läuft in Produktion auf einem echten VPS. 15+ aktive Anwendungen auf *.services-ztf.com.'
            }
        },
        {
            icon: '🔬',
            title: { fr: 'Comprendre en profondeur', en: 'Understand deeply', ru: 'Понять глубоко', de: 'Tief verstehen' },
            desc:  {
                fr: 'Je ne consomme pas des frameworks. J\'étudie les internals : Workers Mediasoup, cascading SFU, algorithme MLBPH compilé en <code>libmlbph.so</code>, tâches FreeRTOS sur ESP32. Comprendre comment ça marche permet de le faire marcher autrement.',
                en: 'I don\'t consume frameworks. I study internals: Mediasoup Workers, SFU cascading, MLBPH algorithm compiled as <code>libmlbph.so</code>, FreeRTOS tasks on ESP32. Understanding how it works lets you make it work differently.',
                ru: 'Изучаю внутренности: Workers Mediasoup, каскадирование SFU, MLBPH → libmlbph.so, задачи FreeRTOS.',
                de: 'Ich studiere Interna: Mediasoup Worker, SFU-Kaskadierung, MLBPH → libmlbph.so, FreeRTOS-Tasks.'
            }
        },
        {
            icon: '🧠',
            title: { fr: 'Autodidacte par choix', en: 'Self-taught by choice', ru: 'Самоучка по выбору', de: 'Autodidakt aus Überzeugung' },
            desc:  {
                fr: 'Je n\'ai pas de mentor. Tout ce que je sais, je l\'ai appris en cassant des choses, en lisant des logs, en fouillant les forums Espressif, PlatformIO, FreeRTOS. Chaque erreur rencontrée m\'a appris plus qu\'un cours magistral.',
                en: 'I have no mentor. Everything I know, I learned by breaking things, reading logs, digging Espressif, PlatformIO and FreeRTOS forums. Every error taught me more than any lecture.',
                ru: 'Нет ментора. Всё узнал, ломая вещи, читая логи, роясь в форумах Espressif и FreeRTOS.',
                de: 'Kein Mentor. Alles gelernt durch Kaputtmachen, Log-Lesen, Foren von Espressif und FreeRTOS.'
            }
        },
        {
            icon: '🌍',
            title: { fr: 'Impact local, vision globale', en: 'Local impact, global vision', ru: 'Местный импакт, глобальное видение', de: 'Lokaler Einfluss, globale Vision' },
            desc:  {
                fr: 'Je travaille depuis Yaoundé 🇨🇲, avec les contraintes du Cameroun : connexions limitées, paiements locaux (CinetPay), langues locales (Bassa). Mais les architectures que je construis — SFU fédéré, IoT distribué, ERP transport — sont de niveau international.',
                en: 'I work from Yaoundé 🇨🇲, with Cameroon\'s constraints: limited connections, local payments (CinetPay), local languages (Bassa). But the architectures I build — federated SFU, distributed IoT, transport ERP — are international level.',
                ru: 'Работаю из Яунде 🇨🇲. Federated SFU, распределённый IoT, ERP — международный уровень.',
                de: 'Ich arbeite aus Yaoundé 🇨🇲. Federated SFU, verteiltes IoT, Transport-ERP — internationales Niveau.'
            }
        },
    ];

    /* ============================================================
       TIMELINE — ce que je fais concrètement
       ============================================================ */
    const WHAT_I_DO = [
        {
            icon: '🌐',
            color: '#00D4FF',
            title: { fr: 'Développement Full-Stack', en: 'Full-Stack Development', ru: 'Полный стек', de: 'Full-Stack-Entwicklung' },
            desc: {
                fr: 'Flask, Node.js, Next.js, Strapi — des apps complètes de A à Z, MVC propre, RBAC, PDF, cartes, upload multimédia.',
                en: 'Flask, Node.js, Next.js, Strapi — complete apps from A to Z, clean MVC, RBAC, PDF, maps, multimedia upload.',
                ru: 'Flask, Node.js, Next.js, Strapi — полные приложения. MVC, RBAC, PDF, карты.',
                de: 'Flask, Node.js, Next.js, Strapi — vollständige Apps von A bis Z. MVC, RBAC, PDF, Karten.'
            }
        },
        {
            icon: '📡',
            color: '#FF6B35',
            title: { fr: 'Streaming & WebRTC', en: 'Streaming & WebRTC', ru: 'Стриминг и WebRTC', de: 'Streaming & WebRTC' },
            desc: {
                fr: 'Mediasoup SFU, cascading fédéré via pipeToRouter(), MediaRecorder → MSE. Chef de projet Radio TV Web N°14 (15 membres, 6 chaînes).',
                en: 'Mediasoup SFU, federated cascading via pipeToRouter(), MediaRecorder → MSE. Project lead for Radio TV Web N°14 (15 members, 6 channels).',
                ru: 'Mediasoup SFU, каскадирование, MediaRecorder → MSE. Руководитель Radio TV Web №14.',
                de: 'Mediasoup SFU, Kaskadierung, MediaRecorder → MSE. Projektleiter Radio TV Web Nr. 14.'
            }
        },
        {
            icon: '🔌',
            color: '#10B981',
            title: { fr: 'IoT & Embarqué', en: 'IoT & Embedded', ru: 'IoT и Встраиваемые', de: 'IoT & Eingebettet' },
            desc: {
                fr: 'ESP32-CAM, FreeRTOS, PlatformIO, Espressif IDF. Algorithme MLBPH custom compilé en libmlbph.so. Pipeline MQTT multi-maison. Forum Espressif + PlatformIO actif.',
                en: 'ESP32-CAM, FreeRTOS, PlatformIO, Espressif IDF. Custom MLBPH compiled as libmlbph.so. Multi-house MQTT pipeline. Active on Espressif + PlatformIO forums.',
                ru: 'ESP32-CAM, FreeRTOS, PlatformIO. MLBPH → libmlbph.so. MQTT multi-дом.',
                de: 'ESP32-CAM, FreeRTOS, PlatformIO. MLBPH → libmlbph.so. Multi-Haus MQTT-Pipeline.'
            }
        },
        {
            icon: '🖥️',
            color: '#7B61FF',
            title: { fr: 'DevOps & Admin Linux', en: 'DevOps & Linux Admin', ru: 'DevOps и Linux Админ', de: 'DevOps & Linux-Admin' },
            desc: {
                fr: 'VPS Contabo Ubuntu 22.04 seul depuis 1+ an. 15+ apps Nginx + PM2. OVH DNS, o2switch. Scripts bash 49 modules. Deploy en une commande.',
                en: 'Contabo VPS Ubuntu 22.04 solo for 1+ year. 15+ apps Nginx + PM2. OVH DNS, o2switch. 49-module bash scripts. One-command deploy.',
                ru: 'VPS Contabo 1+ год в одиночку. 15+ приложений Nginx + PM2. 49-модульные bash-скрипты.',
                de: 'Contabo VPS Ubuntu 22.04 seit 1+ Jahr allein. 15+ Apps Nginx + PM2. 49-Modul Bash-Skripte.'
            }
        },
    ];

    /* ============================================================
       POURQUOI CE PORTFOLIO
       ============================================================ */
    const WHY_CARDS = [
        {
            icon: '📄',
            title: { fr: 'Le CV ne suffit plus', en: 'CV is no longer enough', ru: 'Резюме недостаточно', de: 'Der Lebenslauf reicht nicht mehr' },
            desc: {
                fr: 'Un PDF de 2 pages ne peut pas montrer une architecture SFU fédérée, un outil bash de 49 modules ou un firmware ESP32. Ce portfolio montre le vrai travail — avec vidéos, screenshots, liens live.',
                en: 'A 2-page PDF can\'t show a federated SFU architecture, a 49-module bash tool or an ESP32 firmware. This portfolio shows the real work — with videos, screenshots, live links.',
                ru: 'PDF не покажет SFU архитектуру или 49-модульный bash. Портфолио показывает реальную работу.',
                de: 'Ein PDF kann keine SFU-Architektur zeigen. Dieses Portfolio zeigt echte Arbeit.'
            }
        },
        {
            icon: '🔄',
            title: { fr: 'Toujours à jour', en: 'Always up to date', ru: 'Всегда актуально', de: 'Immer aktuell' },
            desc: {
                fr: 'Chaque nouveau projet déployé sur le VPS est documenté ici. Le portfolio évolue aussi vite que mes compétences. Dernière mise à jour : 2026.',
                en: 'Every new project deployed on the VPS is documented here. The portfolio evolves as fast as my skills. Last update: 2026.',
                ru: 'Каждый новый проект документируется здесь. Портфолио растёт вместе с навыками. 2026.',
                de: 'Jedes neue Projekt wird hier dokumentiert. Das Portfolio wächst mit meinen Fähigkeiten. 2026.'
            }
        },
        {
            icon: '🌐',
            title: { fr: 'Multilingue — FR · EN · RU · DE', en: 'Multilingual — FR · EN · RU · DE', ru: 'Многоязычный — FR · EN · RU · DE', de: 'Mehrsprachig — FR · EN · RU · DE' },
            desc: {
                fr: 'Le portfolio est entièrement traduit en 4 langues via un TranslationManager développé de zéro. Chaque texte, chaque interface, chaque bouton — disponible en français, anglais, russe et allemand.',
                en: 'The portfolio is fully translated into 4 languages via a TranslationManager built from scratch. Every text, interface, button — available in French, English, Russian and German.',
                ru: 'Портфолио полностью переведено на 4 языка. TranslationManager написан с нуля.',
                de: 'Das Portfolio ist vollständig in 4 Sprachen übersetzt. TranslationManager von Grund auf gebaut.'
            }
        },
    ];

    /* ============================================================
       RENDU HTML
       ============================================================ */
    const l = lang;

    const visionCardsHTML = VISION_CARDS.map((c, i) => `
    <div class="vision-card fade-in-up stagger-${i+1}">
        <div class="vision-icon">${c.icon}</div>
        <h3>${c.title[l] || c.title.fr}</h3>
        <p>${c.desc[l] || c.desc.fr}</p>
    </div>`).join('');

    const whatIDoHTML = WHAT_I_DO.map((item, i) => `
    <div class="whatido-item fade-in-up stagger-${(i%2)+1}" style="--item-color:${item.color}">
        <div class="whatido-icon">${item.icon}</div>
        <div class="whatido-content">
            <h4>${item.title[l] || item.title.fr}</h4>
            <p>${item.desc[l] || item.desc.fr}</p>
        </div>
    </div>`).join('');

    const whyCardsHTML = WHY_CARDS.map((c, i) => `
    <div class="why-card fade-in-up stagger-${i+1}">
        <div class="why-icon">${c.icon}</div>
        <h3>${c.title[l] || c.title.fr}</h3>
        <p>${c.desc[l] || c.desc.fr}</p>
    </div>`).join('');

    main.innerHTML = `

    <!-- HERO -->
    <section class="about-hero">
        <div class="about-hero-inner">
            <div class="section-tag fade-in">À PROPOS</div>
            <h1 class="fade-in-up">Paul-Basthylle Masse Masse</h1>
            <p class="about-hero-role fade-in-up stagger-1">
                Ingénieur Logiciel — Backend · IoT · DevOps · Temps Réel · Yaoundé, Cameroun 🇨🇲
            </p>
            <div class="about-hero-photo fade-in stagger-2">
                <img src="../assets/images/profile/paulo.png"
                     alt="Paul-Basthylle Masse Masse"
                     onerror="this.src='../assets/images/profile/ma_photo.png'">
            </div>
        </div>
    </section>

    <!-- QUI JE SUIS -->
    <section class="section">
        <div class="container">
            <div class="section-header">
                <div class="section-tag">QUI JE SUIS</div>
                <h2 class="fade-in">Ma vision</h2>
            </div>
            <div class="propos-intro fade-in-up">
                <p>
                    Étudiant en <strong>INF 362 — Service Réseau</strong> à l'<strong>ESTLC (Université de Yaoundé I)</strong>,
                    je suis quelqu'un qui <strong>construit des systèmes réels</strong> pour résoudre de vrais problèmes autour de moi.
                    Pas des démos locales — des applications déployées, maintenues, utilisées.
                </p>
                <p>
                    Je n'ai pas un profil "développeur". Je couvre 5 métiers simultanément :
                    <strong>Full-Stack Dev</strong>, <strong>Systems & DevOps Engineer</strong>,
                    <strong>Real-Time & WebRTC Engineer</strong>, <strong>Embedded Systems Engineer</strong>
                    et <strong>IoT Architect</strong>. Le fil conducteur : je comprends profondément
                    les systèmes que je construis.
                </p>
                <blockquote class="propos-quote">
                    "Je ne construis pas des pages web. Je construis des systèmes robustes,
                    scalables, déployés en production — parce que c'est la seule façon d'apprendre vraiment."
                </blockquote>
            </div>

            <div class="vision-grid">${visionCardsHTML}</div>
        </div>
    </section>

    <!-- CE QUE JE FAIS -->
    <section class="section" style="background:var(--bg-alt)">
        <div class="container">
            <div class="section-header">
                <div class="section-tag">EXPERTISE</div>
                <h2 class="fade-in">Ce que je fais concrètement</h2>
            </div>
            <div class="whatido-grid">${whatIDoHTML}</div>
        </div>
    </section>

    <!-- POURQUOI CE PORTFOLIO -->
    <section class="section">
        <div class="container">
            <div class="section-header">
                <div class="section-tag">CE PORTFOLIO</div>
                <h2 class="fade-in">Pourquoi ce portfolio existe</h2>
            </div>
            <div class="why-grid">${whyCardsHTML}</div>
        </div>
    </section>

    <!-- CTA -->
    <section class="section section-cta">
        <div class="container">
            <div class="cta-box fade-in">
                <h2>On travaille ensemble ? 🚀</h2>
                <p>
                    Disponible pour des missions freelance, des collaborations académiques
                    ou des projets d'entreprise depuis Yaoundé 🇨🇲
                </p>
                <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:2rem">
                    <a class="btn-primary" href="../contact.html">
                        <i class="fas fa-paper-plane"></i> Me contacter
                    </a>
                    <a class="btn-outline" href="https://wa.me/237673485193" target="_blank" rel="noopener">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </a>
                    <a class="btn-outline" href="../skills.html">
                        <i class="fas fa-tools"></i> Voir mes compétences →
                    </a>
                </div>
            </div>
        </div>
    </section>`;

    /* ── Traductions ─── */
    if (window.translator) window.translator._apply(lang);

    /* ── Animations ─── */
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    main.querySelectorAll('.fade-in-up, .fade-in').forEach(el => obs.observe(el));

    /* ── Rechargement langue ─── */
    document.addEventListener('languageChanged', (e) => {
        const nl = e.detail.language;

        VISION_CARDS.forEach((c, i) => {
            const cards = main.querySelectorAll('.vision-card');
            if (!cards[i]) return;
            const h3 = cards[i].querySelector('h3');
            const p  = cards[i].querySelector('p');
            if (h3) h3.textContent = c.title[nl] || c.title.fr;
            if (p)  p.innerHTML    = c.desc[nl]  || c.desc.fr;
        });

        WHAT_I_DO.forEach((item, i) => {
            const items = main.querySelectorAll('.whatido-item');
            if (!items[i]) return;
            const h4 = items[i].querySelector('h4');
            const p  = items[i].querySelector('p');
            if (h4) h4.textContent = item.title[nl] || item.title.fr;
            if (p)  p.textContent  = item.desc[nl]  || item.desc.fr;
        });

        WHY_CARDS.forEach((c, i) => {
            const cards = main.querySelectorAll('.why-card');
            if (!cards[i]) return;
            const h3 = cards[i].querySelector('h3');
            const p  = cards[i].querySelector('p');
            if (h3) h3.textContent = c.title[nl] || c.title.fr;
            if (p)  p.textContent  = c.desc[nl]  || c.desc.fr;
        });
    });
});
