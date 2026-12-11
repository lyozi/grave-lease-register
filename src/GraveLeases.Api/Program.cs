using GraveLeases.Api;
using GraveLeases.Api.Data;
using GraveLeases.Api.Endpoints;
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
    options.Events.OnRedirectToAccessDenied = context =>
    {
        context.Response.StatusCode = StatusCodes.Status403Forbidden;
        return Task.CompletedTask;
    };
});
builder.Services.AddAuthorization();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<RegisterDb>();
    db.Database.Migrate();
    var clock = scope.ServiceProvider.GetRequiredService<TimeProvider>();
    SampleData.AddIfEmpty(db, clock.GetRomanianDate());
}

app.UseAuthentication();
app.UseAuthorization();

// Everything under /api needs a login unless its endpoint says otherwise.
var api = app.MapGroup("/api").RequireAuthorization();
api.MapLogin();
api.MapGraves();

app.Run();
