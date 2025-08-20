// ================================================================
// NOUVEAU FICHIER : static/auto-translator.js
// ================================================================
// Ce script traduit AUTOMATIQUEMENT toute la page sans data-translate

class AutoTranslator {
    constructor() {
        this.currentLang = localStorage.getItem('preferredLanguage') || 'fr';
        this.translations = {};
        this.originalTexts = new Map(); // Stocker les textes originaux
        this.init();
    }

    async init() {
        try {
            await this.loadTranslations();
            this.createLanguageSwitcher();
            this.scanAndStoreOriginalTexts();
            this.applyAutoTranslation();
            document.documentElement.lang = this.currentLang;
        } catch (error) {
            console.error('Erreur AutoTranslator:', error);
        }
    }

    async loadTranslations() {
        try {
            const [frResponse, enResponse] = await Promise.all([
                fetch('./translations/fr.json'),
                fetch('./translations/en.json')
            ]);
            
            this.translations = {
                fr: await frResponse.json(),
                en: await enResponse.json()
            };
        } catch (error) {
            console.error('Erreur chargement:', error);
        }
    }

    createLanguageSwitcher() {
        if (document.querySelector('.language-switcher')) return;
        
        const switcher = document.createElement('div');
        switcher.className = 'language-switcher';
        switcher.innerHTML = `
            <button class="lang-btn ${this.currentLang === 'fr' ? 'active' : ''}" 
                    onclick="autoTranslator.switchLanguage('fr')" data-lang="fr">
                🇫🇷 FR
            </button>
            <button class="lang-btn ${this.currentLang === 'en' ? 'active' : ''}" 
                    onclick="autoTranslator.switchLanguage('en')" data-lang="en">
                🇬🇧 EN
            </button>
        `;
        
        document.body.appendChild(switcher);
    }

    // Scanner tous les textes de la page et les stocker
    scanAndStoreOriginalTexts() {
        const textElements = this.getAllTextElements();
        
        textElements.forEach((element, index) => {
            const originalText = element.textContent.trim();
            if (originalText && originalText.length > 0) {
                // Créer un ID unique pour cet élément
                const elementId = `auto-translate-${index}`;
                element.setAttribute('data-auto-translate-id', elementId);
                
                // Stocker le texte original
                this.originalTexts.set(elementId, originalText);
            }
        });
    }

    // Obtenir tous les éléments contenant du texte
    getAllTextElements() {
        const elements = [];
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_ELEMENT,
            {
                acceptNode: (node) => {
                    // Ignorer les scripts, styles et le sélecteur de langue
                    if (node.tagName === 'SCRIPT' || 
                        node.tagName === 'STYLE' || 
                        node.classList.contains('language-switcher')) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    
                    // Prendre seulement les éléments avec du texte direct (pas d'enfants)
                    if (node.children.length === 0 && node.textContent.trim()) {
                        return NodeFilter.FILTER_ACCEPT;
                    }
                    
                    return NodeFilter.FILTER_SKIP;
                }
            }
        );

        let node;
        while (node = walker.nextNode()) {
            elements.push(node);
        }
        
        return elements;
    }

    switchLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('preferredLanguage', lang);
        document.documentElement.lang = lang;
        
        // Mettre à jour les boutons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        
        this.applyAutoTranslation();
    }

    applyAutoTranslation() {
        // Parcourir tous les éléments stockés
        this.originalTexts.forEach((originalText, elementId) => {
            const element = document.querySelector(`[data-auto-translate-id="${elementId}"]`);
            if (!element) return;

            if (this.currentLang === 'fr') {
                // Revenir au texte original français
                element.textContent = originalText;
            } else {
                // Traduire en anglais
                const translation = this.findTranslation(originalText);
                if (translation) {
                    element.textContent = translation;
                }
            }
        });

        // Mettre à jour le titre de la page
        if (document.title && this.currentLang === 'en') {
            const titleTranslation = this.findTranslation(document.title);
            if (titleTranslation) {
                document.title = titleTranslation;
            }
        } else if (this.currentLang === 'fr') {
            // Remettre le titre original (vous devrez l'adapter)
            document.title = this.getOriginalPageTitle();
        }
    }

    // Chercher la traduction dans les fichiers JSON
    findTranslation(originalText) {
        const cleanText = originalText.trim();
        
        // Chercher dans toutes les sections des traductions
        for (const section in this.translations.fr) {
            for (const key in this.translations.fr[section]) {
                if (typeof this.translations.fr[section][key] === 'string') {
                    if (this.translations.fr[section][key] === cleanText) {
                        return this.translations.en[section][key];
                    }
                } else if (typeof this.translations.fr[section][key] === 'object') {
                    // Pour les sous-sections
                    for (const subKey in this.translations.fr[section][key]) {
                        if (this.translations.fr[section][key][subKey] === cleanText) {
                            return this.translations.en[section][key][subKey];
                        }
                    }
                }
            }
        }
        
        return null; // Pas de traduction trouvée
    }

    // Obtenir le titre original de la page (à adapter selon vos pages)
    getOriginalPageTitle() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        const pageTitles = {
            'index.html': 'Bastille - Développeur Web & Sécurité',
            'competences.html': 'Mes Compétences',
            'contact.html': 'Me Contacter',
            'cursus.html': 'Mon Parcours',
            'electronique.html': 'Projets Électronique',
            'sport.html': 'Sports',
            'langues.html': 'Langues'
        };
        
        return pageTitles[currentPage] || document.title;
    }
}

// Initialiser le traducteur automatique
let autoTranslator;
document.addEventListener('DOMContentLoaded', () => {
    autoTranslator = new AutoTranslator();
});

