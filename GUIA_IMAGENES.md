# 📸 Guía Completa para Agregar Imágenes - AutoSuite System

## 🎯 Opciones Disponibles

### **Opción 1: Imágenes Locales (Recomendada para MVP)**

#### 📁 Estructura de Carpetas
```
frontend/
├── images/
│   ├── vehicles/          # Imágenes de vehículos
│   │   ├── toyota_corolla.jpg
│   │   ├── honda_civic.jpg
│   │   ├── ford_focus.jpg
│   │   └── default_vehicle.jpg
│   └── products/          # Imágenes de productos
│       ├── lubricantes_aceite_elf.jpg
│       ├── frenos_pastillas_brake_pak.jpg
│       └── default_product.jpg
```

#### 🚗 Nomenclatura para Vehículos
- **Específico**: `{marca}_{modelo}.jpg`
  - Ejemplo: `toyota_corolla.jpg`, `honda_civic.jpg`
- **Por marca**: `{marca}_default.jpg`
  - Ejemplo: `toyota_default.jpg`, `honda_default.jpg`
- **General**: `default_vehicle.jpg`

#### 🔧 Nomenclatura para Productos
- **Específico**: `{categoria}_{nombre_producto}.jpg`
  - Ejemplo: `lubricantes_aceite_elf.jpg`
- **Por categoría**: `{categoria}_default.jpg`
  - Ejemplo: `lubricantes_default.jpg`
- **General**: `default_product.jpg`

#### 📋 Lista de Imágenes Sugeridas para Vehículos

**Marcas Populares:**
- `toyota_corolla.jpg`
- `toyota_camry.jpg`
- `honda_civic.jpg`
- `honda_accord.jpg`
- `ford_focus.jpg`
- `ford_fiesta.jpg`
- `chevrolet_cruze.jpg`
- `chevrolet_spark.jpg`
- `nissan_sentra.jpg`
- `nissan_versa.jpg`
- `hyundai_elantra.jpg`
- `hyundai_accent.jpg`
- `kia_rio.jpg`
- `kia_forte.jpg`
- `volkswagen_jetta.jpg`
- `volkswagen_polo.jpg`
- `renault_logan.jpg`
- `renault_sandero.jpg`

**Imágenes por defecto de marca:**
- `toyota_default.jpg`
- `honda_default.jpg`
- `ford_default.jpg`
- `chevrolet_default.jpg`
- `nissan_default.jpg`
- `hyundai_default.jpg`
- `kia_default.jpg`
- `volkswagen_default.jpg`
- `renault_default.jpg`

#### 📋 Lista de Imágenes Sugeridas para Productos

**Lubricantes:**
- `lubricantes_aceite_elf.jpg`
- `lubricantes_aceite_mobil.jpg`
- `lubricantes_aceite_castrol.jpg`
- `lubricantes_default.jpg`

**Frenos:**
- `frenos_pastillas_brake_pak.jpg`
- `frenos_discos_brake_pak.jpg`
- `frenos_liquido_dot4.jpg`
- `frenos_default.jpg`

**Filtros:**
- `filtros_aceite_acdelco.jpg`
- `filtros_aire_mann.jpg`
- `filtros_combustible_bosch.jpg`
- `filtros_default.jpg`

**Suspensión:**
- `suspension_amortiguador_monroe.jpg`
- `suspension_resorte_eibach.jpg`
- `suspension_default.jpg`

**Llantas:**
- `llantas_michelin.jpg`
- `llantas_bridgestone.jpg`
- `llantas_continental.jpg`
- `llantas_default.jpg`

#### 🔧 Especificaciones Técnicas

**Para Vehículos:**
- Formato: JPG o PNG
- Tamaño: 400x300 píxeles (4:3)
- Peso: Máximo 100KB
- Fondo: Transparente o blanco
- Vista: Perfil lateral del vehículo

**Para Productos:**
- Formato: JPG o PNG
- Tamaño: 300x300 píxeles (1:1)
- Peso: Máximo 80KB
- Fondo: Blanco o transparente
- Vista: Frontal del producto

---

### **Opción 2: URLs Externas**

#### 🌐 Servicios de Imágenes Gratuitos
1. **Unsplash** (https://unsplash.com/)
2. **Pexels** (https://pexels.com/)
3. **Pixabay** (https://pixabay.com/)

#### 🔗 URLs de Ejemplo para Vehículos
```javascript
// Ejemplos de URLs externas
const vehicleImages = {
    'toyota_corolla': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400',
    'honda_civic': 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400',
    'ford_focus': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400'
};
```

---

### **Opción 3: API de Imágenes**

#### 🚗 Car API (Ejemplo)
```javascript
// Ejemplo de integración con API de vehículos
const getVehicleImageFromAPI = async (brand, model, year) => {
    try {
        const response = await fetch(`https://api.cars.com/v1/images?brand=${brand}&model=${model}&year=${year}`);
        const data = await response.json();
        return data.imageUrl;
    } catch (error) {
        return 'images/vehicles/default_vehicle.jpg';
    }
};
```

---

### **Opción 4: Base64 Embebidas**

#### 📝 Para Imágenes Muy Pequeñas
```javascript
const base64Images = {
    defaultVehicle: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiLi4u',
    defaultProduct: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiLi4u'
};
```

---

## 🛠️ Implementación

### **Paso 1: Crear las Carpetas**
```bash
mkdir -p frontend/images/vehicles
mkdir -p frontend/images/products
```

### **Paso 2: Agregar Imágenes**
1. Descargar o crear las imágenes según las especificaciones
2. Renombrar según la nomenclatura establecida
3. Colocar en las carpetas correspondientes

### **Paso 3: Verificar Funcionamiento**
1. Abrir el sistema AutoSuite
2. Navegar a Órdenes o Inventario
3. Las imágenes deberían cargarse automáticamente
4. Si no existe una imagen específica, se mostrará la imagen por defecto

---

## 🎨 Herramientas Recomendadas

### **Para Editar Imágenes:**
- **GIMP** (Gratuito)
- **Canva** (Online, gratuito)
- **Paint.NET** (Windows, gratuito)
- **Photopea** (Online, gratuito)

### **Para Optimizar Imágenes:**
- **TinyPNG** (https://tinypng.com/)
- **ImageOptim** (Mac)
- **RIOT** (Windows)

### **Para Encontrar Imágenes:**
- **Unsplash** (https://unsplash.com/)
- **Pexels** (https://pexels.com/)
- **Freepik** (https://freepik.com/)

---

## 📝 Notas Importantes

1. **Derechos de Autor**: Asegúrate de usar imágenes libres de derechos
2. **Rendimiento**: Optimiza las imágenes para web
3. **Consistencia**: Mantén un estilo visual consistente
4. **Fallbacks**: El sistema siempre mostrará una imagen por defecto si no encuentra la específica
5. **Nombres**: Usa solo letras minúsculas, números y guiones bajos en los nombres de archivo

---

## 🚀 Próximos Pasos

1. **Crear las carpetas** de imágenes
2. **Descargar/crear** las imágenes necesarias
3. **Optimizar** las imágenes para web
4. **Probar** el funcionamiento en el sistema
5. **Agregar más imágenes** según sea necesario

El sistema está preparado para manejar imágenes automáticamente. ¡Solo necesitas agregar los archivos de imagen en las carpetas correctas!