// Inventory JavaScript
let products = [];
let editingProductId = null;
let selectedImageUrl = '';

document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    setupEventListeners();
    setupImageHandlers();
});

function setupImageHandlers() {
    // File input handler
    const fileInput = document.getElementById('productImageFile');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileSelect);
    }
    
    // URL input handler
    const urlInput = document.getElementById('productImageUrl');
    if (urlInput) {
        urlInput.addEventListener('input', handleUrlInput);
        urlInput.addEventListener('blur', handleUrlBlur);
    }
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            selectedImageUrl = e.target.result;
            updateImagePreview(selectedImageUrl);
            document.getElementById('imageUrl').value = selectedImageUrl;
        };
        reader.readAsDataURL(file);
    }
}

function handleUrlInput(event) {
    const url = event.target.value.trim();
    if (url && isValidUrl(url)) {
        selectedImageUrl = url;
        updateImagePreview(selectedImageUrl);
        document.getElementById('imageUrl').value = selectedImageUrl;
    }
}

function handleUrlBlur(event) {
    const url = event.target.value.trim();
    if (url && !isValidUrl(url)) {
        Utils.showNotification('Por favor ingrese una URL válida', 'error');
        event.target.focus();
    }
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function updateImagePreview(imageUrl) {
    const preview = document.getElementById('currentImagePreview');
    if (preview && imageUrl) {
        preview.innerHTML = `
            <div class="preview-image">
                <img src="${imageUrl}" alt="Preview">
                <button type="button" class="remove-image" onclick="removeImagePreview()">
                    ❌
                </button>
            </div>
        `;
    }
}

function removeImagePreview() {
    const preview = document.getElementById('currentImagePreview');
    if (preview) {
        preview.innerHTML = `
            <div class="no-image-placeholder">
                <span>📦</span>
                <p>Sin imagen</p>
            </div>
        `;
    }
    
    selectedImageUrl = '';
    document.getElementById('imageUrl').value = '';
    document.getElementById('productImageFile').value = '';
    document.getElementById('productImageUrl').value = '';
    document.getElementById('productImageUrl').style.display = 'none';
}

function openImageUploader() {
    const fileInput = document.getElementById('productImageFile');
    if (fileInput) fileInput.click();
}

function openImageUrlInput() {
    const urlInput = document.getElementById('productImageUrl');
    if (urlInput) {
        urlInput.style.display = 'block';
        urlInput.focus();
    }
}

function openImageGallery() {
    // Set callback for image selection
    window.currentImageSelectCallback = function(imageUrl) {
        selectedImageUrl = imageUrl;
        updateImagePreview(selectedImageUrl);
        document.getElementById('imageUrl').value = selectedImageUrl;
    };
    
    // Open gallery modal
    ImageHandler.showImageGalleryModal();
}

function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(function(e) {
            filterProducts(e.target.value);
        }, 300));
    }

    // Form submission
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }

    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            sortProducts(this.textContent);
        });
    });
}

async function loadProducts() {
    try {
        products = await ApiService.getProducts();
        renderProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
        Utils.showNotification('Error al cargar el inventario', 'error');
    }
}

