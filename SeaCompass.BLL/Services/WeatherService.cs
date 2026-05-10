using SeaCompass.BLL.DTOs;
using SeaCompass.BLL.Interfaces;
using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;

namespace SeaCompass.BLL.Services
{
    public class WeatherService : IWeatherService
    {
        private readonly HttpClient _httpClient;

        // حقن HttpClient للاتصال بالإنترنت
        public WeatherService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<WeatherInfo> GetBeachWeatherAsync(double latitude, double longitude)
        {
            // 1. رابط الـ API الخارجي (Open-Meteo) مع تمرير إحداثيات الشاطئ
            string url = $"https://api.open-meteo.com/v1/forecast?latitude={latitude}&longitude={longitude}&current_weather=true";

            // 2. إرسال الطلب وجلب البيانات كـ JSON
            var response = await _httpClient.GetStringAsync(url);

            // 3. تحليل الـ JSON لاستخراج الحرارة وسرعة الرياح
            using JsonDocument doc = JsonDocument.Parse(response);
            var current = doc.RootElement.GetProperty("current_weather");

            double temp = current.GetProperty("temperature").GetDouble();
            double wind = current.GetProperty("windspeed").GetDouble();

            // 4. تطبيق شروط البزنس (Business Logic)
            // نعتبر الشاطئ غير آمن إذا كانت سرعة الرياح أكثر من 30 كم/ساعة (مثال)
            bool isSafe = wind <= 30;
            string recommendation = isSafe
                ? "الجو مثالي والسباحة آمنة جداً."
                : "تحذير: رياح قوية! يرجى أخذ الحيطة والحذر وتجنب السباحة العميقة.";

            // 5. تغليف النتيجة وإرجاعها
            return new WeatherInfo
            {
                Temperature = temp,
                WindSpeed = wind,
                IsSafeForSwimming = isSafe,
                Recommendation = recommendation
            };
        }
    }
}