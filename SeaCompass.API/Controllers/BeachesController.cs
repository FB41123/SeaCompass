using Microsoft.AspNetCore.Mvc;
using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using System.Threading.Tasks;

namespace SeaCompass.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BeachesController : ControllerBase
    {
        private readonly IBeachService _beachService;
        private readonly IWeatherService _weatherService; // 👈 إضافة

        // تعديل الكونستركتور ليقبل خدمة الطقس
        public BeachesController(IBeachService beachService, IWeatherService weatherService)
        {
            _beachService = beachService;
            _weatherService = weatherService;
        }

        // مسارات الإضافة والجلب اللي برمجناها سابقاً تبقى كما هي...

        // مسار جديد لجلب الشاطئ مع الطقس الحي
        [HttpGet("{id}/status")]
        public async Task<IActionResult> GetBeachStatus(int id)
        {
            // في مشروع حقيقي، سنجلب الشاطئ من الداتا بيس بواسطة الـ ID
            // للتجربة الآن، سنفترض إحداثيات شاطئ الغدير في عدن:
            double lat = 12.76;
            double lon = 44.97;

            try
            {
                // جلب الطقس من الـ API الخارجي
                var weather = await _weatherService.GetBeachWeatherAsync(lat, lon);

                // إرجاع تفاصيل الشاطئ مع الطقس المدمج
                return Ok(new
                {
                    BeachId = id,
                    Name = "شاطئ الغدير",
                    LiveWeather = weather
                });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { message = "تعذر جلب بيانات الطقس حالياً", error = ex.Message });
            }
        }
    }
}