namespace SeaCompass.BLL.DTOs
{
    // هذا الكلاس يمثل الخلاصة النظيفة اللي بنرسلها للفرونت إند
    public class WeatherInfo
    {
        public double Temperature { get; set; } // درجة الحرارة
        public double WindSpeed { get; set; }   // سرعة الرياح (كم/ساعة)
        public bool IsSafeForSwimming { get; set; } // قرارنا البرمجي: هل هو آمن؟
        public string Recommendation { get; set; }  // نصيحة للمستخدم
    }
}