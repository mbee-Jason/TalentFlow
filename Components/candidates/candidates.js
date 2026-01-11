// Données des candidats
const candidates = [
    {
        id: 1,
        name: "Sophie Martin",
        title: "Développeuse Fullstack",
        location: "Paris, France",
        experience: "5 ans",
        salary: "65-80K€",
        skills: ["React", "Node.js", "MongoDB", "TypeScript", "AWS"],
        available: true,
        offers: 3,
        rating: 4.8
    },
    {
        id: 2,
        name: "Thomas Bernard",
        title: "Data Scientist",
        location: "Lyon, France",
        experience: "3 ans",
        salary: "55-70K€",
        skills: ["Python", "Machine Learning", "TensorFlow", "SQL", "Big Data"],
        available: true,
        offers: 5,
        rating: 4.6
    },
    {
        id: 3,
        name: "Emma Dubois",
        title: "Designer UX/UI",
        location: "Remote",
        experience: "4 ans",
        salary: "50-65K€",
        skills: ["Figma", "Prototypage", "Research", "Adobe CC", "HTML/CSS"],
        available: false,
        offers: 2,
        rating: 4.9
    },
    {
        id: 4,
        name: "Lucas Petit",
        title: "DevOps Engineer",
        location: "Marseille, France",
        experience: "6 ans",
        salary: "70-90K€",
        skills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"],
        available: true,
        offers: 4,
        rating: 4.7
    },
    {
        id: 5,
        name: "Chloé Moreau",
        title: "Product Manager",
        location: "Paris, France",
        experience: "7 ans",
        salary: "75-95K€",
        skills: ["Agile", "Scrum", "Product Strategy", "Analytics", "Roadmapping"],
        available: true,
        offers: 6,
        rating: 4.8
    },
    {
        id: 6,
        name: "Nicolas Laurent",
        title: "Marketing Digital",
        location: "Remote",
        experience: "4 ans",
        salary: "45-60K€",
        skills: ["SEO", "Content Marketing", "Social Media", "Analytics", "Google Ads"],
        available: true,
        offers: 3,
        rating: 4.5
    }
];

// Générer les cartes de candidats
function generateCandidateCards() {
    const grid = document.getElementById('candidatesGrid');
    grid.innerHTML = '';

    candidates.forEach(candidate => {
        const card = document.createElement('div');
        card.className = 'candidate-card';

        const initials = candidate.name.split(' ').map(n => n[0]).join('');
        const avatarColor = `hsl(${Math.random() * 360}, 70%, 65%)`;

        card.innerHTML = `
                    <span class="candidate-badge ${candidate.available ? 'badge-available' : 'badge-offers'}">
                        ${candidate.available ? 'Disponible' : `${candidate.offers} offres`}
                    </span>
                    
                    <div class="candidate-header">
                        <div class="candidate-avatar">
                            <div class="avatar-placeholder" style="background: ${avatarColor}">
                                ${initials}
                            </div>
                        </div>
                        <h3 class="candidate-name">${candidate.name}</h3>
                        <p class="candidate-title">${candidate.title}</p>
                        <div class="candidate-location">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${candidate.location}</span>
                        </div>
                    </div>
                    
                    <div class="candidate-body">
                        <div class="candidate-skills">
                            ${candidate.skills.map(skill => `
                                <span class="skill">${skill}</span>
                            `).join('')}
                        </div>
                        
                        <div class="candidate-experience">
                            <div class="exp-item">
                                <div class="exp-value">${candidate.experience}</div>
                                <div class="exp-label">Expérience</div>
                            </div>
                            <div class="exp-item">
                                <div class="exp-value">${candidate.salary}</div>
                                <div class="exp-label">Salaire</div>
                            </div>
                            <div class="exp-item">
                                <div class="exp-value">${candidate.rating}</div>
                                <div class="exp-label">Note</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="candidate-footer">
                        <button class="btn btn-primary view-profile">
                            <i class="fas fa-eye"></i> Voir le profil
                        </button>
                        <button class="message-btn">
                            <i class="fas fa-envelope"></i>
                        </button>
                    </div>
                `;

        grid.appendChild(card);
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', function () {
    generateCandidateCards();

    // Filtres avancés
    const toggleBtn = document.getElementById('toggleAdvanced');
    const advancedFilters = document.getElementById('advancedFilters');

    toggleBtn.addEventListener('click', function () {
        advancedFilters.classList.toggle('active');
        const icon = this.querySelector('i');
        if (advancedFilters.classList.contains('active')) {
            icon.className = 'fas fa-chevron-up';
        } else {
            icon.className = 'fas fa-sliders-h';
        }
    });

    // Range slider
    const salaryRange = document.getElementById('salaryRange');
    const salaryValue = document.getElementById('salaryValue');

    salaryRange.addEventListener('input', function () {
        salaryValue.textContent = `${this.value}K€`;
    });

    // Tags de compétences
    document.querySelectorAll('.skill-tag').forEach(tag => {
        tag.addEventListener('click', function () {
            this.classList.toggle('active');
        });
    });

    // Reset filters
    document.getElementById('resetFilters').addEventListener('click', function () {
        document.querySelectorAll('.filter-select').forEach(select => {
            select.value = '';
        });
        document.querySelectorAll('.skill-tag').forEach(tag => {
            tag.classList.remove('active');
        });
        salaryRange.value = 50000;
        salaryValue.textContent = '50K€';
    });

    // Compteurs animés
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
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

        // Observer pour déclencher l'animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });

    // Navigation mobile
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenu.addEventListener('click', function () {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
});
