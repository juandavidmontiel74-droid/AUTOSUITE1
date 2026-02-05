// Quotes JavaScript
let quotes = [];
let editingQuoteId = null;
let selectedQuoteImageUrl = ''; // ✅ Variable para manejar imagen seleccionada
let filteredQuotes = [];
let currentSort = 'client-az';
let currentDateFilter = '';
let currentDateFilterType = '';
let currentStatusFilter = '';

document.addEventListener('DOMContentLoaded', function() {
    loadQuotes();
    setupEventListeners();
});

function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(function(e) {
            filterQuotes(e.target.value);
        }, 300));
    }

    // Form submission
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', handleQuoteSubmit);
    }

    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentSort = this.dataset.sort;
            applyFiltersAndSort();
        });
    });
}

async function loadQuotes() {
    try {
        quotes = await ApiService.getQuotes();
        filteredQuotes = [...quotes];
        applyFiltersAndSort();
    } catch (error) {
        console.error('Error loading quotes:', error);
        Utils.showNotification('Error al cargar las cotizaciones', 'error');
    }
}

function handleDateFilterChange(filterType) {
    currentDateFilterType = filterType;
    const customDateInput = document.getElementById('customDateFilter');
    
    if (filterType === 'custom') {
        customDateInput.style.display = 'block';
        customDateInput.focus();
        return;
    } else {
        customDateInput.style.display = 'none';
        customDateInput.value = '';
    }
    
    applyDateFilter(filterType);
}

function applyDateFilter(filterType) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let startDate = null;
    let endDate = null;
    let filterName = '';
    
    switch (filterType) {
        case 'today':
            startDate = new Date(today);
            endDate = new Date(today);
            endDate.setHours(23, 59, 59, 999);
            filterName = 'Hoy';
            break;
            
        case 'yesterday':
            startDate = new Date(today);
            startDate.setDate(today.getDate() - 1);
            endDate = new Date(startDate);
            endDate.setHours(23, 59, 59, 999);
            filterName = 'Ayer';
            break;
            
        case 'this-week':
            const startOfWeek = new Date(today);
            startOfWeek.setDate(today.getDate() - today.getDay());
            startDate = startOfWeek;
            endDate = new Date(startOfWeek);
            endDate.setDate(startOfWeek.getDate() + 6);
            endDate.setHours(23, 59, 59, 999);
            filterName = 'Esta semana';
            break;
            
        case 'last-week':
            const lastWeekStart = new Date(today);
            lastWeekStart.setDate(today.getDate() - today.getDay() - 7);
            startDate = lastWeekStart;
            endDate = new Date(lastWeekStart);
            endDate.setDate(lastWeekStart.getDate() + 6);
            endDate.setHours(23, 59, 59, 999);
            filterName = 'Semana pasada';
            break;
            
        case 'this-month':
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
            endDate.setHours(23, 59, 59, 999);
            filterName = 'Este mes';
            break;
            
        case 'last-month':
            startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
            endDate = new Date(today.getFullYear(), today.getMonth(), 0);
            endDate.setHours(23, 59, 59, 999);
            filterName = 'Mes pasado';
            break;
            
        case 'this-year':
            startDate = new Date(today.getFullYear(), 0, 1);
            endDate = new Date(today.getFullYear(), 11, 31);
            endDate.setHours(23, 59, 59, 999);
            filterName = 'Este año';
            break;
            
        case 'expiring-soon':
            // Cotizaciones que vencen en los próximos 7 días
            startDate = new Date(today);
            endDate = new Date(today);
            endDate.setDate(today.getDate() + 7);
            endDate.setHours(23, 59, 59, 999);
            currentDateFilter = { type: 'expiring-soon', start: startDate, end: endDate };
            filterName = 'Por vencer (7 días)';
            applyFiltersAndSort();
            Utils.showNotification(`Filtrado: ${filterName}`, 'info');
            return;
            
        case 'expired':
            // Cotizaciones ya vencidas
            endDate = new Date(today);
            endDate.setHours(0, 0, 0, 0);
            currentDateFilter = { type: 'expired', end: endDate };
            filterName = 'Vencidas';
            applyFiltersAndSort();
            Utils.showNotification(`Filtrado: ${filterName}`, 'info');
            return;
            
        default:
            currentDateFilter = '';
            applyFiltersAndSort();
            return;
    }
    
    if (startDate && endDate) {
        currentDateFilter = { type: filterType, start: startDate, end: endDate };
        applyFiltersAndSort();
        Utils.showNotification(`Filtrado: ${filterName}`, 'info');
    }
}

