using Microsoft.AspNetCore.Mvc;
using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using System;

namespace SeaCompass.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet("all")]
        public IActionResult GetAllUsers()
        {
            var users = _userService.GetAllUsers();
            return Ok(users);
        }

        [HttpGet("{email}")]
        public IActionResult GetUserByEmail(string email)
        {
            var user = _userService.GetUserByEmail(email);
            if (user == null)
                return NotFound(new { message = "المستخدم غير موجود!" });

            return Ok(user);
        }

        [HttpPost("register")]
        public IActionResult RegisterUser([FromBody] User user)
        {
            try
            {
                _userService.RegisterUser(user);
                return Ok(new { message = "تم تسجيل المستخدم بنجاح!" });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }
    }
}