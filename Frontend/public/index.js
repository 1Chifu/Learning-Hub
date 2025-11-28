// ===== CONFIGURACIÓN Y CONSTANTES =====
const CONFIG = {
    STORAGE_KEYS: {
        USER: 'microlearn_user',
        TOKEN: 'microlearn_token'
    }
};

// ===== MÓDULO DE ESTADO GLOBAL =====
const StateManager = {
    state: {
        user: null,
        token: null
    },

    init() {
        this.loadFromStorage();
        this.updateUI();
    },

    loadFromStorage() {
        try {
            const user = localStorage.getItem(CONFIG.STORAGE_KEYS.USER);
            const token = localStorage.getItem(CONFIG.STORAGE_KEYS.TOKEN);

            if (user && token) {
                this.state.user = JSON.parse(user);
                this.state.token = token;
            }
        } catch (error) {
            console.error('Error loading state from storage:', error);
            this.clearStorage();
        }
    },

    saveToStorage() {
        try {
            if (this.state.user) {
                localStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(this.state.user));
            }
            if (this.state.token) {
                localStorage.setItem(CONFIG.STORAGE_KEYS.TOKEN, this.state.token);
            }
        } catch (error) {
            console.error('Error saving state to storage:', error);
        }
    },

    clearStorage() {
        Object.values(CONFIG.STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
        this.state = { user: null, token: null };
        this.updateUI();
    },

    setUser(user, token) {
        this.state.user = user;
        this.state.token = token;
        this.saveToStorage();
        this.updateUI();
    },

    updateUI() {
        const loginBtn = document.getElementById('btn-login');
        const loginText = document.getElementById('login-text');
        
        if (this.state.user && this.state.token) {
            loginText.textContent = this.state.user.nombre.split(' ')[0];
            loginBtn.innerHTML = `<i class="fas fa-user"></i> ${this.state.user.nombre.split(' ')[0]}`;
        } else {
            loginText.textContent = 'Iniciar Sesión';
            loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Iniciar Sesión';
        }
    }
};

