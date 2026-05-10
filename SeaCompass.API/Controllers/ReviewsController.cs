using Microsoft.AspNetCore.Mvc;
using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using System;

namespace SeaCompass.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReviewsController : ControllerBase
    {
        private readonly IReviewService _reviewService;

        public ReviewsController(IReviewService reviewService)
        {
            _reviewService = reviewService;
        }

        [HttpGet("beach/{beachId}")]
        public IActionResult GetBeachReviews(int beachId)
        {
            var reviews = _reviewService.GetBeachReviews(beachId);
            return Ok(reviews);
        }

        [HttpPost("add")]
        public IActionResult AddReview([FromBody] Review review)
        {
            try
            {
                _reviewService.AddReview(review);
                return Ok(new { message = "تم إضافة التقييم بنجاح!" });
            }
            catch (Exception ex)
            {
                // إذا كان التقييم أكثر من 5 أو أقل من 1، سيمسكه الـ catch من الـ BLL
                return BadRequest(new { error = ex.Message });
            }
        }
    }
}