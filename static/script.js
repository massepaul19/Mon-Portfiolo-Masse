// ==================== VARIABLES GLOBALES ====================
let isScrolling = false;
let currentPage = window.location.pathname.split('/').pop() || 'index.html';

// ==================== INITIALISATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeNavigation();
    initializeSkillBars();
    initializeContactForm();
    initializeScrollEffects();
    initializeIntersectionObserver();
    initializeLazyLoading();
    setActiveNavigation();
    initializePageSpecificFeatures();
});

// ==================== NAVIGATION MULTI-PAGES ====================
function setActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname;
    const currentFile = currentPath.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentFile || (currentFile === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

function initializePageSpecificFeatures() {
    const page = currentPage.replace('.html', '');
    
    switch(page) {
        case 'index':
            initializeHomePage();
            break;
        case 'contact':
            initializeContactPage();
            break;
        case 'competences':
            initializeSkillsPage();
            break;
        case 'projets':
            initializeProjectsPage();
            break;
        default:
            initializeGenericPage();
    }
}

function initializeHomePage() {
    const quickLinks = document.querySelectorAll('.quick-link');
    quickLinks.forEach((link, index) => {
        link.style.animationDelay = `${index * 0.1}s`;
        link.classList.add('fade-in');
    });
}

function initializeContactPage() {
    initializeFormValidation();
    initializeStatusIndicator();
}

function initializeSkillsPage() {
    setTimeout(() => {
        animateAllSkillBars();
    }, 500);
}

function initializeProjectsPage() {
    initializeProjectFilters();
    initializeProjectModals();
}

function initializeGenericPage() {
    console.log(`Page ${currentPage} initialisée`);
}

// ==================== ANIMATIONS AU CHARGEMENT ====================
function initializeAnimations() {
    // Animation de la photo de profil
    const profilePhoto = document.querySelector('.profile-photo');
    if (profilePhoto) {
        profilePhoto.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        profilePhoto.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    // Animation des cartes au survol
    const cards = document.querySelectorAll('.content-card, .project-card, .interest-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Animation des liens rapides
    const quickLinks = document.querySelectorAll('.quick-link');
    quickLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });
}

// ==================== NAVIGATION ====================
function initializeNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const nav = document.querySelector('nav');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    // Toggle mobile menu
    mobileToggle?.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        
        // Animation de l'icône hamburger
        const icon = mobileToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
        
        // Empêcher le scroll quand le menu est ouvert
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Fermer le menu mobile quand on clique sur un lien
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Fermer le menu mobile quand on clique en dehors
    document.addEventListener('click', function(event) {
        const isClickInsideNav = nav.contains(event.target);
        
        if (!isClickInsideNav && navLinks.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // Navigation fluide pour les ancres
    initializeSmoothScroll();

    // Keyboard navigation
    initializeKeyboardNavigation();

    // Preload navigation links
    preloadNavigationLinks();

    function closeMobileMenu() {
        navLinks.classList.remove('active');
        const icon = mobileToggle?.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
        document.body.style.overflow = '';
    }
}

function initializeSmoothScroll() {
    // Navigation fluide pour les ancres
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initializeKeyboardNavigation() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    
    document.addEventListener('keydown', function(event) {
        // Échapper pour fermer le menu mobile
        if (event.key === 'Escape' && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = mobileToggle?.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
            document.body.style.overflow = '';
            mobileToggle?.focus();
        }

        // Entrée pour activer le toggle mobile
        if (event.key === 'Enter' && event.target === mobileToggle) {
            event.preventDefault();
            mobileToggle.click();
        }
    });
}

function preloadNavigationLinks() {
    const navLinksItems = document.querySelectorAll('.nav-links a');
    
    navLinksItems.forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('http') && 
            !href.startsWith('mailto') && !href.startsWith('tel')) {
            const linkElement = document.createElement('link');
            linkElement.rel = 'prefetch';
            linkElement.href = href;
            document.head.appendChild(linkElement);
        }
    });
}

