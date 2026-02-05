// Calendar JavaScript - Enhanced Version
let currentDate = new Date();
let currentView = 'year';
let events = [];
let editingEventId = null;
let selectedDate = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeCalendar();
    loadEvents();
    setupEventListeners();
});

function setupEventListeners() {
    // Navigation buttons
    document.getElementById('prevBtn').addEventListener('click', navigatePrevious);
    document.getElementById('nextBtn').addEventListener('click', navigateNext);
    document.getElementById('todayBtn').addEventListener('click', goToToday);

    // View buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            changeView(this.dataset.view);
        });
    });

    // Form submission
    const eventForm = document.getElementById('eventForm');
    if (eventForm) {
        eventForm.addEventListener('submit', handleEventSubmit);
    }

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', Utils.debounce(function(e) {
            searchEvents(e.target.value);
        }, 300));
    }
}

function initializeCalendar() {
    generateCalendarView();
    updateCurrentPeriodDisplay();
}

function generateCalendarView() {
    switch (currentView) {
        case 'year':
            generateYearView();
            break;
        case 'month':
            generateMonthView();
            break;
        case 'week':
            generateWeekView();
            break;
        case 'day':
            generateDayView();
            break;
    }
}

function generateYearView() {
    const monthsGrid = document.getElementById('monthsGrid');
    monthsGrid.innerHTML = '';
    
    const year = currentDate.getFullYear();
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    for (let month = 0; month < 12; month++) {
        const monthContainer = createMiniMonth(year, month);
        
        // Highlight current month
        if (year === currentYear && month === currentMonth) {
            monthContainer.classList.add('current-month');
        }
        
        monthsGrid.appendChild(monthContainer);
    }
}

function createMiniMonth(year, month) {
    const monthContainer = document.createElement('div');
    monthContainer.className = 'mini-month';
    
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    let monthHTML = `
        <div class="mini-month-header">
            ${monthNames[month]} ${year}
        </div>
        <div class="mini-month-grid">
    `;
    
    // Day headers
    const dayHeaders = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
    dayHeaders.forEach(day => {
        monthHTML += `<div class="mini-day-header">${day}</div>`;
    });
    
    // Empty cells for days before the first day of the month
    const prevMonth = new Date(year, month - 1, 0);
    const daysInPrevMonth = prevMonth.getDate();
    
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
        const dayNumber = daysInPrevMonth - i;
        monthHTML += `<div class="mini-day other-month">${dayNumber}</div>`;
    }
    
    // Days of the current month
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const isToday = date.toDateString() === today.toDateString();
        const dayEvents = getEventsForDate(date);
        
        let dayClass = 'mini-day';
        if (isToday) dayClass += ' today';
        if (dayEvents.length > 0) dayClass += ' has-events';
        
        monthHTML += `<div class="${dayClass}" onclick="selectMiniDay(${year}, ${month}, ${day})">${day}</div>`;
    }
    
    // Days from next month to fill the grid
    const totalCells = startingDayOfWeek + daysInMonth;
    const remainingCells = 42 - totalCells; // 6 rows * 7 days = 42 cells
    
    for (let day = 1; day <= remainingCells; day++) {
        monthHTML += `<div class="mini-day other-month">${day}</div>`;
    }
    
    monthHTML += '</div>';
    monthContainer.innerHTML = monthHTML;
    
    // Add click handler for month
    monthContainer.addEventListener('click', function(e) {
        if (!e.target.classList.contains('mini-day')) {
            currentDate = new Date(year, month, 1);
            changeView('month');
        }
    });
    
    return monthContainer;
}

function selectMiniDay(year, month, day) {
    selectedDate = new Date(year, month, day);
    currentDate = new Date(year, month, day);
    changeView('day');
}

function generateMonthView() {
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';

    // Add day headers
    const dayHeaders = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    dayHeaders.forEach(day => {
        const headerDay = document.createElement('div');
        headerDay.className = 'calendar-header-day';
        headerDay.textContent = day;
        calendarGrid.appendChild(headerDay);
    });

    // Get calendar data
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    // Add empty cells for days before the first day of the month
    const prevMonth = new Date(year, month - 1, 0);
    const daysInPrevMonth = prevMonth.getDate();
    
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
        const dayElement = createDayElement(daysInPrevMonth - i, true, new Date(year, month - 1, daysInPrevMonth - i));
        calendarGrid.appendChild(dayElement);
    }

    // Add days of the current month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = createDayElement(day, false, new Date(year, month, day));
        calendarGrid.appendChild(dayElement);
    }

    // Add days from next month to fill the grid
    const totalCells = calendarGrid.children.length - 7; // Subtract header row
    const remainingCells = 42 - totalCells; // 6 rows * 7 days = 42 cells
    
    for (let day = 1; day <= remainingCells; day++) {
        const dayElement = createDayElement(day, true, new Date(year, month + 1, day));
        calendarGrid.appendChild(dayElement);
    }
}

