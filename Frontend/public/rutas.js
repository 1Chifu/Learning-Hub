// Módulo de Rutas de Aprendizaje
const RutasModule = {
    init() {
        this.setupEventListeners();
        this.loadRutaData();
        this.setupProgressCircles();
    },

    setupEventListeners() {
        // Navegación por pestañas
        document.querySelectorAll('.ruta-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Botones de acción
        this.setupActionButtons();
    },

    switchTab(tabName) {
        // Remover clase active de todas las pestañas
        document.querySelectorAll('.ruta-tab').forEach(tab => {
            tab.classList.remove('active');
        });

        // Remover clase active de todos los contenidos
        document.querySelectorAll('.ruta-content').forEach(content => {
            content.classList.remove('active');
        });

        // Activar pestaña y contenido seleccionados
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(tabName).classList.add('active');
    },

    setupActionButtons() {
        // Botón continuar aprendizaje
        const continueBtn = document.querySelector('.modulo-destacado .btn--primary');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                this.continuarModuloActual();
            });
        }

        // Botones de módulos
        document.querySelectorAll('.modulo-actions .btn--primary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const moduloItem = e.target.closest('.modulo-item');
                this.iniciarModulo(moduloItem);
            });
        });
    },

    async loadRutaData() {
        try {
            // Simular carga de datos de la ruta
            await this.simulateDataLoading();
            
            // En producción, aquí se cargarían los datos reales de la API
            // const rutaData = await ApiService.getRutaPersonalizada();
            // this.updateRutaUI(rutaData);
            
            console.log('Datos de ruta cargados');
        } catch (error) {
            console.error('Error loading route data:', error);
        }
    },

    async simulateDataLoading() {
        return new Promise(resolve => setTimeout(resolve, 1000));
    },

    setupProgressCircles() {
        // Configurar círculos de progreso
        document.querySelectorAll('.progress-circle').forEach(circle => {
            const progress = circle.getAttribute('data-progress');
            circle.style.setProperty('--progress', `${progress}%`);
        });
    },

    continuarModuloActual() {
        const moduloActual = document.querySelector('.modulo-destacado h3').textContent;
        this.showNotification(`Continuando con: ${moduloActual}`, 'info');
        
        // En producción, redirigiría a la página del módulo
        // window.location.href = `modulo-detalle.html?id=actual`;
    },

    iniciarModulo(moduloItem) {
        const moduloNombre = moduloItem.querySelector('h4').textContent;
        this.showNotification(`Iniciando módulo: ${moduloNombre}`, 'info');
        
        // En producción, redirigiría a la página del módulo
        // const moduloId = moduloItem.dataset.moduloId;
        // window.location.href = `modulo-detalle.html?id=${moduloId}`;
    },

    showNotification(message, type = 'info') {
        // Reutilizar sistema de notificaciones existente
        if (typeof AuthModule !== 'undefined' && AuthModule.showNotification) {
            AuthModule.showNotification(message, type);
        } else {
            // Fallback básico
            console.log(`${type}: ${message}`);
        }
    },

    // Métodos para futuras integraciones con IA
    solicitarRecomendacionIA() {
        // En producción, esto llamaría a la API de IA para nuevas recomendaciones
        console.log('Solicitando nueva recomendación de IA...');
    },

    actualizarRutaBasadaEnProgreso() {
        // En producción, esto se llamaría cuando el usuario complete módulos
        console.log('Actualizando ruta basada en progreso reciente...');
    }
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    RutasModule.init();
});