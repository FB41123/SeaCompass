using Microsoft.AspNetCore.Mvc;
using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using System;

namespace SeaCompass.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AlertsController : ControllerBase
    {
        private readonly IAlertService _alertService;

        public AlertsController(IAlertService alertService)
        {
            _alertService = alertService;
        }

        [HttpGet("beach/{beachId}/active")]
        public IActionResult GetActiveAlerts(int beachId)
        {
            var alerts = _alertService.GetActiveAlerts(beachId);
            return Ok(alerts);
        }

        [HttpPost("add")]
        public IActionResult AddAlert([FromBody] Alert alert)
        {
            try
            {
                _alertService.AddAlert(alert);
                return Ok(new { message = "تم إطلاق التحذير بنجاح!" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }
    }
}