function filterByCustomDate(dateValue) {
    if (!dateValue) return;
    
    const selectedDate = new Date(dateValue);
    selectedDate.setHours(0, 0, 0, 0);
    const endDate = new Date(selectedDate);
    endDate.setHours(23, 59, 59, 999);
    
    currentDateFilter = { type: 'custom', start: selectedDate, end: endDate };
    applyFiltersAndSort();
    Utils.showNotification(`Filtrado por fecha: ${Utils.formatDate(dateValue)}`, 'info');
}

function applyFiltersAndSort() {
    let result = [...quotes];
    
    // Apply date filter
    if (currentDateFilter) {
        if (currentDateFilter.type === 'expiring-soon') {
            result = result.filter(quote => {
                if (!quote.expirationDate) return false;
                const expiryDate = new Date(quote.expirationDate);
                return expiryDate >= currentDateFilter.start && expiryDate <= currentDateFilter.end;
            });
        } else if (currentDateFilter.type === 'expired') {
            result = result.filter(quote => {
                if (!quote.expirationDate) return false;
                const expiryDate = new Date(quote.expirationDate);
                return expiryDate < currentDateFilter.end;
            });
        } else {
            result = result.filter(quote => {
                const quoteDate = new Date(quote.createdDate);
                return quoteDate >= currentDateFilter.start && quoteDate <= currentDateFilter.end;
            });
        }
    }
    
    // Apply status filter
    if (currentStatusFilter) {
        result = result.filter(quote => quote.status === currentStatusFilter);
    }
    
    // Apply sorting
    result = sortQuotesByType(result, currentSort);
    
    filteredQuotes = result;
    renderQuotes(filteredQuotes);
}

function clearDateFilter() {
    currentDateFilter = '';
    currentDateFilterType = '';
    document.getElementById('dateFilterType').value = '';
    document.getElementById('customDateFilter').style.display = 'none';
    document.getElementById('customDateFilter').value = '';
    applyFiltersAndSort();
    Utils.showNotification('Filtro de fecha eliminado', 'info');
}

function previewVehicleImage() {
    const imageUrl = document.getElementById('vehicleImageUrl').value.trim();
    const preview = document.getElementById('currentVehicleImagePreview');
    
    if (!imageUrl) {
        Utils.showNotification('Por favor ingresa una URL de imagen', 'warning');
        return;
    }
    
    // Validar que sea una URL válida
    try {
        new URL(imageUrl);
    } catch (e) {
        Utils.showNotification('Por favor ingresa una URL válida', 'error');
        return;
    }
    
    // Guardar URL seleccionada
    selectedQuoteImageUrl = imageUrl;
    
    // Mostrar loading
    preview.classList.add('loading');
    preview.classList.remove('show');
    
    // Cargar imagen
    const img = new Image();
    img.onload = function() {
        preview.innerHTML = `<img src="${imageUrl}" alt="Vista previa del vehículo">`;
        preview.classList.remove('loading');
        preview.classList.add('show');
        Utils.showNotification('Imagen cargada correctamente', 'success');
    };
    
    img.onerror = function() {
        preview.classList.remove('loading');
        resetVehicleImagePreview();
        selectedQuoteImageUrl = ''; // Limpiar si falla
        Utils.showNotification('No se pudo cargar la imagen. Verifica la URL', 'error');
    };
    
    img.src = imageUrl;
}

