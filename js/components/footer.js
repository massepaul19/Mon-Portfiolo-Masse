/* ============================================================
   Footer — js/components/footer.js
   • Langues synchronisées avec le TranslationManager
   • Thème retiré du footer (géré dans la navbar)
   ============================================================ */
(function () {
    // Détection robuste du préfixe pour le protocole file://
    const path = window.location.pathname;
    const isSubPage = /\/(about|domains)\//i.test(path);
    const prefix = isSubPage ? '../' : '';
    const year   = new Date().getFullYear();

    const html = `
    <footer id="footer">
        <div class="footer-inner">

            <div class="footer-grid">

                <!-- ── Brand ───────────────────────────────── -->
                <div class="footer-brand">
                    <div class="footer-logo">
                        <span class="logo-accent">PBM</span>
                        <span class="logo-name">Paul-Basthylle Masse Masse</span>
                    </div>
                    <p class="footer-tagline">
                        <span data-translate="footer.tagline">Ingénieur Logiciel — Backend · IoT · DevOps · Temps Réel</span><br>
                        <span data-translate="footer.location">Yaoundé, Cameroun 🇨🇲 — ESTLC / UY1</span>
                    </p>

                    <div class="footer-infra">
                        <span class="infra-badge"><i class="fas fa-server"></i> <span>Contabo VPS</span></span>
                        <span class="infra-badge"><i class="fas fa-globe"></i> <span>OVH DNS</span></span>
                        <span class="infra-badge"><i class="fas fa-cloud"></i> <span>o2switch</span></span>
                        <span class="infra-badge"><i class="fas fa-th-large"></i> <span>15+ apps Nginx</span></span>
                    </div>

                    <!-- Icônes sociales -->
                    <div class="footer-social">
                        <a href="https://wa.me/237673485193"
                           class="social-icon si-whatsapp" title="WhatsApp"
                           target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                        <a href="mailto:contact@services-ztf.com"
                           class="social-icon si-email" title="Email">
                            <i class="fas fa-envelope"></i>
                        </a>
                        <a href="https://github.com/massepaul19"
                           class="social-icon si-github" title="GitHub"
                           target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-github"></i>
                        </a>
                        <a href="https://www.linkedin.com/in/paul-bastille-masse"
                           class="social-icon si-linkedin" title="LinkedIn"
                           target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-linkedin-in"></i>
                        </a>
                        <a href="https://www.facebook.com/paul.bastille.masse"
                           class="social-icon si-facebook" title="Facebook"
                           target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a href="https://m.me/paul.bastille.masse"
                           class="social-icon si-messenger" title="Messenger"
                           target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-facebook-messenger"></i>
                        </a>
                        <a href="https://t.me/votre-username"
                           class="social-icon si-telegram" title="Telegram"
                           target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-telegram-plane"></i>
                        </a>
                        <a href="https://forum.arduino.cc/u/paul-basthylle"
                           class="social-icon si-arduino" title="Arduino Forum"
                           target="_blank" rel="noopener noreferrer">
                            <i class="fas fa-microchip"></i>
                        </a>
                        <a href="https://forum.matomo.org/u/paul-basthylle"
                           class="social-icon si-matomo" title="Matomo Forum"
                           target="_blank" rel="noopener noreferrer">
                            <i class="fas fa-chart-pie"></i>
                        </a>
                    </div>
                </div>

                <!-- ── Domaines ─────────────────────────────── -->
                <div class="footer-col">
                    <h4 class="footer-col-title">
                        <i class="fas fa-layer-group"></i>
                        <span data-translate="footer.domains">Domaines</span>
                    </h4>
                    <a href="${prefix}domains/web.html">
                        <i class="fas fa-globe-americas"></i>
                        <span data-translate="footer.web">Web Full-Stack</span>
                    </a>
                    <a href="${prefix}domains/streaming.html">
                        <i class="fas fa-satellite-dish"></i>
                        <span data-translate="footer.streaming">Streaming &amp; WebRTC</span>
                    </a>
                    <a href="${prefix}domains/iot.html">
                        <i class="fas fa-plug"></i>
                        <span data-translate="footer.iot">IoT &amp; Embarqué</span>
                    </a>
                    <a href="${prefix}domains/devops.html">
                        <i class="fas fa-terminal"></i>
                        <span data-translate="footer.devops">DevOps &amp; Admin</span>
                    </a>
                    <a href="${prefix}domains/securite.html">
                        <i class="fas fa-shield-alt"></i>
                        <span data-translate="footer.securite">Sécurité</span>
                    </a>
                    <a href="${prefix}domains/analyse.html">
                        <i class="fas fa-chart-bar"></i>
                        <span data-translate="footer.analyse">Analyse &amp; BI</span>
                    </a>
                    <a href="${prefix}domains/ia.html">
                        <i class="fas fa-robot"></i>
                        <span data-translate="footer.ia">IA &amp; Vision</span>
                    </a>
                    <a href="${prefix}domains/academique.html">
                        <i class="fas fa-book-open"></i>
                        <span data-translate="footer.academique">Académique</span>
                    </a>
                </div>

                <!-- ── À propos ─────────────────────────────── -->
                <div class="footer-col">
                    <h4 class="footer-col-title">
                        <i class="fas fa-user-circle"></i>
                        <span data-translate="footer.about">À Propos</span>
                    </h4>
                    <a href="${prefix}about/propos.html">
                        <i class="fas fa-lightbulb"></i>
                        <span data-translate="footer.vision">Ma Vision</span>
                    </a>
                    <a href="${prefix}about/cursus.html">
                        <i class="fas fa-graduation-cap"></i>
                        <span data-translate="footer.cursus">Cursus</span>
                    </a>
                    <a href="${prefix}about/langues.html">
                        <i class="fas fa-language"></i>
                        <span data-translate="footer.langues">Langues</span>
                    </a>
                    <a href="${prefix}about/sport.html">
                        <i class="fas fa-futbol"></i>
                        <span data-translate="footer.sport">Sport</span>
                    </a>
                    <a href="${prefix}about/loisirs.html">
                        <i class="fas fa-gamepad"></i>
                        <span data-translate="footer.loisirs">Loisirs</span>
                    </a>
                    <a href="${prefix}about/permis.html">
                        <i class="fas fa-id-card"></i>
                        <span data-translate="footer.permis">Permis &amp; Docs</span>
                    </a>
                </div>

                <!-- ── Stack live ───────────────────────────── -->
                <div class="footer-col">
                    <h4 class="footer-col-title">
                        <i class="fas fa-server"></i>
                        <span data-translate="footer.production">En production</span>
                    </h4>
                    <span class="stack-item"><i class="fas fa-network-wired"></i> *.services-ztf.com</span>
                    <span class="stack-item"><i class="fab fa-ubuntu"></i> Ubuntu 22.04 — Nginx</span>
                    <span class="stack-item"><i class="fas fa-cogs"></i> PM2 — Let's Encrypt</span>
                    <span class="stack-item"><i class="fab fa-node-js"></i> Node.js + Flask</span>
                    <span class="stack-item"><i class="fas fa-broadcast-tower"></i> MQTT — WebRTC</span>
                    <span class="stack-item"><i class="fas fa-microchip"></i> FreeRTOS — ESP32</span>
                </div>

            </div><!-- /footer-grid -->

            <div class="footer-divider"></div>

            <div class="footer-bottom">
                <p class="footer-copy">
                    <i class="far fa-copyright"></i>
                    ${year} Paul-Basthylle Masse Masse —
                    <span data-translate="footer.rights">Tous droits réservés</span>
                </p>

                <!-- Langues footer — synchronisées avec TranslationManager -->
                <div class="footer-langs" aria-label="Langue" role="group">
                    <button class="lang-pill active" data-lang="fr" title="Français">
                        🇫🇷 <span>FR</span>
                    </button>
                    <button class="lang-pill" data-lang="en" title="English">
                        🇬🇧 <span>EN</span>
                    </button>
                    <button class="lang-pill" data-lang="ru" title="Русский">
                        🇷🇺 <span>RU</span>
                    </button>
                    <button class="lang-pill" data-lang="de" title="Deutsch">
                        🇩🇪 <span>DE</span>
                    </button>
                </div>
            </div>

        </div>
    </footer>`;

    const container = document.getElementById('footer-container');
    if (container) container.innerHTML = html;

    /* ── Langues footer → TranslationManager ──────────────── */
    document.addEventListener('DOMContentLoaded', () => {

        /* Clic sur une lang-pill du footer */
        document.querySelectorAll('.lang-pill[data-lang]').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                /* Déléguer au TranslationManager */
                if (window.translator?.switchLanguage) {
                    window.translator.switchLanguage(lang);
                }
                /* Synchro état actif footer */
                document.querySelectorAll('.lang-pill[data-lang]').forEach(b =>
                    b.classList.toggle('active', b.dataset.lang === lang)
                );
                /* Synchro boutons navbar */
                document.querySelectorAll('.nav-lang-btn[data-lang]').forEach(b =>
                    b.classList.toggle('active', b.dataset.lang === lang)
                );
            });
        });

        /* Écouter les changements de langue (depuis la navbar ou partout) */
        document.addEventListener('languageChanged', e => {
            const lang = e.detail.language;
            document.querySelectorAll('.lang-pill[data-lang]').forEach(b =>
                b.classList.toggle('active', b.dataset.lang === lang)
            );
        });

        /* Synchroniser la langue stockée au chargement */
        const stored = (() => {
            try { return sessionStorage.getItem('pbm-lang') || 'fr'; } catch { return 'fr'; }
        })();
        document.querySelectorAll('.lang-pill[data-lang]').forEach(b =>
            b.classList.toggle('active', b.dataset.lang === stored)
        );
    });
})();
