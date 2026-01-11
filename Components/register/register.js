// Initialiser les particules
function initRegisterParticles() {
    const container = document.getElementById('registerParticles');
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 8 + 2;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;

        particle.style.cssText = `
                    position: absolute;
                    left: ${x}%;
                    top: ${y}%;
                    width: ${size}px;
                    height: ${size}px;
                    background: linear-gradient(135deg, #f72585, #7209b7);
                    border-radius: 50%;
                    opacity: 0.08;
                    animation: float ${duration}s ease-in-out ${delay}s infinite;
                `;

        container.appendChild(particle);
    }
}

// Sélection du type d'utilisateur
document.querySelectorAll('.type-card').forEach(card => {
    card.addEventListener('click', function () {
        document.querySelectorAll('.type-card').forEach(c => {
            c.classList.remove('selected');
        });
        this.classList.add('selected');
        document.getElementById('userType').value = this.dataset.type;
    });
});

// Toggle password visibility
document.getElementById('toggleRegPassword').addEventListener('click', function () {
    const passwordInput = document.getElementById('regPassword');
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

document.getElementById('toggleConfirmPassword').addEventListener('click', function () {
    const passwordInput = document.getElementById('confirmPassword');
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

// Vérification de la force du mot de passe
function checkPasswordStrength(password) {
    let strength = 0;
    const requirements = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };

    // Mettre à jour les indicateurs visuels
    Object.keys(requirements).forEach((key, index) => {
        const element = document.getElementById(`req${key.charAt(0).toUpperCase() + key.slice(1)}`);
        if (requirements[key]) {
            element.classList.add('valid');
            element.querySelector('i').className = 'fas fa-check-circle';
            strength++;
        } else {
            element.classList.remove('valid');
            element.querySelector('i').className = 'fas fa-circle';
        }
    });

    // Mettre à jour la barre de force
    const strengthBar = document.getElementById('strengthBar');
    strengthBar.className = 'strength-bar';

    if (strength <= 2) {
        strengthBar.classList.add('strength-weak');
    } else if (strength <= 4) {
        strengthBar.classList.add('strength-medium');
    } else {
        strengthBar.classList.add('strength-strong');
    }

    return strength;
}

// Vérifier la correspondance des mots de passe
function checkPasswordMatch() {
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('confirmPassword').value;
    const matchElement = document.getElementById('passwordMatch');

    if (confirm === '') {
        matchElement.textContent = '';
        matchElement.style.color = '';
        return false;
    }

    if (password === confirm) {
        matchElement.textContent = '✓ Les mots de passe correspondent';
        matchElement.style.color = 'var(--success)';
        return true;
    } else {
        matchElement.textContent = '✗ Les mots de passe ne correspondent pas';
        matchElement.style.color = 'var(--accent)';
        return false;
    }
}

// Écouteurs d'événements
document.getElementById('regPassword').addEventListener('input', function () {
    checkPasswordStrength(this.value);
    checkPasswordMatch();
});

document.getElementById('confirmPassword').addEventListener('input', checkPasswordMatch);

// Soumission du formulaire
document.getElementById('registerForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const password = document.getElementById('regPassword').value;
    const strength = checkPasswordStrength(password);
    const passwordsMatch = checkPasswordMatch();
    const userType = document.getElementById('userType').value;

    if (strength < 3) {
        alert('Veuillez créer un mot de passe plus fort.');
        return;
    }

    if (!passwordsMatch) {
        alert('Les mots de passe ne correspondent pas.');
        return;
    }

    if (!userType) {
        alert('Veuillez sélectionner un type de compte.');
        return;
    }

    // Animation de chargement
    const submitBtn = this.querySelector('.register-btn');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Création du compte...';
    submitBtn.disabled = true;

    // Simulation d'inscription
    setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Compte créé !';
        submitBtn.style.background = 'var(--success)';

        // Redirection vers la page appropriée
        setTimeout(() => {
            if (userType === 'candidate') {
                window.location.href = 'candidates.html';
            } else {
                window.location.href = 'index.html';
            }
        }, 1000);
    }, 2000);
});

// Initialiser les particules au chargement
document.addEventListener('DOMContentLoaded', function () {
    initRegisterParticles();

    // Sélectionner le type candidat par défaut
    document.querySelector('.type-card[data-type="candidate"]').click();
});
