using System.Text.Json.Serialization;

namespace SeaCompass.DAL.Entities
{
    public class AppImage
    {
        public int Id { get; set; }
        public string ImageUrl { get; set; } // رابط الصورة

        // ربط اختياري بالشاطئ
        public int? BeachId { get; set; }
        [JsonIgnore]
        public Beach? Beach { get; set; }

        // ربط اختياري بالمرفق
        public int? FacilityId { get; set; }
        [JsonIgnore]
        public Facility? Facility { get; set; }
    }
}