namespace Application.ViewModels
{
    public class ProductStatsViewModel
    {
        public int WeightSum { get; set; }
        public int priceSum { get; set; }
        public List<ProductViewModel> productsWithMaxQuantity { get; set; } = new List<ProductViewModel>();
        public List<ProductViewModel> heaviestProducts { get; set; } = new List<ProductViewModel>();

    }
}
