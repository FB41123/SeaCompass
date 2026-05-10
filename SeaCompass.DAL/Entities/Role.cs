using System.Collections.Generic;

namespace SeaCompass.DAL.Entities
{
    public class Role
    {
        public int Id { get; set; }
        public string RoleName { get; set; }

        // علاقة 1 إلى متعدد مع المستخدمين
        public virtual ICollection<User> Users { get; set; }
    }
}