using Microsoft.EntityFrameworkCore;
using SeaCompass.DAL.Context;
using SeaCompass.DAL.Repositories;
using SeaCompass.BLL.Interfaces;
using SeaCompass.BLL.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. قراءة جملة الاتصال
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// 2. تسجيل AppDbContext 
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(connectionString));

// 3. حقن المستودع العام (Generic Repository)
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));

// 4. حقن خدمات البزنس (تم إضافة خدمة الطقس هنا في المكان الصحيح)
builder.Services.AddScoped<IBeachService, BeachService>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IAlertService, AlertService>();
builder.Services.AddScoped<IRegionService, RegionService>();
builder.Services.AddScoped<IReviewService, ReviewService>();
builder.Services.AddScoped<IBeachImageService, BeachImageService>();
builder.Services.AddScoped<IWeatherService, WeatherService>(); // 👈 مكانها الصحيح
builder.Services.AddScoped<IFacilityService, FacilityService>();
// 5. تفعيل HttpClient للاتصال بالخدمات الخارجية (Open-Meteo)
builder.Services.AddHttpClient();

// 6. إعدادات الـ Controllers والـ Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 7. إعدادات الـ CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// ==========================================
// الخط الفاصل: بناء التطبيق
var app = builder.Build();
// ==========================================

// إعدادات الـ Middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// تفعيل الـ CORS وعرض الملفات
app.UseCors("AllowAll");
app.UseStaticFiles();

app.UseAuthorization();
app.MapControllers();

app.Run();