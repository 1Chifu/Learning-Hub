// Módulo del Diagnóstico
const DiagnosticoModule = {
    currentStep: 1,
    totalSteps: 4,
    respuestas: {},

    init() {
        this.setupEventListeners();
        this.showStep(this.currentStep);
        this.updateProgress();
    },

    setupEventListeners() {
        // Formularios de cada paso
        const formStep1 = document.getElementById('formStep1');
        const formStep2 = document.getElementById('formStep2');
        const formStep3 = document.getElementById('formStep3');

        if (formStep1) {
            formStep1.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleStepSubmit(1, new FormData(formStep1));
            });
        }

        if (formStep2) {
            formStep2.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleStepSubmit(2, new FormData(formStep2));
            });
        }

        if (formStep3) {
            formStep3.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleStepSubmit(3, new FormData(formStep3));
            });
        }

        // Validación en tiempo real
        this.setupRealTimeValidation();
    },

    setupRealTimeValidation() {
        // Marcar preguntas como respondidas
        document.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(input => {
            input.addEventListener('change', () => {
                this.markQuestionAsAnswered(input);
            });
        });
    },

    markQuestionAsAnswered(input) {
        const questionCard = input.closest('.pregunta-card');
        if (questionCard) {
            questionCard.classList.add('answered');
        }
    },

    handleStepSubmit(step, formData) {
        // Guardar respuestas
        this.saveStepAnswers(step, formData);
        
        // Validar si todas las preguntas obligatorias están respondidas
        if (this.validateStep(step)) {
            this.nextStep();
        } else {
            this.showStepError('Por favor responde todas las preguntas obligatorias');
        }
    },

    saveStepAnswers(step, formData) {
        // Convertir FormData a objeto
        const answers = {};
        for (let [key, value] of formData.entries()) {
            if (answers[key]) {
                if (Array.isArray(answers[key])) {
                    answers[key].push(value);
                } else {
                    answers[key] = [answers[key], value];
                }
            } else {
                answers[key] = value;
            }
        }
        
        this.respuestas[`step${step}`] = answers;
        console.log(`Respuestas paso ${step}:`, answers);
    },

    validateStep(step) {
        const currentStepElement = document.getElementById(`step${step}`);
        const requiredInputs = currentStepElement.querySelectorAll('input[required]');
        
        for (let input of requiredInputs) {
            if (!input.checked && input.type === 'radio') {
                const radioGroup = currentStepElement.querySelectorAll(`input[name="${input.name}"]`);
                const isAnyChecked = Array.from(radioGroup).some(radio => radio.checked);
                if (!isAnyChecked) {
                    return false;
                }
            }
        }
        
        return true;
    },

    showStepError(message) {
        // Mostrar notificación de error
        alert(message); // En producción usar un sistema de notificaciones mejor
    },

    nextStep() {
        if (this.currentStep < this.totalSteps) {
            this.currentStep++;
            this.showStep(this.currentStep);
            this.updateProgress();
        }
    },

    previousStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.showStep(this.currentStep);
            this.updateProgress();
        }
    },

    showStep(stepNumber) {
        // Ocultar todos los pasos
        document.querySelectorAll('.diagnostico-step').forEach(step => {
            step.classList.remove('active');
        });

        // Mostrar paso actual
        const currentStep = document.getElementById(`step${stepNumber}`);
        if (currentStep) {
            currentStep.classList.add('active');
        }

        // Actualizar indicadores de progreso
        this.updateProgressIndicators(stepNumber);
    },

    updateProgressIndicators(stepNumber) {
        document.querySelectorAll('.progress-item').forEach((item, index) => {
            if (index + 1 <= stepNumber) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    },

    updateProgress() {
        const progress = (this.currentStep / this.totalSteps) * 100;
        const progressBar = document.getElementById('globalProgress');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    },

    // Métodos para los resultados
    verRutaCompleta() {
        // Redirigir a la página de rutas con los resultados
        window.location.href = 'rutas-aprendizaje.html?from=diagnostico';
    },

    volverAlDashboard() {
        window.location.href = 'dashboard.html';
    },

    // Simular procesamiento de resultados (en producción esto vendría del backend)
    procesarResultados() {
        // Aquí se procesarían las respuestas para generar recomendaciones
        const resultados = {
            nivelGeneral: 'intermedio',
            habilidades: {
                basicas: 75,
                herramientas: 60,
                seguridad: 70
            },
            recomendaciones: [
                {
                    prioridad: 'alta',
                    categoria: 'Herramientas de Productividad',
                    modulos: ['Google Workspace Essentials', 'Microsoft Office Básico', 'Herramientas Colaborativas']
                },
                {
                    prioridad: 'media',
                    categoria: 'Seguridad Digital Avanzada',
                    modulos: ['Contraseñas y Autenticación', 'Privacidad en Redes Sociales']
                }
            ]
        };
        
        return resultados;
    }
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    DiagnosticoModule.init();
});