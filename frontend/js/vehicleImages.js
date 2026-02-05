// Base de datos de imágenes de vehículos específicos del sistema AutoSuite
const VehicleImagesDB = {
    // Función principal para obtener imagen de vehículo
    getVehicleImage: function(brand, model) {
        const key = `${brand}_${model}`.toLowerCase().replace(/\s+/g, '_');
        return this.images[key] || this.getDefaultByBrand(brand);
    },
    
    // Función para obtener imagen por defecto según la marca
    getDefaultByBrand: function(brand) {
        const defaults = {
            'kia': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&crop=center',
            'renault': 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop&crop=center',
            'volkswagen': 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=300&fit=crop&crop=center',
            'toyota': 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop&crop=center',
            'chevrolet': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&crop=center',
            'hyundai': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop&crop=center'
        };
        return defaults[brand.toLowerCase()] || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&crop=center';
    },
    
    // Base de datos de imágenes específicas por vehículo
    images: {
        // KIA K3 2020
        'kia_k3': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop&crop=center',
        
        // RENAULT 9 2018
        'renault_9': 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop&crop=center',
        
        // RENAULT LOGAN 2022
        'renault_logan': 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=300&fit=crop&crop=center',
        
        // VOLKSWAGEN GOL 2019
        'volkswagen_gol': 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&h=300&fit=crop&crop=center',
        
        // TOYOTA T-CROSS 2021 (Nota: T-Cross es de Volkswagen, pero mantenemos como está en el sistema)
        'toyota_t-cross': 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop&crop=center',
        
        // CHEVROLET TRACKER 2020
        'chevrolet_tracker': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop&crop=center',
        
        // HYUNDAI KONA 2023
        'hyundai_kona': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&h=300&fit=crop&crop=center',
        
        // RENAULT CAPTUR 2022
        'renault_captur': 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop&crop=center',
        
        // RENAULT TWINGO 2019
        'renault_twingo': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop&crop=center',
        
        // RENAULT KWID 2020
        'renault_kwid': 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=400&h=300&fit=crop&crop=center',
        
        // CHEVROLET SPARK 2021
        'chevrolet_spark': 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=300&fit=crop&crop=center',
        
        // TOYOTA YARIS 2022
        'toyota_yaris': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400&h=300&fit=crop&crop=center',
        
        // HYUNDAI I10 2020
        'hyundai_i10': 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop&crop=center',
        
        // VOLKSWAGEN POLO 2023
        'volkswagen_polo': 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop&crop=center',
        
        // RENAULT SANDERO 2021
        'renault_sandero': 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop&crop=center',
        
        // CHEVROLET ONIX 2022
        'chevrolet_onix': 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=400&h=300&fit=crop&crop=center',
        
        // TOYOTA COROLLA 2020
        'toyota_corolla': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop&crop=center',
        
        // HYUNDAI ACCENT 2021
        'hyundai_accent': 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400&h=300&fit=crop&crop=center',
        
        // VOLKSWAGEN JETTA 2022
        'volkswagen_jetta': 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=400&h=300&fit=crop&crop=center',
        
        // RENAULT DUSTER 2023
        'renault_duster': 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=400&h=300&fit=crop&crop=center'
    },
    
    // Función para obtener todas las imágenes disponibles
    getAllImages: function() {
        return this.images;
    },
    
    // Función para verificar si existe imagen para un vehículo específico
    hasImage: function(brand, model) {
        const key = `${brand}_${model}`.toLowerCase().replace(/\s+/g, '_');
        return this.images.hasOwnProperty(key);
    },
    
    // Función para agregar nueva imagen
    addImage: function(brand, model, imageUrl) {
        const key = `${brand}_${model}`.toLowerCase().replace(/\s+/g, '_');
        this.images[key] = imageUrl;
        console.log(`✅ Imagen agregada para ${brand} ${model}: ${imageUrl}`);
    },
    
    // Función para obtener estadísticas
    getStats: function() {
        const totalImages = Object.keys(this.images).length;
        const brands = [...new Set(Object.keys(this.images).map(key => key.split('_')[0]))];
        
        return {
            totalImages: totalImages,
            totalBrands: brands.length,
            brands: brands,
            coverage: `${totalImages} vehículos con imágenes específicas`
        };
    }
};

// Hacer disponible globalmente
window.VehicleImagesDB = VehicleImagesDB;

// Log de inicialización
console.log('🚗 VehicleImagesDB inicializado:', VehicleImagesDB.getStats());