function renderProducts(productsToRender) {
    const container = document.getElementById('inventoryGrid');
    
    // Add loading class
    container.classList.add('loading');
    container.innerHTML = '';

    if (productsToRender.length === 0) {
        container.innerHTML = `
            <div class="inventory-empty" style="grid-column: 1 / -1;">
                <div class="empty-icon">📦</div>
                <h3>No hay productos</h3>
                <p>Agrega tu primer producto para comenzar</p>
                <button class="add-product-btn" onclick="openProductModal()" style="position: static; width: auto; height: auto; border-radius: 12px; padding: 1rem 2rem;">
                    Agregar Producto
                </button>
            </div>
        `;
        container.classList.remove('loading');
        return;
    }

    // Create products with staggered animation
    productsToRender.forEach((product, index) => {
        setTimeout(() => {
            const productCard = createProductCard(product);
            container.appendChild(productCard);
            
            // Remove loading class after all products are added
            if (index === productsToRender.length - 1) {
                setTimeout(() => {
                    container.classList.remove('loading');
                }, 100);
            }
        }, index * 100); // Stagger by 100ms
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const stockBadgeClass = Utils.getStockBadgeClass(product.stock);
    const categoryClass = getCategoryClass(product.category);
    
    // Get real image URL
    const imageUrl = product.imageUrl || RealImagesDB.getRealProductImage(product.category, product.name);
    
    card.innerHTML = `
        <div class="stock-badge ${stockBadgeClass}">
            ${product.stock}
        </div>
        <div class="product-image" id="product-img-${product.id}">
            <img src="${imageUrl}" 
                 alt="${product.name}" 
                 onload="this.style.opacity='1';"
                 onerror="handleImageError(this, '${product.category}')"
                 style="opacity: 0; transition: opacity 0.3s ease;">
        </div>
        <div class="product-info">
            <h4>${product.name}</h4>
            <div class="product-brand">${product.brand}</div>
            <div class="product-category ${categoryClass}">${product.category}</div>
            <div class="product-price">${Utils.formatCurrency(product.price)}</div>
            <div class="product-code">${product.code}</div>
            <div class="stock-level">
                <div class="stock-indicator ${stockBadgeClass}"></div>
                <span class="stock-text">${getStockText(product.stock)}</span>
            </div>
        </div>
        <div class="product-actions">
            <button class="action-btn edit-btn" onclick="editProduct(${product.id})" title="Editar producto">
                ✏️ Editar
            </button>
            <button class="action-btn stock-btn" onclick="updateStock(${product.id})" title="Actualizar stock">
                📦 Stock
            </button>
            <button class="action-btn delete-btn" onclick="deleteProduct(${product.id})" title="Eliminar producto">
                🗑️ Eliminar
            </button>
        </div>
    `;
    
    return card;
}

function handleImageError(img, category) {
    const categoryEmojis = {
        'Lubricantes': '🛢️',
        'Frenos': '🛑',
        'Filtros': '🔧',
        'Suspensión': '⚙️',
        'Llantas': '⚫',
        'Encendido': '⚡',
        'Refrigerantes': '❄️'
    };
    
    const emoji = categoryEmojis[category] || '📦';
    
    img.style.display = 'none';
    img.parentElement.innerHTML = `
        <div style="
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100%;
            font-size: 4rem;
            color: #6c757d;
            background: linear-gradient(135deg, #f8f9fa, #e9ecef);
            opacity: 0.7;
        ">
            ${emoji}
        </div>
    `;
}

function getProductFallbackHTML(category) {
    const categoryEmojis = {
        'Lubricantes': '🛢️',
        'Frenos': '🛑',
        'Filtros': '🔧',
        'Suspensión': '⚙️',
        'Llantas': '⚫',
        'Encendido': '⚡',
        'Refrigerantes': '❄️'
    };
    
    const emoji = categoryEmojis[category] || '📦';
    
    return `
        <div style="
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100%;
            font-size: 4rem;
            color: #6c757d;
            background: linear-gradient(135deg, #f8f9fa, #e9ecef);
            opacity: 0.7;
        ">
            ${emoji}
        </div>
    `;
}

function getCategoryClass(category) {
    return category.toLowerCase().replace(/\s+/g, '');
}

function getStockText(stock) {
    if (stock >= 20) return 'Stock Alto';
    if (stock >= 10) return 'Stock Medio';
    return 'Stock Bajo';
}

function filterProducts(searchTerm) {
    if (!searchTerm) {
        renderProducts(products);
        return;
    }

    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    renderProducts(filtered);
}

function sortProducts(sortType) {
    let sorted = [...products];
    
    switch (sortType) {
        case 'A-Z':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case '📅':
            sorted.sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));
            break;
        case 'Marca':
            sorted.sort((a, b) => a.brand.localeCompare(b.brand));
            break;
        case '📊':
            sorted.sort((a, b) => a.stock - b.stock);
            break;
    }
    
    renderProducts(sorted);
}

