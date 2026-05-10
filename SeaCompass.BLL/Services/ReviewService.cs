using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using SeaCompass.DAL.Repositories;
using System.Collections.Generic;
using System.Linq;

namespace SeaCompass.BLL.Services
{
    public class ReviewService : IReviewService
    {
        private readonly IGenericRepository<Review> _reviewRepository;

        public ReviewService(IGenericRepository<Review> reviewRepository)
        {
            _reviewRepository = reviewRepository;
        }

        public IEnumerable<Review> GetBeachReviews(int beachId)
        {
            return _reviewRepository.GetAll().Where(r => r.BeachId == beachId);
        }

        public void AddReview(Review review)
        {
            // شرط بزنس: التقييم يجب أن يكون بين 1 و 5 فقط
            if (review.Rating < 1 || review.Rating > 5)
            {
                throw new System.Exception("التقييم يجب أن يكون بين 1 و 5 نجوم");
            }

            review.CreatedAt = System.DateTime.Now;
            _reviewRepository.Add(review);
        }
    }
}