function resetVehicleImagePreview() {
    const preview = document.getElementById('currentVehicleImagePreview');
    preview.innerHTML = `
        <div class="no-image-placeholder">
            <span>🚗</span>
            <p>Sin imagen del vehículo</p>
        </div>
    `;
    preview.classList.remove('show', 'loading');
}

function clearVehicleImage() {
    document.getElementById('vehicleImageUrl').value = '';
    resetVehicleImagePreview();
    Utils.showNotification('Imagen eliminada', 'info');
}

function openVehicleImageUploader() {
    document.getElementById('vehicleImageFile').click();
}

function openVehicleImageGallery() {
    // Placeholder para futura implementación de galería
    Utils.showNotification('Galería de imágenes próximamente', 'info');
}

function filterByStatus(statusValue) {
    currentStatusFilter = statusValue;
    applyFiltersAndSort();
    
    if (statusValue) {
        Utils.showNotification(`Filtrado por estado: ${statusValue}`, 'info');
    }
}

function clearDateFilter() {
    currentDateFilter = '';
    document.getElementById('dateFilter').value = '';
    applyFiltersAndSort();
    Utils.showNotification('Filtro de fecha eliminado', 'info');
}

function sortQuotesByType(quotesToSort, sortType) {
    let sorted = [...quotesToSort];
    
    switch (sortType) {
        case 'client-az':
            sorted.sort((a, b) => a.clientName.localeCompare(b.clientName));
            break;
        case 'vehicle-az':
            sorted.sort((a, b) => `${a.vehicleBrand} ${a.vehicleModel}`.localeCompare(`${b.vehicleBrand} ${b.vehicleModel}`));
            break;
        case 'date-new':
            sorted.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
            break;
        case 'date-old':
            sorted.sort((a, b) => new Date(a.createdDate) - new Date(b.createdDate));
            break;
        case 'amount-high':
            sorted.sort((a, b) => b.estimatedCost - a.estimatedCost);
            break;
        case 'amount-low':
            sorted.sort((a, b) => a.estimatedCost - b.estimatedCost);
            break;
        case 'expiry':
            sorted.sort((a, b) => {
                if (!a.expirationDate && !b.expirationDate) return 0;
                if (!a.expirationDate) return 1;
                if (!b.expirationDate) return -1;
                return new Date(a.expirationDate) - new Date(b.expirationDate);
            });
            break;
        default:
            sorted.sort((a, b) => a.clientName.localeCompare(b.clientName));
    }
    
    return sorted;
}

function renderQuotes(quotesToRender) {
    const container = document.getElementById('quotesGrid');
    container.innerHTML = '';

    if (quotesToRender.length === 0) {
        container.innerHTML = `
            <div class="quotes-empty" style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; color: #6c757d;">
                <div style="font-size: 4rem; margin-bottom: 2rem; opacity: 0.5;">💰</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 1rem; color: #495057;">No hay cotizaciones</h3>
                <p style="font-size: 1rem; margin-bottom: 2rem;">
                    ${currentDateFilter || currentStatusFilter ? 'No se encontraron cotizaciones con los filtros aplicados' : 'Agrega tu primera cotización para comenzar'}
                </p>
                ${currentDateFilter || currentStatusFilter ? `
                    <button class="btn-primary" onclick="clearAllFilters()" style="margin-right: 1rem;">Limpiar Filtros</button>
                ` : ''}
                <button class="btn-primary" onclick="openQuoteModal()">Agregar Cotización</button>
            </div>
        `;
        return;
    }

    quotesToRender.forEach((quote, index) => {
        setTimeout(() => {
            const quoteCard = createQuoteCard(quote);
            container.appendChild(quoteCard);
        }, index * 100); // Staggered animation
    });
}

