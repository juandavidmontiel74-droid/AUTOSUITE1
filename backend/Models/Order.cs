namespace AutoSuite.Models
{
    public class Order
    {
        public int Id { get; set; }
        public string VehicleBrand { get; set; } = string.Empty;
        public string VehicleModel { get; set; } = string.Empty;
        public int Year { get; set; }
        public string LicensePlate { get; set; } = string.Empty;
        public string ClientName { get; set; } = string.Empty;
        public string ClientPhone { get; set; } = string.Empty;
        public int CompletionPercentage { get; set; }
        public string ServiceType { get; set; } = string.Empty; // "Mecánica" o "Pintura"
        public string Description { get; set; } = string.Empty;
        public decimal EstimatedCost { get; set; }
        public DateTime CreatedDate { get; set; }
        public DateTime? CompletionDate { get; set; }
        public string Status { get; set; } = "En Proceso"; // "En Proceso", "Completado", "Pendiente"
    }
}