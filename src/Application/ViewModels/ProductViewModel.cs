namespace Application.ViewModels
{
    public class ProductViewModel
    {
        public Guid Id { get; set; } = Guid.Empty;
        public string ProductId { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public int UnitPrice { get; set; }
        public decimal? UnitPriceEur { get; set; }
        public string Description { get; set; } = string.Empty;
        public int Weight { get; set; }
        public int Quantity { get; set; }
    }
}
