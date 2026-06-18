using Application.DTOs;
using Application.ViewModels;
using Domain.Entities;

namespace Application.Mappings
{
    public static class ProductMappings
    {
        public static ProductViewModel ToViewModel(this Product entity, decimal? eurExchangeRate = null)
        => new ProductViewModel
        {
            Id = entity.Id,
            ProductId = entity.ProductId,
            Name = entity.Name,
            UnitPrice = entity.UnitPrice,
            UnitPriceEur = eurExchangeRate.HasValue ? (entity.UnitPrice * eurExchangeRate.Value) : null,
            Description = entity.Description,
            Weight = entity.Weight,
            Quantity = entity.Quantity,
        };

        public static Product ToEntity(this CreateProductDto dto)
            => new Product
            {
                ProductId = dto.ProductId,
                Name = dto.Name,
                UnitPrice = dto.UnitPrice,
                Description = dto.Description,
                Weight = dto.Weight,
                Quantity = dto.Quantity,
            };
    }
}
