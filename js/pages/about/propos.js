/* ============================================================
   js/pages/about/propos.js
   Page "Ma Vision" — À Propos
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    /* ── Données vision cards ─────────────────────────────── */
    const visionCards = [
        {
            icon: '💡',
            titleKey: 'propos.v1.title',
            descKey:  'propos.v1.desc',
            title: 'Identifier le problème réel',
            desc:  `Tout commence par un besoin concret. L'absence d'un outil de gestion pour
                    le football universitaire → <strong>Football UY1</strong>. L'organisation cacao
                    de mon père sans outil numérique → <strong>Calculateur de Cacao</strong>.
                    L'ESTLC sans chaîne TV propre → <strong>Radio Télévision Web N°14</strong>.
                    Je ne code pas pour coder. Je résous des problèmes.`
        },
        {
            icon: '🏗️',
            titleKey: 'propos.v2.title',
            descKey:  'propos.v2.desc',
            title: 'Construire pour la production',
            desc:  `Mes projets ne restent pas en local. Ils tournent sur un VPS Contabo
                    Ubuntu 22.04, derrière Nginx + Let's Encrypt, gérés avec PM2.
                    <strong>15+ applications actives</strong> sur
                    <code>*.services-ztf.com</code>. L'infrastructure fait partie du produit.`
        },
        {
            icon: '🔬',
            titleKey: 'propos.v3.title',
            descKey:  'propos.v3.desc',
            title: 'Comprendre en profondeur',
            desc:  `Je n'utilise pas les frameworks en surface. J'explore les internals :
                    Workers Mediasoup, architecture SFU cascadée, algorithme MLBPH compilé en
                    <code>libmlbph.so</code>, FreeRTOS tasks sur ESP32. Comprendre comment
                    ça fonctionne permet de le faire fonctionner autrement.`
        },
        {
            icon: '🌍',
            titleKey: 'propos.v4.title',
            descKey:  'propos.v4.desc',
            title: 'Impact local, ambition globale',
            desc:  `Je travaille au Cameroun, avec les contraintes du Cameroun : connexions
                    limitées, paiements locaux (CinetPay), langues locales (Bassa). Mais les
                    architectures que je construis — SFU fédéré, IoT distribué, ERP transport —
                    sont de <strong>niveau international</strong>.`
        },
    ];

    /* ── Rendu HTML ───────────────────────────────────────── */
    main.innerHTML = `
    <div class="about-hero">
        <div class="section-tag" data-translate="propos.tag">À PROPOS</div>
        <h1 class="fade-in-up" data-translate="propos.title">Ma Vision</h1>
        <p class="fade-in-up stagger-1" data-translate="propos.subtitle">
            Pourquoi je construis des systèmes — et pas juste des applications.
        </p>
    </div>

    <div class="container">

        <div class="about-intro fade-in-up">
            <p data-translate="propos.intro">
                Je m'appelle <strong>Paul-Basthylle Masse Masse</strong>, étudiant en
                <strong>INF 362 — Service Réseau</strong> à l'ESTLC (Université de Yaoundé I,
                Cameroun). Mais plus qu'un étudiant, je suis quelqu'un qui
                <strong>construit des systèmes réels</strong> pour résoudre de vrais problèmes
                autour de moi.
            </p>
        </div>

        <div class="vision-grid">
            ${visionCards.map((c, i) => `
            <div class="vision-card fade-in-up stagger-${i + 1}">
                <div class="vision-icon">${c.icon}</div>
                <h3 data-translate="${c.titleKey}">${c.title}</h3>
                <p>${c.desc}</p>
            </div>`).join('')}
        </div>

        <div class="about-quote fade-in">
            <blockquote data-translate="propos.quote">
                "Je ne construis pas des pages web. Je construis des systèmes robustes,
                scalables, déployés en production — parce que c'est la seule façon
                d'apprendre vraiment."
            </blockquote>
            <cite>— Paul-Basthylle Masse Masse</cite>
        </div>

    </div>`;

    /* ── Traductions ──────────────────────────────────────── */
    if (window.translator?.registerPageTranslations) {
        window.translator.registerPageTranslations({
            fr: {
                'propos.tag':      'À PROPOS',
                'propos.title':    'Ma Vision',
                'propos.subtitle': 'Pourquoi je construis des systèmes — et pas juste des applications.',
                'propos.intro':    'Je m\'appelle <strong>Paul-Basthylle Masse Masse</strong>, étudiant en <strong>INF 362 — Service Réseau</strong> à l\'ESTLC (Université de Yaoundé I, Cameroun). Mais plus qu\'un étudiant, je suis quelqu\'un qui <strong>construit des systèmes réels</strong> pour résoudre de vrais problèmes autour de moi.',
                'propos.v1.title': 'Identifier le problème réel',
                'propos.v2.title': 'Construire pour la production',
                'propos.v3.title': 'Comprendre en profondeur',
                'propos.v4.title': 'Impact local, ambition globale',
                'propos.quote':    '"Je ne construis pas des pages web. Je construis des systèmes robustes, scalables, déployés en production — parce que c\'est la seule façon d\'apprendre vraiment."',
            },
            en: {
                'propos.tag':      'ABOUT',
                'propos.title':    'My Vision',
                'propos.subtitle': 'Why I build systems — not just applications.',
                'propos.intro':    'My name is <strong>Paul-Basthylle Masse Masse</strong>, a student in <strong>INF 362 — Network Services</strong> at ESTLC (University of Yaoundé I, Cameroon). But more than a student, I am someone who <strong>builds real systems</strong> to solve real problems around me.',
                'propos.v1.title': 'Identify the real problem',
                'propos.v2.title': 'Build for production',
                'propos.v3.title': 'Understand deeply',
                'propos.v4.title': 'Local impact, global ambition',
                'propos.quote':    '"I don\'t build web pages. I build robust, scalable systems deployed in production — because that\'s the only way to truly learn."',
            },
            ru: {
                'propos.tag':      'ОБО МНЕ',
                'propos.title':    'Моё Видение',
                'propos.subtitle': 'Почему я строю системы, а не просто приложения.',
                'propos.intro':    'Меня зовут <strong>Поль-Бастиль Массе Массе</strong>, студент по специальности <strong>INF 362 — Сетевые службы</strong> в ESTLC (Университет Яунде I, Камерун). Но я не просто студент — я тот, кто <strong>создаёт реальные системы</strong> для решения реальных проблем.',
                'propos.v1.title': 'Найти настоящую проблему',
                'propos.v2.title': 'Строить для продакшена',
                'propos.v3.title': 'Понимать глубоко',
                'propos.v4.title': 'Локальное влияние, глобальные амбиции',
                'propos.quote':    '"Я не создаю веб-страницы. Я строю надёжные масштабируемые системы в продакшене — потому что только так можно по-настоящему учиться."',
            },
            de: {
                'propos.tag':      'ÜBER MICH',
                'propos.title':    'Meine Vision',
                'propos.subtitle': 'Warum ich Systeme baue — nicht nur Anwendungen.',
                'propos.intro':    'Ich heiße <strong>Paul-Basthylle Masse Masse</strong>, Student im Studiengang <strong>INF 362 — Netzwerkdienste</strong> an der ESTLC (Universität Yaoundé I, Kamerun). Aber mehr als ein Student bin ich jemand, der <strong>echte Systeme baut</strong>, um echte Probleme zu lösen.',
                'propos.v1.title': 'Das echte Problem identifizieren',
                'propos.v2.title': 'Für die Produktion bauen',
                'propos.v3.title': 'Tiefes Verständnis entwickeln',
                'propos.v4.title': 'Lokale Wirkung, globaler Ehrgeiz',
                'propos.quote':    '"Ich baue keine Webseiten. Ich baue robuste, skalierbare Systeme, die in Produktion laufen — denn das ist der einzige Weg, wirklich zu lernen."',
            },
        });
    }

    /* ── Animations IntersectionObserver ─────────────────── */
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    main.querySelectorAll('.fade-in-up, .fade-in').forEach(el => obs.observe(el));
});