function generateWeekView() {
    const weekGrid = document.getElementById('weekGrid');
    weekGrid.innerHTML = '';
    
    // Generate time slots (24 hours)
    for (let hour = 0; hour < 24; hour++) {
        // Time label
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        timeSlot.textContent = `${hour.toString().padStart(2, '0')}:00`;
        weekGrid.appendChild(timeSlot);
        
        // Day columns for this hour
        for (let day = 0; day < 7; day++) {
            const dayColumn = document.createElement('div');
            dayColumn.className = 'day-column';
            dayColumn.dataset.hour = hour;
            dayColumn.dataset.day = day;
            
            // Add events for this time slot
            const weekStart = getWeekStart(currentDate);
            const currentDay = new Date(weekStart);
            currentDay.setDate(weekStart.getDate() + day);
            
            const dayEvents = getEventsForDateAndHour(currentDay, hour);
            dayEvents.forEach(event => {
                const eventElement = document.createElement('div');
                eventElement.className = `event-item ${event.type}`;
                eventElement.textContent = event.title;
                eventElement.onclick = () => showEventDetails(event.id);
                dayColumn.appendChild(eventElement);
            });
            
            weekGrid.appendChild(dayColumn);
        }
    }
}

function generateDayView() {
    const daySchedule = document.getElementById('daySchedule');
    daySchedule.innerHTML = '';
    
    for (let hour = 0; hour < 24; hour++) {
        const hourBlock = document.createElement('div');
        hourBlock.className = 'hour-block';
        
        const hourLabel = document.createElement('div');
        hourLabel.className = 'hour-label';
        hourLabel.textContent = `${hour.toString().padStart(2, '0')}:00`;
        
        const hourContent = document.createElement('div');
        hourContent.className = 'hour-content';
        hourContent.dataset.hour = hour;
        
        // Add events for this hour
        const dayEvents = getEventsForDateAndHour(currentDate, hour);
        dayEvents.forEach(event => {
            const eventElement = document.createElement('div');
            eventElement.className = `event-item ${event.type}`;
            eventElement.innerHTML = `
                <strong>${event.title}</strong><br>
                <small>${event.time} - ${event.client || 'Sin cliente'}</small>
            `;
            eventElement.onclick = () => showEventDetails(event.id);
            hourContent.appendChild(eventElement);
        });
        
        // Add click handler for creating events
        hourContent.addEventListener('click', function() {
            const eventDate = new Date(currentDate);
            const eventTime = `${hour.toString().padStart(2, '0')}:00`;
            openEventModal(eventDate, eventTime);
        });
        
        hourBlock.appendChild(hourLabel);
        hourBlock.appendChild(hourContent);
        daySchedule.appendChild(hourBlock);
    }
}

function getWeekStart(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    return new Date(d.setDate(diff));
}

function getEventsForDateAndHour(date, hour) {
    return events.filter(event => {
        const eventDate = new Date(event.date);
        const eventHour = parseInt(event.time.split(':')[0]);
        return eventDate.toDateString() === date.toDateString() && eventHour === hour;
    });
}

function changeView(view) {
    currentView = view;
    
    // Update active button
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    
    // Show/hide appropriate views
    document.getElementById('yearView').style.display = view === 'year' ? 'block' : 'none';
    document.getElementById('monthView').style.display = view === 'month' ? 'block' : 'none';
    document.getElementById('weekView').style.display = view === 'week' ? 'block' : 'none';
    document.getElementById('dayView').style.display = view === 'day' ? 'block' : 'none';
    
    generateCalendarView();
    updateCurrentPeriodDisplay();
}

