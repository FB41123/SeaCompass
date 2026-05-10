using Microsoft.EntityFrameworkCore;
using SeaCompass.DAL.Entities;

namespace SeaCompass.DAL.Context
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Role> Roles { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Region> Regions { get; set; }
        public DbSet<Beach> Beaches { get; set; }
        public DbSet<AppImage> AppImages { get; set; }
        public DbSet<Alert> Alerts { get; set; }
        public DbSet<Activity> Activities { get; set; }
        public DbSet<Review> Reviews { get; set; }
        public DbSet<Facility> Facilities { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // 1. تحديد دقة الأرقام العشرية (تمنع تحذيرات الداتا بيس)
            modelBuilder.Entity<Beach>().Property(b => b.Latitude).HasColumnType("decimal(10, 7)");
            modelBuilder.Entity<Beach>().Property(b => b.Longitude).HasColumnType("decimal(10, 7)");
            modelBuilder.Entity<Activity>().Property(a => a.Price).HasColumnType("decimal(18, 2)");
            modelBuilder.Entity<Facility>().Property(f => f.Price).HasColumnType("decimal(18, 2)");

            // 2. منع الحذف المتسلسل للتقييمات
            modelBuilder.Entity<Review>()
                .HasOne(r => r.User)
                .WithMany(u => u.Reviews)
                .HasForeignKey(r => r.UserId)
                .OnDelete(DeleteBehavior.NoAction);
        }
    }
}