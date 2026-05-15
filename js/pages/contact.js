/* ============================================================
   js/pages/contact.js
   Logique page Contact — EmailJS + WhatsApp + Google Maps
   ============================================================ */

const EMAILJS_CONFIG = {
    publicKey:  'JBxvRpj_xoYx1XIrA',
    serviceId:  'service_4hbrkbi',
    templateId: 'template_94gp3d9'
};
let emailJSInitialized = false;

/* ── Init EmailJS ────────────────────────────────────────── */
function initEmailJS() {
    try {
        if (typeof emailjs !== 'undefined') {
            emailjs.init(EMAILJS_CONFIG.publicKey);
            emailJSInitialized = true;
        }
    } catch (e) {}
}

/* ── Feedback visuel ─────────────────────────────────────── */
function showError(msg) {
    const el = document.getElementById('formError');
    const ok = document.getElementById('formSuccess');
    if (el) { el.textContent = msg; el.style.display = 'block'; }
    if (ok) ok.style.display = 'none';
    el && el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function showSuccess(msg) {
    const el  = document.getElementById('formSuccess');
    const err = document.getElementById('formError');
    if (el) {
        el.textContent = msg || 'Message envoyé ! Je vous répondrai sous 24h.';
        el.style.display = 'block';
        setTimeout(() => el.style.display = 'none', 6000);
    }
    if (err) err.style.display = 'none';
}

/* ── Récupération données formulaire ─────────────────────── */
function getFormData() {
    return {
        from_name:  document.getElementById('from_name')?.value?.trim()  || '',
        from_email: document.getElementById('from_email')?.value?.trim() || '',
        phone:      document.getElementById('phone')?.value?.trim()      || '',
        subject:    document.getElementById('subject')?.value            || '',
        message:    document.getElementById('message')?.value?.trim()    || '',
        newsletter: document.getElementById('newsletter')?.checked       || false
    };
}

/* ── Validation ──────────────────────────────────────────── */
function validateForm(data) {
    if (!data.from_name || data.from_name.length < 2) {
        showError('Veuillez entrer votre nom complet (min. 2 caractères).');
        return false;
    }
    if (!data.from_email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.from_email)) {
        showError('Adresse email invalide.');
        return false;
    }
    if (!data.subject) {
        showError('Veuillez choisir un sujet.');
        return false;
    }
    if (!data.message || data.message.length < 10) {
        showError('Message trop court (minimum 10 caractères).');
        return false;
    }
    return true;
}

/* ── Soumission ──────────────────────────────────────────── */
async function handleFormSubmit(e) {
    e.preventDefault();
    const btn  = document.getElementById('submitBtn');
    if (!btn) return;
    const orig = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Envoi en cours...';

    try {
        const data = getFormData();
        if (!validateForm(data)) return;

        if (emailJSInitialized) {
            await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
                from_name:  data.from_name,
                from_email: data.from_email,
                phone:      data.phone || 'Non renseigné',
                subject:    data.subject,
                message:    data.message,
                newsletter: data.newsletter ? 'Oui' : 'Non',
                reply_to:   data.from_email
            });
            showSuccess('Message envoyé avec succès ! Je vous répondrai sous 24h.');
            document.getElementById('contactForm')?.reset();
        } else {
            throw new Error('EmailJS non disponible');
        }
    } catch (err) {
        const useWA = confirm('Problème lors de l\'envoi.\nVoulez-vous envoyer via WhatsApp à la place ?');
        if (useWA) sendViaWhatsApp(getFormData());
    } finally {
        setTimeout(() => { btn.disabled = false; btn.innerHTML = orig; }, 2000);
    }
}

/* ── WhatsApp fallback ───────────────────────────────────── */
function sendViaWhatsApp(data) {
    data = data || {};
    const msg = [
        'Message depuis le portfolio',
        '',
        'Nom : '    + (data.from_name  || ''),
        'Email : '  + (data.from_email || ''),
        'Tel : '    + (data.phone      || 'Non fourni'),
        'Sujet : '  + (data.subject    || ''),
        '',
        'Message :',
        data.message || '',
        '',
        'Newsletter : ' + (data.newsletter ? 'Oui' : 'Non'),
        'Envoyé le ' + new Date().toLocaleString('fr-FR')
    ].join('\n');
    window.open('https://wa.me/237673485193?text=' + encodeURIComponent(msg), '_blank');
}

/* Exposer pour usage externe (bouton sidebar) */
function openWhatsApp(msg) {
    const text = msg || 'Bonjour Paul, je vous contacte depuis votre portfolio.';
    window.open('https://wa.me/237673485193?text=' + encodeURIComponent(text), '_blank');
}
window.openWhatsApp = openWhatsApp;

