// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadDashboardData();
    generateCalendar();
});

async function loadDashboardData() {
    try {
        // Load stats
        await loadStats();
        
        // Load recent orders
        await loadRecentOrders();
        
        // Load recent quotes
        await loadRecentQuotes();
        
        // Load low stock products
        await loadLowStockProducts();
        
        // Initialize chart placeholder
        initializeChart();
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        Utils.showNotification('Error al cargar los datos del dashboard', 'error');
    }
}

async function loadStats() {
    try {
        const [orders, quotes, sales, products] = await Promise.all([
            ApiService.getOrders(),
            ApiService.getQuotes(),
            ApiService.getSales(),
            ApiService.getProducts()
        ]);
        
        // Update counts
        document.getElementById('ordersCount').textContent = orders.length;
        document.getElementById('quotesCount').textContent = quotes.length;
        document.getElementById('inventoryCount').textContent = products.length;
        
        // Calculate revenue
        const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
        document.getElementById('revenueCount').textContent = Utils.formatCurrency(totalRevenue);
        
        // Update progress bars with animation
        setTimeout(() => {
            updateProgressBar('ordersProgress', Math.min((orders.length / 20) * 100, 100));
            updateProgressBar('quotesProgress', Math.min((quotes.length / 15) * 100, 100));
            updateProgressBar('inventoryProgress', Math.min((products.length / 25) * 100, 100));
            updateProgressBar('revenueProgress', Math.min((totalRevenue / 5000000) * 100, 100));
        }, 500);
        
        // Update change indicators
        const pendingQuotes = quotes.filter(q => q.status === 'Pendiente').length;
        const inProgressOrders = orders.filter(o => o.status === 'En Proceso').length;
        const lowStockProducts = products.filter(p => p.stock < 10).length;
        
        document.getElementById('ordersChange').textContent = `+${inProgressOrders} en proceso`;
        document.getElementById('quotesChange').textContent = `${pendingQuotes} pendientes`;
        document.getElementById('inventoryChange').textContent = `${lowStockProducts} stock bajo`;
        document.getElementById('revenueChange').textContent = 'este mes';
        
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

function updateProgressBar(elementId, percentage) {
    const progressBar = document.getElementById(elementId);
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
}

async function loadRecentOrders() {
    try {
        const orders = await ApiService.getOrders();
        const recentOrders = orders.slice(0, 6); // Show only 6 most recent
        
        const container = document.getElementById('recentOrders');
        container.innerHTML = '';
        
        recentOrders.forEach(order => {
            const orderCard = createOrderCard(order);
            container.appendChild(orderCard);
        });
        
    } catch (error) {
        console.error('Error loading recent orders:', error);
    }
}

function createOrderCard(order) {
    const card = document.createElement('div');
    card.className = 'recent-item';
    card.onclick = () => window.location.href = 'orders.html';
    
    const badgeClass = Utils.getCompletionBadgeClass(order.completionPercentage);
    
    card.innerHTML = `
        <div class="recent-item-image" id="dashboard-order-img-${order.id}">
            ${getVehicleEmoji(order.vehicleBrand)}
        </div>
        <div class="recent-item-info">
            <div class="recent-item-title">${order.vehicleBrand} ${order.vehicleModel}</div>
            <div class="recent-item-subtitle">${order.clientName}</div>
            <div class="recent-item-meta">${order.year} • ${order.licensePlate}</div>
        </div>
        <div class="recent-item-status status-${order.status.toLowerCase().replace(' ', '-')}">
            ${order.completionPercentage}%
        </div>
    `;
    
    // Load real vehicle image
    setTimeout(() => {
        if (window.ImageHandler) {
            const imageContainer = card.querySelector(`#dashboard-order-img-${order.id}`);
            if (imageContainer) {
                ImageHandler.updateVehicleImage(imageContainer, order.vehicleBrand, order.vehicleModel);
            }
        }
    }, 100);
    
    return card;
}

function getVehicleEmoji(brand) {
    const brandEmojis = {
        'Toyota': '🚗',
        'Honda': '🚙',
        'Ford': '🚐',
        'Chevrolet': '🚕',
        'Nissan': '🚗',
        'Hyundai': '🚙',
        'Kia': '🚗',
        'Volkswagen': '🚐',
        'Renault': '🚗',
        'Peugeot': '🚙',
        'BMW': '🏎️',
        'Mercedes': '🚘',
        'Audi': '🏎️',
        'Suzuki': '🚗'
    };
    
    return brandEmojis[brand] || '🚗';
}

async function loadRecentQuotes() {
    try {
        const quotes = await ApiService.getQuotes();
        const pendingQuotes = quotes.filter(q => q.status === 'Pendiente').slice(0, 4);
        
        const container = document.getElementById('recentQuotes');
        container.innerHTML = '';
        
        if (pendingQuotes.length === 0) {
            container.innerHTML = `
                <div class="recent-item">
                    <div class="recent-item-image">💰</div>
                    <div class="recent-item-info">
                        <div class="recent-item-title">No hay cotizaciones pendientes</div>
                        <div class="recent-item-subtitle">Todas las cotizaciones están procesadas</div>
                    </div>
                </div>
            `;
            return;
        }
        
        pendingQuotes.forEach(quote => {
            const quoteCard = createQuoteCard(quote);
            container.appendChild(quoteCard);
        });
        
    } catch (error) {
        console.error('Error loading recent quotes:', error);
    }
}

function createQuoteCard(quote) {
    const card = document.createElement('div');
    card.className = 'recent-item';
    card.onclick = () => window.location.href = 'quotes.html';
    
    const isExpiring = isExpiringSoon(quote.expirationDate);
    
    card.innerHTML = `
        <div class="recent-item-image" id="dashboard-quote-img-${quote.id}">
            ${getVehicleEmoji(quote.vehicleBrand)}
        </div>
        <div class="recent-item-info">
            <div class="recent-item-title">${quote.vehicleBrand} ${quote.vehicleModel}</div>
            <div class="recent-item-subtitle">${quote.clientName}</div>
            <div class="recent-item-meta">${Utils.formatCurrency(quote.estimatedCost)} ${isExpiring ? '• ⏰ Vence pronto' : ''}</div>
        </div>
        <div class="recent-item-status status-pending">
            ${quote.status}
        </div>
    `;
    
    // Load real vehicle image
    setTimeout(() => {
        if (window.ImageHandler) {
            const imageContainer = card.querySelector(`#dashboard-quote-img-${quote.id}`);
            if (imageContainer) {
                ImageHandler.updateVehicleImage(imageContainer, quote.vehicleBrand, quote.vehicleModel);
            }
        }
    }, 100);
    
    return card;
}

function isExpiringSoon(expirationDate) {
    if (!expirationDate) return false;
    const expiry = new Date(expirationDate);
    const today = new Date();
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
}

async function loadLowStockProducts() {
    try {
        const products = await ApiService.getProducts();
        const lowStockProducts = products.filter(p => p.stock < 10).slice(0, 4);
        
        const container = document.getElementById('lowStockProducts');
        container.innerHTML = '';
        
        if (lowStockProducts.length === 0) {
            container.innerHTML = `
                <div class="recent-item">
                    <div class="recent-item-image">✅</div>
                    <div class="recent-item-info">
                        <div class="recent-item-title">Stock en buen estado</div>
                        <div class="recent-item-subtitle">Todos los productos tienen stock suficiente</div>
                    </div>
                </div>
            `;
            return;
        }
        
        lowStockProducts.forEach(product => {
            const productCard = createProductCard(product);
            container.appendChild(productCard);
        });
        
    } catch (error) {
        console.error('Error loading low stock products:', error);
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'recent-item';
    card.onclick = () => window.location.href = 'inventory.html';
    
    card.innerHTML = `
        <div class="recent-item-image" id="dashboard-product-img-${product.id}">
            ${getCategoryEmoji(product.category)}
        </div>
        <div class="recent-item-info">
            <div class="recent-item-title">${product.name}</div>
            <div class="recent-item-subtitle">${product.brand}</div>
            <div class="recent-item-meta">Stock: ${product.stock} unidades</div>
        </div>
        <div class="recent-item-status status-low-stock">
            Stock Bajo
        </div>
    `;
    
    // Load real product image
    setTimeout(() => {
        if (window.ImageHandler) {
            const imageContainer = card.querySelector(`#dashboard-product-img-${product.id}`);
            if (imageContainer) {
                ImageHandler.updateProductImage(imageContainer, product.category, product.name);
            }
        }
    }, 100);
    
    return card;
}

function getCategoryEmoji(category) {
    const categoryEmojis = {
        'Lubricantes': '🛢️',
        'Frenos': '🛑',
        'Filtros': '🔧',
        'Suspensión': '⚙️',
        'Llantas': '⚫',
        'Encendido': '⚡',
        'Refrigerantes': '❄️'
    };
    
    return categoryEmojis[category] || '📦';
}

function initializeChart() {
    initializeServicesChart();
    initializeRevenueChart();
}

function initializeServicesChart() {
    const chartContainer = document.getElementById('servicesChart');
    if (chartContainer) {
        // Simulate service statistics
        const servicesData = {
            'Mecánica': 65,
            'Pintura': 25,
            'Mantenimiento': 40
        };
        
        chartContainer.innerHTML = `
            <div class="chart-bars">
                <div class="chart-bar" style="height: 65%;" data-label="Mecánica" title="Mecánica: 65%">
                    <div class="bar-value">65%</div>
                </div>
                <div class="chart-bar" style="height: 25%;" data-label="Pintura" title="Pintura: 25%">
                    <div class="bar-value">25%</div>
                </div>
                <div class="chart-bar" style="height: 40%;" data-label="Mantenimiento" title="Mantenimiento: 40%">
                    <div class="bar-value">40%</div>
                </div>
            </div>
            <div class="chart-labels">
                <span>Mecánica</span>
                <span>Pintura</span>
                <span>Mantenimiento</span>
            </div>
        `;
        
        // Add animation to bars
        setTimeout(() => {
            const bars = chartContainer.querySelectorAll('.chart-bar');
            bars.forEach((bar, index) => {
                const height = bar.style.height;
                bar.style.setProperty('--target-height', height);
                bar.style.height = '0%';
                bar.style.animation = `growBar 1s ease ${index * 0.2}s forwards`;
            });
        }, 500);
    }
}

async function initializeRevenueChart() {
    const chartContainer = document.getElementById('revenueChart');
    const totalRevenueElement = document.getElementById('totalRevenue');
    
    if (chartContainer) {
        try {
            const sales = await ApiService.getSales();
            const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
            
            if (totalRevenueElement) {
                totalRevenueElement.textContent = Utils.formatCurrency(totalRevenue);
            }
            
            // Simulate monthly revenue data
            const monthlyRevenue = [
                { month: 'Ene', amount: 850000 },
                { month: 'Feb', amount: 1200000 },
                { month: 'Mar', amount: 950000 },
                { month: 'Abr', amount: 1400000 },
                { month: 'May', amount: 1100000 }
            ];
            
            const maxRevenue = Math.max(...monthlyRevenue.map(m => m.amount));
            
            chartContainer.innerHTML = `
                <div class="revenue-line">
                    ${monthlyRevenue.map((data, index) => {
                        const percentage = (data.amount / maxRevenue) * 80 + 10; // 10-90% range
                        const leftPosition = (index / (monthlyRevenue.length - 1)) * 80 + 10; // 10-90% range
                        return `
                            <div class="revenue-point" 
                                 style="left: ${leftPosition}%; bottom: ${percentage}%;"
                                 title="${data.month}: ${Utils.formatCurrency(data.amount)}">
                                <div class="point-tooltip">${Utils.formatCurrency(data.amount)}</div>
                            </div>
                        `;
                    }).join('')}
                    <svg class="revenue-path" width="100%" height="100%">
                        <polyline points="${monthlyRevenue.map((data, index) => {
                            const percentage = (data.amount / maxRevenue) * 80 + 10;
                            const leftPosition = (index / (monthlyRevenue.length - 1)) * 80 + 10;
                            return `${leftPosition}%,${100 - percentage}%`;
                        }).join(' ')}" 
                        fill="none" 
                        stroke="#007bff" 
                        stroke-width="3"
                        stroke-dasharray="1000"
                        stroke-dashoffset="1000">
                            <animate attributeName="stroke-dashoffset" 
                                     from="1000" 
                                     to="0" 
                                     dur="2s" 
                                     fill="freeze"/>
                        </polyline>
                    </svg>
                </div>
                <div class="revenue-labels">
                    ${monthlyRevenue.map(data => `<span>${data.month}</span>`).join('')}
                </div>
            `;
            
            // Animate points
            setTimeout(() => {
                const points = chartContainer.querySelectorAll('.revenue-point');
                points.forEach((point, index) => {
                    setTimeout(() => {
                        point.style.animation = 'pointPulse 0.6s ease forwards';
                    }, index * 200);
                });
            }, 1000);
            
        } catch (error) {
            console.error('Error loading revenue data:', error);
            chartContainer.innerHTML = `
                <div class="chart-error">
                    <div style="font-size: 2rem; margin-bottom: 1rem;">📈</div>
                    <div>Error al cargar datos de ingresos</div>
                </div>
            `;
        }
    }
}

function generateCalendar() {
    const calendarDays = document.getElementById('calendarDays');
    const calendarMonth = document.getElementById('calendarMonth');
    if (!calendarDays) return;
    
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    // Update month display
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                       'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    if (calendarMonth) {
        calendarMonth.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }
    
    // Get first day of month and number of days
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    calendarDays.innerHTML = '';
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day';
        calendarDays.appendChild(emptyDay);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        // Highlight today
        if (day === today.getDate()) {
            dayElement.classList.add('today');
        }
        
        // Add some sample selected days
        if ([16, 21, 25, 28].includes(day)) {
            dayElement.classList.add('selected');
        }
        
        calendarDays.appendChild(dayElement);
    }
}

// Chart controls
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('chart-btn')) {
        // Remove active class from all chart buttons
        document.querySelectorAll('.chart-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active class to clicked button
        e.target.classList.add('active');
        
        // Here you would typically update the chart data
        console.log('Chart period changed to:', e.target.textContent);
    }
});

// Search functionality
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
    searchInput.addEventListener('input', Utils.debounce(function(e) {
        const searchTerm = e.target.value.toLowerCase();
        console.log('Searching for:', searchTerm);
        // Implement search functionality here
    }, 300));
}