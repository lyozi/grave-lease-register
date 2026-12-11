using GraveLeases.Api;
using GraveLeases.Api.Data;
using GraveLeases.Api.Endpoints;
using GraveLeases.Api.Leasing;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddDbContext<RegisterDb>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Register")));
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme).AddCookie(options =>
{
    // The cookie is HttpOnly by default, so scripts cannot read it. Strict stops other sites from sending it.
    options.Cookie.SameSite = SameSiteMode.Strict;

    // By default the cookie login redirects to a login page. An API answers with a status code instead.
    options.Events.OnRedirectToLogin = context =>
    {
        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
        return Task.CompletedTask;
    };
    // A login from before cemeteries existed does not say whose graves to show: log in again.
    options.Events.OnValidatePrincipal = context =>
    {
        if (context.Principal?.FindFirst(UserClaims.Cemetery) is null)
            context.RejectPrincipal();
        return Task.CompletedTask;
    };
    options.Events.OnRedirectToAccessDenied = context =>
    {
        context.Response.StatusCode = StatusCodes.Status403Forbidden;
        return Task.CompletedTask;
    };
});
builder.Services.AddAuthorization();

// Each guest and registration adds 12 graves, so one address may add at most 20 accounts an hour.
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy(AccountEndpoints.NewAccountLimit, http => RateLimitPartition.GetFixedWindowLimiter(
        http.Connection.RemoteIpAddress?.ToString() ?? "",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 20, Window = TimeSpan.FromHours(1) }));
});

// In development ASP.NET throws when a request cannot be read. Answer with a plain 400 everywhere instead.
builder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<RegisterDb>();
    // Creates the file if there is none. SQLite's other mode, the write-ahead log that EF Core would choose,
    // does not work on a network drive, which is where Azure keeps the file.
    db.Database.ExecuteSqlRaw("PRAGMA journal_mode = DELETE");
    db.Database.Migrate();
    var clock = scope.ServiceProvider.GetRequiredService<TimeProvider>();
    SampleData.AddIfEmpty(db, clock.GetRomanianDate(), app.Configuration);
}

// Our endpoints always send a body with a 400, so one without came from ASP.NET: the request could not be read.
app.UseStatusCodePages(async context =>
{
    var response = context.HttpContext.Response;
    if (response.StatusCode == StatusCodes.Status400BadRequest)
        await response.WriteAsJsonAsync(new RefusalResponse(Refusals.RequestInvalid));
});

// The built website, from wwwroot. Its files hold no data, so they need no login.
app.UseDefaultFiles();
app.UseStaticFiles();

app.UseAuthentication();
app.UseAuthorization();
app.UseRateLimiter();

// Everything under /api needs a login unless its endpoint says otherwise.
var api = app.MapGroup("/api").RequireAuthorization();
api.MapAccounts();
api.MapGraves();
// Without this, an unknown address would answer 404 to someone not logged in.
api.MapFallback("{*path}", () => Results.NotFound());

app.Run();
