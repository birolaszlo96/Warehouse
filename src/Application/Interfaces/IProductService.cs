using Application.DTOs;
using Application.ViewModels;

namespace Application.Interfaces
{
    public interface IProductService
    {
        Task<IEnumerable<ProductViewModel>> GetAllAsync();
        Task<Guid> CreateAsync(CreateProductDto dto);
        Task UpdateAsync(Guid id, UpdateProductDto dto);
        Task StockChangeAsync(Guid id, StockChangeDto dto);
        Task DeleteAsync(Guid id);

        Task<ProductStatsViewModel> GetStatsAsync();
    }
}