function openProductModal() {
    editingProductId = null;
    selectedImageUrl = '';
    document.getElementById('modalTitle').textContent = 'Nuevo Producto';
    document.getElementById('productForm').reset();
    
    // Reset image preview
    removeImagePreview();
    
    document.getElementById('productModal').style.display = 'block';
}

function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    editingProductId = null;
    selectedImageUrl = '';
    removeImagePreview();
}

async function editProduct(id) {
    try {
        const product = await ApiService.getProduct(id);
        editingProductId = id;
        
        document.getElementById('modalTitle').textContent = 'Editar Producto';
        document.getElementById('name').value = product.name;
        document.getElementById('brand').value = product.brand;
        document.getElementById('category').value = product.category;
        document.getElementById('code').value = product.code;
        document.getElementById('price').value = product.price;
        document.getElementById('stock').value = product.stock;
        document.getElementById('description').value = product.description;
        
        // Handle image
        if (product.imageUrl) {
            selectedImageUrl = product.imageUrl;
            document.getElementById('imageUrl').value = product.imageUrl;
            updateImagePreview(product.imageUrl);
        } else {
            removeImagePreview();
        }
        
        document.getElementById('productModal').style.display = 'block';
    } catch (error) {
        console.error('Error loading product:', error);
        Utils.showNotification('Error al cargar el producto', 'error');
    }
}

async function updateStock(id) {
    const newStock = prompt('Ingrese la nueva cantidad en stock:');
    if (newStock === null || newStock === '') return;
    
    const stockNumber = parseInt(newStock);
    if (isNaN(stockNumber) || stockNumber < 0) {
        Utils.showNotification('Por favor ingrese un número válido', 'error');
        return;
    }

    try {
        const product = await ApiService.getProduct(id);
        product.stock = stockNumber;
        
        await ApiService.updateProduct(id, product);
        Utils.showNotification('Stock actualizado exitosamente', 'success');
        loadProducts();
    } catch (error) {
        console.error('Error updating stock:', error);
        Utils.showNotification('Error al actualizar el stock', 'error');
    }
}

async function deleteProduct(id) {
    if (!confirm('¿Está seguro de que desea eliminar este producto?')) {
        return;
    }

    try {
        await ApiService.deleteProduct(id);
        Utils.showNotification('Producto eliminado exitosamente', 'success');
        loadProducts();
    } catch (error) {
        console.error('Error deleting product:', error);
        Utils.showNotification('Error al eliminar el producto', 'error');
    }
}

async function handleProductSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const productData = {
        name: formData.get('name'),
        brand: formData.get('brand'),
        category: formData.get('category'),
        code: formData.get('code'),
        price: parseFloat(formData.get('price')),
        stock: parseInt(formData.get('stock')),
        description: formData.get('description'),
        imageUrl: selectedImageUrl || formData.get('imageUrl') || '',
        isActive: true
    };

    try {
        if (editingProductId) {
            await ApiService.updateProduct(editingProductId, productData);
            Utils.showNotification('Producto actualizado exitosamente', 'success');
        } else {
            await ApiService.createProduct(productData);
            Utils.showNotification('Producto creado exitosamente', 'success');
        }
        
        closeProductModal();
        loadProducts();
    } catch (error) {
        console.error('Error saving product:', error);
        Utils.showNotification('Error al guardar el producto', 'error');
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('productModal');
    if (e.target === modal) {
        closeProductModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});
