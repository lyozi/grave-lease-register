using System.Security.Claims;

namespace GraveLeases.Api.Endpoints;

public static class UserClaims
{
    /// <summary>The claim that holds the id of the cemetery whose graves the user sees.</summary>
    public const string Cemetery = "cemetery";

    /// <summary>The logged-in user's cemetery. Every login cookie has one: see Program.cs.</summary>
    public static int GetCemeteryId(this ClaimsPrincipal user) => int.Parse(user.FindFirstValue(Cemetery)!);
}
