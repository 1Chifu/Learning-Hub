// Módulo de Gestión de Módulos
const ModulosModule = {
    currentView: 'grid',
    filters: {
        category: '',
        level: '',
        status: '',
        duration: ''
    },

    init() {
        this.setupEventListeners();
        this.loadModulesData();
        this.setupSearch();
    },

    setupEventListeners() {
        // Toggle de filtros
        const filterToggle = document.getElementById('filterToggle');
        const filtersPanel = document.getElementById('filtersPanel');
        
        if (filterToggle && filtersPanel) {
            filterToggle.addEventListener('click', () => {
                filtersPanel.classList.toggle('active');
            });
        }

        // Aplicar filtros
        const applyFilters = document.getElementById('applyFilters');
        const clearFilters = document.getElementById('clearFilters');
        
        if (applyFilters) {
            applyFilters.addEventListener('click', () => {
                this.applyFilters();
            });
        }
        
        if (clearFilters) {
            clearFilters.addEventListener('click', () => {
                this.clearFilters();
            });
        }

        // Cambiar vista (grid/list)
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchView(e.target.closest('.view-btn').dataset.view);
            });
        });

        // Botones de acción de módulos
        this.setupModuleActions();
    },

    setupSearch() {
        const searchInput = document.getElementById('searchModules');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }
    },

    async loadModulesData() {
        try {
            // Simular carga de datos
            await this.simulateDataLoading();
            
            // En producción, cargaría datos reales de la API
            // const modulesData = await ApiService.getModulos();
            // this.renderModules(modulesData);
            
            console.log('Datos de módulos cargados');
        } catch (error) {
            console.error('Error loading modules data:', error);
        }
    },

    async simulateDataLoading() {
        return new Promise(resolve => setTimeout(resolve, 800));
    },

    applyFilters() {
        // Obtener valores de los filtros
        this.filters = {
            category: document.getElementById('filterCategory').value,
            level: document.getElementById('filterLevel').value,
            status: document.getElementById('filterStatus').value,
            duration: document.getElementById('filterDuration').value
        };

        console.log('Aplicando filtros:', this.filters);
        this.filterModules();
    },

    clearFilters() {
        // Resetear todos los filtros
        document.getElementById('filterCategory').value = '';
        document.getElementById('filterLevel').value = '';
        document.getElementById('filterStatus').value = '';
        document.getElementById('filterDuration').value = '';
        
        this.filters = {
            category: '',
            level: '',
            status: '',
            duration: ''
        };

        this.filterModules();
    },

    filterModules() {
        const modules = document.querySelectorAll('.module-card');
        let visibleCount = 0;

        modules.forEach(module => {
            const matches = this.moduleMatchesFilters(module);
            
            if (matches) {
                module.style.display = 'block';
                visibleCount++;
            } else {
                module.style.display = 'none';
            }
        });

        this.updateModuleCount(visibleCount);
    },

    moduleMatchesFilters(module) {
        const category = module.querySelector('.module-category')?.textContent.toLowerCase();
        const level = module.querySelector('.module-level')?.textContent.toLowerCase();
        const status = this.getModuleStatus(module);
        const duration = module.querySelector('.module-duration')?.textContent;

        // Aplicar filtros
        if (this.filters.category && !category.includes(this.filters.category)) {
            return false;
        }
        
        if (this.filters.level && level !== this.filters.level) {
            return false;
        }
        
        if (this.filters.status && status !== this.filters.status) {
            return false;
        }
        
        if (this.filters.duration && !this.durationMatchesFilter(duration, this.filters.duration)) {
            return false;
        }

        return true;
    },

    getModuleStatus(module) {
        if (module.classList.contains('module-card--progress')) return 'en-progreso';
        if (module.classList.contains('module-card--completed')) return 'completado';
        if (module.classList.contains('module-card--recommended')) return 'recomendado';
        return 'disponible';
    },

    durationMatchesFilter(duration, filter) {
        if (!duration) return true;
        
        const minutes = parseInt(duration);
        if (isNaN(minutes)) return true;

        switch (filter) {
            case 'corto': return minutes <= 15;
            case 'medio': return minutes > 15 && minutes <= 30;
            case 'largo': return minutes > 30;
            default: return true;
        }
    },

    updateModuleCount(count) {
        console.log(`Mostrando ${count} módulos`);
        // Podría actualizar un contador en la UI
    },

    handleSearch(query) {
        const searchTerm = query.toLowerCase().trim();
        
        if (searchTerm.length === 0) {
            this.filterModules();
            return;
        }

        const modules = document.querySelectorAll('.module-card');
        let visibleCount = 0;

        modules.forEach(module => {
            const title = module.querySelector('h3').textContent.toLowerCase();
            const description = module.querySelector('.module-description').textContent.toLowerCase();
            const category = module.querySelector('.module-category').textContent.toLowerCase();
            
            const matches = title.includes(searchTerm) || 
                          description.includes(searchTerm) || 
                          category.includes(searchTerm);

            if (matches && this.moduleMatchesFilters(module)) {
                module.style.display = 'block';
                visibleCount++;
            } else {
                module.style.display = 'none';
            }
        });

        this.updateModuleCount(visibleCount);
    },

    switchView(view) {
        this.currentView = view;
        const container = document.getElementById('modulesContainer');
        const viewBtns = document.querySelectorAll('.view-btn');

        // Actualizar botones activos
        viewBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });

        // Cambiar clase de contenedor
        container.className = `modules-container modules-view-${view}`;
    },

    setupModuleActions() {
        // Botones de comenzar/continuar
        document.querySelectorAll('.module-actions .btn--primary').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const moduleCard = e.target.closest('.module-card');
                this.startModule(moduleCard);
            });
        });

        // Botones de detalles
        document.querySelectorAll('.module-actions .btn--outline').forEach(btn => {
            if (!btn.disabled) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const moduleCard = e.target.closest('.module-card');
                    this.showModuleDetails(moduleCard);
                });
            }
        });

        // Categorías clickeables
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const category = card.querySelector('h3').textContent;
                this.filterByCategory(category);
            });
        });
    },

    startModule(moduleCard) {
        const moduleName = moduleCard.querySelector('h3').textContent;
        const moduleStatus = this.getModuleStatus(moduleCard);
        
        if (moduleStatus === 'locked') {
            this.showNotification('Este módulo estará disponible pronto', 'info');
            return;
        }

        this.showNotification(`Iniciando: ${moduleName}`, 'success');
        
        // En producción, redirigiría a la página del módulo
        // const moduleId = moduleCard.dataset.moduleId;
        // window.location.href = `modulo-detalle.html?id=${moduleId}`;
    },

    showModuleDetails(moduleCard) {
        const moduleName = moduleCard.querySelector('h3').textContent;
        this.showNotification(`Mostrando detalles de: ${moduleName}`, 'info');
        
        // En producción, mostraría un modal o redirigiría a página de detalles
    },

    filterByCategory(category) {
        document.getElementById('filterCategory').value = category.toLowerCase();
        this.applyFilters();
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
    solicitarRecomendacionesIA() {
        console.log('Solicitando nuevas recomendaciones de IA...');
        // En producción, llamaría a la API de IA
    },

    actualizarRelevanciaModulos() {
        console.log('Actualizando relevancia de módulos basado en progreso...');
        // En producción, recalcularía relevancia basado en comportamiento
    }
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    ModulosModule.init();
});