using System;
using System.Text.Json.Serialization;

namespace SeaCompass.DAL.Entities
{
    public class Review
    {
        public int Id { get; set; }
        public int Rating { get; set; }
        public string Comment { get; set; }
        public DateTime CreatedAt { get; set; }
        public int UserId { get; set; }
        public int BeachId { get; set; }


        [JsonIgnore]
        public virtual User ? User { get; set; }
        [JsonIgnore]
        public virtual Beach? Beach { get; set; }
    }
}