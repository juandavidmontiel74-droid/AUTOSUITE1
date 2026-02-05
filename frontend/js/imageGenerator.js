// Image Generator for AutoSuite System
// Generates placeholder images using Canvas API

class ImageGenerator {
    
    /**
     * Generate vehicle image using Canvas
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     * @param {number} width - Image width
     * @param {number} height - Image height
     * @returns {string} Data URL
     */
    static generateVehicleImage(brand, model, width = 400, height = 300) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        // Background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        
        // Vehicle body gradient
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        const colors = this.getBrandColors(brand);
        gradient.addColorStop(0, colors.primary);
        gradient.addColorStop(1, colors.secondary);
        
        // Draw vehicle shape
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(50, height * 0.4, width - 100, height * 0.35, 20);
        ctx.fill();
        
        // Windows
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.roundRect(80, height * 0.45, width * 0.25, height * 0.15, 10);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(width * 0.65, height * 0.45, width * 0.25, height * 0.15, 10);
        ctx.fill();
        
        // Wheels
        ctx.fillStyle = '#333333';
        ctx.beginPath();
        ctx.arc(width * 0.25, height * 0.8, 30, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(width * 0.75, height * 0.8, 30, 0, 2 * Math.PI);
        ctx.fill();
        
        // Wheel centers
        ctx.fillStyle = '#666666';
        ctx.beginPath();
        ctx.arc(width * 0.25, height * 0.8, 15, 0, 2 * Math.PI);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(width * 0.75, height * 0.8, 15, 0, 2 * Math.PI);
        ctx.fill();
        
        // Brand text
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(brand.toUpperCase(), width / 2, height * 0.55);
        
        // Model text
        ctx.font = '18px Arial';
        ctx.fillText(model, width / 2, height * 0.65);
        
        return canvas.toDataURL('image/png');
    }
    
    /**
     * Generate product image using Canvas
     * @param {string} category - Product category
     * @param {string} name - Product name
     * @param {number} size - Image size (square)
     * @returns {string} Data URL
     */
    static generateProductImage(category, name, size = 300) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        
        // Product container gradient
        const gradient = ctx.createLinearGradient(0, 0, size, size);
        const colors = this.getCategoryColors(category);
        gradient.addColorStop(0, colors.primary);
        gradient.addColorStop(1, colors.secondary);
        
        // Draw product container
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(size * 0.1, size * 0.1, size * 0.8, size * 0.8, 20);
        ctx.fill();
        
        // Inner container
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.roundRect(size * 0.2, size * 0.2, size * 0.6, size * 0.6, 15);
        ctx.fill();
        
        // Category icon
        const icon = this.getCategoryIcon(category);
        ctx.fillStyle = '#ffffff';
        ctx.font = `${size * 0.15}px Arial`;
        ctx.textAlign = 'center';
        ctx.fillText(icon, size / 2, size * 0.4);
        
        // Category text
        ctx.font = `bold ${size * 0.08}px Arial`;
        ctx.fillText(category.toUpperCase(), size / 2, size * 0.55);
        
        // Product name (truncated)
        const truncatedName = name.length > 15 ? name.substring(0, 15) + '...' : name;
        ctx.font = `${size * 0.06}px Arial`;
        ctx.fillText(truncatedName, size / 2, size * 0.65);
        
        // Decorative lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(size * 0.3, size * 0.75);
        ctx.lineTo(size * 0.7, size * 0.75);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(size * 0.25, size * 0.8);
        ctx.lineTo(size * 0.75, size * 0.8);
        ctx.stroke();
        
