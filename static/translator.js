// translator.js - Système de traduction centralisé

class TranslationManager {
    constructor() {
        this.currentLang = this.getStoredLanguage() || 'fr';
        this.notificationTimeout = null;
        this.isTranslating = false;
        
        // Messages de notification
        this.notificationMessages = {
            fr: 'Traduction en cours...',
            en: 'Translating...',
            ru: 'Перевод...',
            de: 'Übersetze...'
        };

        // Traductions communes (navigation, footer, etc.)
        this.commonTranslations = {
            fr: {
                // Navigation
                'logo': 'PBM Portfolio',
                'nav.home': 'Accueil',
                'nav.electronics': 'Électronique',
                'nav.license': 'Permis',
                'nav.education': 'Cursus',
                'nav.skills': 'Compétences',
                'nav.sports': 'Sport',
                'nav.languages': 'Langues',
                'nav.analytics': 'Analytics',
                'nav.projects': 'Projets',
                'nav.contact': 'Contact',
                'nav.hobbies': 'Loisirs',
                'nav.about': 'À Propos',
                
                // Footer commun
                'footer.copyright': '© 2025 Paul Basthylle MASSE MASSE. Tous droits réservés.',
                'footer.developed': 'Développé avec passion ❤️',
                
                // Messages communs
                'loading': 'Chargement...',
                'error': 'Une erreur est survenue',
                'success': 'Opération réussie'
            },
            en: {
                // Navigation
                'logo': 'PBM Portfolio',
                'nav.home': 'Home',
                'nav.electronics': 'Electronics',
                'nav.license': 'License',
                'nav.education': 'Education',
                'nav.skills': 'Skills',
                'nav.sports': 'Sports',
                'nav.languages': 'Languages',
                'nav.analytics': 'Analytics',
                'nav.projects': 'Projects',
                'nav.contact': 'Contact',
                'nav.hobbies': 'Hobbies',
                'nav.about': 'About',
                
                // Footer commun
                'footer.copyright': '© 2025 Paul Basthylle MASSE MASSE. All rights reserved.',
                'footer.developed': 'Developed with passion ❤️',
                
                // Messages communs
                'loading': 'Loading...',
                'error': 'An error occurred',
                'success': 'Operation successful'
            },
            ru: {
                // Navigation
                'logo': 'Портфолио PBM',
                'nav.home': 'Главная',
                'nav.electronics': 'Электроника',
                'nav.license': 'Лицензия',
                'nav.education': 'Образование',
                'nav.skills': 'Навыки',
                'nav.sports': 'Спорт',
                'nav.languages': 'Языки',
                'nav.analytics': 'Аналитика',
                'nav.projects': 'Проекты',
                'nav.contact': 'Контакты',
                'nav.hobbies': 'Хобби',
                'nav.about': 'Обо мне',
                
                // Footer commun
                'footer.copyright': '© 2025 Paul Basthylle MASSE MASSE. Все права защищены.',
                'footer.developed': 'Разработано с любовью ❤️',
                
                // Messages communs
                'loading': 'Загрузка...',
                'error': 'Произошла ошибка',
                'success': 'Операция выполнена успешно'
            },
            de: {
                // Navigation
                'logo': 'PBM Portfolio',
                'nav.home': 'Startseite',
                'nav.electronics': 'Elektronik',
                'nav.license': 'Lizenz',
                'nav.education': 'Bildung',
                'nav.skills': 'Fähigkeiten',
                'nav.sports': 'Sport',
                'nav.languages': 'Sprachen',
                'nav.analytics': 'Analytics',
                'nav.projects': 'Projekte',
                'nav.contact': 'Kontakt',
                'nav.hobbies': 'Hobbys',
                'nav.about': 'Über mich',
                
                // Footer commun
                'footer.copyright': '© 2025 Paul Basthylle MASSE MASSE. Alle Rechte vorbehalten.',
                'footer.developed': 'Mit Leidenschaft entwickelt ❤️',
                
                // Messages communs
                'loading': 'Laden...',
                'error': 'Ein Fehler ist aufgetreten',
                'success': 'Vorgang erfolgreich'
            }
        };
        
        this.init();
    }

    // Initialisation du système
    init() {
        this.createNotificationElement();
        this.setupLanguageButtons();
        this.updateLanguageButtons();
        this.translateCommonElements();
        console.log(`🌐 Système de traduction initialisé ! Langue actuelle: ${this.currentLang}`);
    }

    // Créer l'élément de notification s'il n'existe pas
    createNotificationElement() {
        if (!document.getElementById('translationNotification')) {
            const notification = document.createElement('div');
            notification.className = 'translation-notification';
            notification.id = 'translationNotification';
            notification.innerHTML = `
                <i class="fas fa-language"></i>
                <span id="notificationText">Traduction en cours...</span>
            `;
            document.body.appendChild(notification);
        }
    }

