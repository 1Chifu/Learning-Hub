// Módulo del Dashboard
const DashboardModule = {
    init() {
        this.setupEventListeners();
        this.loadDashboardData();
        this.setupMobileNavigation();
    },

    setupEventListeners() {
        // Toggle del sidebar en móvil
        const sidebarToggle = document.getElementById('sidebarToggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', this.toggleSidebar.bind(this));
        }

        // Continuar aprendizaje
        const continueBtn = document.getElementById('continueLearning');
        if (continueBtn) {
            continueBtn.addEventListener('click', this.continueLearning.bind(this));
        }

        // Buscador
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', this.handleSearch.bind(this));
        }

        // Botones de módulos
        this.setupModuleButtons();
    },

    setupMobileNavigation() {
        // Cerrar sidebar al hacer click fuera en móvil
        document.addEventListener('click', (e) => {
            const sidebar = document.getElementById('dashboardSidebar');
            const toggleBtn = document.getElementById('sidebarToggle');
            
            if (window.innerWidth <= 1024 && 
                sidebar.classList.contains('dashboard-sidebar--open') &&
                !sidebar.contains(e.target) && 
                !toggleBtn.contains(e.target)) {
                this.toggleSidebar();
            }
        });
    },

    toggleSidebar() {
        const sidebar = document.getElementById('dashboardSidebar');
        sidebar.classList.toggle('dashboard-sidebar--open');
    },

    async loadDashboardData() {
        try {
            // Simular carga de datos del dashboard
            await this.simulateDataLoading();
            
            // En producción, aquí se harían las llamadas a la API
            // const userProgress = await ApiService.getProgreso();
            // const recommendations = await ApiService.getRecomendaciones();
            // const currentModule = await ApiService.getModuloActual();
            
            this.updateDashboardUI();
        } catch (error) {
            console.error('Error loading dashboard data:', error);
            this.showNotification('Error al cargar los datos del dashboard', 'error');
        }
    },

    async simulateDataLoading() {
        // Simular delay de red
        return new Promise(resolve => setTimeout(resolve, 1000));
    },

    updateDashboardUI() {
        // Actualizar métricas en tiempo real
        this.updateRealTimeMetrics();
        
        // Animar progress bars
        this.animateProgressBars();
    },

    updateRealTimeMetrics() {
        // En producción, se actualizarían con datos reales de la API
        console.log('Updating real-time metrics...');
    },

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar__fill');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    },

    handleSearch(e) {
        const query = e.target.value.toLowerCase();
        
        if (query.length > 2) {
            // En producción, se haría búsqueda en API
            console.log('Searching for:', query);
            this.showSearchResults(query);
        } else {
            this.hideSearchResults();
        }
    },

    showSearchResults(query) {
        // Implementar resultados de búsqueda
        console.log('Showing results for:', query);
    },

    hideSearchResults() {
        // Ocultar resultados de búsqueda
    },

    setupModuleButtons() {
        // Botones de continuar módulo
        document.querySelectorAll('.module-card .btn--primary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.startModule(e.target.closest('.module-card'));
            });
        });

        // Botones de explorar recomendaciones
        document.querySelectorAll('.recommendation-card .btn--outline').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.exploreRecommendation(e.target.closest('.recommendation-card'));
            });
        });
    },

    startModule(moduleCard) {
        const moduleTitle = moduleCard.querySelector('.module-card__title').textContent;
        this.showNotification(`Iniciando módulo: ${moduleTitle}`, 'info');
        
        // En producción, redirigiría a la página del módulo
        // window.location.href = `modulo-detalle.html?id=${moduleId}`;
    },

    exploreRecommendation(recommendationCard) {
        const recommendationTitle = recommendationCard.querySelector('.recommendation-title').textContent;
        this.showNotification(`Explorando: ${recommendationTitle}`, 'info');
        
        // En producción, redirigiría o mostraría más detalles
    },

    continueLearning() {
        this.showNotification('Continuando con tu aprendizaje...', 'info');
        
        // En producción, redirigiría al último módulo activo
        // o al siguiente en la ruta
    },

    showNotification(message, type = 'info') {
        // Reutilizar el sistema de notificaciones del auth.js
        if (typeof AuthModule !== 'undefined') {
            AuthModule.showNotification(message, type);
        } else {
            // Fallback básico
            console.log(`${type}: ${message}`);
        }
    }
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    DashboardModule.init();
    
    // También inicializar StateManager si existe
    if (typeof StateManager !== 'undefined') {
        StateManager.init();
    }
});

// Manejo de errores
window.addEventListener('error', function(e) {
    console.error('Dashboard error:', e.error);
});