        return canvas.toDataURL('image/png');
    }
    
    /**
     * Get brand-specific colors
     * @param {string} brand - Vehicle brand
     * @returns {object} Color scheme
     */
    static getBrandColors(brand) {
        const brandColors = {
            'toyota': { primary: '#eb0a1e', secondary: '#c41e3a', accent: '#2c5aa0' },
            'honda': { primary: '#cc0000', secondary: '#990000', accent: '#1a1a1a' },
            'ford': { primary: '#003478', secondary: '#002654', accent: '#c8102e' },
            'chevrolet': { primary: '#ffc72c', secondary: '#e6b800', accent: '#1a1a1a' },
            'nissan': { primary: '#c3002f', secondary: '#a0001f', accent: '#1a1a1a' },
            'hyundai': { primary: '#002c5f', secondary: '#001a3d', accent: '#007ac3' },
            'kia': { primary: '#05141f', secondary: '#000000', accent: '#bc2025' },
            'volkswagen': { primary: '#001e50', secondary: '#000f2a', accent: '#ffffff' },
            'renault': { primary: '#ffcc00', secondary: '#e6b800', accent: '#1a1a1a' },
            'suzuki': { primary: '#e60012', secondary: '#cc0010', accent: '#1a1a1a' }
        };
        
        const brandLower = brand.toLowerCase();
        return brandColors[brandLower] || { primary: '#007bff', secondary: '#0056b3', accent: '#ffffff' };
    }
    
    /**
     * Get category-specific colors
     * @param {string} category - Product category
     * @returns {object} Color scheme
     */
    static getCategoryColors(category) {
        const categoryColors = {
            'lubricantes': { primary: '#28a745', secondary: '#1e7e34', accent: '#20c997' },
            'frenos': { primary: '#dc3545', secondary: '#c82333', accent: '#fd7e14' },
            'filtros': { primary: '#007bff', secondary: '#0056b3', accent: '#17a2b8' },
            'suspensión': { primary: '#6f42c1', secondary: '#5a32a3', accent: '#e83e8c' },
            'llantas': { primary: '#fd7e14', secondary: '#e8690b', accent: '#ffc107' },
            'encendido': { primary: '#e83e8c', secondary: '#d91a72', accent: '#f8f9fa' },
            'refrigerantes': { primary: '#20c997', secondary: '#1aa179', accent: '#17a2b8' }
        };
        
        const categoryLower = category.toLowerCase();
        return categoryColors[categoryLower] || { primary: '#6c757d', secondary: '#545b62', accent: '#ffffff' };
    }
    
    /**
     * Get category icon
     * @param {string} category - Product category
     * @returns {string} Icon character
     */
    static getCategoryIcon(category) {
        const icons = {
            'lubricantes': '🛢️',
            'frenos': '🔧',
            'filtros': '🔍',
            'suspensión': '⚙️',
            'llantas': '⚪',
            'encendido': '⚡',
            'refrigerantes': '❄️'
        };
        
        return icons[category.toLowerCase()] || '📦';
    }
    
    /**
     * Download generated image
     * @param {string} dataUrl - Image data URL
     * @param {string} filename - File name
     */
    static downloadImage(dataUrl, filename) {
        const link = document.createElement('a');
        link.download = filename;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    
    /**
     * Generate and download all vehicle images
     */
    static async generateAllVehicleImages() {
        const vehicles = [
            ['Toyota', 'Corolla'], ['Toyota', 'Camry'],
            ['Honda', 'Civic'], ['Honda', 'Accord'],
            ['Ford', 'Focus'], ['Ford', 'Fiesta'],
            ['Chevrolet', 'Cruze'], ['Chevrolet', 'Spark'],
            ['Nissan', 'Sentra'], ['Nissan', 'Versa'],
            ['Hyundai', 'Elantra'], ['Hyundai', 'Accent'],
            ['Kia', 'Rio'], ['Kia', 'Forte'],
            ['Volkswagen', 'Jetta'], ['Volkswagen', 'Polo'],
            ['Renault', 'Logan'], ['Renault', 'Sandero']
        ];
        
        console.log('Generating vehicle images...');
        
        for (const [brand, model] of vehicles) {
            const dataUrl = this.generateVehicleImage(brand, model);
            const filename = `${brand.toLowerCase()}_${model.toLowerCase()}.png`;
            this.downloadImage(dataUrl, filename);
            
            // Add delay to avoid overwhelming the browser
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        
        console.log('Vehicle images generation completed!');
    }
    
    /**
     * Generate and download all product images
     */
    static async generateAllProductImages() {
        const products = [
            ['Lubricantes', 'Aceite ELF 20w50'],
            ['Refrigerantes', 'Refrigerante Mobil'],
            ['Frenos', 'Discos de freno Brake pak'],
            ['Frenos', 'Pastillas Brake pak'],
            ['Filtros', 'Filtro de aceite ACDelco'],
            ['Filtros', 'Filtro de aire Filters'],
            ['Encendido', 'Bujía individual motrio'],
            ['Suspensión', 'Amortiguador Motrio'],
            ['Llantas', 'Llanta continental']
        ];
        
        console.log('Generating product images...');
        
        for (const [category, name] of products) {
            const dataUrl = this.generateProductImage(category, name);
            const filename = `${category.toLowerCase()}_${name.toLowerCase().replace(/\s+/g, '_')}.png`;
            this.downloadImage(dataUrl, filename);
            
            // Add delay to avoid overwhelming the browser
            await new Promise(resolve => setTimeout(resolve, 500));
        }
        
        console.log('Product images generation completed!');
    }
}

// Add roundRect polyfill for older browsers
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, width, height, radius) {
        this.beginPath();
        this.moveTo(x + radius, y);
        this.lineTo(x + width - radius, y);
        this.quadraticCurveTo(x + width, y, x + width, y + radius);
        this.lineTo(x + width, y + height - radius);
        this.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        this.lineTo(x + radius, y + height);
        this.quadraticCurveTo(x, y + height, x, y + height - radius);
        this.lineTo(x, y + radius);
        this.quadraticCurveTo(x, y, x + radius, y);
        this.closePath();
    };
}

// Export for use in other files
window.ImageGenerator = ImageGenerator;