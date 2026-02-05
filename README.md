# AutoSuite System MVP

Sistema web para taller automotriz con gestión de órdenes, cotizaciones, inventario y servicios.

## 🚀 Tecnologías

**Backend:**
- ASP.NET Core Web API
- C#
- Almacenamiento en memoria (sin base de datos)

**Frontend:**
- Vanilla JavaScript
- HTML5 + CSS3
- Fetch API para consumo de endpoints

## 📁 Estructura del Proyecto

```
/
├── backend/                 # ASP.NET Core Web API
│   ├── Controllers/        # Controladores REST
│   ├── Models/            # Modelos de datos
│   ├── Services/          # Lógica de negocio
│   └── Program.cs         # Configuración de la aplicación
├── frontend/              # Frontend vanilla JS
│   ├── index.html         # Landing page
│   ├── dashboard.html     # Panel principal
│   ├── orders.html        # Gestión de órdenes
│   ├── quotes.html        # Gestión de cotizaciones
│   ├── inventory.html     # Gestión de inventario
│   ├── css/              # Estilos CSS
│   └── js/               # Scripts JavaScript
└── README.md
```

## 🛠️ Instalación y Ejecución

### Prerrequisitos
- .NET 8.0 SDK o superior
- Un navegador web moderno
- Un servidor HTTP para el frontend (Live Server, Python HTTP Server, etc.)

### Backend

1. Navegar al directorio backend:
```bash
cd backend
```

2. Restaurar dependencias:
```bash
dotnet restore
```

3. Ejecutar la aplicación:
```bash
dotnet run
```

El backend estará disponible en: `http://localhost:5000`

**Nota:** El backend incluye Swagger UI para probar los endpoints en: `http://localhost:5000/swagger`

### Frontend

1. Navegar al directorio frontend:
```bash
cd frontend
```

2. Abrir con Live Server o servidor HTTP simple:
   
   **Opción 1 - Live Server (VS Code):**
   - Instalar la extensión "Live Server" en VS Code
   - Hacer clic derecho en `index.html` → "Open with Live Server"
   
   **Opción 2 - Servidor Python:**
   ```bash
   python -m http.server 8080
   ```
   
   **Opción 3 - Servidor Node.js:**
   ```bash
   npx http-server -p 8080
   ```

El frontend estará disponible en: `http://localhost:8080` (o puerto configurado)

### Configuración de CORS

El backend está configurado para permitir todas las conexiones CORS para desarrollo. En producción, esto debería ser más restrictivo.

## 🔗 Endpoints API

### Órdenes
- `GET /api/orders` - Listar todas las órdenes
- `GET /api/orders/{id}` - Obtener orden por ID
- `POST /api/orders` - Crear nueva orden
- `PUT /api/orders/{id}` - Actualizar orden
- `DELETE /api/orders/{id}` - Eliminar orden

### Cotizaciones
- `GET /api/quotes` - Listar todas las cotizaciones
- `GET /api/quotes/{id}` - Obtener cotización por ID
- `POST /api/quotes` - Crear nueva cotización
- `PUT /api/quotes/{id}` - Actualizar cotización
- `DELETE /api/quotes/{id}` - Eliminar cotización

### Inventario
- `GET /api/inventory` - Listar productos
- `GET /api/inventory/{id}` - Obtener producto por ID
- `POST /api/inventory` - Crear nuevo producto
- `PUT /api/inventory/{id}` - Actualizar producto
- `DELETE /api/inventory/{id}` - Eliminar producto

### Servicios
- `GET /api/services` - Listar servicios disponibles
- `GET /api/services/{id}` - Obtener servicio por ID
- `POST /api/services` - Crear nuevo servicio
- `PUT /api/services/{id}` - Actualizar servicio
- `DELETE /api/services/{id}` - Eliminar servicio

### Ventas (Opcional)
- `GET /api/sales` - Listar ventas
- `POST /api/sales` - Registrar nueva venta

