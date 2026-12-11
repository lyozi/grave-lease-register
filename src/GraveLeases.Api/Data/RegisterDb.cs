using GraveLeases.Api.Leasing;
using Microsoft.EntityFrameworkCore;

namespace GraveLeases.Api.Data;

public class RegisterDb(DbContextOptions<RegisterDb> options) : DbContext(options)
{
    public DbSet<Cemetery> Cemeteries => Set<Cemetery>();
    public DbSet<User> Users => Set<User>();
    public DbSet<Grave> Graves => Set<Grave>();
    public DbSet<Lease> Leases => Set<Lease>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<User>().HasIndex(user => user.Name).IsUnique();
        model.Entity<Grave>().HasIndex(grave => new { grave.CemeteryId, grave.Section, grave.Row, grave.Place }).IsUnique();
        // Removing a guest's cemetery removes its graves and their leases with it.
        model.Entity<Cemetery>().HasMany(cemetery => cemetery.Graves).WithOne().HasForeignKey(grave => grave.CemeteryId)
            .OnDelete(DeleteBehavior.Cascade);
        model.Entity<User>().HasOne(user => user.Cemetery).WithMany().HasForeignKey(user => user.CemeteryId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
