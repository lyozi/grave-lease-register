using GraveLeases.Api.Leasing;
using Microsoft.AspNetCore.Identity;

namespace GraveLeases.Api.Data;

public static class SampleData
{
    /// <summary>Fills an empty database. Leaves one that has users alone.</summary>
    public static void AddIfEmpty(RegisterDb db, DateOnly today, IConfiguration configuration)
    {
        if (db.Users.Any())
            return;

        // Demo-only passwords unless the settings replace them, as they do online. See README.md.
        var cemetery = CreateCemetery(today);
        db.Users.Add(CreateUser("manager", configuration["Passwords:Manager"]!, Roles.Manager, cemetery));
        db.Users.Add(CreateUser("viewer", configuration["Passwords:Viewer"]!, Roles.Viewer, cemetery));
        db.SaveChanges();
    }

    /// <summary>A new cemetery of 12 invented graves, with leases in every status. Not yet saved.</summary>
    public static Cemetery CreateCemetery(DateOnly today)
    {
        // 2 sections of 2 rows of 3 places.
        var cemetery = new Cemetery();
        for (var section = 1; section <= 2; section++)
            for (var row = 1; row <= 2; row++)
                for (var place = 1; place <= 3; place++)
                    cemetery.Graves.Add(new Grave { Section = section, Row = row, Place = place });

        // Invented leases for every status. The graves not named here stay free.
        var graves = cemetery.Graves;
        graves[0].Leases.Add(LeaseRules.CreateLease("Minta Anna", today.AddYears(-10))); // active
        graves[1].Leases.Add(LeaseRules.CreateLease("Teszt Elek", today.AddYears(-25).AddDays(30))); // expiring soon
        graves[2].Leases.Add(LeaseRules.CreateLease("Próba Péter", today.AddYears(-26))); // expired
        // An expired lease followed by an active one.
        graves[3].Leases.Add(LeaseRules.CreateLease("Exemplu Ion", today.AddYears(-40)));
        graves[3].Leases.Add(LeaseRules.CreateLease("Probă Elena", today.AddYears(-5)));
        return cemetery;
    }

    public static User CreateUser(string name, string password, string role, Cemetery cemetery)
    {
        var user = new User { Name = name, Role = role, Cemetery = cemetery };
        user.PasswordHash = new PasswordHasher<User>().HashPassword(user, password);
        return user;
    }
}
