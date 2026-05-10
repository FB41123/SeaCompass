using SeaCompass.DAL.Entities;
using System.Collections.Generic;

namespace SeaCompass.BLL.Interfaces
{
    public interface IFacilityService
    {
        IEnumerable<Facility> GetFacilitiesByBeach(int beachId);
        void AddFacility(Facility facility);
    }
}