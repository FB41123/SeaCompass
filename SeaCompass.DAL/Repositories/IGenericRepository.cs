using System.Collections.Generic;

namespace SeaCompass.DAL.Repositories
{
    // حرف الـ T هنا يمثل أي كلاس (أي جدول من قاعدة البيانات)
    public interface IGenericRepository<T> where T : class
    {
        // دالة لإرجاع كل البيانات
        IEnumerable<T> GetAll();

        // دالة للبحث عن عنصر واحد بواسطة الـ ID
        T GetById(int id);

        // دالة لإضافة عنصر جديد
        void Add(T entity);

        // دالة لتعديل عنصر
        void Update(T entity);

        // دالة لحذف عنصر
        void Delete(T entity);
    }
}