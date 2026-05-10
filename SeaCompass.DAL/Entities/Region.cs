using System.Collections.Generic;
using System.Text.Json.Serialization; // <-- تأكد من إضافة هذا السطر

namespace SeaCompass.DAL.Entities
{
    public class Region
    {
        public int Id { get; set; }
        public string ? Name { get; set; }
        public string ? Description { get; set; }

        // هذا السطر يمنع السواجر والـ API من المطالبة بهذا الحقل أو عرضه
        [JsonIgnore]
        public ICollection<Beach>? Beaches { get; set; }
    }
}