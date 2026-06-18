using Application.DTOs;
using Application.Interfaces;
using Application.Mappings;
using Application.ViewModels;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Application.Services
{
    public class ProductService: IProductService
    {
        private readonly ApplicationDbContext _context;
        private readonly ICurrencyService _currencyService;

        public ProductService(ApplicationDbContext context, ICurrencyService currencyService) 
        {
            _context = context;
            _currencyService = currencyService;
        }

        public async Task<Guid> CreateAsync(CreateProductDto dto)
        {
            var product = dto.ToEntity();
            _context.Add(product);
            await _context.SaveChangesAsync();

            return product.Id;
        }

        public async Task UpdateAsync(Guid id, UpdateProductDto dto)
        {
            var entity = await _context.Products.FindAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException("No product found with given ID.");
            }
            entity.ProductId = dto.ProductId;
            entity.Name = dto.Name;
            entity.UnitPrice = dto.UnitPrice;
            entity.Description = dto.Description;
            entity.Weight = dto.Weight;
            entity.Quantity = dto.Quantity;
            await _context.SaveChangesAsync();
        }

        public async Task StockChangeAsync(Guid id, StockChangeDto dto)
        {
            var entity = await _context.Products.FindAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException("No product found with given ID.");
            }

            entity.Quantity = entity.Quantity - (dto.RemoveCount ?? 0) + (dto.InsertCount ?? 0);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Guid id)
        {
            var entity = await _context.Products.FindAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException("No product found with given ID.");
            }

            _context.Products.Remove(entity);
            await _context.SaveChangesAsync();
        }

        public async Task<IEnumerable<ProductViewModel>> GetAllAsync()
        {
            var eurExchangeRate = await _currencyService.GetEurExchangeRateAsync();
            var vm = await _context.Products.OrderBy(x => x.ProductId).Select(x => x.ToViewModel(eurExchangeRate)).ToListAsync();
            
            return vm;
        }

        public async Task<ProductStatsViewModel> GetStatsAsync()
        {
            var result = new ProductStatsViewModel
            {
                WeightSum = await _context.Products.SumAsync(x => x.Weight * x.Quantity),
                priceSum = await _context.Products.SumAsync(x => x.UnitPrice * x.Quantity),
                productsWithMaxQuantity = await _context.Products
                    .Where(x => x.Quantity == _context.Products.Max(p => p.Quantity))
                    .Select(x => x.ToViewModel())
                    .ToListAsync(),
                heaviestProducts = await _context.Products
                    .Where(x => x.Weight == _context.Products.Max(p => p.Weight))
                    .Select(x => x.ToViewModel())
                    .ToListAsync()
            };
            return result;
        }
    }
}