function updateActiveNavLink() {
    if (isScrolling) return;
    
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    let currentSection = '';
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ==================== BARRES DE COMPÉTENCES ====================
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const animateSkillBar = (bar) => {
        const width = bar.getAttribute('data-width');
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width + '%';
        }, 200);
    };

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBars = entry.target.querySelectorAll('.skill-progress');
                skillBars.forEach((bar, index) => {
                    setTimeout(() => {
                        animateSkillBar(bar);
                    }, index * 200);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const skillsSection = document.querySelector('#competences');
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }
}

function animateAllSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar, index) => {
        setTimeout(() => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        }, index * 100);
    });
}

// ==================== FORMULAIRE DE CONTACT ====================
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
        
        // Animation des champs au focus
        const formInputs = contactForm.querySelectorAll('input, textarea, select');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentNode.classList.add('focused');
                this.style.borderColor = 'var(--primary-color)';
                this.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
            });
            
            input.addEventListener('blur', function() {
                this.parentNode.classList.remove('focused');
                if (!this.value) {
                    this.style.borderColor = '#e1e5e9';
                    this.style.boxShadow = 'none';
                }
            });

            // Validation en temps réel
            input.addEventListener('input', function() {
                validateField(this);
            });
        });
    }
}

function initializeFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    // Validation en temps réel pour email
    const emailInput = form.querySelector('#email');
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const email = this.value;
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            
            if (email && !isValid) {
                this.setCustomValidity('Format d\'email invalide');
                this.classList.add('invalid');
            } else {
                this.setCustomValidity('');
                this.classList.remove('invalid');
            }
        });
    }

    // Validation pour téléphone
    const phoneInput = form.querySelector('#telephone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            const phone = this.value;
            const isValid = /^[\+]?[0-9\s\-\(\)]{10,}$/.test(phone);
            
            if (phone && !isValid) {
                this.setCustomValidity('Format de téléphone invalide');
                this.classList.add('invalid');
            } else {
                this.setCustomValidity('');
                this.classList.remove('invalid');
            }
        });
    }
}

function validateField(field) {
    const value = field.value.trim();

    // Nettoyage des classes précédentes
    field.classList.remove('valid', 'invalid');

    if (field.required && !value) {
        field.classList.add('invalid');
        return false;
    }

    if (value) {
        field.classList.add('valid');
    }

    return true;
}

async function handleFormSubmission(e) {
    e.preventDefault();
    
    const submitBtn = e.target.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    // Validation finale
    const form = e.target;
    const formData = new FormData(form);
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('invalid');
            isValid = false;
        }
    });

    if (!isValid) {
        showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }
    
    // Animation du bouton
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    submitBtn.disabled = true;
    
    // Préparation des données
    const data = {
        nom: formData.get('nom'),
        email: formData.get('email'),
        telephone: formData.get('telephone'),
        sujet: formData.get('sujet'),
        message: formData.get('message'),
        newsletter: formData.get('newsletter') === 'on'
    };
    
    try {
        // Envoi vers le serveur Flask
        const response = await fetch('/send_email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams(data)
        });

        if (response.ok) {
            showNotification('Message envoyé avec succès! Je vous répondrai bientôt.', 'success');
            form.reset();
            
            // Animation de succès
            submitBtn.style.backgroundColor = '#28a745';
            setTimeout(() => {
                submitBtn.style.backgroundColor = '';
            }, 2000);
        } else {
            throw new Error('Erreur serveur');
        }
        
    } catch (error) {
        console.error('Erreur:', error);
        showNotification('Erreur lors de l\'envoi. Veuillez réessayer ou me contacter directement.', 'error');
    } finally {
        // Restauration du bouton
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1000);
    }
}

function initializeStatusIndicator() {
    const statusDot = document.querySelector('.status-dot');
    if (statusDot) {
        fetch('/api/status')
            .then(response => response.json())
            .then(data => {
                if (data.status === 'online') {
                    statusDot.classList.add('available');
                }
            })
            .catch(() => {
                statusDot.classList.remove('available');
                statusDot.classList.add('busy');
            });
    }
}

