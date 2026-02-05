// Orders JavaScript
let orders = [];
let editingOrderId = null;
let selectedVehicleImageUrl = ''; // ✅ Variable para manejar imagen seleccionada

document.addEventListener('DOMContentLoaded', function() {
    loadOrders();
    setupEventListeners();
});

function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(function(e) {
            filterOrders(e.target.value);
        }, 300));
    }

    // Form submission
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', handleOrderSubmit);
    }

    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const sortType = this.getAttribute('data-sort') || this.textContent;
            sortOrders(sortType);
        });
    });

    // Filter dropdowns
    const statusFilter = document.getElementById('statusFilter');
    const serviceFilter = document.getElementById('serviceFilter');
    
    if (statusFilter) {
        statusFilter.addEventListener('change', applyFilters);
    }
    
    if (serviceFilter) {
        serviceFilter.addEventListener('change', applyFilters);
    }
}

function applyFilters() {
    const statusFilter = document.getElementById('statusFilter').value;
    const serviceFilter = document.getElementById('serviceFilter').value;
    const searchTerm = document.getElementById('searchInput').value;
    
    let filtered = [...orders];
    
    // Apply status filter
    if (statusFilter) {
        filtered = filtered.filter(order => order.status === statusFilter);
    }
    
    // Apply service filter
    if (serviceFilter) {
        filtered = filtered.filter(order => order.serviceType === serviceFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(order => 
            order.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.vehicleBrand.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.vehicleModel.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.licensePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    renderOrders(filtered);
    updateStats(filtered);
}

function updateStats(ordersToShow = orders) {
    const totalOrders = ordersToShow.length;
    const completedOrders = ordersToShow.filter(order => order.status === 'Completado').length;
    const inProgressOrders = ordersToShow.filter(order => order.status === 'En Proceso').length;
    
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('completedOrders').textContent = completedOrders;
    document.getElementById('inProgressOrders').textContent = inProgressOrders;
}

async function loadOrders() {
    try {
        orders = await ApiService.getOrders();
        renderOrders(orders);
        updateStats(orders);
    } catch (error) {
        console.error('Error loading orders:', error);
        Utils.showNotification('Error al cargar las órdenes', 'error');
    }
}

function renderOrders(ordersToRender) {
    const container = document.getElementById('ordersGrid');
    container.innerHTML = '';

    if (ordersToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <h3>No se encontraron órdenes</h3>
                <p>No hay órdenes que coincidan con los filtros seleccionados.</p>
                <button class="btn-primary" onclick="openOrderModal()">Crear Primera Orden</button>
            </div>
        `;
        return;
    }

    ordersToRender.forEach((order, index) => {
        const orderCard = createOrderCard(order);
        container.appendChild(orderCard);
    });
}

function createOrderCard(order) {
    const card = document.createElement('div');
    card.className = 'order-card';
    
    const badgeClass = Utils.getCompletionBadgeClass(order.completionPercentage);
    const statusClass = getStatusClass(order.status);
    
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
        'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)'
    ];
    
    const randomGradient = gradients[order.id % gradients.length];
    
    // Obtener emoji de vehículo basado en la marca (fallback)
    const vehicleEmoji = getVehicleEmoji(order.vehicleBrand);
    
    card.innerHTML = `
        <div class="completion-badge ${badgeClass}">
            <span style="font-size: 0.7rem;">🔧</span> ${order.completionPercentage}% Completado
        </div>
        <div class="vehicle-image" id="vehicle-img-${order.id}">
            ${order.vehicleImageUrl ? 
                `<img src="${order.vehicleImageUrl}" alt="${order.vehicleBrand} ${order.vehicleModel}" onload="this.style.opacity='1'; this.classList.add('loaded');" onerror="handleOrderImageError(this)" class="vehicle-img">` :
                `<img src="${typeof VehicleImagesDB !== 'undefined' ? VehicleImagesDB.getVehicleImage(order.vehicleBrand, order.vehicleModel) : 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&crop=center'}" alt="${order.vehicleBrand} ${order.vehicleModel}" onload="this.style.opacity='1'; this.classList.add('loaded');" onerror="handleOrderImageError(this)" class="vehicle-img">`
            }
        </div>
        <div class="vehicle-info">
            <h4>${order.vehicleBrand} ${order.vehicleModel}</h4>
            <div class="client-name">${order.clientName}</div>
            <div class="vehicle-details">${order.year} • ${order.licensePlate}</div>
            <div class="order-status ${statusClass}">${order.status}</div>
            <div class="order-meta">
                <div class="service-type">
                    <span class="service-icon">${getServiceIcon(order.serviceType)}</span>
                    ${order.serviceType}
                </div>
                <div class="order-cost">
                    ${Utils.formatCurrency(order.estimatedCost)}
                </div>
            </div>
        </div>
        <div class="order-actions">
            <button class="action-btn edit-btn" onclick="editOrder(${order.id})" title="Editar orden">
                ✏️ Editar
            </button>
            <button class="action-btn delete-btn" onclick="deleteOrder(${order.id})" title="Eliminar orden">
                🗑️ Eliminar
            </button>
        </div>
    `;
    
    // Agregar animación de entrada
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, Math.random() * 300);
    
    return card;
}

// Función para manejar errores de imagen en órdenes
function handleOrderImageError(img) {
    img.parentElement.innerHTML = `
        <div class="image-placeholder">
            <span class="placeholder-icon">🚗</span>
            <p class="placeholder-text">Error al cargar imagen</p>
        </div>
    `;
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
        'Audi': '🏎️'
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

function getStatusClass(status) {
    switch (status.toLowerCase()) {
        case 'completado':
            return 'completed';
        case 'en proceso':
            return 'in-progress';
        case 'pendiente':
            return 'pending';
        default:
            return 'pending';
    }
}

function filterOrders(searchTerm) {
    applyFilters();
}

function sortOrders(sortType) {
    let sorted = [...orders];
    
    switch (sortType) {
        case 'name':
        case 'A-Z':
            sorted.sort((a, b) => a.clientName.localeCompare(b.clientName));
            break;
        case 'date':
        case '📅':
            sorted.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
            break;
        case 'vehicle':
        case '🚗':
        case 'Vehículo':
            sorted.sort((a, b) => `${a.vehicleBrand} ${a.vehicleModel}`.localeCompare(`${b.vehicleBrand} ${b.vehicleModel}`));
            break;
        case 'progress':
        case '📊':
            sorted.sort((a, b) => b.completionPercentage - a.completionPercentage);
            break;
    }
    
    renderOrders(sorted);
    updateStats(sorted);
}

function openOrderModal() {
    editingOrderId = null;
    selectedVehicleImageUrl = ''; // ✅ Limpiar imagen seleccionada
    document.getElementById('modalTitle').textContent = 'Nueva Orden';
    document.getElementById('orderForm').reset();
    resetVehicleImagePreview(); // ✅ Limpiar imagen al abrir modal nuevo
    document.getElementById('orderModal').style.display = 'block';
}

function closeOrderModal() {
    document.getElementById('orderModal').style.display = 'none';
    editingOrderId = null;
}

async function editOrder(id) {
    try {
        const order = await ApiService.getOrder(id);
        editingOrderId = id;
        
        document.getElementById('modalTitle').textContent = 'Editar Orden';
        document.getElementById('vehicleBrand').value = order.vehicleBrand;
        document.getElementById('vehicleModel').value = order.vehicleModel;
        document.getElementById('year').value = order.year;
        document.getElementById('licensePlate').value = order.licensePlate;
        document.getElementById('clientName').value = order.clientName;
        document.getElementById('clientPhone').value = order.clientPhone;
        document.getElementById('serviceType').value = order.serviceType;
        document.getElementById('completionPercentage').value = order.completionPercentage;
        document.getElementById('description').value = order.description;
        document.getElementById('estimatedCost').value = order.estimatedCost;
        
        // ✅ Cargar imagen del vehículo si existe
        if (order.vehicleImageUrl) {
            selectedVehicleImageUrl = order.vehicleImageUrl; // ✅ Guardar en variable
            document.getElementById('vehicleImageUrl').value = order.vehicleImageUrl;
            // Mostrar vista previa automáticamente
            setTimeout(() => {
                previewVehicleImage();
            }, 100);
        } else {
            selectedVehicleImageUrl = ''; // ✅ Limpiar variable
            document.getElementById('vehicleImageUrl').value = '';
            resetVehicleImagePreview();
        }
        
        document.getElementById('orderModal').style.display = 'block';
    } catch (error) {
        console.error('Error loading order:', error);
        Utils.showNotification('Error al cargar la orden', 'error');
    }
}

async function deleteOrder(id) {
    if (!confirm('¿Está seguro de que desea eliminar esta orden?')) {
        return;
    }

    try {
        await ApiService.deleteOrder(id);
        Utils.showNotification('Orden eliminada exitosamente', 'success');
        loadOrders();
    } catch (error) {
        console.error('Error deleting order:', error);
        Utils.showNotification('Error al eliminar la orden', 'error');
    }
}

async function handleOrderSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const orderData = {
        vehicleBrand: formData.get('vehicleBrand'),
        vehicleModel: formData.get('vehicleModel'),
        year: parseInt(formData.get('year')),
        licensePlate: formData.get('licensePlate'),
        clientName: formData.get('clientName'),
        clientPhone: formData.get('clientPhone'),
        serviceType: formData.get('serviceType'),
        completionPercentage: parseInt(formData.get('completionPercentage')),
        description: formData.get('description'),
        estimatedCost: parseFloat(formData.get('estimatedCost')),
        vehicleImageUrl: selectedVehicleImageUrl || formData.get('vehicleImageUrl') || null // ✅ USAR VARIABLE SELECCIONADA
    };

    // Validar URL de imagen si se proporciona
    if (orderData.vehicleImageUrl) {
        try {
            new URL(orderData.vehicleImageUrl);
        } catch (e) {
            Utils.showNotification('La URL de imagen no es válida', 'error');
            return;
        }
    }

    try {
        if (editingOrderId) {
            await ApiService.updateOrder(editingOrderId, orderData);
            Utils.showNotification('Orden actualizada exitosamente', 'success');
        } else {
            await ApiService.createOrder(orderData);
            Utils.showNotification('Orden creada exitosamente', 'success');
        }
        
        closeOrderModal();
        loadOrders();
    } catch (error) {
        console.error('Error saving order:', error);
        Utils.showNotification('Error al guardar la orden', 'error');
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('orderModal');
    if (e.target === modal) {
        closeOrderModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeOrderModal();
    }
});
// Vehicle Image Management Functions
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
    selectedVehicleImageUrl = imageUrl;
    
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
        selectedVehicleImageUrl = ''; // Limpiar si falla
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

// Event listener para el input de archivo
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




// Función faltante para cargar imágenes con fallback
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
// Función para cargar solo imágenes personalizadas (sin fallback)
function loadCustomVehicleImage(container, imageUrl, brand, model) {
    if (!imageUrl) return;
    
    const img = document.createElement('img');
    img.onload = function() {
        // Imagen personalizada cargada exitosamente - reemplazar todo el contenido
        container.innerHTML = `<img src="${imageUrl}" alt="${brand} ${model}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">`;
        console.log(`✅ Custom image loaded for ${brand} ${model}: ${imageUrl}`);
    };
    
    img.onerror = function() {
        // Si falla la imagen personalizada, mantener placeholder
        console.log(`❌ Failed to load custom image for ${brand} ${model}: ${imageUrl}`);
    };
    
    img.src = imageUrl;
}