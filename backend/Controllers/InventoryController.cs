using Microsoft.AspNetCore.Mvc;
using AutoSuite.Models;
using AutoSuite.Services;

namespace AutoSuite.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class InventoryController : ControllerBase
    {
        private readonly DataService _dataService;

        public InventoryController(DataService dataService)
        {
            _dataService = dataService;
        }

        [HttpGet]
        public ActionResult<List<Product>> GetAll()
        {
            return Ok(_dataService.GetAllProducts());
        }

        [HttpGet("{id}")]
        public ActionResult<Product> GetById(int id)
        {
            var product = _dataService.GetProductById(id);
            if (product == null)
                return NotFound();
            
            return Ok(product);
        }

        [HttpPost]
        public ActionResult<Product> Create(Product product)
        {
            var createdProduct = _dataService.CreateProduct(product);
            return CreatedAtAction(nameof(GetById), new { id = createdProduct.Id }, createdProduct);
        }

        [HttpPut("{id}")]
        public ActionResult<Product> Update(int id, Product product)
        {
            var updatedProduct = _dataService.UpdateProduct(id, product);
            if (updatedProduct == null)
                return NotFound();
            
            return Ok(updatedProduct);
        }

        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            var deleted = _dataService.DeleteProduct(id);
            if (!deleted)
                return NotFound();
            
            return NoContent();
        }
    }
}