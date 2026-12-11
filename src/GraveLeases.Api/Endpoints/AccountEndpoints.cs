using System.Security.Claims;
using System.Text.RegularExpressions;
using GraveLeases.Api.Data;
using GraveLeases.Api.Leasing;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace GraveLeases.Api.Endpoints;

public record LoginRequest(string? Name, string? Password);

public record GuestRequest(string? Role);

public record UserResponse(string Name, string Role);

/// <summary>Logging in and out, starting as a guest, and registering.</summary>
public static partial class AccountEndpoints
{
    /// <summary>The rate limiter policy for endpoints that create an account.</summary>
    public const string NewAccountLimit = "new-account";

    private const string GuestPrefix = "guest-";
    private const int MinimumPasswordLength = 8;

    public static void MapAccounts(this RouteGroupBuilder api)
    {
        api.MapPost("/login", LogIn).AllowAnonymous();
        api.MapPost("/guest", StartAsGuest).AllowAnonymous().RequireRateLimiting(NewAccountLimit);
        api.MapPost("/register", Register).AllowAnonymous().RequireRateLimiting(NewAccountLimit);
        api.MapPost("/logout", async (HttpContext http) =>
        {
            await http.SignOutAsync();
            return Results.NoContent();
        });
        api.MapGet("/me", (ClaimsPrincipal user) =>
            new UserResponse(user.FindFirstValue(ClaimTypes.Name)!, user.FindFirstValue(ClaimTypes.Role)!));
    }

    private static async Task<IResult> LogIn(LoginRequest request, RegisterDb db, HttpContext http)
    {
        var user = await db.Users.SingleOrDefaultAsync(user => user.Name == request.Name);

        if (user is null || !PasswordMatches(user, request.Password))
            return Results.Unauthorized();

        return await SignIn(http, user);
    }

    /// <summary>Makes a guest with its own copy of the sample graves, so that nobody else sees what it changes.</summary>
    private static async Task<IResult> StartAsGuest(GuestRequest request, RegisterDb db, HttpContext http,
        TimeProvider clock)
    {
        if (request.Role is not (Roles.Manager or Roles.Viewer))
            return Results.BadRequest(new RefusalResponse(Refusals.RequestInvalid));

        var today = clock.GetRomanianDate();

        // A guest's login lasts a day, so guests from before yesterday can no longer log in. Their graves go with them.
        var yesterday = today.AddDays(-1);
        await db.Cemeteries
            .Where(cemetery => db.Users.Any(user => user.CemeteryId == cemetery.Id && user.GuestSince < yesterday))
            .ExecuteDeleteAsync();

        var guest = new User
        {
            Name = GuestPrefix + Guid.NewGuid().ToString("N")[..8],
            Role = request.Role,
            Cemetery = SampleData.CreateCemetery(today),
            GuestSince = today,
        };
        db.Users.Add(guest);
        await db.SaveChangesAsync();

        return await SignIn(http, guest, expires: clock.GetUtcNow().AddDays(1));
    }

    /// <summary>Makes a manager account with its own copy of the sample graves, and logs it in.</summary>
    private static async Task<IResult> Register(LoginRequest request, RegisterDb db, HttpContext http,
        TimeProvider clock)
    {
        var name = request.Name ?? "";
        if (!AllowedName().IsMatch(name) || name.StartsWith(GuestPrefix, StringComparison.OrdinalIgnoreCase))
            return Results.BadRequest(new RefusalResponse(Refusals.NameInvalid));
        if (request.Password is null || request.Password.Length < MinimumPasswordLength)
            return Results.BadRequest(new RefusalResponse(Refusals.PasswordTooShort));

        // Takes the write lock before reading, so two people cannot take the same name at once.
        await using var transaction = await db.Database.BeginTransactionAsync();

        // "Anna" and "anna" would be too easy to mix up at login.
        if (await db.Users.AnyAsync(user => user.Name.ToLower() == name.ToLower()))
            return Results.Conflict(new RefusalResponse(Refusals.NameTaken));

        var user = SampleData.CreateUser(name, request.Password, Roles.Manager,
            SampleData.CreateCemetery(clock.GetRomanianDate()));
        db.Users.Add(user);
        await db.SaveChangesAsync();
        await transaction.CommitAsync();

        return await SignIn(http, user);
    }

    /// <summary>
    /// The cookie carries the name, role and cemetery, so later requests need no database lookup.
    /// Without <paramref name="expires"/> it lasts the default 14 days.
    /// </summary>
    private static async Task<IResult> SignIn(HttpContext http, User user, DateTimeOffset? expires = null)
    {
        var identity = new ClaimsIdentity(
            [
                new Claim(ClaimTypes.Name, user.Name),
                new Claim(ClaimTypes.Role, user.Role),
                new Claim(UserClaims.Cemetery, user.CemeteryId.ToString()),
            ],
            CookieAuthenticationDefaults.AuthenticationScheme);
        await http.SignInAsync(new ClaimsPrincipal(identity), new AuthenticationProperties { ExpiresUtc = expires });

        return Results.Ok(new UserResponse(user.Name, user.Role));
    }

    private static bool PasswordMatches(User user, string? password) =>
        password is not null && user.PasswordHash != "" &&
        new PasswordHasher<User>().VerifyHashedPassword(user, user.PasswordHash, password) != PasswordVerificationResult.Failed;

    // 3 to 32 letters without accents, digits, ".", "-" or "_", so that a name is easy to type on any keyboard.
    [GeneratedRegex("^[A-Za-z0-9._-]{3,32}$")]
    private static partial Regex AllowedName();
}
