using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using SeaCompass.DAL.Repositories;
using System.Collections.Generic;
using System.Linq;

namespace SeaCompass.BLL.Services
{
    public class FacilityService : IFacilityService
    {
        private readonly IGenericRepository<Facility> _facilityRepository;

        public FacilityService(IGenericRepository<Facility> facilityRepository)
        {
            _facilityRepository = facilityRepository;
        }

        public IEnumerable<Facility> GetFacilitiesByBeach(int beachId)
        {
            // جلب المرافق المرتبطة بشاطئ معين فقط
            return _facilityRepository.GetAll().Where(f => f.BeachId == beachId);
        }

        public void AddFacility(Facility facility)
        {
            if (string.IsNullOrWhiteSpace(facility.Name))
                throw new System.Exception("اسم المرفق مطلوب");

            _facilityRepository.Add(facility);
        }
    }
}