    // Configuration des boutons de langue
    setupLanguageButtons() {
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = btn.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
        });
    }

    // Mise à jour visuelle des boutons de langue
    updateLanguageButtons() {
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === this.currentLang) {
                btn.classList.add('active');
            }
        });
    }

    // Obtenir la langue stockée
    getStoredLanguage() {
        try {
            return sessionStorage.getItem('selectedLanguage') || 'fr';
        } catch (error) {
            console.warn('SessionStorage non disponible, utilisation de la langue par défaut');
            return 'fr';
        }
    }

    // Stocker la langue sélectionnée
    storeLanguage(lang) {
        try {
            sessionStorage.setItem('selectedLanguage', lang);
        } catch (error) {
            console.warn('Impossible de stocker la langue dans sessionStorage');
        }
    }

    // Afficher la notification
    showNotification(lang) {
        const notification = document.getElementById('translationNotification');
        const notificationText = document.getElementById('notificationText');
        
        if (!notification || !notificationText) return;

        // Annuler le timeout précédent
        if (this.notificationTimeout) {
            clearTimeout(this.notificationTimeout);
        }

        notificationText.textContent = this.notificationMessages[lang] || this.notificationMessages['fr'];
        notification.classList.add('show');
        
        this.notificationTimeout = setTimeout(() => {
            notification.classList.remove('show');
        }, 2000);
    }

    // Simuler un appel API pour une expérience plus réaliste
    simulateTranslationAPI(lang) {
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, Math.random() * 800 + 200);
        });
    }

    // Traduire les éléments communs
    translateCommonElements(lang = this.currentLang) {
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            
            // Chercher d'abord dans les traductions communes
            if (this.commonTranslations[lang] && this.commonTranslations[lang][key]) {
                this.animateTranslation(element, this.commonTranslations[lang][key]);
            }
        });
    }

    // Traduire avec les traductions spécifiques à la page
    translateWithPageTranslations(pageTranslations, lang = this.currentLang) {
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            let translation = null;

            // Chercher d'abord dans les traductions spécifiques à la page
            if (pageTranslations[lang] && pageTranslations[lang][key]) {
                translation = pageTranslations[lang][key];
            }
            // Puis dans les traductions communes
            else if (this.commonTranslations[lang] && this.commonTranslations[lang][key]) {
                translation = this.commonTranslations[lang][key];
            }

            if (translation) {
                this.animateTranslation(element, translation);
            }
        });
    }

    // Animation de traduction
    animateTranslation(element, text) {
        element.classList.add('translating');
        setTimeout(() => {
            element.textContent = text;
            element.classList.remove('translating');
        }, 150);
    }

    // Changer de langue
    async switchLanguage(lang) {
        if (lang === this.currentLang || this.isTranslating) return;

        this.isTranslating = true;
        this.showNotification(lang);
        
        try {
            // Simuler un appel API
            await this.simulateTranslationAPI(lang);
            
            // Mettre à jour la langue actuelle
            this.currentLang = lang;
            this.storeLanguage(lang);
            this.updateLanguageButtons();
            
            // Déclencher l'événement personnalisé pour que les pages puissent réagir
            const event = new CustomEvent('languageChanged', {
                detail: { language: lang }
            });
            document.dispatchEvent(event);
            
            // Traduire les éléments communs
            this.translateCommonElements();

        } catch (error) {
            console.error('Erreur de traduction:', error);
            this.showErrorNotification();
        } finally {
            this.isTranslating = false;
        }
    }

    // Afficher une notification d'erreur
    showErrorNotification() {
        const notification = document.getElementById('translationNotification');
        const notificationText = document.getElementById('notificationText');
        
        if (!notification || !notificationText) return;

        notificationText.textContent = this.commonTranslations[this.currentLang]?.error || 'Erreur de traduction';
        notification.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
            notification.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        }, 3000);
    }

    // Méthode pour que les pages enregistrent leurs traductions spécifiques
    registerPageTranslations(pageTranslations) {
        // Écouter les changements de langue
        document.addEventListener('languageChanged', (event) => {
            this.translateWithPageTranslations(pageTranslations, event.detail.language);
        });

        // Traduire immédiatement avec la langue actuelle
        this.translateWithPageTranslations(pageTranslations, this.currentLang);
    }

    // Obtenir la langue actuelle
    getCurrentLanguage() {
        return this.currentLang;
    }

    // Obtenir les traductions communes
    getCommonTranslations() {
        return this.commonTranslations;
    }
}

// Créer l'instance globale du gestionnaire de traductions
window.translator = new TranslationManager();

// Initialisation automatique pour la navigation mobile (commune à toutes les pages)
document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }
});

// Export pour les modules si nécessaire
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TranslationManager;
}
