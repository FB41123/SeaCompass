using SeaCompass.DAL.Entities;
using System.Collections.Generic;

namespace SeaCompass.BLL.Interfaces
{
    public interface IReviewService
    {
        IEnumerable<Review> GetBeachReviews(int beachId);
        void AddReview(Review review);
    }
}