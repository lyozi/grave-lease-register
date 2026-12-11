namespace GraveLeases.Api.Data;

/// <summary>Someone who can log in. Not a leaseholder.</summary>
public class User
{
    public int Id { get; set; }
    public required string Name { get; set; }

    /// <summary>One of <see cref="Roles"/>.</summary>
    public required string Role { get; set; }

    public string PasswordHash { get; set; } = "";
}

public static class Roles
{
    public const string Manager = "manager";
    public const string Viewer = "viewer";
}
