using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using SeaCompass.DAL.Repositories;
using System.Collections.Generic;
using System.Linq;

namespace SeaCompass.BLL.Services
{
    public class BeachService : IBeachService
    {
        // نستدعي الـ Generic Repository من طبقة الـ DAL
        private readonly IGenericRepository<Beach> _beachRepository;

        public BeachService(IGenericRepository<Beach> beachRepository)
        {
            _beachRepository = beachRepository;
        }

        // دالة ترجع الشواطئ الآمنة فقط (هذا هو البزنس لوجيك!)
        public IEnumerable<Beach> GetAllSafeBeaches()
        {
            var allBeaches = _beachRepository.GetAll();
            return allBeaches.Where(b => b.IsSafeForSwimming == true);
        }

        // دالة لإضافة شاطئ (ممكن نضيف فيها شروط قبل الحفظ)
        public void AddNewBeach(Beach beach)
        {
            // مثال على شرط بزنس: اسم الشاطئ لازم ما يكون فاضي
            if (string.IsNullOrWhiteSpace(beach.Name))
            {
                throw new System.Exception("اسم الشاطئ مطلوب!");
            }

            _beachRepository.Add(beach);
        }
    }
}