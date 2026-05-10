using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using SeaCompass.DAL.Repositories;
using System.Collections.Generic;

namespace SeaCompass.BLL.Services
{
    public class RegionService : IRegionService
    {
        private readonly IGenericRepository<Region> _regionRepository;

        public RegionService(IGenericRepository<Region> regionRepository)
        {
            _regionRepository = regionRepository;
        }

        public IEnumerable<Region> GetAllRegions()
        {
            return _regionRepository.GetAll();
        }

        public void AddRegion(Region region)
        {
            if (string.IsNullOrWhiteSpace(region.Name))
            {
                throw new System.Exception("اسم المنطقة مطلوب");
            }
            _regionRepository.Add(region);
        }
    }
}