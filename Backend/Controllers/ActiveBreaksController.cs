using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using ActiveBreaksApi.Models;
using ActiveBreaksApi.Services;

namespace ActiveBreaksApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ActiveBreaksController : ControllerBase
    {
        private readonly IActiveBreakService _service;

        public ActiveBreaksController(IActiveBreakService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ActiveBreak>>> Get()
        {
            var activeBreaks = await _service.GetAllAsync();
            return Ok(activeBreaks);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ActiveBreak>> Get(int id)
        {
            var activeBreak = await _service.GetByIdAsync(id);
            if (activeBreak == null)
            {
                return NotFound();
            }
            return Ok(activeBreak);
        }

        [HttpPost]
        public async Task<ActionResult<ActiveBreak>> Post([FromBody] ActiveBreak activeBreak)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var createdBreak = await _service.CreateAsync(activeBreak);
            return CreatedAtAction(nameof(Get), new { id = createdBreak.Id }, createdBreak);
        }

        [HttpPut("{id}/complete")]
        public async Task<IActionResult> MarkAsCompleted(int id)
        {
            var success = await _service.MarkAsCompletedAsync(id);
            if (!success)
            {
                return NotFound();
            }
            return NoContent();
        }
    }
}
