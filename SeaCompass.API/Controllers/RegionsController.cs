using Microsoft.AspNetCore.Mvc;
using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using System;

namespace SeaCompass.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RegionsController : ControllerBase
    {
        private readonly IRegionService _regionService;

        public RegionsController(IRegionService regionService)
        {
            _regionService = regionService;
        }

        [HttpGet("all")]
        public IActionResult GetAllRegions()
        {
            var regions = _regionService.GetAllRegions();
            return Ok(regions);
        }

        [HttpPost("add")]
        public IActionResult AddRegion([FromBody] Region region)
        {
            try
            {
                _regionService.AddRegion(region);
                return Ok(new { message = "تم إضافة المنطقة بنجاح!" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }
    }
}