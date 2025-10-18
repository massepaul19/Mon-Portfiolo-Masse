// ================== CONFIGURATION EMAILJS ==================
const EMAILJS_CONFIG = {
    publicKey: 'JBxvRpj_xoYx1XIrA',        
    serviceId: 'service_4hbrkbi',           
    templateId: 'template_94gp3d9'
};

let emailJSInitialized = false;

// ================== INITIALISATION EMAILJS ==================
function initializeEmailJS() {
    try {
        if (typeof emailjs !== 'undefined') {
            emailjs.init(EMAILJS_CONFIG.publicKey);
            emailJSInitialized = true;
            return true;
        }
        return false;
    } catch (error) {
        return false;
    }
}

// ================== ENVOI EMAIL ==================
async function sendEmail(formData) {
    if (!emailJSInitialized) {
        throw new Error('EmailJS non initialisé');
    }

    const templateParams = {
        from_name: formData.from_name,
        from_email: formData.from_email,
        phone: formData.phone || 'Non renseigné',
        subject: formData.subject,
        message: formData.message,
        newsletter: formData.newsletter ? 'Oui' : 'Non',
        reply_to: formData.from_email
    };

    const response = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams
    );

    return response;
}

// ================== VALIDATION FORMULAIRE ==================
function validateForm(data) {
    if (!data.from_name || data.from_name.length < 2) {
        alert('Veuillez entrer votre nom complet (minimum 2 caractères)');
        return false;
    }
    
    if (!data.from_email) {
        alert('Veuillez entrer votre email');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.from_email)) {
        alert('Format d\'email invalide');
        return false;
    }
    
    if (!data.subject) {
        alert('Veuillez choisir un sujet');
        return false;
    }
    
    if (!data.message || data.message.length < 10) {
        alert('Veuillez entrer un message (minimum 10 caractères)');
        return false;
    }
    
    return true;
}

// ================== RÉCUPÉRATION DES DONNÉES ==================
function getFormData() {
    const form = document.getElementById('contactForm');
    if (!form) return {};
    
    return {
        from_name: form.from_name?.value?.trim() || '',
        from_email: form.from_email?.value?.trim() || '',
        phone: form.phone?.value?.trim() || '',
        subject: form.subject?.value || '',
        message: form.message?.value?.trim() || '',
        newsletter: form.newsletter?.checked || false
    };
}

// ================== GESTIONNAIRE PRINCIPAL ==================
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn.innerHTML;
    
    // État de chargement
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi...';
    
    try {
        // 1. Récupérer les données
        const formData = getFormData();
        
        // 2. Valider
        if (!validateForm(formData)) {
            return;
        }
        
        // 3. Envoyer
        if (emailJSInitialized) {
            await sendEmail(formData);
            
            // Succès
            alert('✅ Message envoyé avec succès !\nVous recevrez une réponse sous 24h.');
            document.getElementById('contactForm').reset();
        } else {
            throw new Error('Service email non disponible');
        }
        
    } catch (error) {
        // Fallback WhatsApp
        const useWhatsApp = confirm(`❌ Problème d'envoi email.\n\nVoulez-vous envoyer via WhatsApp ?`);
        if (useWhatsApp) {
            const formData = getFormData();
            sendViaWhatsApp(formData);
        }
        
    } finally {
        // Restaurer le bouton
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1000);
    }
}

// ================== WHATSAPP FALLBACK ==================
function sendViaWhatsApp(formData) {
    const message = `🌟 NOUVEAU MESSAGE - SITE WEB

👤 Nom: ${formData.from_name}
📧 Email: ${formData.from_email}
📞 Téléphone: ${formData.phone || 'Non fourni'}
📋 Sujet: ${formData.subject}

💬 Message:
${formData.message}

📰 Newsletter: ${formData.newsletter ? 'Inscription souhaitée' : 'Pas d\'inscription'}
⏰ Envoyé le ${new Date().toLocaleString('fr-FR')}

---
Envoyé depuis le formulaire de contact du site web`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/237673485193?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    alert('📱 WhatsApp ouvert avec votre message pré-rempli !');
}

// ================== FONCTION WHATSAPP DIRECTE ==================
function openWhatsApp(customMessage = '') {
    const defaultMessage = 'Bonjour Paul ! Je vous contacte depuis votre site web portfolio. 😊';
    const message = encodeURIComponent(customMessage || defaultMessage);
    const whatsappURL = `https://wa.me/237673485193?text=${message}`;
    window.open(whatsappURL, '_blank');
}

// ================== CHARGEMENT CARTE GOOGLE ==================
function loadGoogleMap() {
    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;
    
    const iframe = document.createElement('iframe');
    iframe.width = '100%';
    iframe.height = '400';
    iframe.style.border = '0';
    iframe.loading = 'lazy';
    iframe.allowfullscreen = '';
    // URL simplifiée qui pointe vers Etoug-Ebe
    iframe.src = 'https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=Etoug-Ebe,Yaoundé,Cameroon&zoom=15';
    
    // Alternative sans API key (recherche directe)
    iframe.src = 'https://maps.google.com/maps?q=Etoug-Ebe,+Yaoundé,+Cameroon&t=&z=15&ie=UTF8&iwloc=&output=embed';
    
    mapContainer.innerHTML = '';
    mapContainer.appendChild(iframe);
}
// ================== INITIALISATION ==================
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser EmailJS
    initializeEmailJS();
    
    // Configurer le formulaire
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
    
    // Animations fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });
});
