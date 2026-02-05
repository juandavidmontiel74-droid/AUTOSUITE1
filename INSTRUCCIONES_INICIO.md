# 🚗 AutoSuite System - Guía de Inicio

## 📋 Requisitos Previos
- .NET 8.0 SDK instalado
- Navegador web moderno (Chrome, Firefox, Edge)
- Puerto 5000 disponible para el backend

## 🚀 Pasos para Iniciar el Sistema

### 1. Iniciar el Backend (Servidor API)

**Opción A - Desde la carpeta backend:**
```bash
cd backend
dotnet run
```

**Opción B - Desde la raíz del proyecto:**
```bash
dotnet run --project backend
```

**Salida esperada:**
```
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5000
info: Microsoft.Hosting.Lifetime[0]
      Application started. Press Ctrl+C to shut down.
```

### 2. Abrir el Frontend

Una vez que el backend esté ejecutándose, abre cualquiera de estos archivos en tu navegador:

#### 🏠 Página Principal
- **Archivo:** `frontend/index.html`
- **Descripción:** Landing page del sistema

#### 📊 Dashboard Principal
- **Archivo:** `frontend/dashboard.html`
- **Descripción:** Panel principal con estadísticas y resumen

#### 🔧 Secciones Específicas
- **Órdenes:** `frontend/orders.html`
- **Cotizaciones:** `frontend/quotes.html`
- **Inventario:** `frontend/inventory.html`
- **Servicios:** `frontend/services.html` ✨ NUEVO
- **Calendario:** `frontend/calendar.html` ✨ NUEVO

#### 🧪 Página de Pruebas
- **Archivo:** `test-services-calendar.html`
- **Descripción:** Página de pruebas para las nuevas funcionalidades

## 🌐 URLs del Sistema

### Backend API (Puerto 5000)
- **Base URL:** `http://localhost:5000`
- **Swagger UI:** `http://localhost:5000/swagger` (documentación API)

### Endpoints Principales:
- **Órdenes:** `http://localhost:5000/api/orders`
- **Cotizaciones:** `http://localhost:5000/api/quotes`
- **Inventario:** `http://localhost:5000/api/inventory`
- **Servicios:** `http://localhost:5000/api/services` ✨ NUEVO
- **Ventas:** `http://localhost:5000/api/sales`

### Frontend (Archivos HTML)
Abre directamente los archivos HTML en tu navegador o usa un servidor local como Live Server.

## 🎯 Inicio Rápido Recomendado

### Para Usuarios Finales:
1. Ejecutar: `cd backend && dotnet run`
2. Abrir: `frontend/index.html` en el navegador
3. Navegar desde la landing page al dashboard

### Para Desarrolladores/Pruebas:
1. Ejecutar: `cd backend && dotnet run`
2. Abrir: `test-services-calendar.html` para probar las nuevas funcionalidades
3. Usar Swagger UI en `http://localhost:5000/swagger` para probar la API

## 🔧 Funcionalidades Disponibles

### ✅ Completamente Funcionales:
- **Dashboard:** Estadísticas, gráficos, resumen general
- **Órdenes:** CRUD completo, seguimiento de progreso
- **Cotizaciones:** Gestión completa con imágenes de vehículos
- **Inventario:** Productos con imágenes reales y stock
- **Servicios:** ✨ NUEVO - Gestión completa de servicios
- **Calendario:** ✨ NUEVO - Programación de eventos y citas

### 🎨 Características del Sistema:
- **Diseño Moderno:** Gradientes, animaciones, efectos hover
- **Responsive:** Adaptable a móviles y tablets
- **Imágenes Reales:** Base de datos de imágenes de vehículos y productos
- **Navegación Intuitiva:** Sidebar con iconos y estados activos
- **Validaciones:** Formularios con validación completa
- **Notificaciones:** Sistema de mensajes de éxito/error

## 🛠️ Solución de Problemas

### Error: "Puerto 5000 en uso"
```bash
# Detener procesos en puerto 5000
netstat -ano | findstr :5000
taskkill /PID [PID_NUMBER] /F
```

### Error: "No se puede conectar a la API"
1. Verificar que el backend esté ejecutándose
2. Comprobar que no hay firewall bloqueando el puerto 5000
3. Verificar la URL en `frontend/js/api.js`

### Problemas con CORS
El backend ya tiene CORS configurado para desarrollo local.

## 📱 Navegación del Sistema

### Sidebar Principal:
- 📊 **Dashboard** - Resumen general
- 📋 **Órdenes** - Gestión de órdenes de trabajo
- 💰 **Cotizaciones** - Cotizaciones y presupuestos
- 🛒 **Ventas** - Registro de ventas
- 📦 **Inventario** - Control de productos
- 🔧 **Servicios** - Catálogo de servicios ✨ NUEVO
- 👥 **Clientes** - Base de datos de clientes
- 📅 **Calendario** - Programación de eventos ✨ NUEVO
- 💬 **Mensajes** - Comunicaciones
- 📈 **Recordatorios** - Tareas pendientes

## 🎉 ¡Listo para Usar!

El sistema AutoSuite está completamente funcional con todas las secciones implementadas. 

**Recomendación:** Comienza abriendo `frontend/index.html` para la experiencia completa del usuario, o `test-services-calendar.html` para probar específicamente las nuevas funcionalidades de Servicios y Calendario.