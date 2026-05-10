using Microsoft.AspNetCore.Mvc;
using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using System;

namespace SeaCompass.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FacilitiesController : ControllerBase
    {
        private readonly IFacilityService _facilityService;

        public FacilitiesController(IFacilityService facilityService)
        {
            _facilityService = facilityService;
        }

        [HttpGet("beach/{beachId}")]
        public IActionResult GetFacilitiesByBeach(int beachId)
        {
            var facilities = _facilityService.GetFacilitiesByBeach(beachId);
            return Ok(facilities);
        }

        [HttpPost("add")]
        public IActionResult AddFacility([FromBody] Facility facility)
        {
            try
            {
                _facilityService.AddFacility(facility);
                return Ok(new { message = "تم إضافة المرفق بنجاح!" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }
    }
}