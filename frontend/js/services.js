// Services JavaScript
let services = [];
let editingServiceId = null;
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', function() {
    loadServices();
    setupEventListeners();
    updateCategoryCounts();
});

function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(function(e) {
            filterServices(e.target.value);
        }, 300));
    }

    // Form submission
    const serviceForm = document.getElementById('serviceForm');
    if (serviceForm) {
        serviceForm.addEventListener('submit', handleServiceSubmit);
    }

    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            sortServices(this.textContent);
        });
    });

    // Category filters
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            filterByCategory(category);
        });
    });
}

async function loadServices() {
    try {
        services = await ApiService.getServices();
        renderServices(services);
        updateCategoryCounts();
    } catch (error) {
        console.error('Error loading services:', error);
        Utils.showNotification('Error al cargar los servicios', 'error');
    }
}

function renderServices(servicesToRender) {
    const container = document.getElementById('servicesGrid');
    
    // Add loading class
    container.classList.add('loading');
    container.innerHTML = '';

    if (servicesToRender.length === 0) {
        container.innerHTML = `
            <div class="services-empty">
                <div class="empty-icon">🔧</div>
                <h3>No hay servicios</h3>
                <p>Agrega tu primer servicio para comenzar</p>
                <button class="add-service-btn" onclick="openServiceModal()" style="position: static; width: auto; height: auto; border-radius: 12px; padding: 1rem 2rem;">
                    Agregar Servicio
                </button>
            </div>
        `;
        container.classList.remove('loading');
        return;
    }

    // Create services with staggered animation
    servicesToRender.forEach((service, index) => {
        setTimeout(() => {
            const serviceCard = createServiceCard(service);
            container.appendChild(serviceCard);
            
            // Remove loading class after all services are added
            if (index === servicesToRender.length - 1) {
                setTimeout(() => {
                    container.classList.remove('loading');
                }, 100);
            }
        }, index * 100); // Stagger by 100ms
    });
}