/* ── Carte Google Maps ───────────────────────────────────── */
function loadGoogleMap() {
    const placeholder = document.getElementById('mapPlaceholder');
    const container   = document.getElementById('map');
    if (!container) return;

    if (placeholder) placeholder.style.display = 'none';

    const iframe = document.createElement('iframe');
    iframe.src    = 'https://maps.google.com/maps?q=Etoug-Ebe,+Yaound%C3%A9,+Cameroon&z=15&output=embed';
    iframe.width  = '100%';
    iframe.height = '240';
    iframe.style.border = '0';
    iframe.loading = 'lazy';
    container.innerHTML = '';
    container.appendChild(iframe);
}
window.loadGoogleMap = loadGoogleMap;

/* ── Traductions page contact ────────────────────────────── */
const PAGE_TRANSLATIONS = {
    fr: {
        'contact.tag': 'Contact',
        'contact.title': 'Travaillons ensemble',
        'contact.subtitle': 'Une idée de projet ? Une collaboration ? Écrivez-moi.',
        'contact.info_title': 'Coordonnées',
        'contact.label_loc': 'Localisation', 'contact.val_loc': 'Etoug-Ebe, Yaoundé, Cameroun',
        'contact.availability': 'Disponible pour nouveaux projets',
        'contact.btn_wa': 'Contacter sur WhatsApp',
        'contact.social_title': 'Retrouvez-moi sur',
        'contact.map_loc': 'Etoug-Ebe, Yaoundé, Cameroun',
        'contact.map_load': 'Charger la carte',
        'contact.map_route': 'Itinéraire', 'contact.map_view': 'Google Maps',
        'contact.form_title': 'Envoyer un message',
        'contact.form_subtitle': 'Remplissez le formulaire, je vous répondrai sous 24h.',
        'contact.label_name': 'Nom complet *', 'contact.label_email': 'Email *',
        'contact.label_phone': 'Téléphone', 'contact.label_subject': 'Sujet *',
        'contact.opt_default': 'Choisissez un sujet',
        'contact.opt_collab': 'Proposition de collaboration',
        'contact.opt_job': "Opportunité d'emploi",
        'contact.opt_project': 'Discussion de projet',
        'contact.opt_tech': 'Consultation technique',
        'contact.opt_training': 'Formation / Enseignement',
        'contact.opt_arduino': 'Projet Arduino / IoT',
        'contact.opt_other': 'Autre',
        'contact.label_message': 'Message *',
        'contact.newsletter': 'Je souhaite recevoir des nouvelles sur les projets',
        'contact.btn_send': 'Envoyer le message',
        'contact.hours_label': 'Disponibilité', 'contact.hours': 'Lun – Ven : 8h – 18h',
        'contact.reply_label': 'Délai de réponse', 'contact.reply': 'Sous 24h en général',
        'contact.langs_label': 'Langues', 'contact.langs': 'FR · EN · RU · DE'
    },
    en: {
        'contact.tag': 'Contact',
        'contact.title': 'Work Together',
        'contact.subtitle': 'Project idea? Collaboration? Write to me.',
        'contact.info_title': 'Contact Info',
        'contact.label_loc': 'Location', 'contact.val_loc': 'Etoug-Ebe, Yaounde, Cameroon',
        'contact.availability': 'Available for new projects',
        'contact.btn_wa': 'Contact on WhatsApp',
        'contact.social_title': 'Find me on',
        'contact.map_loc': 'Etoug-Ebe, Yaounde, Cameroon',
        'contact.map_load': 'Load Map',
        'contact.map_route': 'Directions', 'contact.map_view': 'Google Maps',
        'contact.form_title': 'Send a Message',
        'contact.form_subtitle': 'Fill the form, I will reply within 24h.',
        'contact.label_name': 'Full Name *', 'contact.label_email': 'Email *',
        'contact.label_phone': 'Phone', 'contact.label_subject': 'Subject *',
        'contact.opt_default': 'Choose a subject',
        'contact.opt_collab': 'Collaboration Proposal',
        'contact.opt_job': 'Job Opportunity',
        'contact.opt_project': 'Project Discussion',
        'contact.opt_tech': 'Technical Consultation',
        'contact.opt_training': 'Training / Education',
        'contact.opt_arduino': 'Arduino / IoT Project',
        'contact.opt_other': 'Other',
        'contact.label_message': 'Message *',
        'contact.newsletter': 'Stay informed about new projects',
        'contact.btn_send': 'Send Message',
        'contact.hours_label': 'Availability', 'contact.hours': 'Mon – Fri: 8am – 6pm',
        'contact.reply_label': 'Response time', 'contact.reply': 'Usually within 24h',
        'contact.langs_label': 'Languages', 'contact.langs': 'FR · EN · RU · DE'
    },
    ru: {
        'contact.tag': 'Контакт',
        'contact.title': 'Давайте работать вместе',
        'contact.subtitle': 'Идея проекта? Напишите мне.',
        'contact.info_title': 'Контакты',
        'contact.label_loc': 'Местоположение', 'contact.val_loc': 'Этуг-Эбе, Яунде, Камерун',
        'contact.availability': 'Доступен для новых проектов',
        'contact.btn_wa': 'Написать в WhatsApp',
        'contact.social_title': 'Найдите меня в',
        'contact.map_loc': 'Этуг-Эбе, Яунде, Камерун',
        'contact.map_load': 'Загрузить карту',
        'contact.map_route': 'Маршрут', 'contact.map_view': 'Google Maps',
        'contact.form_title': 'Отправить сообщение',
        'contact.form_subtitle': 'Заполните форму, отвечу в течение 24 часов.',
        'contact.label_name': 'Полное имя *', 'contact.label_email': 'Email *',
        'contact.label_phone': 'Телефон', 'contact.label_subject': 'Тема *',
        'contact.opt_default': 'Выберите тему',
        'contact.opt_collab': 'Предложение о сотрудничестве',
        'contact.opt_job': 'Вакансия',
        'contact.opt_project': 'Обсуждение проекта',
        'contact.opt_tech': 'Техническая консультация',
        'contact.opt_training': 'Обучение',
        'contact.opt_arduino': 'Проект Arduino / IoT',
        'contact.opt_other': 'Другое',
        'contact.label_message': 'Сообщение *',
        'contact.newsletter': 'Получать новости о проектах',
        'contact.btn_send': 'Отправить',
        'contact.hours_label': 'Доступность', 'contact.hours': 'Пн – Пт: 8:00 – 18:00',
        'contact.reply_label': 'Время ответа', 'contact.reply': 'Обычно в течение 24 часов',
        'contact.langs_label': 'Языки', 'contact.langs': 'FR · EN · RU · DE'
    },
    de: {
        'contact.tag': 'Kontakt',
        'contact.title': 'Zusammenarbeiten',
        'contact.subtitle': 'Projektidee? Schreiben Sie mir.',
        'contact.info_title': 'Kontaktdaten',
        'contact.label_loc': 'Standort', 'contact.val_loc': 'Etoug-Ebe, Yaoundé, Kamerun',
        'contact.availability': 'Für neue Projekte verfügbar',
        'contact.btn_wa': 'WhatsApp schreiben',
        'contact.social_title': 'Finden Sie mich auf',
        'contact.map_loc': 'Etoug-Ebe, Yaoundé, Kamerun',
        'contact.map_load': 'Karte laden',
        'contact.map_route': 'Route', 'contact.map_view': 'Google Maps',
        'contact.form_title': 'Nachricht senden',
        'contact.form_subtitle': 'Formular ausfüllen, Antwort innerhalb 24h.',
        'contact.label_name': 'Vollst. Name *', 'contact.label_email': 'E-Mail *',
        'contact.label_phone': 'Telefon', 'contact.label_subject': 'Betreff *',
        'contact.opt_default': 'Thema wählen',
        'contact.opt_collab': 'Zusammenarbeitsvorschlag',
        'contact.opt_job': 'Jobangebot',
        'contact.opt_project': 'Projektbesprechung',
        'contact.opt_tech': 'Technische Beratung',
        'contact.opt_training': 'Schulung',
        'contact.opt_arduino': 'Arduino / IoT Projekt',
        'contact.opt_other': 'Andere',
        'contact.label_message': 'Nachricht *',
        'contact.newsletter': 'Über neue Projekte informiert bleiben',
        'contact.btn_send': 'Nachricht senden',
        'contact.hours_label': 'Verfügbarkeit', 'contact.hours': 'Mo – Fr: 8 – 18 Uhr',
        'contact.reply_label': 'Antwortzeit', 'contact.reply': 'Meist innerhalb 24h',
        'contact.langs_label': 'Sprachen', 'contact.langs': 'FR · EN · RU · DE'
    }
};

/* ── Init ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    initEmailJS();

    /* Formulaire */
    const form = document.getElementById('contactForm');
    if (form) form.addEventListener('submit', handleFormSubmit);

    /* Traductions */
    if (window.translator?.registerPageTranslations) {
        window.translator.registerPageTranslations(PAGE_TRANSLATIONS);
    }

    /* Animations fade-in sur les éléments de la page */
    const fadeObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                fadeObs.unobserve(e.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in-up, .fade-in').forEach(el => fadeObs.observe(el));
});
