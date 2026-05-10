using SeaCompass.DAL.Entities;
using System.Collections.Generic;

namespace SeaCompass.BLL.Interfaces
{
    public interface IRegionService
    {
        IEnumerable<Region> GetAllRegions();
        void AddRegion(Region region);
    }
}