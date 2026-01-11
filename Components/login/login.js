// Particules pour la page d'authentification
function initAuthParticles() {
    const container = document.getElementById('authParticles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 6 + 2;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;

        particle.style.cssText = `
                    position: absolute;
                    left: ${x}%;
                    top: ${y}%;
                    width: ${size}px;
                    height: ${size}px;
                    background: linear-gradient(135deg, #4361ee, #7209b7);
                    border-radius: 50%;
                    opacity: 0.1;
                    animation: float ${duration}s ease-in-out ${delay}s infinite;
                `;

        container.appendChild(particle);
    }
}

// Toggle password visibility
document.getElementById('togglePassword').addEventListener('click', function () {
    const passwordInput = document.getElementById('password');
    const icon = this.querySelector('i');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
});

// Form submission
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Animation de chargement
    const submitBtn = this.querySelector('.auth-btn');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connexion...';
    submitBtn.disabled = true;

    // Simulation de connexion
    setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Connecté !';
        submitBtn.style.background = 'var(--success)';

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }, 1500);
});

// Social login buttons
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const platform = this.classList.contains('google') ? 'Google' :
            this.classList.contains('linkedin') ? 'LinkedIn' : 'GitHub';

        this.innerHTML = `<i class="fas fa-spinner fa-spin"></i>`;
        this.disabled = true;

        setTimeout(() => {
            this.innerHTML = `<i class="fab fa-${platform.toLowerCase()}"></i>`;
            this.disabled = false;
            alert(`Connexion avec ${platform} en cours...`);
        }, 1000);
    });
});

// Initialiser les particules au chargement
document.addEventListener('DOMContentLoaded', initAuthParticles);
