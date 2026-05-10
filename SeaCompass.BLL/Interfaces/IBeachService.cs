using SeaCompass.BLL.Services;
using SeaCompass.DAL.Entities;
using System.Collections.Generic;

namespace SeaCompass.BLL.Interfaces
{
    public interface IBeachService
    {
        IEnumerable<Beach> GetAllSafeBeaches();
        void AddNewBeach(Beach beach);
    }
}