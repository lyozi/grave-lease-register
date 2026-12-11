using System.Security.Claims;
using GraveLeases.Api.Data;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace GraveLeases.Api.Endpoints;

public record LoginRequest(string? Name, string? Password);

public record UserResponse(string Name, string Role);

public static class LoginEndpoints
{
    public static void MapLogin(this RouteGroupBuilder api)
    {
        api.MapPost("/login", LogIn).AllowAnonymous();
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

        // The cookie carries the name and role, so later requests need no database lookup.
        var identity = new ClaimsIdentity(
            [new Claim(ClaimTypes.Name, user.Name), new Claim(ClaimTypes.Role, user.Role)],
            CookieAuthenticationDefaults.AuthenticationScheme);
        await http.SignInAsync(new ClaimsPrincipal(identity));

        return Results.Ok(new UserResponse(user.Name, user.Role));
    }

    private static bool PasswordMatches(User user, string? password) =>
        password is not null &&
        new PasswordHasher<User>().VerifyHashedPassword(user, user.PasswordHash, password) != PasswordVerificationResult.Failed;
}
