using Microsoft.AspNetCore.Identity;

namespace GraveLeases.Api.Data;

public static class SampleData
{
    /// <summary>Fills an empty database. Leaves one that has users alone.</summary>
    public static void AddIfEmpty(RegisterDb db)
    {
        if (db.Users.Any())
            return;

        // Demo-only passwords, documented in README.md.
        db.Users.Add(CreateUser("manager", "manager-demo", Roles.Manager));
        db.Users.Add(CreateUser("viewer", "viewer-demo", Roles.Viewer));

        // 12 invented graves: 2 sections of 2 rows of 3 places.
        for (var section = 1; section <= 2; section++)
            for (var row = 1; row <= 2; row++)
                for (var place = 1; place <= 3; place++)
                    db.Graves.Add(new Grave { Section = section, Row = row, Place = place });

        db.SaveChanges();
    }

    private static User CreateUser(string name, string password, string role)
    {
        var user = new User { Name = name, Role = role };
        user.PasswordHash = new PasswordHasher<User>().HashPassword(user, password);
        return user;
    }
}
