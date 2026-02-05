// Real Images Database for AutoSuite System
// High-quality vehicle and product images with white backgrounds

class RealImagesDB {
    
    // Real vehicle images from free sources
    static vehicleImages = {
        // Toyota
        'toyota_corolla': 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop&bg=white',
        'toyota_camry': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop&bg=white',
        'toyota_default': 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop&bg=white',
        
        // Honda
        'honda_civic': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&bg=white',
        'honda_accord': 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop&bg=white',
        'honda_default': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&bg=white',
        
        // Ford
        'ford_focus': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop&bg=white',
        'ford_fiesta': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&bg=white',
        'ford_default': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop&bg=white',
        
        // Chevrolet
        'chevrolet_cruze': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop&bg=white',
        'chevrolet_spark': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop&bg=white',
        'chevrolet_tracker': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop&bg=white',
        'chevrolet_default': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop&bg=white',
        
        // Nissan
        'nissan_sentra': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop&bg=white',
        'nissan_versa': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&bg=white',
        'nissan_default': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop&bg=white',
        
        // Hyundai
        'hyundai_elantra': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&bg=white',
        'hyundai_accent': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop&bg=white',
        'hyundai_kona': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop&bg=white',
        'hyundai_default': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&bg=white',
        
        // Kia
        'kia_rio': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&bg=white',
        'kia_forte': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop&bg=white',
        'kia_k3': 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop&bg=white',
        'kia_default': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&bg=white',
        
        // Volkswagen
        'volkswagen_jetta': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop&bg=white',
        'volkswagen_polo': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&bg=white',
        'volkswagen_gol': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop&bg=white',
        'volkswagen_default': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop&bg=white',
        
        // Renault
        'renault_logan': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop&bg=white',
        'renault_sandero': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&bg=white',
        'renault_9': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop&bg=white',
        'renault_kwid': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&bg=white',
        'renault_stepway': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop&bg=white',
        'renault_captur': 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop&bg=white',
        'renault_twingo': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop&bg=white',
        'renault_duster': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop&bg=white',
        'renault_default': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop&bg=white',
        
        // Toyota adicionales
        'toyota_t-cross': 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop&bg=white',
        
        // Suzuki
        'suzuki_swift': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&bg=white',
        'suzuki_escudo': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop&bg=white',
        'suzuki_default': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&bg=white'
    };

    // Real product images from free sources - EXACT MATCH with seed data
    static productImages = {
        // PRODUCTOS EXACTOS DEL SEED DATA CON IMÁGENES REALES DE ALTA CALIDAD
        
        // 1. Aceite ELF 20w50 - Lubricantes
        'aceite_elf_20w50': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
        'aceite elf 20w50': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
        
        // 2. Refrigerante Mobil - Refrigerantes  
        'refrigerante_mobil': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center',
        'refrigerante mobil': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center',
        
        // 3. Discos de freno Brake pak - Frenos
        'discos_de_freno_brake_pak': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop&crop=center',
        'discos de freno brake pak': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop&crop=center',
        
        // 4. Pastillas Brake pak - Frenos
        'pastillas_brake_pak': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop&crop=center',
        'pastillas brake pak': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop&crop=center',
        
        // 5. Filtro de aceite ACDelco - Filtros
        'filtro_de_aceite_acdelco': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop&crop=center',
        'filtro de aceite acdelco': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop&crop=center',
        
        // 6. Filtro de aire Filters - Filtros
        'filtro_de_aire_filters': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center',
        'filtro de aire filters': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center',
        
        // 7. Bujía individual motrio - Encendido
        'bujia_individual_motrio': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
        'bujía individual motrio': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
        
        // 8. Amortiguador Motrio - Suspensión
        'amortiguador_motrio': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center',
        'amortiguador motrio': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center',
        
        // 9. Llanta continental - Llantas
        'llanta_continental': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop&crop=center',
        'llanta continental': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop&crop=center',
        
        // IMÁGENES ADICIONALES DE ALTA CALIDAD PARA PRODUCTOS SIMILARES
        
        // Lubricantes adicionales
        'aceite_motor': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
        'aceite_sintetico': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center',
        'aceite_mineral': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
        
        // Frenos adicionales
        'pastillas_freno': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop&crop=center',
        'discos_freno': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop&crop=center',
        'liquido_frenos': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center',
        
        // Filtros adicionales
        'filtro_aceite': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop&crop=center',
        'filtro_aire': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center',
        'filtro_combustible': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
        
        // Suspensión adicionales
        'amortiguador': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center',
        'resorte': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop&crop=center',
        'buje': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop&crop=center',
        
        // Llantas adicionales
        'llanta': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop&crop=center',
        'neumatico': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop&crop=center',
        'rueda': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop&crop=center',
        
        // Encendido adicionales
        'bujia': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
        'cable_bujia': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
        'bobina': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop&crop=center',
        
        // Refrigerantes adicionales
        'refrigerante': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center',
        'anticongelante': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center',
        'coolant': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center',
        
        // CATEGORÍAS GENERALES CON IMÁGENES DE ALTA CALIDAD
        'lubricantes': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
        'refrigerantes': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center',
        'frenos': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop&crop=center',
        'filtros': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop&crop=center',
        'suspensión': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center',
        'llantas': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop&crop=center',
        'encendido': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
        
        // MARCAS ESPECÍFICAS CON IMÁGENES DE CALIDAD
        'elf': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop&crop=center',
        'mobil': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center',
        'brake pak': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop&crop=center',
        'acdelco': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=400&fit=crop&crop=center',
        'filters': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center',
        'motrio': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
        'continental': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop&crop=center',
        
        // IMÁGENES PREMIUM ADICIONALES PARA VARIEDAD
        'premium_oil': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center',
        'premium_brake': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop&crop=center',
        'premium_filter': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&crop=center',
        'premium_tire': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=400&fit=crop&crop=center',
        'premium_coolant': 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=400&fit=crop&crop=center'
    };

