/* ============================================================
   Modal Projet — affiche les détails d'un projet
   js/components/modal.js
   ============================================================ */

/* Détection profondeur pour les chemins */
function _modalPrefix() {
    const depth = (window.location.pathname.match(/\//g) || []).length - 1;
    return depth <= 1 ? '' : '../'.repeat(depth - 1);
}

function openProjectModal(projectId) {
    const project = (window.PROJECTS || []).find(p => p.id === projectId);
    if (!project) { console.warn('Projet introuvable :', projectId); return; }

    const lang    = window.translator ? window.translator.getCurrentLanguage() : 'fr';
    const prefix  = _modalPrefix();
    const desc    = project.description[lang] || project.description.fr || '';
    const hl      = (project.highlights || {})[lang] || project.highlights?.fr || [];

    const statusLabels = {
        deployed:  { fr:'Déployé ✓',    en:'Deployed ✓',     ru:'Задеплоено ✓', de:'Deployed ✓'    },
        progress:  { fr:'En cours...',  en:'In progress...',  ru:'В процессе...', de:'In Bearbeitung...' },
        planned:   { fr:'Planifié',     en:'Planned',         ru:'Планируется',  de:'Geplant'       },
        developed: { fr:'Développé',    en:'Developed',       ru:'Разработано',  de:'Entwickelt'    },
    };
    const statusLabel = (statusLabels[project.status] || {})[lang] || project.status || '';

    /* ── Screenshot ─── */
    const screenshotHTML = project.screenshot
        ? `<img class="modal-screenshot" src="${prefix}${project.screenshot}" alt="${project.title}" loading="lazy">`
        : `<div class="modal-screenshot-placeholder"><span>${_domainIcon(project.domain)}</span></div>`;

    /* ── Vidéo démo ─── */
    const videoHTML = project.demo_video
        ? `<div class="modal-section-title">🎬 DÉMO VIDÉO</div>
           <video class="modal-video" controls preload="none">
               <source src="${prefix}${project.demo_video}" type="video/mp4">
           </video>`
        : '';

    /* ── Lien live ─── */
    const liveHTML = project.live_url
        ? `<a class="modal-link modal-link-primary" href="${project.live_url}" target="_blank" rel="noopener">
               🔗 Voir le site en ligne
           </a>`
        : '';

    /* ── Stack badges ─── */
    const stackHTML = (project.stack || [])
        .map(t => `<span class="badge badge-primary">${t}</span>`)
        .join('');

    /* ── Highlights ─── */
    const hlHTML = hl.length
        ? `<div class="modal-section-title">⚡ POINTS CLÉS</div>
           <ul class="modal-highlights">
               ${hl.map(h => `<li>${h}</li>`).join('')}
           </ul>`
        : '';

    /* ── Assemblage ─── */
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'projectModal';
    modal.innerHTML = `
        <div class="modal-box">
            <div class="modal-header">
                <div>
                    <div class="modal-title">${project.title}</div>
                    <span class="card-status ${project.status}">${statusLabel}</span>
                </div>
                <button class="modal-close" onclick="closeProjectModal()" title="Fermer">✕</button>
            </div>

            ${screenshotHTML}

            <div class="modal-body">
                <p class="modal-desc">${desc}</p>
                ${videoHTML}
                <div class="modal-section-title">🛠️ STACK TECHNIQUE</div>
                <div class="modal-stack">${stackHTML}</div>
                ${hlHTML}
                <div class="modal-links">${liveHTML}</div>
            </div>
        </div>`;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modal.classList.add('open'));

    /* Fermer en cliquant hors de la box */
    modal.addEventListener('click', e => {
        if (e.target === modal) closeProjectModal();
    });

    /* Fermer avec Escape */
    document.addEventListener('keydown', _escListener);
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => modal.remove(), 300);
    document.removeEventListener('keydown', _escListener);
}

function _escListener(e) {
    if (e.key === 'Escape') closeProjectModal();
}

function _domainIcon(domain) {
    const icons = {
        web:'🌐', streaming:'📡', iot:'🔌', devops:'🖥️',
        securite:'🛡️', analyse:'📊', ia:'🤖', academique:'📚'
    };
    return icons[domain] || '📁';
}