## 🧪 Cómo Probar el MVP

### 1. Acceso al Sistema
- Abrir el navegador en `http://localhost:8080` (frontend)
- La landing page muestra información del taller
- Hacer clic en "Iniciar Sesión" o navegar a `http://localhost:8080/dashboard.html`

### 2. Dashboard Principal
- Ver estadísticas generales (órdenes, cotizaciones, ventas)
- Calendario con citas programadas
- Gráfico de estadísticas de vehículos
- Órdenes recientes con porcentaje de completado

### 3. Gestión de Órdenes
- Navegar a la sección "Órdenes"
- Ver todas las órdenes con información de vehículos y clientes
- Crear nueva orden con el botón "+"
- Editar órdenes existentes
- Filtrar por cliente, vehículo o placa

### 4. Gestión de Cotizaciones
- Ir a la sección "Cotizaciones"
- Ver cotizaciones con estados (Pendiente, Aprobado, Rechazado)
- Crear nuevas cotizaciones
- Aprobar o rechazar cotizaciones pendientes
- Editar información de cotizaciones

### 5. Gestión de Inventario
- Acceder a la sección "Inventario"
- Ver productos con stock, precios y categorías
- Crear nuevos productos
- Actualizar stock de productos existentes
- Editar información de productos
- Indicadores visuales de stock (Alto, Medio, Bajo)

### 6. Funcionalidades Adicionales
- Búsqueda en tiempo real en todas las secciones
- Ordenamiento por diferentes criterios
- Notificaciones de éxito/error
- Interfaz responsive para dispositivos móviles

## 📊 Datos de Ejemplo

El sistema incluye datos iniciales de ejemplo:
- 9 órdenes de trabajo con diferentes estados de completado
- 9 cotizaciones de servicios
- 9 productos en inventario con stock
- Servicios de mecánica y pintura

## ✅ Características Implementadas

### Backend (ASP.NET Core)
- ✅ API REST completa con endpoints CRUD
- ✅ Almacenamiento en memoria (sin base de datos)
- ✅ Datos de ejemplo (seed data) incluidos
- ✅ Configuración CORS para desarrollo
- ✅ Swagger UI para documentación de API
- ✅ Modelos de datos: Order, Quote, Product, Service, Sale
- ✅ Controladores para todas las entidades
- ✅ Servicio de datos centralizado

### Frontend (Vanilla JS)
- ✅ Landing page moderna y responsive
- ✅ Dashboard administrativo con estadísticas
- ✅ Gestión completa de órdenes (CRUD)
- ✅ Gestión completa de cotizaciones (CRUD)
- ✅ Gestión completa de inventario (CRUD)
- ✅ Búsqueda en tiempo real
- ✅ Filtros y ordenamiento
- ✅ Modales para crear/editar registros
- ✅ Notificaciones de usuario
- ✅ Navegación entre secciones
- ✅ Diseño responsive

### Diseño y UX
- ✅ Paleta de colores azul como color principal
- ✅ Sidebar de navegación
- ✅ Cards con información de vehículos
- ✅ Indicadores de progreso y estado
- ✅ Iconos y elementos visuales
- ✅ Animaciones y transiciones
- ✅ Interfaz intuitiva y moderna

## 🎨 Diseño

El diseño replica las pantallas proporcionadas con:
- Paleta de colores principal: azul (#007bff)
- Sidebar de navegación
- Cards con información de vehículos
- Indicadores de progreso
- Interfaz responsive y moderna

## 🔧 Configuración del Frontend

Para que el frontend se conecte correctamente al backend, verificar que la URL base en los archivos JavaScript apunte a:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

## 📝 Notas Importantes

- No se utilizan frameworks frontend (React/Vue/Angular)
- No hay base de datos - todo se almacena en memoria
- Los datos se reinician al reiniciar el servidor
- Incluye datos de ejemplo (seed data) para pruebas inmediatas