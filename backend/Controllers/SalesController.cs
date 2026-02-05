using Microsoft.AspNetCore.Mvc;
using AutoSuite.Models;
using AutoSuite.Services;

namespace AutoSuite.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SalesController : ControllerBase
    {
        private readonly DataService _dataService;

        public SalesController(DataService dataService)
        {
            _dataService = dataService;
        }

        [HttpGet]
        public ActionResult<List<Sale>> GetAll()
        {
            return Ok(_dataService.GetAllSales());
        }

        [HttpGet("{id}")]
        public ActionResult<Sale> GetById(int id)
        {
            var sale = _dataService.GetSaleById(id);
            if (sale == null)
                return NotFound();
            
            return Ok(sale);
        }

        [HttpPost]
        public ActionResult<Sale> Create(Sale sale)
        {
            var createdSale = _dataService.CreateSale(sale);
            return CreatedAtAction(nameof(GetById), new { id = createdSale.Id }, createdSale);
        }
    }
}