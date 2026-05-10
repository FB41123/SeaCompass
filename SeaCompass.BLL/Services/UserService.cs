using SeaCompass.BLL.Interfaces;
using SeaCompass.DAL.Entities;
using SeaCompass.DAL.Repositories;
using System.Collections.Generic;
using System.Linq;

namespace SeaCompass.BLL.Services
{
    public class UserService : IUserService
    {
        private readonly IGenericRepository<User> _userRepository;

        public UserService(IGenericRepository<User> userRepository)
        {
            _userRepository = userRepository;
        }

        public IEnumerable<User> GetAllUsers()
        {
            return _userRepository.GetAll();
        }

        public User GetUserByEmail(string email)
        {
            return _userRepository.GetAll().FirstOrDefault(u => u.Email == email);
        }

        public void RegisterUser(User user)
        {
            // شرط بزنس: التأكد أن البريد الإلكتروني غير مسجل مسبقاً
            var existingUser = GetUserByEmail(user.Email);
            if (existingUser != null)
            {
                throw new System.Exception("البريد الإلكتروني مسجل مسبقاً!");
            }

            _userRepository.Add(user);
        }
    }
}