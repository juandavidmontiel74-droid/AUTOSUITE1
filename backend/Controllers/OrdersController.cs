using Microsoft.AspNetCore.Mvc;
using AutoSuite.Models;
using AutoSuite.Services;

namespace AutoSuite.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly DataService _dataService;

        public OrdersController(DataService dataService)
        {
            _dataService = dataService;
        }

        [HttpGet]
        public ActionResult<List<Order>> GetAll()
        {
            return Ok(_dataService.GetAllOrders());
        }

        [HttpGet("{id}")]
        public ActionResult<Order> GetById(int id)
        {
            var order = _dataService.GetOrderById(id);
            if (order == null)
                return NotFound();
            
            return Ok(order);
        }

        [HttpPost]
        public ActionResult<Order> Create(Order order)
        {
            var createdOrder = _dataService.CreateOrder(order);
            return CreatedAtAction(nameof(GetById), new { id = createdOrder.Id }, createdOrder);
        }

        [HttpPut("{id}")]
        public ActionResult<Order> Update(int id, Order order)
        {
            var updatedOrder = _dataService.UpdateOrder(id, order);
            if (updatedOrder == null)
                return NotFound();
            
            return Ok(updatedOrder);
        }

        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            var deleted = _dataService.DeleteOrder(id);
            if (!deleted)
                return NotFound();
            
            return NoContent();
        }
    }
}