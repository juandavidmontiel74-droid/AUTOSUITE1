// Image Handler for AutoSuite System
class ImageHandler {
    static vehicleImagePath = 'images/vehicles/';
    static productImagePath = 'images/products/';
    static defaultVehicleImage = 'images/vehicles/default_vehicle.svg';
    static defaultProductImage = 'images/products/default_product.svg';

    /**
     * Get vehicle image URL
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     * @returns {string} Image URL
     */
    static getVehicleImage(brand, model) {
        if (!brand || !model) {
            return this.defaultVehicleImage;
        }

        // Try to get real image first
        if (window.RealImagesDB) {
            const realImage = RealImagesDB.getRealVehicleImage(brand, model);
            if (realImage !== this.defaultVehicleImage) {
                return realImage;
            }
        }

        const brandLower = brand.toLowerCase().replace(/\s+/g, '_');
        const modelLower = model.toLowerCase().replace(/\s+/g, '_');
        
        // Try specific model first
        const specificImage = `${this.vehicleImagePath}${brandLower}_${modelLower}.jpg`;
        
        // Fallback to brand default
        const brandImage = `${this.vehicleImagePath}${brandLower}_default.jpg`;
        
        return this.imageExists(specificImage) ? specificImage : 
               this.imageExists(brandImage) ? brandImage : 
               this.defaultVehicleImage;
    }

    /**
     * Get product image URL
     * @param {string} category - Product category
     * @param {string} name - Product name
     * @returns {string} Image URL
     */
    static getProductImage(category, name) {
        if (!category || !name) {
            return this.defaultProductImage;
        }

        // Try to get real image first
        if (window.RealImagesDB) {
            const realImage = RealImagesDB.getRealProductImage(category, name);
            if (realImage !== this.defaultProductImage) {
                return realImage;
            }
        }

        const categoryLower = category.toLowerCase().replace(/\s+/g, '_');
        const nameLower = name.toLowerCase().replace(/\s+/g, '_').substring(0, 20); // Limit length
        
        // Try specific product first
        const specificImage = `${this.productImagePath}${categoryLower}_${nameLower}.jpg`;
        
        // Fallback to category default
        const categoryImage = `${this.productImagePath}${categoryLower}_default.jpg`;
        
        return this.imageExists(specificImage) ? specificImage : 
               this.imageExists(categoryImage) ? categoryImage : 
               this.defaultProductImage;
    }

    /**
     * Check if image exists (simplified version)
     * @param {string} url - Image URL
     * @returns {boolean} Whether image exists
     */
    static imageExists(url) {
        // For production, you might want to implement actual image existence check
        // For now, we'll assume images exist if they follow the naming convention
        return true;
    }

    /**
     * Create image element with fallback
     * @param {string} src - Image source
     * @param {string} alt - Alt text
     * @param {string} fallback - Fallback image
     * @returns {HTMLImageElement} Image element
     */
    static createImageWithFallback(src, alt, fallback) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = alt;
        img.loading = 'lazy';
        
        img.onerror = function() {
            if (this.src !== fallback) {
                this.src = fallback;
            } else {
                // If even fallback fails, hide the image
                this.style.display = 'none';
            }
        };
        
