using AutoSuite.Models;

namespace AutoSuite.Services
{
    public class DataService
    {
        private static readonly List<Order> _orders = new();
        private static readonly List<Quote> _quotes = new();
        private static readonly List<Product> _products = new();
        private static readonly List<Service> _services = new();
        private static readonly List<Sale> _sales = new();
        
        private static int _orderIdCounter = 1;
        private static int _quoteIdCounter = 1;
        private static int _productIdCounter = 1;
        private static int _serviceIdCounter = 1;
        private static int _saleIdCounter = 1;

        static DataService()
        {
            SeedData();
        }

        // Orders
        public List<Order> GetAllOrders() => _orders;
        public Order? GetOrderById(int id) => _orders.FirstOrDefault(o => o.Id == id);
        public Order CreateOrder(Order order)
        {
            order.Id = _orderIdCounter++;
            order.CreatedDate = DateTime.Now;
            _orders.Add(order);
            return order;
        }
        public Order? UpdateOrder(int id, Order order)
        {
            var existing = GetOrderById(id);
            if (existing == null) return null;
            
            existing.VehicleBrand = order.VehicleBrand;
            existing.VehicleModel = order.VehicleModel;
            existing.Year = order.Year;
            existing.LicensePlate = order.LicensePlate;
            existing.ClientName = order.ClientName;
            existing.ClientPhone = order.ClientPhone;
            existing.CompletionPercentage = order.CompletionPercentage;
            existing.ServiceType = order.ServiceType;
            existing.Description = order.Description;
            existing.EstimatedCost = order.EstimatedCost;
            existing.Status = order.Status;
            
            return existing;
        }
        public bool DeleteOrder(int id)
        {
            var order = GetOrderById(id);
            if (order == null) return false;
            _orders.Remove(order);
            return true;
        }

        // Quotes
        public List<Quote> GetAllQuotes() => _quotes;
        public Quote? GetQuoteById(int id) => _quotes.FirstOrDefault(q => q.Id == id);
        public Quote CreateQuote(Quote quote)
        {
            quote.Id = _quoteIdCounter++;
            quote.CreatedDate = DateTime.Now;
            _quotes.Add(quote);
            return quote;
        }
        public Quote? UpdateQuote(int id, Quote quote)
        {
            var existing = GetQuoteById(id);
            if (existing == null) return null;
            
            existing.VehicleBrand = quote.VehicleBrand;
            existing.VehicleModel = quote.VehicleModel;
            existing.Year = quote.Year;
            existing.LicensePlate = quote.LicensePlate;
            existing.ClientName = quote.ClientName;
            existing.ClientPhone = quote.ClientPhone;
            existing.ClientEmail = quote.ClientEmail;
            existing.ServiceType = quote.ServiceType;
            existing.Description = quote.Description;
            existing.EstimatedCost = quote.EstimatedCost;
            existing.ExpirationDate = quote.ExpirationDate;
            existing.Status = quote.Status;
            existing.VehicleImageUrl = quote.VehicleImageUrl; // Actualizar URL de imagen
            existing.Items = quote.Items;
            
            return existing;
        }
        public bool DeleteQuote(int id)
        {
            var quote = GetQuoteById(id);
            if (quote == null) return false;
            _quotes.Remove(quote);
            return true;
        }

        // Products
        public List<Product> GetAllProducts() => _products;
        public Product? GetProductById(int id) => _products.FirstOrDefault(p => p.Id == id);
        public Product CreateProduct(Product product)
        {
            product.Id = _productIdCounter++;
            product.CreatedDate = DateTime.Now;
            _products.Add(product);
            return product;
        }
        public Product? UpdateProduct(int id, Product product)
        {
            var existing = GetProductById(id);
            if (existing == null) return null;
            
            existing.Name = product.Name;
            existing.Description = product.Description;
            existing.Brand = product.Brand;
            existing.Category = product.Category;
            existing.Price = product.Price;
            existing.Stock = product.Stock;
            existing.ImageUrl = product.ImageUrl;
            existing.Code = product.Code;
            existing.IsActive = product.IsActive;
            existing.LastUpdated = DateTime.Now;
            
            return existing;
        }
        public bool DeleteProduct(int id)
        {
            var product = GetProductById(id);
            if (product == null) return false;
            _products.Remove(product);
            return true;
        }

