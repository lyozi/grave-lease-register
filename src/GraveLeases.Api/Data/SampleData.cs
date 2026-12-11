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
        db.Users.Add(CreateUser("manager", configuration["Passwords:Manager"]!, Roles.Manager));
        db.Users.Add(CreateUser("viewer", configuration["Passwords:Viewer"]!, Roles.Viewer));

        // 12 invented graves: 2 sections of 2 rows of 3 places.
        var graves = new List<Grave>();
        for (var section = 1; section <= 2; section++)
            for (var row = 1; row <= 2; row++)
                for (var place = 1; place <= 3; place++)
                    graves.Add(new Grave { Section = section, Row = row, Place = place });

        db.Graves.AddRange(graves);

        // Invented leases for every status. The graves not named here stay free.
        graves[0].Leases.Add(LeaseRules.CreateLease("Minta Anna", today.AddYears(-10))); // active
        graves[1].Leases.Add(LeaseRules.CreateLease("Teszt Elek", today.AddYears(-25).AddDays(30))); // expiring soon
        graves[2].Leases.Add(LeaseRules.CreateLease("Próba Péter", today.AddYears(-26))); // expired
        // An expired lease followed by an active one.
        graves[3].Leases.Add(LeaseRules.CreateLease("Exemplu Ion", today.AddYears(-40)));
        graves[3].Leases.Add(LeaseRules.CreateLease("Probă Elena", today.AddYears(-5)));

        db.SaveChanges();
    }

    private static User CreateUser(string name, string password, string role)
    {
        var user = new User { Name = name, Role = role };
        user.PasswordHash = new PasswordHasher<User>().HashPassword(user, password);
        return user;
    }
}