// ===== MÓDULO DE INTERFAZ DE USUARIO =====
const UIManager = {
    init() {
        this.setupModals();
        this.setupNavigation();
        this.setupEventListeners();
    },

    setupModals() {
        const openModal = (modalId) => {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        };

        const closeModal = (modalId) => {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        };

        // Botón de login en header
        const loginBtn = document.getElementById('btn-login');
        if (loginBtn) {
            loginBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (!StateManager.state.user) {
                    openModal('modal-login');
                } else {
                    this.redirectToDashboard();
                }
            });
        }

        // Cerrar modales
        document.querySelectorAll('.modal__close').forEach(closeBtn => {
            closeBtn.addEventListener('click', function() {
                const modal = this.closest('.modal');
                if (modal) {
                    closeModal(modal.id);
                }
            });
        });

        // Cerrar modal al hacer click fuera
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeModal(this.id);
                }
            });
        });

        // Enlaces entre modales
        const registroLink = document.getElementById('link-registro');
        if (registroLink) {
            registroLink.addEventListener('click', (e) => {
                e.preventDefault();
                closeModal('modal-login');
                openModal('modal-registro');
            });
        }

        const loginLink = document.getElementById('link-login');
        if (loginLink) {
            loginLink.addEventListener('click', (e) => {
                e.preventDefault();
                closeModal('modal-registro');
                openModal('modal-login');
            });
        }
    },

    setupNavigation() {
        // Navegación suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Menú móvil
        const mobileToggle = document.getElementById('mobile-menu-toggle');
        const nav = document.querySelector('.nav');
        
        if (mobileToggle && nav) {
            mobileToggle.addEventListener('click', () => {
                nav.classList.toggle('nav--open');
                mobileToggle.innerHTML = nav.classList.contains('nav--open') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });
        }

        // Cerrar menú móvil al hacer click en un enlace
        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                if (nav) nav.classList.remove('nav--open');
                if (mobileToggle) mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    },

    setupEventListeners() {
        // Botón de diagnóstico en hero
        const diagnosticoBtn = document.getElementById('btn-diagnostico');
        if (diagnosticoBtn) {
            diagnosticoBtn.addEventListener('click', () => {
                if (StateManager.state.user) {
                    this.startDiagnostico();
                } else {
                    this.openModal('modal-login');
                }
            });
        }

        // Botón de registro en hero
        const btnRegistroHero = document.getElementById('btn-registro');
        if (btnRegistroHero) {
            btnRegistroHero.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModal('modal-registro');
            });
        }

        // Botón de registro en CTA
        const ctaRegistroBtn = document.getElementById('btn-cta-registro');
        if (ctaRegistroBtn) {
            ctaRegistroBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openModal('modal-registro');
            });
        }

        // Formulario de contacto
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
        }

        // FORMULARIO DE LOGIN - CORREGIDO
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault(); // IMPORTANTE: Prevenir envío normal del formulario
                this.handleLoginSubmit(e);
            });
        }

        // Formulario de registro
        const registroForm = document.getElementById('registroForm');
        if (registroForm) {
            registroForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegisterSubmit(e);
            });
        }

        // Acciones de servicios
        document.querySelectorAll('[data-service]').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const service = e.target.closest('[data-service]').dataset.service;
                this.handleServiceAction(service);
            });
        });
    },

    // FUNCIÓN CLAVE: Validación de credenciales específicas
    validarCredencialesEspeciales(email, password) {
        return email === 'norvitex@mlearn.pe' && password === '1234';
    },

    async handleLoginSubmit(e) {
        console.log('handleLoginSubmit ejecutándose...'); // Debug
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        console.log('Credenciales ingresadas:', { email, password }); // Debug

        // Validación de campos vacíos
        if (!email || !password) {
            this.showNotification('Por favor complete todos los campos', 'error');
            return;
        }

        // Validar credenciales especiales para redirección directa
        if (this.validarCredencialesEspeciales(email, password)) {
            console.log('Credenciales especiales válidas - procediendo...'); // Debug
            
            // Crear usuario simulado
            const userData = {
                nombre: 'Norvitex',
                email: email
            };
            
            // Establecer usuario en el estado
            StateManager.setUser(userData, 'token_valido_' + Date.now());
            
            // Cerrar modal
            this.closeModal('modal-login');
            
            // Mostrar notificación
            this.showNotification('¡Bienvenido Norvitex! Redirigiendo al dashboard...', 'success');
            
            // REDIRECCIÓN CORREGIDA - Usar método confiable
            console.log('Redirigiendo a dashboard...'); // Debug
            setTimeout(() => {
                // Método 1: window.location.href (más confiable)
                window.location.href = 'dashboard.html';
                
                // Método 2: Alternativa si el anterior falla
                // window.location.replace('dashboard.html');
            }, 1500);
            
            return;
        }

        // Para otras credenciales
        this.showNotification('Credenciales incorrectas. Use: norvitex@mlearn.pe / 1234', 'error');
    },

    async handleRegisterSubmit(e) {
        const nombre = document.getElementById('registro-nombre').value;
        const email = document.getElementById('registro-email').value;
        const password = document.getElementById('registro-password').value;
        const confirmar = document.getElementById('registro-confirmar').value;

        // Validación básica
        if (password !== confirmar) {
            this.showNotification('Las contraseñas no coinciden', 'error');
            return;
        }

        if (!nombre || !email || !password) {
            this.showNotification('Por favor complete todos los campos', 'error');
            return;
        }

        // Simular registro exitoso
        const userData = {
            nombre: nombre,
            email: email
        };

        StateManager.setUser(userData, 'token_valido_' + Date.now());
        this.closeModal('modal-registro');
        this.showNotification(`¡Bienvenido ${nombre}! Cuenta creada exitosamente`, 'success');
    },

    async handleContactSubmit(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const mensaje = document.getElementById('mensaje').value;

        if (!nombre || !email || !mensaje) {
            this.showNotification('Por favor complete todos los campos obligatorios', 'error');
            return;
        }

        // Simular envío exitoso
        this.showConfirmationMessage();
        this.showNotification('Mensaje enviado correctamente', 'success');
        
        // Resetear formulario
        e.target.reset();
    },

    handleServiceAction(service) {
        if (!StateManager.state.user) {
            this.openModal('modal-login');
            this.showNotification('Por favor inicie sesión para acceder a este servicio', 'info');
            return;
        }

        this.showNotification(`Accediendo a: ${service}`, 'info');
    },

    // Diagnóstico simplificado
    startDiagnostico() {
        this.showNotification('Iniciando diagnóstico digital...', 'info');
    },

    redirectToDashboard() {
        if (StateManager.state.user) {
            window.location.href = 'dashboard.html';
        }
    },

    // Utilidades de UI
    showNotification(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `notification notification--${type}`;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'error' ? '#f44336' : type === 'success' ? '#4CAF50' : '#2196F3'};
            color: white;
            border-radius: 5px;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            max-width: 300px;
        `;
        
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 4000);
    },

    showConfirmationMessage() {
        const confirmation = document.getElementById('confirmationMessage');
        const contactForm = document.getElementById('contactForm');
        
        if (confirmation && contactForm) {
            contactForm.style.display = 'none';
            confirmation.style.display = 'block';
            
            setTimeout(() => {
                contactForm.style.display = 'block';
                confirmation.style.display = 'none';
            }, 5000);
        }
    },

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    },

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('MicroLearn Junín - Inicializando aplicación...');
    
    // Inicializar gestor de estado
    StateManager.init();
    
    // Inicializar interfaz de usuario
    UIManager.init();

    // Mostrar notificación de bienvenida
    setTimeout(() => {
        if (!StateManager.state.user) {
            UIManager.showNotification(
                '¡Bienvenido! Use norvitex@mlearn.pe / 1234 para acceso directo', 
                'info'
            );
        }
    }, 1000);
});

// Función para debug
function debugLogin() {
    console.log('Estado actual:', StateManager.state);
    console.log('Usuario en localStorage:', localStorage.getItem('microlearn_user'));
}