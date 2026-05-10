using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using System;
using System.IO;
using System.Threading.Tasks;

namespace SeaCompass.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BeachImagesController : ControllerBase
    {
        private readonly IBeachImageService _imageService;
        private readonly IWebHostEnvironment _environment;

        // نحقن خدمة البزنس + خدمة الـ Environment اللي بتعرف مسار مجلد wwwroot
        public BeachImagesController(IBeachImageService imageService, IWebHostEnvironment environment)
        {
            _imageService = imageService;
            _environment = environment;
        }

        [HttpPost("upload")]
        public async Task<IActionResult> UploadImage(int beachId, IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest(new { message = "الرجاء اختيار صورة صالحة" });

            try
            {
                // 1. تجهيز اسم فريد للصورة عشان ما تتكرر الأسماء
                string uniqueFileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);

                // 2. تحديد المسار اللي بنحفظ فيه الصورة (wwwroot/images)
                string uploadsFolder = Path.Combine(_environment.WebRootPath, "images");

                // إذا المجلد مش موجود، ننشئه
                if (!Directory.Exists(uploadsFolder))
                    Directory.CreateDirectory(uploadsFolder);

                string filePath = Path.Combine(uploadsFolder, uniqueFileName);

                // 3. نسخ الصورة فعلياً إلى السيرفر
                using (var fileStream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(fileStream);
                }

                // 4. تجهيز الرابط (URL) عشان نرسله للداتا بيس
                // نستخدم Request لمعرفة الدومين الحالي (مثلاً https://localhost:7090)
                var baseUrl = $"{Request.Scheme}://{Request.Host.Value}";
                var imageUrl = $"{baseUrl}/images/{uniqueFileName}";

                // 5. حفظ البيانات في الداتا بيس عبر طبقة الـ BLL
                var beachImage = new BeachImage
                {
                    BeachId = beachId,
                    ImageUrl = imageUrl
                };

                _imageService.AddBeachImage(beachImage);

                return Ok(new { message = "تم رفع الصورة بنجاح", url = imageUrl });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "حدث خطأ أثناء رفع الصورة", error = ex.Message });
            }
        }
    }
}