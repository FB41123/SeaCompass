using System;

namespace SeaCompass.DAL.Entities
{
    public class BeachImage
    {
        public int Id { get; set; }
        public string ImageUrl { get; set; }
        public bool IsMain { get; set; }
        public DateTime UploadedAt { get; set; }
        public int BeachId { get; set; }

        public virtual Beach Beach { get; set; }
    }
}