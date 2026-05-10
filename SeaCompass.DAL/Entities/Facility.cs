using System.Text.Json.Serialization;

namespace SeaCompass.DAL.Entities
{
    public class Facility
    {
        public int Id { get; set; }
        public string Name { get; set; } // اسم المكان (مثال: فندق كورال، مسجد الخير)
        public string Type { get; set; } // نوعه: "مسجد"، "فندق"، "مطعم"، "شاليه"
        public string Description { get; set; } // وصف وتفاصيل
        public decimal? Price { get; set; } // السعر (ممكن يكون فارغ للمساجد)

        // إحداثيات المكان عشان زر "اذهب للخريطة"
        public double Latitude { get; set; }
        public double Longitude { get; set; }

        // الربط مع الشاطئ (هذا المرفق قريب من أي شاطئ؟)
        public int BeachId { get; set; }
        public string? PhoneNumber { get; set; } // رقم التواصل

        [JsonIgnore]
        public Beach? Beach { get; set; }

        [JsonIgnore]
        public ICollection<AppImage>? Images { get; set; }
    }
}