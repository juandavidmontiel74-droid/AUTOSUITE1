// External Image Sources for AutoSuite System
// This file provides examples of how to integrate with external image APIs

class ExternalImageService {
    
    /**
     * Get vehicle image from Unsplash API
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     * @returns {Promise<string>} Image URL
     */
    static async getVehicleImageFromUnsplash(brand, model) {
        try {
            const query = `${brand} ${model} car`;
            const response = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&client_id=YOUR_UNSPLASH_ACCESS_KEY`);
            const data = await response.json();
            
            if (data.results && data.results.length > 0) {
                return data.results[0].urls.small;
            }
            
            return ImageHandler.defaultVehicleImage;
        } catch (error) {
            console.error('Error fetching image from Unsplash:', error);
            return ImageHandler.defaultVehicleImage;
        }
    }

    /**
     * Get product image from a placeholder service
     * @param {string} category - Product category
     * @param {string} name - Product name
     * @returns {string} Image URL
     */
    static getProductPlaceholder(category, name) {
        const width = 300;
        const height = 300;
        const backgroundColor = this.getCategoryColor(category);
        const textColor = 'ffffff';
        const text = encodeURIComponent(name.substring(0, 20));
        
        return `https://via.placeholder.com/${width}x${height}/${backgroundColor}/${textColor}?text=${text}`;
    }

    /**
     * Get color based on product category
     * @param {string} category - Product category
     * @returns {string} Hex color without #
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
     * Example: Get vehicle image from a car database API
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     * @param {number} year - Vehicle year
     * @returns {Promise<string>} Image URL
     */
    static async getVehicleFromCarAPI(brand, model, year) {
        try {
            // Example API call (replace with actual car API)
            const response = await fetch(`https://api.example-cars.com/v1/images?make=${brand}&model=${model}&year=${year}&api_key=YOUR_API_KEY`);
            const data = await response.json();
            
            if (data.images && data.images.length > 0) {
                return data.images[0].url;
            }
            
            return ImageHandler.defaultVehicleImage;
        } catch (error) {
            console.error('Error fetching from car API:', error);
            return ImageHandler.defaultVehicleImage;
        }
    }

    /**
     * Generate a simple SVG placeholder
     * @param {string} text - Text to display
     * @param {string} color - Background color
     * @returns {string} Data URL with SVG
     */
    static generateSVGPlaceholder(text, color = '#007bff') {
        const svg = `
            <svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
                <rect width="300" height="300" fill="${color}"/>
                <text x="150" y="150" text-anchor="middle" dy=".3em" fill="white" font-family="Arial" font-size="16" font-weight="bold">${text}</text>
            </svg>
        `;
        
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }
}

// Example usage:
/*
// In your component:
const vehicleImage = await ExternalImageService.getVehicleImageFromUnsplash('Toyota', 'Corolla');
const productPlaceholder = ExternalImageService.getProductPlaceholder('Lubricantes', 'Aceite ELF 20w50');
const svgPlaceholder = ExternalImageService.generateSVGPlaceholder('PRODUCTO');
*/

// Export for use in other files
window.ExternalImageService = ExternalImageService;