// ==================== NOTIFICATIONS ====================
function showNotification(message, type = 'info') {
    // Suppression des notifications précédentes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());

    // Création de la notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'error' ? 'fa-exclamation-circle' : 
                 'fa-info-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Styles CSS dynamiques
    const colors = {
        success: { bg: '#d4edda', color: '#155724', border: '#c3e6cb' },
        error: { bg: '#f8d7da', color: '#721c24', border: '#f5c6cb' },
        info: { bg: '#d1ecf1', color: '#0c5460', border: '#bee5eb' }
    };
    
    const colorScheme = colors[type] || colors.info;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colorScheme.bg};
        color: ${colorScheme.color};
        border: 1px solid ${colorScheme.border};
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-family: Arial, sans-serif;
        font-size: 14px;
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Fermeture automatique et manuelle
    const closeNotification = () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    };
    
    notification.querySelector('.notification-close').addEventListener('click', closeNotification);
    setTimeout(closeNotification, 6000);
}

// ==================== EFFETS DE SCROLL ====================
function initializeScrollEffects() {
    let ticking = false;
    let lastScrollTop = 0;
    const scrollThreshold = 10;
    const nav = document.querySelector('nav');
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax sur l'accueil
        const hero = document.querySelector('#accueil');
        if (hero && scrolled < hero.offsetHeight) {
            hero.style.transform = `translateY(${rate}px)`;
        }
        
        // Effet sur la navigation
        if (nav) {
            // Ajouter classe scrolled après 50px
            if (scrolled > 50) {
                nav.classList.add('scrolled');
                nav.style.background = 'rgba(255, 255, 255, 0.98)';
                nav.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
            } else {
                nav.classList.remove('scrolled');
                nav.style.background = 'rgba(255, 255, 255, 0.95)';
                nav.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
            }

            // Masquer/afficher navigation sur scroll
            if (Math.abs(lastScrollTop - scrolled) > scrollThreshold) {
                if (scrolled > lastScrollTop && scrolled > 200) {
                    // Scroll down - cache la nav
                    nav.style.transform = 'translateY(-100%)';
                } else {
                    // Scroll up - montre la nav
                    nav.style.transform = 'translateY(0)';
                }
                lastScrollTop = scrolled <= 0 ? 0 : scrolled;
            }
        }
        
        // Mise à jour de la navigation active
        updateActiveNavLink();
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });
}

// ==================== INTERSECTION OBSERVER ====================
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animations spéciales pour certains éléments
                if (entry.target.classList.contains('timeline-item')) {
                    entry.target.style.animationDelay = '0.2s';
                }
                
                if (entry.target.classList.contains('project-card')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 0.1;
                    entry.target.style.animationDelay = `${delay}s`;
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    const elementsToObserve = document.querySelectorAll(
        '.content-card, .project-card, .interest-card, .timeline-item, .language-card, .contact-info, .contact-form, .fade-in'
    );
    
    elementsToObserve.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ==================== FONCTIONS UTILITAIRES ====================
function initializeProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Mise à jour des boutons actifs
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrage des projets
            projectCards.forEach(card => {
                if (filter === 'all' || card.classList.contains(filter)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initializeProjectModals() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectData = {
                title: this.querySelector('h3').textContent,
                description: this.querySelector('p').textContent,
                image: this.querySelector('.image-placeholder').textContent
            };
            
            openProjectModal(projectData);
        });
    });
}

function openProjectModal(projectData) {
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <h2>${projectData.title}</h2>
            <div class="modal-image">${projectData.image}</div>
            <p>${projectData.description}</p>
            <div class="modal-actions">
                <button class="btn-modal">Voir le code</button>
                <button class="btn-modal">Demo live</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    // Fermeture du modal
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// ==================== LAZY LOADING ====================
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ==================== RESIZE HANDLER ==================== 
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        // Réinitialiser le menu mobile sur desktop
        const navLinks = document.getElementById('nav-links');
        const mobileToggle = document.getElementById('mobile-toggle');
        
        navLinks?.classList.remove('active');
        const icon = mobileToggle?.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
        document.body.style.overflow = '';
    }
});

// ==================== GESTION DES ERREURS ====================
window.addEventListener('error', function(e) {
    console.error('Erreur JavaScript:', e.error);
});

// ==================== UTILS POUR DEBUG ==================== 
function debugNavigation() {
    console.log('Navigation Debug Info:');
    console.log('Current page:', window.location.pathname);
    console.log('Nav links:', document.querySelectorAll('.nav-links a'));
    console.log('Mobile toggle:', document.getElementById('mobile-toggle'));
    console.log('Nav element:', document.querySelector('nav'));
}
