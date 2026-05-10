using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using SeaCompass.DAL.Repositories;
using System.Collections.Generic;
using System.Linq;

namespace SeaCompass.BLL.Services
{
    public class AlertService : IAlertService
    {
        private readonly IGenericRepository<Alert> _alertRepository;

        public AlertService(IGenericRepository<Alert> alertRepository)
        {
            _alertRepository = alertRepository;
        }

        public IEnumerable<Alert> GetActiveAlerts(int beachId)
        {
            // شرط بزنس: إرجاع التحذيرات النشطة فقط (IsActive == true) للشاطئ المحدد
            return _alertRepository.GetAll()
                .Where(a => a.BeachId == beachId && a.IsActive == true);
        }

        public void AddAlert(Alert alert)
        {
            alert.CreatedAt = System.DateTime.Now; // تعيين وقت التحذير تلقائياً
            alert.IsActive = true;
            _alertRepository.Add(alert);
        }
    }
}