function createServiceCard(service) {
    const card = document.createElement('div');
    card.className = 'service-card';
    
    const categoryClass = getCategoryClass(service.category);
    const statusClass = service.isActive ? 'active' : 'inactive';
    const statusText = service.isActive ? 'Activo' : 'Inactivo';
    const serviceIcon = getServiceIcon(service.category);
    
    card.innerHTML = `
        <div class="service-header">
            <div class="service-icon ${categoryClass}">
                ${serviceIcon}
            </div>
            <div class="service-status ${statusClass}">
                ${statusText}
            </div>
        </div>
        <div class="service-image" id="service-img-${service.id}">
            ${service.serviceImageUrl ? 
                `<img src="${service.serviceImageUrl}" 
                     alt="${service.name}" 
                     onload="this.style.opacity='1';"
                     onerror="this.parentElement.innerHTML='<div class=\\"image-placeholder\\"><span class=\\"placeholder-icon\\">🔧</span><p class=\\"placeholder-text\\">Error al cargar imagen</p></div>'"
                     style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px; opacity: 0; transition: opacity 0.3s ease;">` :
                `<div class="image-placeholder">
                    <span class="placeholder-icon">🔧</span>
                    <p class="placeholder-text">Agregar imagen</p>
                </div>`
            }
        </div>
        <div class="service-info">
            <h4>${service.name}</h4>
            <div class="service-category ${categoryClass}">${service.category}</div>
            <div class="service-description">${service.description}</div>
            <div class="service-details">
                <div class="service-price">
                    <div class="label">Precio Base</div>
                    <div class="value">${Utils.formatCurrency(service.basePrice)}</div>
                </div>
                <div class="service-hours">
                    <div class="label">Horas Est.</div>
                    <div class="value">${service.estimatedHours}h</div>
                </div>
            </div>
        </div>
        <div class="service-actions">
            <button class="action-btn edit-btn" onclick="editService(${service.id})" title="Editar servicio">
                ✏️ Editar
            </button>
            <button class="action-btn toggle-btn" onclick="toggleServiceStatus(${service.id})" title="${service.isActive ? 'Desactivar' : 'Activar'} servicio">
                ${service.isActive ? '⏸️ Pausar' : '▶️ Activar'}
            </button>
            <button class="action-btn delete-btn" onclick="deleteService(${service.id})" title="Eliminar servicio">
                🗑️ Eliminar
            </button>
        </div>
    `;
    
    return card;
}

function getServiceIcon(category) {
    const categoryIcons = {
        'Mecánica': '⚙️',
        'Pintura': '🎨',
        'Mantenimiento': '🛠️'
    };
    
    return categoryIcons[category] || '🔧';
}

function getCategoryClass(category) {
    return category.toLowerCase().replace(/\s+/g, '');
}

function updateCategoryCounts() {
    const mechanicCount = services.filter(s => s.category === 'Mecánica').length;
    const paintCount = services.filter(s => s.category === 'Pintura').length;
    const maintenanceCount = services.filter(s => s.category === 'Mantenimiento').length;
    
    document.getElementById('allCount').textContent = services.length;
    document.getElementById('mechanicCount').textContent = mechanicCount;
    document.getElementById('paintCount').textContent = paintCount;
    document.getElementById('maintenanceCount').textContent = maintenanceCount;
}

function filterServices(searchTerm) {
    let filtered = services;
    
    // Apply category filter first
    if (currentFilter !== 'all') {
        filtered = filtered.filter(service => service.category === currentFilter);
    }
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(service => 
            service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            service.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    renderServices(filtered);
}

function filterByCategory(category) {
    currentFilter = category;
    
    // Update active category card
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
    });
    
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // Filter services
    const searchTerm = document.getElementById('searchInput').value;
    filterServices(searchTerm);
}

function sortServices(sortType) {
    let sorted = [...services];
    
    switch (sortType) {
        case 'A-Z':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case '📅':
            sorted.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
            break;
        case 'Categoría':
            sorted.sort((a, b) => a.category.localeCompare(b.category));
            break;
        case '💰':
            sorted.sort((a, b) => b.basePrice - a.basePrice);
            break;
    }
    
    renderServices(sorted);
}

function openServiceModal() {
    editingServiceId = null;
    document.getElementById('modalTitle').textContent = 'Nuevo Servicio';
    document.getElementById('serviceForm').reset();
    document.getElementById('isActive').checked = true;
    document.getElementById('serviceModal').style.display = 'block';
}

function closeServiceModal() {
    document.getElementById('serviceModal').style.display = 'none';
    editingServiceId = null;
}

async function editService(id) {
    try {
        const service = await ApiService.getService(id);
        editingServiceId = id;
        
        document.getElementById('modalTitle').textContent = 'Editar Servicio';
        document.getElementById('name').value = service.name;
        document.getElementById('category').value = service.category;
        document.getElementById('basePrice').value = service.basePrice;
        document.getElementById('estimatedHours').value = service.estimatedHours;
        document.getElementById('description').value = service.description;
        document.getElementById('isActive').checked = service.isActive;
        
        // ✅ Cargar imagen del servicio si existe
        if (service.serviceImageUrl) {
            document.getElementById('serviceImageUrl').value = service.serviceImageUrl;
            // Mostrar vista previa automáticamente
            setTimeout(() => {
                previewServiceImage();
            }, 100);
        } else {
            document.getElementById('serviceImageUrl').value = '';
            resetServiceImagePreview();
        }
        
        document.getElementById('serviceModal').style.display = 'block';
    } catch (error) {
        console.error('Error loading service:', error);
        Utils.showNotification('Error al cargar el servicio', 'error');
    }
}

async function toggleServiceStatus(id) {
    try {
        const service = await ApiService.getService(id);
        service.isActive = !service.isActive;
        
        await ApiService.updateService(id, service);
        
        const statusText = service.isActive ? 'activado' : 'desactivado';
        Utils.showNotification(`Servicio ${statusText} exitosamente`, 'success');
        loadServices();
    } catch (error) {
        console.error('Error toggling service status:', error);
        Utils.showNotification('Error al cambiar el estado del servicio', 'error');
    }
}

async function deleteService(id) {
    if (!confirm('¿Está seguro de que desea eliminar este servicio?')) {
        return;
    }

    try {
        await ApiService.deleteService(id);
        Utils.showNotification('Servicio eliminado exitosamente', 'success');
        loadServices();
    } catch (error) {
        console.error('Error deleting service:', error);
        Utils.showNotification('Error al eliminar el servicio', 'error');
    }
}

async function handleServiceSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const serviceData = {
        name: formData.get('name'),
        category: formData.get('category'),
        basePrice: parseFloat(formData.get('basePrice')),
        estimatedHours: parseFloat(formData.get('estimatedHours')),
        description: formData.get('description'),
        isActive: formData.get('isActive') === 'on',
        serviceImageUrl: formData.get('serviceImageUrl') || null // ✅ GUARDAR URL DE IMAGEN
    };

    // Validation
    if (!serviceData.name || !serviceData.category || !serviceData.description) {
        Utils.showNotification('Por favor complete todos los campos requeridos', 'error');
        return;
    }

    if (serviceData.basePrice <= 0) {
        Utils.showNotification('El precio base debe ser mayor a 0', 'error');
        return;
    }

    if (serviceData.estimatedHours <= 0) {
        Utils.showNotification('Las horas estimadas deben ser mayor a 0', 'error');
        return;
    }

    // Validar URL de imagen si se proporciona
    if (serviceData.serviceImageUrl) {
        try {
            new URL(serviceData.serviceImageUrl);
        } catch (e) {
            Utils.showNotification('La URL de imagen no es válida', 'error');
            return;
        }
    }

    try {
        if (editingServiceId) {
            await ApiService.updateService(editingServiceId, serviceData);
            Utils.showNotification('Servicio actualizado exitosamente', 'success');
        } else {
            await ApiService.createService(serviceData);
            Utils.showNotification('Servicio creado exitosamente', 'success');
        }
        
        closeServiceModal();
        loadServices();
    } catch (error) {
        console.error('Error saving service:', error);
        Utils.showNotification('Error al guardar el servicio', 'error');
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('serviceModal');
    if (e.target === modal) {
        closeServiceModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeServiceModal();
    }
});
// Service Image Management Functions
function previewServiceImage() {
    const imageUrl = document.getElementById('serviceImageUrl').value.trim();
    const preview = document.getElementById('currentServiceImagePreview');
    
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
    
    // Mostrar loading
    preview.classList.add('loading');
    preview.classList.remove('show');
    
    // Cargar imagen
    const img = new Image();
    img.onload = function() {
        preview.innerHTML = `<img src="${imageUrl}" alt="Vista previa del servicio">`;
        preview.classList.remove('loading');
        preview.classList.add('show');
        Utils.showNotification('Imagen cargada correctamente', 'success');
    };
    
    img.onerror = function() {
        preview.classList.remove('loading');
        resetServiceImagePreview();
        Utils.showNotification('No se pudo cargar la imagen. Verifica la URL', 'error');
    };
    
    img.src = imageUrl;
}

function resetServiceImagePreview() {
    const preview = document.getElementById('currentServiceImagePreview');
    preview.innerHTML = `
        <div class="no-image-placeholder">
            <span>🔧</span>
            <p>Sin imagen del servicio</p>
        </div>
    `;
    preview.classList.remove('show', 'loading');
}

function clearServiceImage() {
    document.getElementById('serviceImageUrl').value = '';
    resetServiceImagePreview();
    Utils.showNotification('Imagen eliminada', 'info');
}

function openServiceImageUploader() {
    document.getElementById('serviceImageFile').click();
}

function openServiceImageGallery() {
    // Placeholder para futura implementación de galería
    Utils.showNotification('Galería de imágenes próximamente', 'info');
}

// Event listener para el input de archivo
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('serviceImageFile');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Crear URL temporal para vista previa
                const tempUrl = URL.createObjectURL(file);
                const preview = document.getElementById('currentServiceImagePreview');
                
                preview.innerHTML = `<img src="${tempUrl}" alt="Vista previa del servicio">`;
                preview.classList.add('show');
                
                Utils.showNotification('Imagen cargada desde archivo (temporal)', 'info');
                
                // Nota: En una implementación real, aquí subirías el archivo al servidor
                // y obtendrías una URL permanente para guardar en la base de datos
            }
        });
    }
});

// Actualizar funciones existentes para incluir imágenes
function openServiceModal() {
    editingServiceId = null;
    document.getElementById('modalTitle').textContent = 'Nuevo Servicio';
    document.getElementById('serviceForm').reset();
    resetServiceImagePreview();
    document.getElementById('serviceModal').style.display = 'block';
}

function closeServiceModal() {
    document.getElementById('serviceModal').style.display = 'none';
    resetServiceImagePreview();
    editingServiceId = null;
}

// Función para cargar solo imágenes personalizadas de servicios
function loadCustomServiceImage(container, imageUrl, serviceName) {
    if (!imageUrl) return;
    
    const img = document.createElement('img');
    img.onload = function() {
        // Imagen personalizada cargada exitosamente - reemplazar todo el contenido
        container.innerHTML = `<img src="${imageUrl}" alt="${serviceName}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">`;
        console.log(`✅ Custom service image loaded for ${serviceName}: ${imageUrl}`);
    };
    
    img.onerror = function() {
        // Si falla la imagen personalizada, mantener placeholder
        console.log(`❌ Failed to load custom service image for ${serviceName}: ${imageUrl}`);
    };
    
    img.src = imageUrl;
}