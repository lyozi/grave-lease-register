using Microsoft.EntityFrameworkCore;

namespace GraveLeases.Api.Data;

public class RegisterDb(DbContextOptions<RegisterDb> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<Grave> Graves => Set<Grave>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<User>().HasIndex(user => user.Name).IsUnique();
        model.Entity<Grave>().HasIndex(grave => new { grave.Section, grave.Row, grave.Place }).IsUnique();
    }
}
