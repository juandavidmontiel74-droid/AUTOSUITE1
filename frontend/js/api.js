// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// API Helper Functions
class ApiService {
    static async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return await response.json();
            }
            
            return response;
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Orders API
    static async getOrders() {
        return this.request('/orders');
    }

    static async getOrder(id) {
        return this.request(`/orders/${id}`);
    }

    static async createOrder(order) {
        return this.request('/orders', {
            method: 'POST',
            body: JSON.stringify(order)
        });
    }

    static async updateOrder(id, order) {
        return this.request(`/orders/${id}`, {
            method: 'PUT',
            body: JSON.stringify(order)
        });
    }

    static async deleteOrder(id) {
        return this.request(`/orders/${id}`, {
            method: 'DELETE'
        });
    }

    // Quotes API
    static async getQuotes() {
        return this.request('/quotes');
    }

    static async getQuote(id) {
        return this.request(`/quotes/${id}`);
    }

    static async createQuote(quote) {
        return this.request('/quotes', {
            method: 'POST',
            body: JSON.stringify(quote)
        });
    }

    static async updateQuote(id, quote) {
        return this.request(`/quotes/${id}`, {
            method: 'PUT',
            body: JSON.stringify(quote)
        });
    }

    static async deleteQuote(id) {
        return this.request(`/quotes/${id}`, {
            method: 'DELETE'
        });
    }

    // Inventory API
    static async getProducts() {
        return this.request('/inventory');
    }

    static async getProduct(id) {
        return this.request(`/inventory/${id}`);
    }

    static async createProduct(product) {
        return this.request('/inventory', {
            method: 'POST',
            body: JSON.stringify(product)
        });
    }

    static async updateProduct(id, product) {
        return this.request(`/inventory/${id}`, {
            method: 'PUT',
            body: JSON.stringify(product)
        });
    }

    static async deleteProduct(id) {
        return this.request(`/inventory/${id}`, {
            method: 'DELETE'
        });
    }

    // Services API
    static async getServices() {
        return this.request('/services');
    }

    static async getService(id) {
        return this.request(`/services/${id}`);
    }

    static async createService(service) {
        return this.request('/services', {
            method: 'POST',
            body: JSON.stringify(service)
        });
    }

    static async updateService(id, service) {
        return this.request(`/services/${id}`, {
            method: 'PUT',
            body: JSON.stringify(service)
        });
    }

    static async deleteService(id) {
        return this.request(`/services/${id}`, {
            method: 'DELETE'
        });
    }

    // Sales API
    static async getSales() {
        return this.request('/sales');
    }

    static async getSale(id) {
        return this.request(`/sales/${id}`);
    }

    static async createSale(sale) {
        return this.request('/sales', {
            method: 'POST',
            body: JSON.stringify(sale)
        });
    }
}

// Utility Functions
class Utils {
    static formatCurrency(amount) {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(amount);
    }

    static formatDate(date) {
        return new Intl.DateTimeFormat('es-CO', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        }).format(new Date(date));
    }

    static getCompletionBadgeClass(percentage) {
        if (percentage >= 80) return 'high';
        if (percentage >= 50) return 'medium';
        return 'low';
    }

    static getStockBadgeClass(stock) {
        if (stock >= 20) return 'high';
        if (stock >= 10) return 'medium';
        return 'low';
    }

    static showNotification(message, type = 'info') {
        // Simple notification system
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 6px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        
        switch (type) {
            case 'success':
                notification.style.background = '#28a745';
                break;
            case 'error':
                notification.style.background = '#dc3545';
                break;
            case 'warning':
                notification.style.background = '#ffc107';
                notification.style.color = '#333';
                break;
            default:
                notification.style.background = '#007bff';
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);