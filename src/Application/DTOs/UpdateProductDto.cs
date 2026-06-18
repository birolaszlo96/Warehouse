namespace Application.DTOs
{
    public class UpdateProductDto
    {
        public string ProductId { get; set; } = string.Empty;
        public string Name {  get; set; } = string.Empty;
        public int UnitPrice { get; set; }
        public string Description { get; set; } = string.Empty;
        public int Weight { get; set; }
        public int Quantity { get; set; }
    }
}
