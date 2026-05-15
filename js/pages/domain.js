/* ============================================================
   Domain Page — génère les cards depuis data/projects.js
   Commun à tous les domains/*.html
   js/pages/domain.js
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main-content');
    if (!main) return;

    const pageId  = window.location.pathname.split('/').pop().replace('.html', '');
    const domain  = (window.DOMAINS  || []).find(d => d.id === pageId);
    const projects = (window.PROJECTS || []).filter(p => p.domain === pageId);
    const lang    = window.translator ? window.translator.getCurrentLanguage() : 'fr';

    if (!domain) {
        main.innerHTML = '<p style="padding:6rem;text-align:center;color:var(--text-muted)">Domaine introuvable.</p>';
        return;
    }

    /* ── Project cards ────────────────────────────────────── */
    const cardsHTML = projects.length
        ? projects.map((p, i) => {
            const desc = p.description[lang] || p.description.fr;
            const screenshotHTML = p.screenshot
                ? `<img src="../${p.screenshot}" alt="${p.title}" loading="lazy">`
                : `<div class="card-no-screenshot">${domain.icon}</div>`;

            const statusLabels = {
                deployed:'Déployé ✓', progress:'En cours...', planned:'Planifié', developed:'Développé'
            };

            return `
            <div class="project-card fade-in-up stagger-${(i % 3) + 1}"
                 style="--domain-color:${domain.color}"
                 onclick="openProjectModal('${p.id}')"
                 role="button" tabindex="0"
                 aria-label="Voir le projet : ${p.title}">
                <div class="card-screenshot">
                    ${screenshotHTML}
                    <span class="card-status ${p.status}">${statusLabels[p.status] || p.status}</span>
                </div>
                <div class="card-body">
                    <div class="card-title">${p.title}</div>
                    <div class="card-desc">${desc}</div>
                    <div class="card-stack mt-auto">
                        ${p.stack.slice(0, 5).map(t => `<span class="badge badge-primary">${t}</span>`).join('')}
                    </div>
                </div>
            </div>`;
        }).join('')
        : `<p class="no-projects">Projets en cours d'ajout pour ce domaine... 🚧</p>`;

    /* ── Injection ────────────────────────────────────────── */
    const domainName = domain.name[lang] || domain.name.fr;
    const domainDesc = domain.desc[lang] || domain.desc.fr;

    main.innerHTML = `
    <div class="domain-hero" style="--domain-color:${domain.color}">
        <div class="domain-hero-inner">
            <div class="domain-breadcrumb">
                <a href="../index.html">Accueil</a>
                <span>›</span>
                <span>Domaines</span>
                <span>›</span>
                <span>${domainName}</span>
            </div>
            <div class="domain-hero-icon fade-in">${domain.icon}</div>
            <h1 class="fade-in-up">${domainName}</h1>
            <p class="fade-in-up stagger-1">${domainDesc}</p>
            <div class="domain-stats fade-in-up stagger-2">
                <span><strong>${projects.length}</strong> projet${projects.length > 1 ? 's' : ''}</span>
                <span><strong>${projects.filter(p => p.status === 'deployed').length}</strong> déployé${projects.filter(p => p.status === 'deployed').length > 1 ? 's' : ''}</span>
            </div>
        </div>
    </div>

    <div class="domain-projects">
        <div class="domain-projects-inner">
            <div class="projects-grid">${cardsHTML}</div>
        </div>
    </div>`;

    /* Re-appliquer les traductions */
    if (window.translator) window.translator._apply(lang);

    /* Recharger les animations sur les nouveaux éléments */
    document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => {
        if (typeof fadeObs !== 'undefined') fadeObs.observe(el);
    });
});
