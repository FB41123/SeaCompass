using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using SeaCompass.DAL.Repositories;

namespace SeaCompass.BLL.Services
{
    public class BeachImageService : IBeachImageService
    {
        private readonly IGenericRepository<BeachImage> _imageRepository;

        public BeachImageService(IGenericRepository<BeachImage> imageRepository)
        {
            _imageRepository = imageRepository;
        }

        public void AddBeachImage(BeachImage beachImage)
        {
            if (string.IsNullOrWhiteSpace(beachImage.ImageUrl))
                throw new System.Exception("رابط الصورة غير موجود");

            _imageRepository.Add(beachImage);
        }
    }
}