function createQuoteCard(quote) {
    const card = document.createElement('div');
    card.className = `quote-card ${quote.status.toLowerCase()}`;
    
    const statusClass = getStatusClass(quote.status);
    
    // Generar diferentes gradientes para las imágenes de vehículos
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
        'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
        'linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)',
        'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)'
    ];
    
    const randomGradient = gradients[quote.id % gradients.length];
    
    // Obtener emoji de vehículo basado en la marca (fallback)
    const vehicleEmoji = getVehicleEmoji(quote.vehicleBrand);
    
    // Calcular días hasta vencimiento
    const daysUntilExpiry = quote.expirationDate ? getDaysUntilExpiry(quote.expirationDate) : null;
    
    card.innerHTML = `
        <div class="quote-status ${statusClass}">
            <span class="status-icon">${getStatusIcon(quote.status)}</span>
            ${quote.status}
        </div>
        <div class="vehicle-image" id="quote-vehicle-img-${quote.id}">
            ${quote.vehicleImageUrl ? 
                `<img src="${quote.vehicleImageUrl}" alt="${quote.vehicleBrand} ${quote.vehicleModel}" onload="this.style.opacity='1'; this.classList.add('loaded');" onerror="handleQuoteImageError(this)" class="vehicle-img">` :
                `<img src="${typeof VehicleImagesDB !== 'undefined' ? VehicleImagesDB.getVehicleImage(quote.vehicleBrand, quote.vehicleModel) : 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&crop=center'}" alt="${quote.vehicleBrand} ${quote.vehicleModel}" onload="this.style.opacity='1'; this.classList.add('loaded');" onerror="handleQuoteImageError(this)" class="vehicle-img">`
            }
        </div>
        <div class="vehicle-info">
            <h4>${quote.vehicleBrand} ${quote.vehicleModel}</h4>
            <div class="client-name">${quote.clientName}</div>
            <div class="vehicle-details">${quote.year} • ${quote.licensePlate}</div>
            <div class="quote-meta">
                <div class="service-type">
                    <span class="service-icon">${getServiceIcon(quote.serviceType)}</span>
                    ${quote.serviceType}
                </div>
                <div class="quote-amount">${Utils.formatCurrency(quote.estimatedCost)}</div>
            </div>
            <div class="quote-dates">
                <div class="quote-date">
                    <span class="date-icon">📅</span>
                    Creada: ${Utils.formatDate(quote.createdDate)}
                </div>
                ${quote.expirationDate ? `
                    <div class="quote-expiry ${isExpiringSoon(quote.expirationDate) ? 'expiring' : ''}">
                        <span class="date-icon">⏰</span>
                        ${daysUntilExpiry !== null ? 
                            (daysUntilExpiry > 0 ? `Vence en ${daysUntilExpiry} día${daysUntilExpiry !== 1 ? 's' : ''}` :
                             daysUntilExpiry === 0 ? 'Vence hoy' : 
                             `Venció hace ${Math.abs(daysUntilExpiry)} día${Math.abs(daysUntilExpiry) !== 1 ? 's' : ''}`) :
                            `Vence: ${Utils.formatDate(quote.expirationDate)}`
                        }
                    </div>
                ` : ''}
            </div>
        </div>
        <div class="quote-actions">
            ${quote.status === 'Pendiente' ? `
                <button class="action-btn approve-btn" onclick="updateQuoteStatus(${quote.id}, 'Aprobado')" title="Aprobar cotización">
                    ✅ Aprobar
                </button>
                <button class="action-btn reject-btn" onclick="updateQuoteStatus(${quote.id}, 'Rechazado')" title="Rechazar cotización">
                    ❌ Rechazar
                </button>
            ` : ''}
            <button class="action-btn edit-btn" onclick="editQuote(${quote.id})" title="Editar cotización">
                ✏️ Editar
            </button>
            <button class="action-btn delete-btn" onclick="deleteQuote(${quote.id})" title="Eliminar cotización">
                🗑️ Eliminar
            </button>
        </div>
    `;
    
    // Agregar animación de entrada
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px) scale(0.95)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
    }, Math.random() * 200);
    
    return card;
}

// Función para manejar errores de imagen en cotizaciones
function handleQuoteImageError(img) {
    img.parentElement.innerHTML = `
        <div class="image-placeholder">
            <span class="placeholder-icon">🚗</span>
            <p class="placeholder-text">Error al cargar imagen</p>
        </div>
    `;
}

