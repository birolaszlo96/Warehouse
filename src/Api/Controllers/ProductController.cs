using Application.DTOs;
using Application.Interfaces;
using Application.ViewModels;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductController : ControllerBase
    {
        private readonly IProductService _service;

        public ProductController(IProductService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProductViewModel>>> Get()
        {
            var response = await _service.GetAllAsync();
            return Ok(response);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateProductDto dto)
        {
           var result = await _service.CreateAsync(dto);
            return Ok(result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, UpdateProductDto dto)
        {
            await _service.UpdateAsync(id, dto);
            return Ok();
        }

        [HttpPut("{id}/stock-change")]
        public async Task<IActionResult> StockChange(Guid id, StockChangeDto dto)
        {
            await _service.StockChangeAsync(id, dto);
            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _service.DeleteAsync(id);
            return Ok();
        }

        [HttpGet("stats")]
        public async Task<ActionResult<ProductStatsViewModel>> GetStats()
        {
            var response = await _service.GetStatsAsync();
            return Ok(response);
        }
    }

}
