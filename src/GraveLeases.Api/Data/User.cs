namespace GraveLeases.Api.Data;

/// <summary>Someone who can log in. Not a leaseholder.</summary>
public class User
{
    public int Id { get; set; }
    public required string Name { get; set; }

    /// <summary>One of <see cref="Roles"/>.</summary>
    public required string Role { get; set; }

    /// <summary>Empty for a guest, who cannot log in with a password.</summary>
    public string PasswordHash { get; set; } = "";

    /// <summary>The cemetery whose graves this user sees.</summary>
    public int CemeteryId { get; set; }
    public Cemetery? Cemetery { get; set; }

    /// <summary>For a guest, the day it started. Guests are removed after a day.</summary>
    public DateOnly? GuestSince { get; set; }
}

public static class Roles
{
    public const string Manager = "manager";
    public const string Viewer = "viewer";
}
