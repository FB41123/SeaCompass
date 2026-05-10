using SeaCompass.DAL.Entities;
using System.Collections.Generic;

namespace SeaCompass.BLL.Interfaces
{
    public interface IAlertService
    {
        IEnumerable<Alert> GetActiveAlerts(int beachId);
        void AddAlert(Alert alert);
    }
}