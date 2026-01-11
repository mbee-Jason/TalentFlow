// Initialisation lorsque le DOM est chargé
document.addEventListener('DOMContentLoaded', function() {
    // Initialisation des composants
    initMobileMenu();
    initParticles();
    initJobCards();
    initCompanySlider();
    initScrollAnimations();
    initBackToTop();
    initCounters();
    initFilterButtons();
});

// Menu mobile
function initMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fermer le menu en cliquant sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Particules animées
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Position aléatoire
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Taille aléatoire
        const size = Math.random() * 5 + 2;
        
        // Durée d'animation aléatoire
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        // Style des particules
        particle.style.position = 'absolute';
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = 'rgba(67, 97, 238, 0.2)';
        particle.style.borderRadius = '50%';
        particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        
        particlesContainer.appendChild(particle);
    }
}

// Génération des cartes d'offres d'emploi
function initJobCards() {
    const jobsContainer = document.getElementById('jobs-container');
    const jobs = [
        {
            id: 1,
            title: "Développeur Fullstack Senior",
            company: "TechVision",
            logo: "fas fa-code",
            salary: "80-100K€",
            location: "Paris / Remote",
            type: "CDI",
            tags: ["React", "Node.js", "MongoDB"],
            category: "tech"
        },
        {
            id: 2,
            title: "Product Manager",
            company: "InnovateCo",
            logo: "fas fa-chart-line",
            salary: "85-110K€",
            location: "Lyon",
            type: "CDI",
            tags: ["Product", "Agile", "UX"],
            category: "tech"
        },
        {
            id: 3,
            title: "Data Scientist",
            company: "DataSphere",
            logo: "fas fa-database",
            salary: "75-95K€",
            location: "Remote",
            type: "CDI",
            tags: ["Python", "ML", "TensorFlow"],
            category: "tech"
        },
        {
            id: 4,
            title: "Chef de Projet Marketing",
            company: "BrandBoost",
            logo: "fas fa-bullhorn",
            salary: "65-85K€",
            location: "Marseille",
            type: "CDI",
            tags: ["Digital", "SEO", "Content"],
            category: "marketing"
        },
        {
            id: 5,
            title: "Designer UX/UI",
            company: "CreativeMinds",
            logo: "fas fa-paint-brush",
            salary: "55-75K€",
            location: "Remote",
            type: "Freelance",
            tags: ["Figma", "Prototype", "Research"],
            category: "design"
        },
        {
            id: 6,
            title: "Analyste Financier",
            company: "CapitalPlus",
            logo: "fas fa-chart-pie",
            salary: "70-90K€",
            location: "Paris",
            type: "CDI",
            tags: ["Finance", "Excel", "Analysis"],
            category: "finance"
        }
    ];
    
    // Générer les cartes d'emploi
    jobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        jobCard.dataset.category = job.category;
        
        jobCard.innerHTML = `
            <div class="job-header">
                <div class="job-company-logo">
                    <i class="${job.logo}"></i>
                </div>
                <div>
                    <h3 class="job-title">${job.title}</h3>
                    <p class="job-company">${job.company}</p>
                </div>
            </div>
            
            <div class="job-meta">
                <span class="job-tag salary">
                    <i class="fas fa-euro-sign"></i> ${job.salary}
                </span>
                <span class="job-tag">
                    <i class="fas fa-map-marker-alt"></i> ${job.location}
                </span>
                <span class="job-tag">${job.type}</span>
                ${job.location.includes('Remote') ? '<span class="job-tag remote">Remote</span>' : ''}
            </div>
            
            <div class="job-tags">
                ${job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
            </div>
            
            <div class="job-footer">
                <button class="btn btn-primary" style="width: 100%; margin-top: 20px;">
                    <a href="./Components/apply.html"><i class="fas fa-paper-plane"></i> Postuler maintenant</a>
                </button>
            </div>
        `;
        
        jobsContainer.appendChild(jobCard);
    });
}

// Filtrage des offres
function initFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const jobCards = document.querySelectorAll('.job-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            
            // Filtrer les cartes d'emploi
            jobCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Slider des entreprises
function initCompanySlider() {
    const companiesTrack = document.getElementById('companies-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const slideWidth = 280 + 30; // largeur + gap
    let currentPosition = 0;
    
    const companies = [
        { name: "Google", icon: "fab fa-google", jobs: 42 },
        { name: "Microsoft", icon: "fab fa-microsoft", jobs: 38 },
        { name: "Apple", icon: "fab fa-apple", jobs: 25 },
        { name: "Amazon", icon: "fab fa-amazon", jobs: 56 },
        { name: "Meta", icon: "fab fa-meta", jobs: 31 },
        { name: "Netflix", icon: "fas fa-film", jobs: 18 },
        { name: "Spotify", icon: "fab fa-spotify", jobs: 22 },
        { name: "Airbnb", icon: "fas fa-home", jobs: 15 }
    ];
    
    // Générer les slides des entreprises
    companies.forEach(company => {
        const slide = document.createElement('div');
        slide.className = 'company-slide';
        
        slide.innerHTML = `
            <div class="company-icon">
                <i class="${company.icon}"></i>
            </div>
            <h3>${company.name}</h3>
            <div class="company-jobs">${company.jobs} offres</div>
            <button class="btn btn-outline">
                <i class="fas fa-eye"></i> Voir les offres
            </button>
        `;
        
        companiesTrack.appendChild(slide);
    });
    
    // Navigation du slider
    prevBtn.addEventListener('click', () => {
        const slidesCount = companies.length;
        const maxPosition = -(slidesCount - 3) * slideWidth;
        
        if (currentPosition < 0) {
            currentPosition += slideWidth;
            companiesTrack.style.transform = `translateX(${currentPosition}px)`;
        }
    });
    
    nextBtn.addEventListener('click', () => {
        const slidesCount = companies.length;
        const maxPosition = -(slidesCount - 3) * slideWidth;
        
        if (currentPosition > maxPosition) {
            currentPosition -= slideWidth;
            companiesTrack.style.transform = `translateX(${currentPosition}px)`;
        }
    });
    
    // Slider automatique
    setInterval(() => {
        const slidesCount = companies.length;
        const maxPosition = -(slidesCount - 3) * slideWidth;
        
        if (currentPosition > maxPosition) {
            currentPosition -= slideWidth;
            companiesTrack.style.transform = `translateX(${currentPosition}px)`;
        } else {
            currentPosition = 0;
            companiesTrack.style.transform = `translateX(${currentPosition}px)`;
        }
    }, 5000);
}

// Compteurs animés
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.count);
                const duration = 2000;
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Animations au défilement
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.job-card, .company-slide, .service-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(element);
    });
    
    // Navigation active au scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Bouton back to top
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Effets de hover dynamiques
document.addEventListener('DOMContentLoaded', function() {
    // Effet sur les cartes
    const cards = document.querySelectorAll('.job-card, .company-slide');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Effet sur les boutons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Recherche dynamique
    const searchInput = document.querySelector('.search-input');
    const searchTags = document.querySelectorAll('.tag');
    
    searchTags.forEach(tag => {
        tag.addEventListener('click', function() {
            searchInput.value = this.textContent;
        });
    });
});

// Gestion des formulaires
document.querySelectorAll('.newsletter input[type="email"]').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.boxShadow = '0 0 0 3px rgba(67, 97, 238, 0.2)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.boxShadow = 'none';
    });
});