    /**
     * Get real vehicle image URL
     * @param {string} brand - Vehicle brand
     * @param {string} model - Vehicle model
     * @returns {string} Real image URL
     */
    static getRealVehicleImage(brand, model) {
        if (!brand || !model) {
            return ImageHandler.defaultVehicleImage;
        }

        const brandLower = brand.toLowerCase().replace(/\s+/g, '_');
        const modelLower = model.toLowerCase().replace(/\s+/g, '_');
        
        // Try specific model first
        const specificKey = `${brandLower}_${modelLower}`;
        if (this.vehicleImages[specificKey]) {
            return this.vehicleImages[specificKey];
        }
        
        // Fallback to brand default
        const brandKey = `${brandLower}_default`;
        if (this.vehicleImages[brandKey]) {
            return this.vehicleImages[brandKey];
        }
        
        return ImageHandler.defaultVehicleImage;
    }

    /**
     * Get real product image URL
     * @param {string} category - Product category
     * @param {string} name - Product name
     * @returns {string} Real image URL
     */
    static getRealProductImage(category, name) {
        if (!category || !name) {
            return ImageHandler.defaultProductImage;
        }

        // Normalize strings for better matching
        const nameLower = name.toLowerCase().trim();
        const categoryLower = category.toLowerCase().trim();
        
        // Try exact name match first (most specific)
        if (this.productImages[nameLower]) {
            return this.productImages[nameLower];
        }
        
        // Try name with underscores
        const nameUnderscore = nameLower.replace(/\s+/g, '_');
        if (this.productImages[nameUnderscore]) {
            return this.productImages[nameUnderscore];
        }
        
        // Try to find by brand name within the product name
        const brandMatches = [
            'elf', 'mobil', 'brake pak', 'acdelco', 'filters', 'motrio', 'continental'
        ];
        
        for (const brand of brandMatches) {
            if (nameLower.includes(brand)) {
                if (this.productImages[brand]) {
                    return this.productImages[brand];
                }
            }
        }
        
        // Try category match
        if (this.productImages[categoryLower]) {
            return this.productImages[categoryLower];
        }
        
        // Try category with underscores
        const categoryUnderscore = categoryLower.replace(/\s+/g, '_');
        if (this.productImages[categoryUnderscore]) {
            return this.productImages[categoryUnderscore];
        }
        
        return ImageHandler.defaultProductImage;
    }

    /**
     * Download image to local storage (for development)
     * @param {string} url - Image URL
     * @param {string} filename - Local filename
     */
    static async downloadImage(url, filename) {
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
            
            console.log(`Downloaded: ${filename}`);
        } catch (error) {
            console.error(`Error downloading ${filename}:`, error);
        }
    }

    /**
     * Download all vehicle images
     */
    static async downloadAllVehicleImages() {
        console.log('Starting vehicle images download...');
        
        for (const [key, url] of Object.entries(this.vehicleImages)) {
            const filename = `${key}.jpg`;
            await this.downloadImage(url, filename);
            // Add delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
        
        console.log('Vehicle images download completed!');
    }

    /**
     * Download all product images
     */
    static async downloadAllProductImages() {
        console.log('Starting product images download...');
        
        for (const [key, url] of Object.entries(this.productImages)) {
            const filename = `${key}.jpg`;
            await this.downloadImage(url, filename);
            // Add delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
        
        console.log('Product images download completed!');
    }
}

// Export for use in other files
window.RealImagesDB = RealImagesDB;