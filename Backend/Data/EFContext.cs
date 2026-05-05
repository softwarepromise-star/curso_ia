using ActiveBreaksApi.Models;
using Microsoft.EntityFrameworkCore;

namespace ActiveBreaksApi.Data
{
    public class EFContext : DbContext
    {
        public EFContext(DbContextOptions<EFContext> options) : base(options)
        {
        }

        public DbSet<ActiveBreak> ActiveBreaks { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            modelBuilder.Entity<ActiveBreak>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.ExerciseName).IsRequired().HasMaxLength(150);
                entity.Property(e => e.PersonInCharge).IsRequired().HasMaxLength(255);
                entity.Property(e => e.StartDate).IsRequired();
                entity.Property(e => e.EndDate).IsRequired();
                entity.Property(e => e.Duration).IsRequired();
                entity.Property(e => e.Notes).HasColumnType("nvarchar(max)");
                entity.Property(e => e.IsCompleted).IsRequired().HasDefaultValue(false);
            });
        }
    }
}
