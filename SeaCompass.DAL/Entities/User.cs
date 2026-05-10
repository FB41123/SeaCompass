using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema; // 👈 مكتبة مهمة جداً
using System.Text.Json.Serialization;

namespace SeaCompass.DAL.Entities
{
    public class User
    {
        public int Id { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string PasswordHash { get; set; }
        public string? PhoneNumber { get; set; }

        public int RoleId { get; set; }

        [JsonIgnore]
        public virtual Role? Role { get; set; }

        // 🔥 الكلمة السحرية اللي بتنهي المشكلة 🔥
        [JsonIgnore]
        [InverseProperty("Admin")]
        public virtual ICollection<Beach>? ManagedBeaches { get; set; }

        [JsonIgnore]
        public virtual ICollection<Review>? Reviews { get; set; }
    }
}