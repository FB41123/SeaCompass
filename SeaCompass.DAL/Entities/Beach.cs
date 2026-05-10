using System.Collections.Generic;
using System.Diagnostics;
using System.Text.Json.Serialization;
using System.ComponentModel.DataAnnotations.Schema;

namespace SeaCompass.DAL.Entities
{
    public class Beach
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public decimal Latitude { get; set; }
        public decimal Longitude { get; set; }
        public bool IsSafeForSwimming { get; set; }
        public int RegionId { get; set; }
        public int? AdminId { get; set; }

        // العلاقات
        [JsonIgnore]
        public virtual Region ? Region { get; set; }
       
        [JsonIgnore]
        [ForeignKey("AdminId")]
        public User? Admin { get; set; }
        [JsonIgnore]

        public virtual ICollection<Activity> ? Activities { get; set; }
        [JsonIgnore]
        public virtual ICollection<Alert> ? Alerts { get; set; }
        [JsonIgnore]
        public virtual ICollection<Review> ? Reviews { get; set; }
        
        [JsonIgnore]
        public ICollection<Facility>? Facilities { get; set; }

        [JsonIgnore]
        public ICollection<AppImage>? Images { get; set; }
    }
}