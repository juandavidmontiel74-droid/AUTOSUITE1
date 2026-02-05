using Microsoft.AspNetCore.Mvc;
using AutoSuite.Models;
using AutoSuite.Services;

namespace AutoSuite.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QuotesController : ControllerBase
    {
        private readonly DataService _dataService;

        public QuotesController(DataService dataService)
        {
            _dataService = dataService;
        }

        [HttpGet]
        public ActionResult<List<Quote>> GetAll()
        {
            return Ok(_dataService.GetAllQuotes());
        }

        [HttpGet("{id}")]
        public ActionResult<Quote> GetById(int id)
        {
            var quote = _dataService.GetQuoteById(id);
            if (quote == null)
                return NotFound();
            
            return Ok(quote);
        }

        [HttpPost]
        public ActionResult<Quote> Create(Quote quote)
        {
            var createdQuote = _dataService.CreateQuote(quote);
            return CreatedAtAction(nameof(GetById), new { id = createdQuote.Id }, createdQuote);
        }

        [HttpPut("{id}")]
        public ActionResult<Quote> Update(int id, Quote quote)
        {
            var updatedQuote = _dataService.UpdateQuote(id, quote);
            if (updatedQuote == null)
                return NotFound();
            
            return Ok(updatedQuote);
        }

        [HttpDelete("{id}")]
        public ActionResult Delete(int id)
        {
            var deleted = _dataService.DeleteQuote(id);
            if (!deleted)
                return NotFound();
            
            return NoContent();
        }
    }
}