function updateCurrentPeriodDisplay() {
    const periodElement = document.getElementById('currentPeriod');
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    switch (currentView) {
        case 'year':
            periodElement.textContent = currentDate.getFullYear();
            break;
        case 'month':
            periodElement.textContent = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
            break;
        case 'week':
            const weekStart = getWeekStart(currentDate);
            const weekEnd = new Date(weekStart);
            weekEnd.setDate(weekStart.getDate() + 6);
            periodElement.textContent = `${weekStart.getDate()} - ${weekEnd.getDate()} ${monthNames[weekStart.getMonth()]} ${weekStart.getFullYear()}`;
            break;
        case 'day':
            periodElement.textContent = `${currentDate.getDate()} ${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
            break;
    }
}

function navigatePrevious() {
    switch (currentView) {
        case 'year':
            currentDate.setFullYear(currentDate.getFullYear() - 1);
            break;
        case 'month':
            currentDate.setMonth(currentDate.getMonth() - 1);
            break;
        case 'week':
            currentDate.setDate(currentDate.getDate() - 7);
            break;
        case 'day':
            currentDate.setDate(currentDate.getDate() - 1);
            break;
    }
    
    generateCalendarView();
    updateCurrentPeriodDisplay();
}

function navigateNext() {
    switch (currentView) {
        case 'year':
            currentDate.setFullYear(currentDate.getFullYear() + 1);
            break;
        case 'month':
            currentDate.setMonth(currentDate.getMonth() + 1);
            break;
        case 'week':
            currentDate.setDate(currentDate.getDate() + 7);
            break;
        case 'day':
            currentDate.setDate(currentDate.getDate() + 1);
            break;
    }
    
    generateCalendarView();
    updateCurrentPeriodDisplay();
}

function goToToday() {
    currentDate = new Date();
    generateCalendarView();
    updateCurrentPeriodDisplay();
}

async function loadEvents() {
    try {
        // Cargar eventos manuales (los que ya existían)
        const manualEvents = [
            {
                id: 1001,
                title: 'Cambio de aceite - Toyota Corolla',
                type: 'service',
                date: '2026-02-15',
                time: '09:00',
                duration: 1,
                client: 'Juan Pérez',
                description: 'Cambio de aceite y filtro',
                location: 'Taller Principal',
                status: 'confirmed',
                source: 'manual'
            },
            {
                id: 1002,
                title: 'Cita con proveedor',
                type: 'meeting',
                date: '2026-02-18',
                time: '14:00',
                duration: 2,
                client: 'Repuestos ABC',
                description: 'Reunión para negociar precios',
                location: 'Oficina',
                status: 'pending',
                source: 'manual'
            },
            {
                id: 1003,
                title: 'Entrega vehículo reparado',
                type: 'delivery',
                date: '2026-02-20',
                time: '16:00',
                duration: 0.5,
                client: 'María González',
                description: 'Entrega Renault Logan después de pintura',
                location: 'Taller Principal',
                status: 'confirmed',
                source: 'manual'
            },
            {
                id: 1004,
                title: 'Revisión técnica',
                type: 'appointment',
                date: '2026-02-22',
                time: '10:30',
                duration: 1.5,
                client: 'Carlos Ruiz',
                description: 'Revisión técnica anual',
                location: 'Taller Principal',
                status: 'pending',
                source: 'manual'
            },
            {
                id: 1005,
                title: 'Reparación frenos',
                type: 'service',
                date: '2026-02-25',
                time: '08:00',
                duration: 3,
                client: 'Ana Martínez',
                description: 'Cambio de pastillas y discos de freno',
                location: 'Taller Principal',
                status: 'confirmed',
                source: 'manual'
            }
        ];

        // Cargar órdenes desde la API y convertirlas a eventos
        let orderEvents = [];
        try {
            const orders = await ApiService.getOrders();
            orderEvents = orders.map(order => {
                // Calcular fecha estimada de finalización basada en el porcentaje de completado
                const createdDate = new Date(order.createdDate);
                const estimatedDays = getEstimatedDaysForService(order.serviceType);
                const completionRatio = order.completionPercentage / 100;
                
                // Si está completado, usar fecha de creación + días estimados
                // Si no, calcular fecha basada en progreso
                let eventDate = new Date(createdDate);
                if (order.status === 'Completado') {
                    eventDate.setDate(createdDate.getDate() + estimatedDays);
                } else {
                    const daysElapsed = Math.floor(estimatedDays * completionRatio);
                    const remainingDays = estimatedDays - daysElapsed;
                    eventDate.setDate(createdDate.getDate() + daysElapsed + remainingDays);
                }

                return {
                    id: 2000 + order.id,
                    title: `${order.serviceType} - ${order.vehicleBrand} ${order.vehicleModel}`,
                    type: 'service',
                    date: eventDate.toISOString().split('T')[0],
                    time: getTimeForServiceType(order.serviceType),
                    duration: getDurationForServiceType(order.serviceType),
                    client: order.clientName,
                    description: `${order.description} | Progreso: ${order.completionPercentage}% | Placa: ${order.licensePlate}`,
                    location: 'Taller Principal',
                    status: order.status === 'Completado' ? 'completed' : 'confirmed',
                    source: 'order',
                    sourceId: order.id,
                    vehicleInfo: `${order.vehicleBrand} ${order.vehicleModel} ${order.year}`,
                    estimatedCost: order.estimatedCost
                };
            });
        } catch (error) {
            console.warn('No se pudieron cargar las órdenes:', error);
        }

        // Cargar cotizaciones desde la API y convertirlas a eventos
        let quoteEvents = [];
        try {
            const quotes = await ApiService.getQuotes();
            quoteEvents = quotes.filter(quote => quote.status === 'Aprobado').map(quote => {
                // Para cotizaciones aprobadas, programar cita de inicio
                const createdDate = new Date(quote.createdDate);
                const appointmentDate = new Date(createdDate);
                appointmentDate.setDate(createdDate.getDate() + 3); // Cita 3 días después de aprobación

                return {
                    id: 3000 + quote.id,
                    title: `Cita: ${quote.serviceType} - ${quote.vehicleBrand} ${quote.vehicleModel}`,
                    type: 'appointment',
                    date: appointmentDate.toISOString().split('T')[0],
                    time: '09:00',
                    duration: 1,
                    client: quote.clientName,
                    description: `${quote.description} | Cotización aprobada | Placa: ${quote.licensePlate} | Valor: ${Utils.formatCurrency(quote.estimatedCost)}`,
                    location: 'Taller Principal',
                    status: 'confirmed',
                    source: 'quote',
                    sourceId: quote.id,
                    vehicleInfo: `${quote.vehicleBrand} ${quote.vehicleModel} ${quote.year}`,
                    estimatedCost: quote.estimatedCost
                };
            });

            // También agregar eventos para cotizaciones que están por vencer
            const expiringQuotes = quotes.filter(quote => {
                if (quote.status !== 'Pendiente' || !quote.expirationDate) return false;
                const expiryDate = new Date(quote.expirationDate);
                const today = new Date();
                const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
                return daysUntilExpiry <= 3 && daysUntilExpiry >= 0;
            }).map(quote => {
                const expiryDate = new Date(quote.expirationDate);
                
                return {
                    id: 4000 + quote.id,
                    title: `⚠️ Cotización por vencer - ${quote.vehicleBrand} ${quote.vehicleModel}`,
                    type: 'meeting',
                    date: expiryDate.toISOString().split('T')[0],
                    time: '10:00',
                    duration: 0.5,
                    client: quote.clientName,
                    description: `Cotización pendiente que vence hoy | ${quote.description} | Valor: ${Utils.formatCurrency(quote.estimatedCost)}`,
                    location: 'Oficina',
                    status: 'pending',
                    source: 'quote-expiring',
                    sourceId: quote.id,
                    vehicleInfo: `${quote.vehicleBrand} ${quote.vehicleModel} ${quote.year}`,
                    estimatedCost: quote.estimatedCost
                };
            });

            quoteEvents = [...quoteEvents, ...expiringQuotes];
        } catch (error) {
            console.warn('No se pudieron cargar las cotizaciones:', error);
        }

        // Combinar todos los eventos
        events = [...manualEvents, ...orderEvents, ...quoteEvents];
        
        // Ordenar eventos por fecha
        events.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        console.log(`Calendario cargado con ${events.length} eventos:`, {
            manuales: manualEvents.length,
            ordenes: orderEvents.length,
            cotizaciones: quoteEvents.length
        });
        
        generateCalendarView();
        loadUpcomingEvents();
        
    } catch (error) {
        console.error('Error loading events:', error);
        Utils.showNotification('Error al cargar eventos del calendario', 'error');
    }
}

// Funciones auxiliares para convertir órdenes/cotizaciones a eventos
function getEstimatedDaysForService(serviceType) {
    const serviceDays = {
        'Mecánica': 2,
        'Pintura': 5,
        'Mantenimiento': 1,
        'Reparación': 3
    };
    return serviceDays[serviceType] || 2;
}

function getTimeForServiceType(serviceType) {
    const serviceTimes = {
        'Mecánica': '08:00',
        'Pintura': '07:00',
        'Mantenimiento': '09:00',
        'Reparación': '08:30'
    };
    return serviceTimes[serviceType] || '08:00';
}

function getDurationForServiceType(serviceType) {
    const serviceDurations = {
        'Mecánica': 4,
        'Pintura': 8,
        'Mantenimiento': 2,
        'Reparación': 6
    };
    return serviceDurations[serviceType] || 4;
}

function loadUpcomingEvents() {
    const upcomingEventsList = document.getElementById('upcomingEventsList');
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    const upcomingEvents = events
        .filter(event => {
            const eventDate = new Date(event.date);
            return eventDate >= today && eventDate <= nextWeek;
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5);
    
    if (upcomingEvents.length === 0) {
        upcomingEventsList.innerHTML = `
            <div class="events-empty">
                <div class="empty-icon">📅</div>
                <h4>No hay eventos próximos</h4>
                <p>No tienes eventos programados para los próximos 7 días</p>
            </div>
        `;
        return;
    }
    
    upcomingEventsList.innerHTML = upcomingEvents.map(event => {
        const eventDate = new Date(event.date);
        const formattedDate = Utils.formatDate(eventDate);
        const eventIcon = getEventIcon(event.type);
        
        return `
            <div class="upcoming-event ${event.type}" onclick="showEventDetails(${event.id})">
                <div class="event-icon">${eventIcon}</div>
                <div class="event-info">
                    <div class="event-title">${event.title}</div>
                    <div class="event-details">${event.client ? `Cliente: ${event.client}` : event.description}</div>
                    <div class="event-time">${formattedDate} • ${event.time} (${event.duration}h)</div>
                </div>
                <div class="event-status ${event.status}">
                    ${getStatusText(event.status)}
                </div>
            </div>
        `;
    }).join('');
}

function getEventIcon(type) {
    const icons = {
        'service': '🔧',
        'appointment': '📋',
        'delivery': '🚚',
        'meeting': '👥'
    };
    return icons[type] || '📅';
}

function getStatusText(status) {
    const statusTexts = {
        'pending': 'Pendiente',
        'confirmed': 'Confirmado',
        'completed': 'Completado'
    };
    return statusTexts[status] || status;
}

function searchEvents(searchTerm) {
    if (!searchTerm) {
        generateCalendarView();
        loadUpcomingEvents();
        return;
    }
    
    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    // Update upcoming events with filtered results
    const upcomingEventsList = document.getElementById('upcomingEventsList');
    if (filteredEvents.length === 0) {
        upcomingEventsList.innerHTML = `
            <div class="events-empty">
                <div class="empty-icon">🔍</div>
                <h4>No se encontraron eventos</h4>
                <p>No hay eventos que coincidan con "${searchTerm}"</p>
            </div>
        `;
    } else {
        upcomingEventsList.innerHTML = filteredEvents.map(event => {
            const eventDate = new Date(event.date);
            const formattedDate = Utils.formatDate(eventDate);
            const eventIcon = getEventIcon(event.type);
            
            return `
                <div class="upcoming-event ${event.type}" onclick="showEventDetails(${event.id})">
                    <div class="event-icon">${eventIcon}</div>
                    <div class="event-info">
                        <div class="event-title">${event.title}</div>
                        <div class="event-details">${event.client ? `Cliente: ${event.client}` : event.description}</div>
                        <div class="event-time">${formattedDate} • ${event.time} (${event.duration}h)</div>
                    </div>
                    <div class="event-status ${event.status}">
                        ${getStatusText(event.status)}
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Add missing utility functions
function createDayElement(dayNumber, isOtherMonth, date) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    
    if (isOtherMonth) {
        dayElement.classList.add('other-month');
    }
    
    // Check if it's today
    const today = new Date();
    if (date.toDateString() === today.toDateString()) {
        dayElement.classList.add('today');
    }
    
    // Get events for this date
    const dayEvents = getEventsForDate(date);
    if (dayEvents.length > 0) {
        dayElement.classList.add('has-events');
        
        // Check for different event sources
        const hasOrders = dayEvents.some(e => e.source === 'order');
        const hasQuotes = dayEvents.some(e => e.source === 'quote');
        const hasExpiring = dayEvents.some(e => e.source === 'quote-expiring');
        const hasManual = dayEvents.some(e => e.source === 'manual' || !e.source);
        
        if (hasOrders) dayElement.classList.add('has-orders');
        if (hasQuotes) dayElement.classList.add('has-quotes');
        if (hasExpiring) dayElement.classList.add('has-expiring');
        if (hasManual) dayElement.classList.add('has-manual');
        
        // Add multiple sources class if more than one type
        const sourceCount = [hasOrders, hasQuotes, hasExpiring, hasManual].filter(Boolean).length;
        if (sourceCount > 1) {
            dayElement.classList.add('has-multiple-sources');
        }
    }
    
    // Create day structure
    const dayNumber_div = document.createElement('div');
    dayNumber_div.className = 'day-number';
    dayNumber_div.textContent = dayNumber;
    
    const dayEvents_div = document.createElement('div');
    dayEvents_div.className = 'day-events';
    
    // Add events (max 3 visible)
    const visibleEvents = dayEvents.slice(0, 3);
    visibleEvents.forEach(event => {
        const eventElement = document.createElement('div');
        eventElement.className = `event-item ${event.type}`;
        eventElement.textContent = event.title;
        
        // Add source data attribute
        if (event.source) {
            eventElement.setAttribute('data-source', event.source);
        }
        
        // Add tooltip
        const tooltipText = `${event.client ? event.client + ' - ' : ''}${event.time} (${event.duration}h)`;
        eventElement.setAttribute('data-tooltip', tooltipText);
        
        // Add priority class for expiring quotes
        if (event.source === 'quote-expiring') {
            eventElement.classList.add('high-priority');
        }
        
        eventElement.onclick = (e) => {
            e.stopPropagation();
            showEventDetails(event.id);
        };
        dayEvents_div.appendChild(eventElement);
    });
    
    // Show "more events" if there are more than 3
    if (dayEvents.length > 3) {
        const moreEvents = document.createElement('div');
        moreEvents.className = 'more-events';
        moreEvents.innerHTML = `+${dayEvents.length - 3} más <span class="event-counter">${dayEvents.length}</span>`;
        moreEvents.onclick = (e) => {
            e.stopPropagation();
            showDayEvents(date);
        };
        dayEvents_div.appendChild(moreEvents);
    }
    
    dayElement.appendChild(dayNumber_div);
    dayElement.appendChild(dayEvents_div);
    
    // Add click handler for creating events
    dayElement.addEventListener('click', function() {
        openEventModal(date);
    });
    
    return dayElement;
}

function getEventsForDate(date) {
    return events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.toDateString() === date.toDateString();
    });
}

