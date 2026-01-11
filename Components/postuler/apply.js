// Initialisation
document.addEventListener('DOMContentLoaded', function () {
    // Navigation mobile
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', function () {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Gestion des étapes du formulaire
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressBar = document.getElementById('progressBar');

    // Observer pour suivre quelle étape est visible
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stepId = entry.target.id;
                const stepNumber = parseInt(stepId.replace('step', ''));

                // Mettre à jour la progression
                updateProgress(stepNumber);

                // Mettre à jour les indicateurs d'étape
                updateStepIndicators(stepNumber);
            }
        });
    }, { threshold: 0.5 });

    steps.forEach(step => stepObserver.observe(step));

    function updateProgress(currentStep) {
        const progress = (currentStep / steps.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    function updateStepIndicators(currentStep) {
        progressSteps.forEach((step, index) => {
            const indicator = step.querySelector('.step-indicator');
            const stepNum = index + 1;

            indicator.className = 'step-indicator';

            if (stepNum < currentStep) {
                indicator.classList.add('completed');
            } else if (stepNum === currentStep) {
                indicator.classList.add('current');
            } else {
                indicator.classList.add('pending');
            }
        });
    }

    // Gestion du téléchargement de fichiers
    const cvUpload = document.getElementById('cvUpload');
    const cvInput = document.getElementById('cvInput');
    const cvPreview = document.getElementById('cvPreview');

    const letterUpload = document.getElementById('letterUpload');
    const letterInput = document.getElementById('letterInput');
    const letterPreview = document.getElementById('letterPreview');

    cvUpload.addEventListener('click', () => cvInput.click());
    cvInput.addEventListener('change', handleFileUpload);

    letterUpload.addEventListener('click', () => letterInput.click());
    letterInput.addEventListener('change', handleFileUpload);

    function handleFileUpload(event) {
        const file = event.target.files[0];
        const isCV = event.target.id === 'cvInput';
        const previewContainer = isCV ? cvPreview : letterPreview;

        if (file) {
            if (file.size > (isCV ? 5 : 2) * 1024 * 1024) {
                alert(`Fichier trop volumineux. Maximum: ${isCV ? 5 : 2}MB`);
                return;
            }

            const fileElement = document.createElement('div');
            fileElement.className = 'preview-file';
            fileElement.innerHTML = `
                        <div class="preview-info">
                            <i class="fas fa-file-pdf"></i>
                            <div>
                                <div style="font-weight: 600;">${file.name}</div>
                                <div style="font-size: 12px; color: var(--gray);">
                                    ${(file.size / 1024 / 1024).toFixed(2)} MB
                                </div>
                            </div>
                        </div>
                        <button type="button" class="remove-file">
                            <i class="fas fa-times"></i>
                        </button>
                    `;

            // Bouton de suppression
            fileElement.querySelector('.remove-file').addEventListener('click', function () {
                fileElement.remove();
                if (isCV) {
                    cvInput.value = '';
                } else {
                    letterInput.value = '';
                }
            });

            previewContainer.innerHTML = '';
            previewContainer.appendChild(fileElement);
            previewContainer.style.display = 'block';
        }
    }

    // Gestion du slider de salaire
    const salarySlider = document.getElementById('salarySlider');
    const salaryValue = document.getElementById('salaryValue');
    const salaryDisplay = document.getElementById('salaryDisplay');

    salarySlider.addEventListener('input', function () {
        const value = parseInt(this.value);
        salaryValue.textContent = `${value}K€`;
        salaryDisplay.textContent = `${value.toLocaleString('fr-FR')} €`;
    });

    // Gestion des options de disponibilité
    const availabilityOptions = document.querySelectorAll('.availability-option');
    const availabilityInput = document.getElementById('availability');

    availabilityOptions.forEach(option => {
        option.addEventListener('click', function () {
            availabilityOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            availabilityInput.value = this.dataset.value;
        });
    });

    // Sélectionner la première option par défaut
    availabilityOptions[0].click();

    // Soumission du formulaire
    document.getElementById('applyForm').addEventListener('submit', function (e) {
        e.preventDefault();

        // Validation
        const cvFile = cvInput.files[0];
        if (!cvFile) {
            alert('Veuillez télécharger votre CV.');
            return;
        }

        if (!availabilityInput.value) {
            alert('Veuillez sélectionner votre disponibilité.');
            return;
        }

        // Animation de soumission
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;

        // Simulation d'envoi
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Candidature envoyée !';
            submitBtn.style.background = 'var(--success)';

            // Redirection vers une page de confirmation
            setTimeout(() => {
                alert('Votre candidature a été envoyée avec succès !\n\nGoogle vous contactera dans les 48h si votre profil correspond au poste.');
                window.location.href = 'index.html';
            }, 1000);
        }, 2000);
    });

    // Initialiser la progression
    updateProgress(1);
    updateStepIndicators(1);
});