        // Services
        public List<Service> GetAllServices() => _services;
        public Service? GetServiceById(int id) => _services.FirstOrDefault(s => s.Id == id);
        public Service CreateService(Service service)
        {
            service.Id = _serviceIdCounter++;
            service.CreatedDate = DateTime.Now;
            _services.Add(service);
            return service;
        }
        public Service? UpdateService(int id, Service service)
        {
            var existing = GetServiceById(id);
            if (existing == null) return null;
            
            existing.Name = service.Name;
            existing.Description = service.Description;
            existing.Category = service.Category;
            existing.BasePrice = service.BasePrice;
            existing.EstimatedHours = service.EstimatedHours;
            existing.IsActive = service.IsActive;
            
            return existing;
        }
        public bool DeleteService(int id)
        {
            var service = GetServiceById(id);
            if (service == null) return false;
            _services.Remove(service);
            return true;
        }

        // Sales
        public List<Sale> GetAllSales() => _sales;
        public Sale? GetSaleById(int id) => _sales.FirstOrDefault(s => s.Id == id);
        public Sale CreateSale(Sale sale)
        {
            sale.Id = _saleIdCounter++;
            sale.SaleDate = DateTime.Now;
            _sales.Add(sale);
            return sale;
        }

        private static void SeedData()
        {
            // Seed Orders
            _orders.AddRange(new[]
            {
                new Order { Id = _orderIdCounter++, VehicleBrand = "Kia", VehicleModel = "K3", Year = 2020, LicensePlate = "ABC123", ClientName = "Juan Montiel", ClientPhone = "1004567890", CompletionPercentage = 100, ServiceType = "Mecánica", Description = "Cambio de aceite y filtros", EstimatedCost = 150000, CreatedDate = DateTime.Now.AddDays(-5), Status = "Completado" },
                new Order { Id = _orderIdCounter++, VehicleBrand = "Renault", VehicleModel = "9", Year = 2018, LicensePlate = "DEF456", ClientName = "Julian Gonzalez", ClientPhone = "1004567891", CompletionPercentage = 90, ServiceType = "Mecánica", Description = "Reparación de frenos", EstimatedCost = 280000, CreatedDate = DateTime.Now.AddDays(-3), Status = "En Proceso" },
                new Order { Id = _orderIdCounter++, VehicleBrand = "Renault", VehicleModel = "Logan", Year = 2022, LicensePlate = "GHI789", ClientName = "Lina Morales", ClientPhone = "1004567892", CompletionPercentage = 84, ServiceType = "Pintura", Description = "Pintura completa", EstimatedCost = 1200000, CreatedDate = DateTime.Now.AddDays(-7), Status = "En Proceso" },
                new Order { Id = _orderIdCounter++, VehicleBrand = "Volkswagen", VehicleModel = "Gol", Year = 2019, LicensePlate = "JKL012", ClientName = "Camilo Vera", ClientPhone = "1004567893", CompletionPercentage = 70, ServiceType = "Mecánica", Description = "Reparación de motor", EstimatedCost = 850000, CreatedDate = DateTime.Now.AddDays(-2), Status = "En Proceso" },
                new Order { Id = _orderIdCounter++, VehicleBrand = "Toyota", VehicleModel = "T-Cross", Year = 2021, LicensePlate = "MNO345", ClientName = "Juan Diaz", ClientPhone = "1004567894", CompletionPercentage = 18, ServiceType = "Mecánica", Description = "Mantenimiento preventivo", EstimatedCost = 320000, CreatedDate = DateTime.Now.AddDays(-1), Status = "En Proceso" },
                new Order { Id = _orderIdCounter++, VehicleBrand = "Chevrolet", VehicleModel = "Tracker", Year = 2020, LicensePlate = "PQR678", ClientName = "David Ruiz", ClientPhone = "1004567895", CompletionPercentage = 80, ServiceType = "Pintura", Description = "Reparación de choque", EstimatedCost = 950000, CreatedDate = DateTime.Now.AddDays(-4), Status = "En Proceso" },
                new Order { Id = _orderIdCounter++, VehicleBrand = "Hyundai", VehicleModel = "Kona", Year = 2023, LicensePlate = "STU901", ClientName = "Oscar Bonilla", ClientPhone = "1004567896", CompletionPercentage = 66, ServiceType = "Mecánica", Description = "Cambio de embrague", EstimatedCost = 680000, CreatedDate = DateTime.Now.AddDays(-6), Status = "En Proceso" },
                new Order { Id = _orderIdCounter++, VehicleBrand = "Renault", VehicleModel = "Captur", Year = 2022, LicensePlate = "VWX234", ClientName = "Juan Cortez", ClientPhone = "1004567897", CompletionPercentage = 45, ServiceType = "Mecánica", Description = "Reparación de suspensión", EstimatedCost = 420000, CreatedDate = DateTime.Now.AddDays(-8), Status = "En Proceso" },
                new Order { Id = _orderIdCounter++, VehicleBrand = "Renault", VehicleModel = "Twingo", Year = 2019, LicensePlate = "YZA567", ClientName = "Andres Varon", ClientPhone = "1004567898", CompletionPercentage = 50, ServiceType = "Pintura", Description = "Pintura de puerta", EstimatedCost = 180000, CreatedDate = DateTime.Now.AddDays(-9), Status = "En Proceso" }
            });

            // Seed Quotes
            _quotes.AddRange(new[]
            {
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Renault", VehicleModel = "Kwid", Year = 2020, LicensePlate = "ABC001", ClientName = "Juan Castro", ClientPhone = "1005678901", ClientEmail = "juan.castro@email.com", ServiceType = "Mecánica", Description = "Cambio de aceite", EstimatedCost = 120000, CreatedDate = DateTime.Now.AddDays(-2), ExpirationDate = DateTime.Now.AddDays(15), Status = "Pendiente" },
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Renault", VehicleModel = "Logan", Year = 2021, LicensePlate = "DEF002", ClientName = "Julian Bonilla", ClientPhone = "1005678902", ClientEmail = "julian.bonilla@email.com", ServiceType = "Pintura", Description = "Pintura de capó", EstimatedCost = 350000, CreatedDate = DateTime.Now.AddDays(-1), ExpirationDate = DateTime.Now.AddDays(20), Status = "Pendiente" },
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Hyundai", VehicleModel = "Kona", Year = 2022, LicensePlate = "GHI003", ClientName = "Javier Bonilla", ClientPhone = "1005678903", ClientEmail = "javier.bonilla@email.com", ServiceType = "Mecánica", Description = "Reparación de frenos", EstimatedCost = 280000, CreatedDate = DateTime.Now.AddDays(-3), ExpirationDate = DateTime.Now.AddDays(10), Status = "Aprobado" },
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Renault", VehicleModel = "Stepway", Year = 2020, LicensePlate = "JKL004", ClientName = "Camilo Vera", ClientPhone = "1005678904", ClientEmail = "camilo.vera@email.com", ServiceType = "Mecánica", Description = "Mantenimiento general", EstimatedCost = 450000, CreatedDate = DateTime.Now.AddDays(-4), ExpirationDate = DateTime.Now.AddDays(12), Status = "Pendiente" },
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Suzuki", VehicleModel = "Escudo", Year = 2021, LicensePlate = "MNO005", ClientName = "David Diaz", ClientPhone = "1005678905", ClientEmail = "david.diaz@email.com", ServiceType = "Pintura", Description = "Pintura completa", EstimatedCost = 1100000, CreatedDate = DateTime.Now.AddDays(-5), ExpirationDate = DateTime.Now.AddDays(8), Status = "Pendiente" },
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Renault", VehicleModel = "Twingo", Year = 2018, LicensePlate = "PQR006", ClientName = "Erick Bonilla", ClientPhone = "1005678906", ClientEmail = "erick.bonilla@email.com", ServiceType = "Mecánica", Description = "Cambio de correa de distribución", EstimatedCost = 320000, CreatedDate = DateTime.Now.AddDays(-6), ExpirationDate = DateTime.Now.AddDays(5), Status = "Pendiente" },
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Suzuki", VehicleModel = "Swift", Year = 2019, LicensePlate = "STU007", ClientName = "Lina Montiel", ClientPhone = "1005678907", ClientEmail = "lina.montiel@email.com", ServiceType = "Mecánica", Description = "Reparación de motor", EstimatedCost = 750000, CreatedDate = DateTime.Now.AddDays(-7), ExpirationDate = DateTime.Now.AddDays(3), Status = "Rechazado" },
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Renault", VehicleModel = "Duster", Year = 2020, LicensePlate = "VWX008", ClientName = "Juan Suarez", ClientPhone = "1005678908", ClientEmail = "juan.suarez@email.com", ServiceType = "Pintura", Description = "Reparación de rayones", EstimatedCost = 180000, CreatedDate = DateTime.Now.AddDays(-8), ExpirationDate = DateTime.Now.AddDays(1), Status = "Pendiente" },
                new Quote { Id = _quoteIdCounter++, VehicleBrand = "Chevrolet", VehicleModel = "Tracker", Year = 2021, LicensePlate = "YZA009", ClientName = "Camilo Ruiz", ClientPhone = "1005678909", ClientEmail = "camilo.ruiz@email.com", ServiceType = "Mecánica", Description = "Cambio de amortiguadores", EstimatedCost = 420000, CreatedDate = DateTime.Now.AddDays(-9), ExpirationDate = DateTime.Now.AddDays(-1), Status = "Pendiente" }
            });

            // Seed Products
            _products.AddRange(new[]
            {
                new Product { Id = _productIdCounter++, Name = "Aceite ELF 20w50", Description = "Aceite para motor", Brand = "ELF", Category = "Lubricantes", Price = 45000, Stock = 25, ImageUrl = "/images/aceite-elf.jpg", Code = "ELF20W50", CreatedDate = DateTime.Now.AddDays(-30), IsActive = true },
                new Product { Id = _productIdCounter++, Name = "Refrigerante Mobil", Description = "Refrigerante para radiador", Brand = "Mobil", Category = "Refrigerantes", Price = 35000, Stock = 20, ImageUrl = "/images/refrigerante-mobil.jpg", Code = "MOBREF01", CreatedDate = DateTime.Now.AddDays(-25), IsActive = true },
                new Product { Id = _productIdCounter++, Name = "Discos de freno Brake pak", Description = "Discos de freno delanteros", Brand = "Brake Pak", Category = "Frenos", Price = 120000, Stock = 10, ImageUrl = "/images/discos-freno.jpg", Code = "BRKPAK01", CreatedDate = DateTime.Now.AddDays(-20), IsActive = true },
                new Product { Id = _productIdCounter++, Name = "Pastillas Brake pak", Description = "Pastillas de freno delanteras", Brand = "Brake Pak", Category = "Frenos", Price = 95000, Stock = 15, ImageUrl = "/images/pastillas-brake.jpg", Code = "BRKPAK02", CreatedDate = DateTime.Now.AddDays(-18), IsActive = true },
                new Product { Id = _productIdCounter++, Name = "Filtro de aceite ACDelco", Description = "Filtro de aceite para motor", Brand = "ACDelco", Category = "Filtros", Price = 25000, Stock = 34, ImageUrl = "/images/filtro-aceite.jpg", Code = "ACDEL01", CreatedDate = DateTime.Now.AddDays(-15), IsActive = true },
                new Product { Id = _productIdCounter++, Name = "Filtro de aire Filters", Description = "Filtro de aire para motor", Brand = "Filters", Category = "Filtros", Price = 35000, Stock = 22, ImageUrl = "/images/filtro-aire.jpg", Code = "FILT01", CreatedDate = DateTime.Now.AddDays(-12), IsActive = true },
                new Product { Id = _productIdCounter++, Name = "Bujía individual motrio", Description = "Bujía de encendido", Brand = "Motrio", Category = "Encendido", Price = 12000, Stock = 65, ImageUrl = "/images/bujia-motrio.jpg", Code = "MOTR01", CreatedDate = DateTime.Now.AddDays(-10), IsActive = true },
                new Product { Id = _productIdCounter++, Name = "Amortiguador Motrio", Description = "Amortiguador delantero", Brand = "Motrio", Category = "Suspensión", Price = 250000, Stock = 8, ImageUrl = "/images/amortiguador.jpg", Code = "MOTR02", CreatedDate = DateTime.Now.AddDays(-8), IsActive = true },
                new Product { Id = _productIdCounter++, Name = "Llanta continental", Description = "Llanta 185/65 R15", Brand = "Continental", Category = "Llantas", Price = 480000, Stock = 12, ImageUrl = "/images/llanta-continental.jpg", Code = "CONT01", CreatedDate = DateTime.Now.AddDays(-5), IsActive = true }
            });

            // Seed Services
            _services.AddRange(new[]
            {
                new Service { Id = _serviceIdCounter++, Name = "Cambio de Aceite", Description = "Cambio de aceite y filtro", Category = "Mecánica", BasePrice = 80000, EstimatedHours = 1.0m, IsActive = true, CreatedDate = DateTime.Now.AddDays(-30) },
                new Service { Id = _serviceIdCounter++, Name = "Reparación de Frenos", Description = "Cambio de pastillas y discos", Category = "Mecánica", BasePrice = 250000, EstimatedHours = 3.0m, IsActive = true, CreatedDate = DateTime.Now.AddDays(-25) },
                new Service { Id = _serviceIdCounter++, Name = "Pintura Completa", Description = "Pintura completa del vehículo", Category = "Pintura", BasePrice = 1200000, EstimatedHours = 24.0m, IsActive = true, CreatedDate = DateTime.Now.AddDays(-20) },
                new Service { Id = _serviceIdCounter++, Name = "Pintura Parcial", Description = "Pintura de panel específico", Category = "Pintura", BasePrice = 300000, EstimatedHours = 8.0m, IsActive = true, CreatedDate = DateTime.Now.AddDays(-18) },
                new Service { Id = _serviceIdCounter++, Name = "Mantenimiento Preventivo", Description = "Revisión general del vehículo", Category = "Mecánica", BasePrice = 150000, EstimatedHours = 2.0m, IsActive = true, CreatedDate = DateTime.Now.AddDays(-15) },
                new Service { Id = _serviceIdCounter++, Name = "Reparación de Motor", Description = "Reparación general de motor", Category = "Mecánica", BasePrice = 800000, EstimatedHours = 16.0m, IsActive = true, CreatedDate = DateTime.Now.AddDays(-12) }
            });

            // Seed Sales
            _sales.AddRange(new[]
            {
                new Sale { Id = _saleIdCounter++, ClientName = "Carlos Mendez", ClientPhone = "1006789012", SaleDate = DateTime.Now.AddDays(-3), TotalAmount = 125000, PaymentMethod = "Efectivo", Status = "Completada", Items = new List<SaleItem> { new SaleItem { Id = 1, ProductId = 1, ProductName = "Aceite ELF 20w50", Quantity = 2, UnitPrice = 45000 }, new SaleItem { Id = 2, ProductId = 5, ProductName = "Filtro de aceite ACDelco", Quantity = 1, UnitPrice = 25000 } } },
                new Sale { Id = _saleIdCounter++, ClientName = "Ana Rodriguez", ClientPhone = "1006789013", SaleDate = DateTime.Now.AddDays(-2), TotalAmount = 95000, PaymentMethod = "Tarjeta", Status = "Completada", Items = new List<SaleItem> { new SaleItem { Id = 3, ProductId = 4, ProductName = "Pastillas Brake pak", Quantity = 1, UnitPrice = 95000 } } },
                new Sale { Id = _saleIdCounter++, ClientName = "Pedro Silva", ClientPhone = "1006789014", SaleDate = DateTime.Now.AddDays(-1), TotalAmount = 480000, PaymentMethod = "Transferencia", Status = "Completada", Items = new List<SaleItem> { new SaleItem { Id = 4, ProductId = 9, ProductName = "Llanta continental", Quantity = 1, UnitPrice = 480000 } } }
            });
        }
    }
}