function loadVehicleImageWithFallback(container, brand, model, year, customImageUrl = null) {
    // Remover clase loading
    container.classList.remove('loading');
    
    // Si hay una URL personalizada, usarla primero
    if (customImageUrl) {
        const img = document.createElement('img');
        img.onload = function() {
            // Imagen personalizada cargada exitosamente
            container.innerHTML = `
                <div class="vehicle-brand-badge">${brand}</div>
                <div class="vehicle-year-badge">${year}</div>
                <img src="${customImageUrl}" alt="${brand} ${model}" style="opacity: 0; transition: opacity 0.5s ease;">
            `;
            
            // Fade in de la imagen
            setTimeout(() => {
                const imgElement = container.querySelector('img');
                if (imgElement) {
                    imgElement.style.opacity = '1';
                }
            }, 100);
        };
        
        img.onerror = function() {
            // Si falla la imagen personalizada, intentar con imagen real de la base de datos
            console.log(`Failed to load custom image for ${brand} ${model}, trying real image`);
            loadRealVehicleImage(container, brand, model, year);
        };
        
        img.src = customImageUrl;
        return;
    }
    
    // Si no hay imagen personalizada, usar imagen real de la base de datos
    loadRealVehicleImage(container, brand, model, year);
}

function loadRealVehicleImage(container, brand, model, year) {
    // Intentar cargar imagen real de la base de datos
    if (window.RealImagesDB && window.RealImagesDB.getRealVehicleImage) {
        const realImageUrl = window.RealImagesDB.getRealVehicleImage(brand, model);
        
        if (realImageUrl) {
            const img = document.createElement('img');
            img.onload = function() {
                // Imagen real cargada exitosamente
                container.innerHTML = `
                    <div class="vehicle-brand-badge">${brand}</div>
                    <div class="vehicle-year-badge">${year}</div>
                    <img src="${realImageUrl}" alt="${brand} ${model}" style="opacity: 0; transition: opacity 0.5s ease;">
                `;
                
                // Fade in de la imagen
                setTimeout(() => {
                    const imgElement = container.querySelector('img');
                    if (imgElement) {
                        imgElement.style.opacity = '1';
                    }
                }, 100);
            };
            
            img.onerror = function() {
                // Si falla la carga, mantener el emoji con badges
                console.log(`Failed to load real image for ${brand} ${model}`);
            };
            
            img.src = realImageUrl;
        }
    }
}

