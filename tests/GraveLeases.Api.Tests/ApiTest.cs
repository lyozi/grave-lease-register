using System.Net.Http.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;

namespace GraveLeases.Api.Tests;

/// <summary>
/// Runs the real app on a temporary database. xUnit makes a new instance for each test, so no test sees another's data.
/// </summary>
public abstract class ApiTest : IDisposable
{
    private readonly DirectoryInfo _directory = Directory.CreateTempSubdirectory("grave-leases-");
    private readonly List<WebApplicationFactory<Program>> _apps = [];

    protected string TempDirectory => _directory.FullName;

    // Pooling keeps the file open after use, which would stop Dispose from deleting it.
    protected string Connection => $"Data Source={Path.Combine(TempDirectory, "test.db")};Pooling=False";

    protected TestClock Clock { get; } = new(new DateOnly(2026, 12, 11));

    /// <summary>Starts a copy of the app. A second call uses the same database, like a restart.</summary>
    protected WebApplicationFactory<Program> StartApp()
    {
        var app = new WebApplicationFactory<Program>().WithWebHostBuilder(host =>
        {
            host.UseSetting("ConnectionStrings:Register", Connection);
            host.ConfigureTestServices(services => services.AddSingleton<TimeProvider>(Clock));
        });
        _apps.Add(app);
        return app;
    }

    /// <summary>Logs in as "manager" or "viewer". The client then sends the login cookie with every request.</summary>
    protected static async Task<HttpResponseMessage> LogIn(HttpClient client, string name)
    {
        var response = await client.PostAsJsonAsync("/api/login", new { name, password = $"{name}-demo" });
        return response.EnsureSuccessStatusCode();
    }

    public void Dispose()
    {
        _apps.ForEach(app => app.Dispose());
        _directory.Delete(recursive: true);
    }
}
