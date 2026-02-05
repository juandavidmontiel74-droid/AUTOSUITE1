// Image Configuration for AutoSuite System
// Configure image sources and preferences

class ImageConfig {
    // Configuration options
    static config = {
        // Image source priority: 'real', 'local', 'generated', 'placeholder'
        vehicleImageSource: 'real',
        productImageSource: 'real',
        
        // Fallback options
        enableFallbacks: true,
        useGeneratedImages: true,
        
        // Performance options
        lazyLoading: true,
        imageOptimization: true,
        
        // Development options
        showImagePaths: false,
        logImageLoading: false
    };
    
    /**
     * Get vehicle image based on configuration
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     * @returns {string} Image URL
     */
    static getVehicleImage(brand, model) {
        if (this.config.logImageLoading) {
            console.log(`Loading vehicle image: ${brand} ${model}`);
        }
        
        switch (this.config.vehicleImageSource) {
            case 'real':
                if (window.RealImagesDB) {
                    const realImage = RealImagesDB.getRealVehicleImage(brand, model);
                    if (realImage !== ImageHandler.defaultVehicleImage) {
                        return realImage;
                    }
                }
                // Fallback to local if real not available
                if (this.config.enableFallbacks) {
                    return this.getLocalVehicleImage(brand, model);
                }
                break;
                
            case 'local':
                return this.getLocalVehicleImage(brand, model);
                
            case 'generated':
                if (window.ImageGenerator && this.config.useGeneratedImages) {
                    return ImageGenerator.generateVehicleImage(brand, model);
                }
                break;
                
            case 'placeholder':
                return this.getPlaceholderVehicleImage(brand, model);
        }
        
        return ImageHandler.defaultVehicleImage;
    }
    
    /**
     * Get product image based on configuration
     * @param {string} category - Product category
     * @param {string} name - Product name
     * @returns {string} Image URL
     */
    static getProductImage(category, name) {
        if (this.config.logImageLoading) {
            console.log(`Loading product image: ${category} - ${name}`);
        }
        
        switch (this.config.productImageSource) {
            case 'real':
                if (window.RealImagesDB) {
                    const realImage = RealImagesDB.getRealProductImage(category, name);
                    if (realImage !== ImageHandler.defaultProductImage) {
                        return realImage;
                    }
                }
                // Fallback to local if real not available
                if (this.config.enableFallbacks) {
                    return this.getLocalProductImage(category, name);
                }
                break;
                
            case 'local':
                return this.getLocalProductImage(category, name);
                
            case 'generated':
                if (window.ImageGenerator && this.config.useGeneratedImages) {
                    return ImageGenerator.generateProductImage(category, name);
                }
                break;
                
            case 'placeholder':
                return this.getPlaceholderProductImage(category, name);
        }
        
        return ImageHandler.defaultProductImage;
    }
    
    /**
     * Get local vehicle image
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     * @returns {string} Local image path
     */
    static getLocalVehicleImage(brand, model) {
        const brandLower = brand.toLowerCase().replace(/\s+/g, '_');
        const modelLower = model.toLowerCase().replace(/\s+/g, '_');
        
        // Try specific model first
        const specificImage = `images/vehicles/${brandLower}_${modelLower}.jpg`;
        
        // Fallback to brand default
        const brandImage = `images/vehicles/${brandLower}_default.jpg`;
        
        // For now, return the specific image path
        // In production, you might want to check if file exists
        return specificImage;
    }
    
    /**
     * Get local product image
     * @param {string} category - Product category
     * @param {string} name - Product name
     * @returns {string} Local image path
     */
    static getLocalProductImage(category, name) {
        const categoryLower = category.toLowerCase().replace(/\s+/g, '_');
        const nameLower = name.toLowerCase().replace(/\s+/g, '_').substring(0, 20);
        
        // Try specific product first
        const specificImage = `images/products/${categoryLower}_${nameLower}.jpg`;
        
        return specificImage;
    }
    
    /**
     * Get placeholder vehicle image
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     * @returns {string} Placeholder URL
     */
    static getPlaceholderVehicleImage(brand, model) {
        const text = encodeURIComponent(`${brand} ${model}`);
        return `https://via.placeholder.com/400x300/007bff/ffffff?text=${text}`;
    }
    
    /**
     * Get placeholder product image
     * @param {string} category - Product category
     * @param {string} name - Product name
     * @returns {string} Placeholder URL
     */
    static getPlaceholderProductImage(category, name) {
        const text = encodeURIComponent(name.substring(0, 15));
        const color = this.getCategoryColor(category);
        return `https://via.placeholder.com/300x300/${color}/ffffff?text=${text}`;
    }
    
    /**
     * Get category color for placeholders
     * @param {string} category - Product category
     * @returns {string} Hex color
     */
    static getCategoryColor(category) {
        const colors = {
            'Lubricantes': '28a745',
            'Frenos': 'dc3545',
            'Filtros': '007bff',
            'Suspensión': '6f42c1',
            'Llantas': 'fd7e14',
            'Encendido': 'e83e8c',
            'Refrigerantes': '20c997'
        };
        
        return colors[category] || '6c757d';
    }
    
    /**
     * Update configuration
     * @param {object} newConfig - New configuration options
     */
    static updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        
        if (this.config.logImageLoading) {
            console.log('Image configuration updated:', this.config);
        }
    }
    
    /**
     * Get current configuration
     * @returns {object} Current configuration
     */
    static getConfig() {
        return { ...this.config };
    }
    
    /**
     * Reset to default configuration
     */
    static resetConfig() {
        this.config = {
            vehicleImageSource: 'real',
            productImageSource: 'real',
            enableFallbacks: true,
            useGeneratedImages: true,
            lazyLoading: true,
            imageOptimization: true,
            showImagePaths: false,
            logImageLoading: false
        };
    }
}

// Export for use in other files
window.ImageConfig = ImageConfig;