        return img;
    }

    /**
     * Update vehicle image in card
     * @param {HTMLElement} container - Container element
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     */
    static updateVehicleImage(container, brand, model) {
        const imageUrl = this.getVehicleImage(brand, model);
        const img = this.createImageWithFallback(
            imageUrl, 
            `${brand} ${model}`, 
            this.defaultVehicleImage
        );
        
        container.innerHTML = '';
        container.appendChild(img);
        container.classList.remove('placeholder');
    }

    /**
     * Update product image in card
     * @param {HTMLElement} container - Container element
     * @param {string} category - Product category
     * @param {string} name - Product name
     * @param {string} customUrl - Custom image URL (optional)
     */
    static updateProductImage(container, category, name, customUrl = null) {
        if (!container) return;

        // Clear existing content
        container.innerHTML = '';
        
        // Use custom URL if provided, otherwise get real image
        const imageUrl = customUrl || RealImagesDB.getRealProductImage(category, name);
        
        // Create image element
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = `${name} - ${category}`;
        img.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 8px;
            transition: transform 0.3s ease;
        `;
        
        // Add hover effect
        img.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.05)';
        });
        
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
        
        // Handle image load error
        img.addEventListener('error', () => {
            container.innerHTML = this.getProductFallbackContent(category);
        });
        
        // Handle successful load
        img.addEventListener('load', () => {
            container.style.background = 'white';
        });
        
        container.appendChild(img);
        container.classList.remove('placeholder');
    }

    /**
     * Get fallback content for product images
     * @param {string} category - Product category
     * @returns {string} HTML content
     */
    static getProductFallbackContent(category) {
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
                font-size: 3rem;
                color: #6c757d;
                background: linear-gradient(135deg, #f8f9fa, #e9ecef);
            ">
                ${emoji}
            </div>
        `;
    }

    /**
     * Create image upload interface
     * @param {HTMLElement} container - Container element
     * @param {Function} onImageSelect - Callback when image is selected
     */
    static createImageUploader(container, onImageSelect) {
        const uploaderHTML = `
            <div class="image-uploader">
                <div class="upload-options">
                    <button type="button" class="upload-btn" onclick="ImageHandler.openFileSelector()">
                        📁 Subir Imagen
                    </button>
                    <button type="button" class="upload-btn" onclick="ImageHandler.openUrlInput()">
                        🔗 URL de Imagen
                    </button>
                    <button type="button" class="upload-btn" onclick="ImageHandler.openImageGallery()">
                        🖼️ Galería
                    </button>
                </div>
                <div class="upload-preview" id="uploadPreview"></div>
                <input type="file" id="imageFileInput" accept="image/*" style="display: none;">
                <input type="url" id="imageUrlInput" placeholder="https://ejemplo.com/imagen.jpg" style="display: none;">
            </div>
        `;
        
        container.innerHTML = uploaderHTML;
        
        // Store callback globally
        window.currentImageSelectCallback = onImageSelect;
        
        // Setup file input handler
        const fileInput = container.querySelector('#imageFileInput');
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const imageUrl = e.target.result;
                    this.showImagePreview(container, imageUrl);
                    if (onImageSelect) onImageSelect(imageUrl);
                };
                reader.readAsDataURL(file);
            }
        });
        
        // Setup URL input handler
        const urlInput = container.querySelector('#imageUrlInput');
        urlInput.addEventListener('change', (e) => {
            const imageUrl = e.target.value;
            if (imageUrl) {
                this.showImagePreview(container, imageUrl);
                if (onImageSelect) onImageSelect(imageUrl);
            }
        });
    }

    /**
     * Open file selector
     */
    static openFileSelector() {
        const fileInput = document.getElementById('imageFileInput');
        if (fileInput) fileInput.click();
    }

    /**
     * Open URL input
     */
    static openUrlInput() {
        const urlInput = document.getElementById('imageUrlInput');
        if (urlInput) {
            urlInput.style.display = 'block';
            urlInput.focus();
        }
    }

    /**
     * Open image gallery modal
     */
    static openImageGallery() {
        this.showImageGalleryModal();
    }

    /**
     * Show image preview
     * @param {HTMLElement} container - Container element
     * @param {string} imageUrl - Image URL
     */
    static showImagePreview(container, imageUrl) {
        const preview = container.querySelector('#uploadPreview');
        if (preview) {
            preview.innerHTML = `
                <div class="preview-image">
                    <img src="${imageUrl}" alt="Preview" style="
                        width: 100%;
                        height: 150px;
                        object-fit: cover;
                        border-radius: 8px;
                        border: 2px solid #007bff;
                    ">
                    <button type="button" class="remove-image" onclick="ImageHandler.removeImagePreview()">
                        ❌
                    </button>
                </div>
            `;
        }
    }

    /**
     * Remove image preview
     */
    static removeImagePreview() {
        const preview = document.getElementById('uploadPreview');
        if (preview) {
            preview.innerHTML = '';
        }
        
        const fileInput = document.getElementById('imageFileInput');
        if (fileInput) fileInput.value = '';
        
        const urlInput = document.getElementById('imageUrlInput');
        if (urlInput) {
            urlInput.value = '';
            urlInput.style.display = 'none';
        }
    }

    /**
     * Show image gallery modal
     */
    static showImageGalleryModal() {
        const modal = document.createElement('div');
        modal.className = 'image-gallery-modal';
        modal.innerHTML = `
            <div class="modal-content" style="
                background: white;
                border-radius: 12px;
                width: 90%;
                max-width: 800px;
                max-height: 80vh;
                overflow: hidden;
            ">
                <div class="modal-header" style="
                    padding: 1.5rem;
                    border-bottom: 1px solid #eee;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                ">
                    <h3>Galería de Imágenes</h3>
                    <button class="close-btn" onclick="this.closest('.image-gallery-modal').remove()" style="
                        background: none;
                        border: none;
                        font-size: 1.5rem;
                        cursor: pointer;
                        color: #999;
                        padding: 0;
                        width: 30px;
                        height: 30px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 50%;
                    ">&times;</button>
                </div>
                <div class="modal-body" style="padding: 1.5rem;">
                    <div class="gallery-categories" style="
                        display: flex;
                        gap: 0.5rem;
                        margin-bottom: 1.5rem;
                        flex-wrap: wrap;
                    ">
                        <button class="category-btn active" data-category="lubricantes">Lubricantes</button>
                        <button class="category-btn" data-category="frenos">Frenos</button>
                        <button class="category-btn" data-category="filtros">Filtros</button>
                        <button class="category-btn" data-category="suspension">Suspensión</button>
                        <button class="category-btn" data-category="llantas">Llantas</button>
                        <button class="category-btn" data-category="encendido">Encendido</button>
                        <button class="category-btn" data-category="refrigerantes">Refrigerantes</button>
                    </div>
                    <div class="gallery-images" id="galleryImages">
                        <!-- Images will be loaded here -->
                    </div>
                </div>
            </div>
        `;
        
        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        document.body.appendChild(modal);
        this.loadGalleryImages('lubricantes');
        
        // Setup category buttons
        modal.querySelectorAll('.category-btn').forEach(btn => {
            btn.style.cssText = `
                padding: 0.5rem 1rem;
                border: 1px solid #ddd;
                background: white;
                border-radius: 20px;
                cursor: pointer;
                font-size: 0.8rem;
                transition: all 0.3s;
            `;
            
            btn.addEventListener('click', () => {
                modal.querySelectorAll('.category-btn').forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'white';
                    b.style.color = '#333';
                });
                btn.classList.add('active');
                btn.style.background = '#007bff';
                btn.style.color = 'white';
                this.loadGalleryImages(btn.dataset.category);
            });
        });
        
        // Set initial active button style
        const activeBtn = modal.querySelector('.category-btn.active');
        if (activeBtn) {
            activeBtn.style.background = '#007bff';
            activeBtn.style.color = 'white';
        }
    }

    /**
     * Load gallery images for category
     * @param {string} category - Product category
     */
    static loadGalleryImages(category) {
        const container = document.getElementById('galleryImages');
        if (!container) return;
        
        // Get images for category from RealImagesDB
        const categoryImages = Object.entries(RealImagesDB.productImages)
            .filter(([key]) => key.startsWith(category.toLowerCase()))
            .map(([key, url]) => ({ key, url }));
        
        container.innerHTML = categoryImages.map(({ key, url }) => `
            <div class="gallery-image" onclick="ImageHandler.selectGalleryImage('${url}')" style="
                cursor: pointer;
                border-radius: 8px;
                overflow: hidden;
                transition: transform 0.3s;
            " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                <img src="${url}" alt="${key}" style="
                    width: 100%;
                    height: 120px;
                    object-fit: cover;
                ">
            </div>
        `).join('');
        
        // Add grid styles
        container.style.cssText = `
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 1rem;
            max-height: 400px;
            overflow-y: auto;
        `;
    }

    /**
     * Select image from gallery
     * @param {string} imageUrl - Selected image URL
     */
    static selectGalleryImage(imageUrl) {
        // Close modal
        const modal = document.querySelector('.image-gallery-modal');
        if (modal) modal.remove();
        
        // Update preview
        const uploader = document.querySelector('.image-uploader');
        if (uploader) {
            this.showImagePreview(uploader, imageUrl);
        }
        
        // Trigger callback if exists
        if (window.currentImageSelectCallback) {
            window.currentImageSelectCallback(imageUrl);
        }
    }
}

// Export for use in other files
window.ImageHandler = ImageHandler;