// Enhanced Image Handling Functions
function previewProductImage() {
    const imageUrl = document.getElementById('productImageUrl').value.trim();
    const preview = document.getElementById('currentImagePreview');
    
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
    preview.classList.remove('show');
    preview.innerHTML = `
        <div class="no-image-placeholder">
            <span>⏳</span>
            <p>Cargando...</p>
        </div>
    `;
    
    // Cargar imagen
    const img = new Image();
    img.onload = function() {
        selectedImageUrl = imageUrl;
        document.getElementById('imageUrl').value = imageUrl;
        
        preview.innerHTML = `
            <img src="${imageUrl}" alt="Vista previa del producto" style="opacity: 0; transition: opacity 0.5s ease;">
            <button type="button" class="remove-image" onclick="clearProductImage()" style="position: absolute; top: 5px; right: 5px; background: rgba(220,53,69,0.9); color: white; border: none; border-radius: 50%; width: 24px; height: 24px; cursor: pointer; font-size: 0.8rem;">✖</button>
        `;
        
        preview.style.position = 'relative';
        preview.classList.add('show');
        
        // Fade in de la imagen
        setTimeout(() => {
            const imgElement = preview.querySelector('img');
            if (imgElement) {
                imgElement.style.opacity = '1';
            }
        }, 100);
        
        Utils.showNotification('Imagen cargada correctamente', 'success');
    };
    
    img.onerror = function() {
        preview.innerHTML = `
            <div class="no-image-placeholder">
                <span>❌</span>
                <p>Error al cargar</p>
            </div>
        `;
        Utils.showNotification('No se pudo cargar la imagen. Verifica la URL', 'error');
    };
    
    img.src = imageUrl;
}

function clearProductImage() {
    selectedImageUrl = '';
    document.getElementById('productImageUrl').value = '';
    document.getElementById('imageUrl').value = '';
    document.getElementById('productImageFile').value = '';
    
    const preview = document.getElementById('currentImagePreview');
    preview.classList.remove('show');
    preview.style.position = 'static';
    preview.innerHTML = `
        <div class="no-image-placeholder">
            <span>📦</span>
            <p>Sin imagen</p>
        </div>
    `;
    
    Utils.showNotification('Imagen eliminada', 'info');
}

// Enhanced edit product function
async function editProductEnhanced(id) {
    try {
        const product = await ApiService.getProduct(id);
        editingProductId = id;
        
        document.getElementById('modalTitle').textContent = 'Editar Producto';
        document.getElementById('name').value = product.name;
        document.getElementById('brand').value = product.brand;
        document.getElementById('category').value = product.category;
        document.getElementById('code').value = product.code;
        document.getElementById('price').value = product.price;
        document.getElementById('stock').value = product.stock;
        document.getElementById('description').value = product.description;
        
        // Cargar URL de imagen si existe
        if (product.imageUrl) {
            document.getElementById('productImageUrl').value = product.imageUrl;
            selectedImageUrl = product.imageUrl;
            document.getElementById('imageUrl').value = product.imageUrl;
            
            // Mostrar vista previa automáticamente
            const preview = document.getElementById('currentImagePreview');
            preview.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}" style="opacity: 0; transition: opacity 0.5s ease;">
                <button type="button" class="remove-image" onclick="clearProductImage()" style="position: absolute; top: 5px; right: 5px; background: rgba(220,53,69,0.9); color: white; border: none; border-radius: 50%; width: 24px; height: 24px; cursor: pointer; font-size: 0.8rem;">✖</button>
            `;
            preview.style.position = 'relative';
            preview.classList.add('show');
            
            // Fade in de la imagen
            setTimeout(() => {
                const imgElement = preview.querySelector('img');
                if (imgElement) {
                    imgElement.style.opacity = '1';
                }
            }, 100);
        } else {
            clearProductImage();
        }
        
        document.getElementById('productModal').style.display = 'block';
    } catch (error) {
        console.error('Error loading product:', error);
        Utils.showNotification('Error al cargar el producto', 'error');
    }
}

// Enhanced open product modal
function openProductModalEnhanced() {
    editingProductId = null;
    selectedImageUrl = '';
    document.getElementById('modalTitle').textContent = 'Nuevo Producto';
    document.getElementById('productForm').reset();
    
    // Limpiar vista previa de imagen
    clearProductImage();
    
    document.getElementById('productModal').style.display = 'block';
}

// Enhanced close product modal
function closeProductModalEnhanced() {
    document.getElementById('productModal').style.display = 'none';
    clearProductImage();
    editingProductId = null;
    selectedImageUrl = '';
}

// Override existing functions
window.editProduct = editProductEnhanced;
window.openProductModal = openProductModalEnhanced;
window.closeProductModal = closeProductModalEnhanced;