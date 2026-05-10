using SeaCompass.DAL.Entities;
using System.Collections.Generic;

namespace SeaCompass.BLL.Interfaces
{
    public interface IUserService
    {
        IEnumerable<User> GetAllUsers();
        User GetUserByEmail(string email);
        void RegisterUser(User user);
    }
}