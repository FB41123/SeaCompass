using System;

namespace SeaCompass.DAL.Entities
{
    public class Alert
    {
        public int Id { get; set; }
        public string ?Message { get; set; }
        public DateTime CreatedAt { get; set; }
        public bool IsActive { get; set; }
        public int BeachId { get; set; }

        public virtual Beach ? Beach { get; set; }
    }
}