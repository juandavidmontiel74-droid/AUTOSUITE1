using Microsoft.AspNetCore.Mvc;
using AutoSuite.Models;
using AutoSuite.Services;

namespace AutoSuite.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ServicesController : ControllerBase
    {
        private readonly DataService _dataService;

        public ServicesController(DataService dataService)
        {
            _dataService = dataService;
        }

        [HttpGet]
        public ActionResult<List<Service>> GetAll()
        {
            return Ok(_dataService.GetAllServices());
        }

        [HttpGet("{id}")]
        public ActionResult<Service> GetById(int id)
        {
            var service = _dataService.GetServiceById(id);
            if (service == null)
                return NotFound();
            
            return Ok(service);
        }

        [HttpPost]
        public ActionResult<Service> Create(Service service)
        {
            var createdService = _dataService.CreateService(service);
            return CreatedAtAction(nameof(GetById), new { id = createdService.Id }, createdService);
        }

        [HttpPut("{id}")]
        public ActionResult<Service> Update(int id, Service service)
        {
            var updatedService = _dataService.UpdateService(id, service);
            if (updatedService == null)
                return NotFound();
            
            return Ok(updatedService);
        }

        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            var deleted = _dataService.DeleteService(id);
            if (!deleted)
                return NotFound();
            
            return NoContent();
        }
    }
}