function getDaysUntilExpiry(expirationDate) {
    const expiry = new Date(expirationDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    expiry.setHours(0, 0, 0, 0);
    
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
}

function clearAllFilters() {
    currentDateFilter = '';
    currentStatusFilter = '';
    document.getElementById('dateFilter').value = '';
    document.getElementById('statusFilter').value = '';
    applyFiltersAndSort();
    Utils.showNotification('Todos los filtros eliminados', 'info');
}

function getVehicleEmoji(brand) {
    const brandEmojis = {
        'Toyota': '🚗',
        'Honda': '🚙',
        'Ford': '🚐',
        'Chevrolet': '🚕',
        'Nissan': '🚗',
        'Hyundai': '🚙',
        'Kia': '🚗',
        'Volkswagen': '🚐',
        'Renault': '🚗',
        'Peugeot': '🚙',
        'BMW': '🏎️',
        'Mercedes': '🚘',
        'Audi': '🏎️',
        'Suzuki': '🚗'
    };
    
    return brandEmojis[brand] || '🚗';
}

function getServiceIcon(serviceType) {
    const serviceIcons = {
        'Mecánica': '🔧',
        'Pintura': '🎨',
        'Mantenimiento': '⚙️',
        'Reparación': '🛠️'
    };
    
    return serviceIcons[serviceType] || '🔧';
}

function getStatusIcon(status) {
    const statusIcons = {
        'Pendiente': '⏳',
        'Aprobado': '✅',
        'Rechazado': '❌'
    };
    
    return statusIcons[status] || '⏳';
}

function isExpiringSoon(expirationDate) {
    const expiry = new Date(expirationDate);
    const today = new Date();
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays <= 7 && diffDays >= 0;
}

async function deleteQuote(id) {
    if (!confirm('¿Está seguro de que desea eliminar esta cotización?')) {
        return;
    }

    try {
        await ApiService.deleteQuote(id);
        Utils.showNotification('Cotización eliminada exitosamente', 'success');
        loadQuotes();
    } catch (error) {
        console.error('Error deleting quote:', error);
        Utils.showNotification('Error al eliminar la cotización', 'error');
    }
}

function getStatusClass(status) {
    switch (status.toLowerCase()) {
        case 'aprobado':
            return 'approved';
        case 'rechazado':
            return 'rejected';
        case 'pendiente':
            return 'pending';
        default:
            return 'pending';
    }
}

function filterQuotes(searchTerm) {
    let result = [...quotes];
    
    // Apply date filter
    if (currentDateFilter) {
        const filterDate = new Date(currentDateFilter);
        result = result.filter(quote => {
            const quoteDate = new Date(quote.createdDate);
            return quoteDate.toDateString() === filterDate.toDateString();
        });
    }
    
    // Apply status filter
    if (currentStatusFilter) {
        result = result.filter(quote => quote.status === currentStatusFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        result = result.filter(quote => 
            quote.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            quote.vehicleBrand.toLowerCase().includes(searchTerm.toLowerCase()) ||
            quote.vehicleModel.toLowerCase().includes(searchTerm.toLowerCase()) ||
            quote.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
            quote.clientPhone.toLowerCase().includes(searchTerm.toLowerCase()) ||
            quote.clientEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
            quote.serviceType.toLowerCase().includes(searchTerm.toLowerCase()) ||
            quote.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    // Apply current sort
    result = sortQuotesByType(result, currentSort);
    
    filteredQuotes = result;
    renderQuotes(filteredQuotes);
}

function sortQuotes(sortType) {
    // This function is kept for backward compatibility but now uses the new system
    const sortMap = {
        'A-Z': 'client-az',
        '📅': 'date-new',
        'Vehículo': 'vehicle-az',
        '📊': 'amount-high'
    };
    
    currentSort = sortMap[sortType] || 'client-az';
    applyFiltersAndSort();
}

function openQuoteModal() {
    editingQuoteId = null;
    document.getElementById('modalTitle').textContent = 'Nueva Cotización';
    document.getElementById('quoteForm').reset();
    
    // Limpiar vista previa de imagen
    resetVehicleImagePreview();
    
    // Set default expiration date (30 days from now)
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 30);
    document.getElementById('expirationDate').value = expirationDate.toISOString().split('T')[0];
    
    document.getElementById('quoteModal').style.display = 'block';
}

function closeQuoteModal() {
    document.getElementById('quoteModal').style.display = 'none';
    resetVehicleImagePreview();
    editingQuoteId = null;
}

async function editQuote(id) {
    try {
        const quote = await ApiService.getQuote(id);
        editingQuoteId = id;
        
        document.getElementById('modalTitle').textContent = 'Editar Cotización';
        document.getElementById('vehicleBrand').value = quote.vehicleBrand;
        document.getElementById('vehicleModel').value = quote.vehicleModel;
        document.getElementById('year').value = quote.year;
        document.getElementById('licensePlate').value = quote.licensePlate;
        document.getElementById('clientName').value = quote.clientName;
        document.getElementById('clientPhone').value = quote.clientPhone;
        document.getElementById('clientEmail').value = quote.clientEmail;
        document.getElementById('serviceType').value = quote.serviceType;
        document.getElementById('description').value = quote.description;
        document.getElementById('estimatedCost').value = quote.estimatedCost;
        
        // Cargar URL de imagen si existe
        if (quote.vehicleImageUrl) {
            document.getElementById('vehicleImageUrl').value = quote.vehicleImageUrl;
            // Mostrar vista previa automáticamente
            setTimeout(() => {
                previewVehicleImage();
            }, 100);
        } else {
            document.getElementById('vehicleImageUrl').value = '';
            resetVehicleImagePreview();
        }
        
        if (quote.expirationDate) {
            document.getElementById('expirationDate').value = quote.expirationDate.split('T')[0];
        }
        
        document.getElementById('quoteModal').style.display = 'block';
    } catch (error) {
        console.error('Error loading quote:', error);
        Utils.showNotification('Error al cargar la cotización', 'error');
    }
}

async function updateQuoteStatus(id, status) {
    try {
        const quote = await ApiService.getQuote(id);
        quote.status = status;
        
        await ApiService.updateQuote(id, quote);
        Utils.showNotification(`Cotización ${status.toLowerCase()} exitosamente`, 'success');
        loadQuotes();
    } catch (error) {
        console.error('Error updating quote status:', error);
        Utils.showNotification('Error al actualizar el estado de la cotización', 'error');
    }
}

async function handleQuoteSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const quoteData = {
        vehicleBrand: formData.get('vehicleBrand'),
        vehicleModel: formData.get('vehicleModel'),
        year: parseInt(formData.get('year')),
        licensePlate: formData.get('licensePlate'),
        clientName: formData.get('clientName'),
        clientPhone: formData.get('clientPhone'),
        clientEmail: formData.get('clientEmail'),
        serviceType: formData.get('serviceType'),
        description: formData.get('description'),
        estimatedCost: parseFloat(formData.get('estimatedCost')),
        expirationDate: formData.get('expirationDate') ? new Date(formData.get('expirationDate')).toISOString() : null,
        vehicleImageUrl: selectedQuoteImageUrl || formData.get('vehicleImageUrl') || null, // ✅ USAR VARIABLE SELECCIONADA
        status: 'Pendiente'
    };

    // Validar URL de imagen si se proporciona
    if (quoteData.vehicleImageUrl) {
        try {
            new URL(quoteData.vehicleImageUrl);
        } catch (e) {
            Utils.showNotification('La URL de imagen no es válida', 'error');
            return;
        }
    }

    try {
        if (editingQuoteId) {
            await ApiService.updateQuote(editingQuoteId, quoteData);
            Utils.showNotification('Cotización actualizada exitosamente', 'success');
        } else {
            await ApiService.createQuote(quoteData);
            Utils.showNotification('Cotización creada exitosamente', 'success');
        }
        
        closeQuoteModal();
        loadQuotes();
    } catch (error) {
        console.error('Error saving quote:', error);
        Utils.showNotification('Error al guardar la cotización', 'error');
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('quoteModal');
    if (e.target === modal) {
        closeQuoteModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeQuoteModal();
    }
});
// Event listener para el input de archivo de vehículos
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('vehicleImageFile');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Crear URL temporal para vista previa
                const tempUrl = URL.createObjectURL(file);
                const preview = document.getElementById('currentVehicleImagePreview');
                
                preview.innerHTML = `<img src="${tempUrl}" alt="Vista previa del vehículo">`;
                preview.classList.add('show');
                
                Utils.showNotification('Imagen cargada desde archivo (temporal)', 'info');
                
                // Nota: En una implementación real, aquí subirías el archivo al servidor
                // y obtendrías una URL permanente para guardar en la base de datos
            }
        });
    }
});
// Función para cargar solo imágenes personalizadas en cotizaciones
function loadCustomQuoteVehicleImage(container, imageUrl, brand, model) {
    if (!imageUrl) return;
    
    const img = document.createElement('img');
    img.onload = function() {
        // Imagen personalizada cargada exitosamente - reemplazar todo el contenido
        container.innerHTML = `<img src="${imageUrl}" alt="${brand} ${model}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">`;
        console.log(`✅ Custom quote image loaded for ${brand} ${model}: ${imageUrl}`);
    };
    
    img.onerror = function() {
        // Si falla la imagen personalizada, mantener placeholder
        console.log(`❌ Failed to load custom quote image for ${brand} ${model}: ${imageUrl}`);
    };
    
    img.src = imageUrl;
}