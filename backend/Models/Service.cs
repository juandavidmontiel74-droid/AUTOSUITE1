namespace AutoSuite.Models
{
    public class Service
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty; // "Mecánica", "Pintura", "Mantenimiento"
        public decimal BasePrice { get; set; }
        public decimal EstimatedHours { get; set; }
        public bool IsActive { get; set; } = true;
        public DateTime CreatedDate { get; set; }
    }
}