function showDayEvents(date) {
    const dayEvents = getEventsForDate(date);
    // This could open a modal showing all events for the day
    // For now, just switch to day view
    currentDate = new Date(date);
    changeView('day');
}

// Add Utils object if not already defined
if (typeof Utils === 'undefined') {
    window.Utils = {
        formatDate: function(date) {
            const options = { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                weekday: 'long'
            };
            return date.toLocaleDateString('es-ES', options);
        },
        
        debounce: function(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },
        
        showNotification: function(message, type = 'info') {
            // Simple notification system
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                color: white;
                font-weight: 600;
                z-index: 10000;
                animation: slideInRight 0.3s ease-out;
            `;
            
            switch (type) {
                case 'success':
                    notification.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
                    break;
                case 'error':
                    notification.style.background = 'linear-gradient(135deg, #dc3545, #c82333)';
                    break;
                case 'warning':
                    notification.style.background = 'linear-gradient(135deg, #ffc107, #fd7e14)';
                    break;
                default:
                    notification.style.background = 'linear-gradient(135deg, #007bff, #0056b3)';
            }
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOutRight 0.3s ease-out';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }
    };
}

function openEventModal(date = null, time = null) {
    editingEventId = null;
    document.getElementById('modalTitle').innerHTML = '✨ Nuevo Evento';
    document.getElementById('eventForm').reset();
    
    // Set default date if provided
    if (date) {
        const dateString = date.toISOString().split('T')[0];
        document.getElementById('eventDate').value = dateString;
    }
    
    // Set default time if provided, otherwise current hour
    if (time) {
        document.getElementById('eventTime').value = time;
    } else {
        const now = new Date();
        const timeString = `${now.getHours().toString().padStart(2, '0')}:00`;
        document.getElementById('eventTime').value = timeString;
    }
    
    document.getElementById('eventModal').style.display = 'block';
    
    // Focus on first input for better UX
    setTimeout(() => {
        document.getElementById('eventTitle').focus();
    }, 300);
}

function closeEventModal() {
    document.getElementById('eventModal').style.display = 'none';
    editingEventId = null;
}

function showEventDetails(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    const eventDate = new Date(event.date);
    const formattedDate = Utils.formatDate(eventDate);
    const eventIcon = getEventIcon(event.type);
    
    document.getElementById('eventDetailsTitle').innerHTML = `${eventIcon} ${event.title}`;
    
    // Información básica
    let detailsHTML = `
        <div class="detail-section ${event.type}-type">
            <h4>Información General</h4>
            <div class="detail-item">
                <span class="detail-label">Tipo</span>
                <span class="detail-value">${getEventTypeText(event.type)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Fecha</span>
                <span class="detail-value">${formattedDate}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Hora</span>
                <span class="detail-value">${event.time}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Duración</span>
                <span class="detail-value">${event.duration} hora${event.duration !== 1 ? 's' : ''}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Estado</span>
                <span class="detail-value event-status ${event.status}">${getStatusText(event.status)}</span>
            </div>
            ${event.source ? `
            <div class="detail-item">
                <span class="detail-label">Origen</span>
                <span class="detail-value">${getSourceText(event.source)}</span>
            </div>
            ` : ''}
        </div>
    `;
    
    // Información del cliente
    if (event.client) {
        detailsHTML += `
            <div class="detail-section">
                <h4>Información del Cliente</h4>
                <div class="detail-item">
                    <span class="detail-label">Nombre</span>
                    <span class="detail-value">${event.client}</span>
                </div>
                ${event.vehicleInfo ? `
                <div class="detail-item">
                    <span class="detail-label">Vehículo</span>
                    <span class="detail-value">${event.vehicleInfo}</span>
                </div>
                ` : ''}
                ${event.estimatedCost ? `
                <div class="detail-item">
                    <span class="detail-label">Valor Estimado</span>
                    <span class="detail-value">${Utils.formatCurrency(event.estimatedCost)}</span>
                </div>
                ` : ''}
            </div>
        `;
    }
    
    // Detalles adicionales
    detailsHTML += `
        <div class="detail-section">
            <h4>Detalles Adicionales</h4>
            <div class="detail-item">
                <span class="detail-label">Descripción</span>
                <span class="detail-value">${event.description || 'Sin descripción'}</span>
            </div>
            ${event.location ? `
            <div class="detail-item">
                <span class="detail-label">Ubicación</span>
                <span class="detail-value">${event.location}</span>
            </div>
            ` : ''}
            <div class="detail-item">
                <span class="detail-label">Recordatorio</span>
                <span class="detail-value">${event.reminder !== false ? '🔔 Activado' : '🔕 Desactivado'}</span>
            </div>
        </div>
    `;
    
    // Acciones adicionales para eventos de órdenes/cotizaciones
    if (event.source && (event.source === 'order' || event.source === 'quote')) {
        detailsHTML += `
            <div class="detail-section">
                <h4>Acciones Rápidas</h4>
                <div class="detail-item">
                    <span class="detail-label">Ver Original</span>
                    <span class="detail-value">
                        <button class="btn-primary" onclick="viewOriginal('${event.source}', ${event.sourceId})" style="padding: 0.5rem 1rem; font-size: 0.8rem;">
                            ${event.source === 'order' ? '📋 Ver Orden' : '💰 Ver Cotización'}
                        </button>
                    </span>
                </div>
            </div>
        `;
    }
    
    document.getElementById('eventDetailsContent').innerHTML = detailsHTML;
    
    // Store current event ID for edit/delete actions
    window.currentEventId = eventId;
    
    document.getElementById('eventDetailsModal').style.display = 'block';
}

function getSourceText(source) {
    const sourceTexts = {
        'manual': '📝 Evento Manual',
        'order': '📋 Orden de Trabajo',
        'quote': '💰 Cotización',
        'quote-expiring': '⚠️ Cotización por Vencer'
    };
    return sourceTexts[source] || source;
}

function viewOriginal(source, sourceId) {
    // Cerrar modal de detalles
    closeEventDetailsModal();
    
    // Redirigir a la página correspondiente
    if (source === 'order') {
        window.location.href = `orders.html?highlight=${sourceId}`;
    } else if (source === 'quote' || source === 'quote-expiring') {
        window.location.href = `quotes.html?highlight=${sourceId}`;
    }
}

function closeEventDetailsModal() {
    document.getElementById('eventDetailsModal').style.display = 'none';
    window.currentEventId = null;
}

function editEventFromDetails() {
    const eventId = window.currentEventId;
    if (!eventId) return;
    
    closeEventDetailsModal();
    editEvent(eventId);
}

function deleteEventFromDetails() {
    const eventId = window.currentEventId;
    if (!eventId) return;
    
    closeEventDetailsModal();
    deleteEvent(eventId);
}

function editEvent(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    editingEventId = eventId;
    const eventIcon = getEventIcon(event.type);
    document.getElementById('modalTitle').innerHTML = `✏️ Editar ${eventIcon} ${event.title}`;
    
    document.getElementById('eventTitle').value = event.title;
    document.getElementById('eventType').value = event.type;
    document.getElementById('eventDate').value = event.date;
    document.getElementById('eventTime').value = event.time;
    document.getElementById('eventDuration').value = event.duration;
    document.getElementById('eventClient').value = event.client || '';
    document.getElementById('eventDescription').value = event.description || '';
    document.getElementById('eventLocation').value = event.location || '';
    document.getElementById('eventReminder').checked = event.reminder !== false;
    
    document.getElementById('eventModal').style.display = 'block';
    
    // Focus on title for editing
    setTimeout(() => {
        document.getElementById('eventTitle').focus();
        document.getElementById('eventTitle').select();
    }, 300);
}

function deleteEvent(eventId) {
    if (!confirm('¿Está seguro de que desea eliminar este evento?')) {
        return;
    }
    
    events = events.filter(e => e.id !== eventId);
    Utils.showNotification('Evento eliminado exitosamente', 'success');
    generateCalendarView();
    loadUpcomingEvents();
}

function getEventTypeText(type) {
    const typeTexts = {
        'service': 'Servicio',
        'appointment': 'Cita',
        'delivery': 'Entrega',
        'meeting': 'Reunión'
    };
    return typeTexts[type] || type;
}

async function handleEventSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const eventData = {
        title: formData.get('title'),
        type: formData.get('type'),
        date: formData.get('date'),
        time: formData.get('time'),
        duration: parseFloat(formData.get('duration')),
        client: formData.get('client') || '',
        description: formData.get('description') || '',
        location: formData.get('location') || '',
        reminder: formData.get('reminder') === 'on',
        status: 'pending'
    };
    
    // Validation
    if (!eventData.title || !eventData.type || !eventData.date || !eventData.time) {
        Utils.showNotification('Por favor complete todos los campos requeridos', 'error');
        return;
    }
    
    if (eventData.duration <= 0) {
        Utils.showNotification('La duración debe ser mayor a 0', 'error');
        return;
    }
    
    // Check if date is in the past
    const eventDate = new Date(eventData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (eventDate < today) {
        Utils.showNotification('No se pueden crear eventos en fechas pasadas', 'error');
        return;
    }
    
    try {
        if (editingEventId) {
            // Update existing event
            const eventIndex = events.findIndex(e => e.id === editingEventId);
            if (eventIndex !== -1) {
                events[eventIndex] = { ...events[eventIndex], ...eventData };
                Utils.showNotification('Evento actualizado exitosamente', 'success');
            }
        } else {
            // Create new event
            const newEvent = {
                id: Math.max(...events.map(e => e.id), 0) + 1,
                ...eventData
            };
            events.push(newEvent);
            Utils.showNotification('Evento creado exitosamente', 'success');
        }
        
        closeEventModal();
        generateCalendarView();
        loadUpcomingEvents();
        
    } catch (error) {
        console.error('Error saving event:', error);
        Utils.showNotification('Error al guardar el evento', 'error');
    }
}

// Close modals when clicking outside
window.addEventListener('click', function(e) {
    const eventModal = document.getElementById('eventModal');
    const detailsModal = document.getElementById('eventDetailsModal');
    
    if (e.target === eventModal) {
        closeEventModal();
    }
    
    if (e.target === detailsModal) {
        closeEventDetailsModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeEventModal();
        closeEventDetailsModal();
    }
});
// Event Image Management Functions
function previewEventImage() {
    const imageUrl = document.getElementById('eventImageUrl').value.trim();
    const preview = document.getElementById('currentEventImagePreview');
    
    if (!imageUrl) {
        Utils.showNotification('Por favor ingresa una URL de imagen', 'warning');
        return;
    }
    
    // Validar que sea una URL válida
    try {
        new URL(imageUrl);
    } catch (e) {
        Utils.showNotification('Por favor ingresa una URL válida', 'error');
        return;
    }
    
    // Mostrar loading
    preview.classList.add('loading');
    preview.classList.remove('show');
    
    // Cargar imagen
    const img = new Image();
    img.onload = function() {
        preview.innerHTML = `<img src="${imageUrl}" alt="Vista previa del evento">`;
        preview.classList.remove('loading');
        preview.classList.add('show');
        Utils.showNotification('Imagen cargada correctamente', 'success');
    };
    
    img.onerror = function() {
        preview.classList.remove('loading');
        resetEventImagePreview();
        Utils.showNotification('No se pudo cargar la imagen. Verifica la URL', 'error');
    };
    
    img.src = imageUrl;
}

function resetEventImagePreview() {
    const preview = document.getElementById('currentEventImagePreview');
    preview.innerHTML = `
        <div class="no-image-placeholder">
            <span>📅</span>
            <p>Sin imagen del evento</p>
        </div>
    `;
    preview.classList.remove('show', 'loading');
}

function clearEventImage() {
    document.getElementById('eventImageUrl').value = '';
    resetEventImagePreview();
    Utils.showNotification('Imagen eliminada', 'info');
}

function openEventImageUploader() {
    document.getElementById('eventImageFile').click();
}

function openEventImageGallery() {
    // Placeholder para futura implementación de galería
    Utils.showNotification('Galería de imágenes próximamente', 'info');
}

// Event listener para el input de archivo de eventos
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('eventImageFile');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Crear URL temporal para vista previa
                const tempUrl = URL.createObjectURL(file);
                const preview = document.getElementById('currentEventImagePreview');
                
                preview.innerHTML = `<img src="${tempUrl}" alt="Vista previa del evento">`;
                preview.classList.add('show');
                
                Utils.showNotification('Imagen cargada desde archivo (temporal)', 'info');
                
                // Nota: En una implementación real, aquí subirías el archivo al servidor
                // y obtendrías una URL permanente para guardar en la base de datos
            }
        });
    }
});

// Actualizar funciones existentes para incluir imágenes
function openEventModal(date = null, time = null) {
    editingEventId = null;
    document.getElementById('modalTitle').innerHTML = '✨ Nuevo Evento';
    document.getElementById('eventForm').reset();
    resetEventImagePreview(); // Limpiar imagen
    
    // Set default date if provided
    if (date) {
        const dateString = date.toISOString().split('T')[0];
        document.getElementById('eventDate').value = dateString;
    }
    
    // Set default time if provided, otherwise current hour
    if (time) {
        document.getElementById('eventTime').value = time;
    } else {
        const now = new Date();
        const timeString = `${now.getHours().toString().padStart(2, '0')}:00`;
        document.getElementById('eventTime').value = timeString;
    }
    
    document.getElementById('eventModal').style.display = 'block';
    
    // Focus on first input for better UX
    setTimeout(() => {
        document.getElementById('eventTitle').focus();
    }, 300);
}

function closeEventModal() {
    document.getElementById('eventModal').style.display = 'none';
    resetEventImagePreview(); // Limpiar imagen al cerrar
    editingEventId = null;
}

// Actualizar editEvent para incluir imagen
function editEvent(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    editingEventId = eventId;
    const eventIcon = getEventIcon(event.type);
    document.getElementById('modalTitle').innerHTML = `✏️ Editar ${eventIcon} ${event.title}`;
    
    document.getElementById('eventTitle').value = event.title;
    document.getElementById('eventType').value = event.type;
    document.getElementById('eventDate').value = event.date;
    document.getElementById('eventTime').value = event.time;
    document.getElementById('eventDuration').value = event.duration;
    document.getElementById('eventClient').value = event.client || '';
    document.getElementById('eventDescription').value = event.description || '';
    document.getElementById('eventLocation').value = event.location || '';
    document.getElementById('eventReminder').checked = event.reminder !== false;
    
    // Cargar imagen si existe
    if (event.eventImageUrl) {
        document.getElementById('eventImageUrl').value = event.eventImageUrl;
        // Mostrar vista previa automáticamente
        setTimeout(() => {
            previewEventImage();
        }, 100);
    } else {
        document.getElementById('eventImageUrl').value = '';
        resetEventImagePreview();
    }
    
    document.getElementById('eventModal').style.display = 'block';
    
    // Focus on title for editing
    setTimeout(() => {
        document.getElementById('eventTitle').focus();
        document.getElementById('eventTitle').select();
    }, 300);
}

// Actualizar handleEventSubmit para incluir imagen
async function handleEventSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const eventData = {
        title: formData.get('title'),
        type: formData.get('type'),
        date: formData.get('date'),
        time: formData.get('time'),
        duration: parseFloat(formData.get('duration')),
        client: formData.get('client') || '',
        description: formData.get('description') || '',
        location: formData.get('location') || '',
        reminder: formData.get('reminder') === 'on',
        eventImageUrl: formData.get('eventImageUrl') || null, // Incluir URL de imagen
        status: 'pending'
    };
    
    // Validation
    if (!eventData.title || !eventData.type || !eventData.date || !eventData.time) {
        Utils.showNotification('Por favor complete todos los campos requeridos', 'error');
        return;
    }
    
    if (eventData.duration <= 0) {
        Utils.showNotification('La duración debe ser mayor a 0', 'error');
        return;
    }
    
    // Validar URL de imagen si se proporciona
    if (eventData.eventImageUrl) {
        try {
            new URL(eventData.eventImageUrl);
        } catch (e) {
            Utils.showNotification('La URL de imagen no es válida', 'error');
            return;
        }
    }
    
    // Check if date is in the past
    const eventDate = new Date(eventData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (eventDate < today) {
        Utils.showNotification('No se pueden crear eventos en fechas pasadas', 'error');
        return;
    }
    
    try {
        if (editingEventId) {
            // Update existing event
            const eventIndex = events.findIndex(e => e.id === editingEventId);
            if (eventIndex !== -1) {
                events[eventIndex] = { ...events[eventIndex], ...eventData };
                Utils.showNotification('Evento actualizado exitosamente', 'success');
            }
        } else {
            // Create new event
            const newEvent = {
                id: Math.max(...events.map(e => e.id), 0) + 1,
                ...eventData
            };
            events.push(newEvent);
            Utils.showNotification('Evento creado exitosamente', 'success');
        }
        
        closeEventModal();
        generateCalendarView();
        loadUpcomingEvents();
        
    } catch (error) {
        console.error('Error saving event:', error);
        Utils.showNotification('Error al guardar el evento', 'error');
    }
}