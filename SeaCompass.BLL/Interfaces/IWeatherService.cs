using SeaCompass.BLL.DTOs;
using System.Threading.Tasks;

namespace SeaCompass.BLL.Interfaces
{
    public interface IWeatherService
    {
        // دالة تجلب الطقس بناءً على إحداثيات الشاطئ (غير متزامنة Task لأنها تتصل بالإنترنت)
        Task<WeatherInfo> GetBeachWeatherAsync(double latitude, double longitude);
    }
}