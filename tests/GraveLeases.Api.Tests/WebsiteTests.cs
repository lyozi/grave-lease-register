using System.Net;
using Microsoft.AspNetCore.Hosting;

namespace GraveLeases.Api.Tests;

public class WebsiteTests : ApiTest
{
    [Fact]
    public async Task Website_opens_without_a_login()
    {
        var client = StartAppWithWebsite();

        Assert.Equal("The website", await client.GetStringAsync("/"));
    }

    [Theory]
    [InlineData("/api")]
    [InlineData("/api/nothing")]
    [InlineData("/api/nothing.html")]
    public async Task Unknown_api_address_is_never_the_website(string address)
    {
        var client = StartAppWithWebsite();

        Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync(address)).StatusCode);

        await LogIn(client, "viewer");
        var response = await client.GetAsync(address);
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        Assert.Empty(await response.Content.ReadAsStringAsync());
    }

    /// <summary>Starts the app with a one-line page in place of the built website.</summary>
    private HttpClient StartAppWithWebsite()
    {
        var wwwroot = Directory.CreateDirectory(Path.Combine(TempDirectory, "wwwroot")).FullName;
        File.WriteAllText(Path.Combine(wwwroot, "index.html"), "The website");
        // In development ASP.NET would put the real website, if it is built, before this page.
        return StartApp()
            .WithWebHostBuilder(host => host.UseEnvironment("Production").UseWebRoot(wwwroot))
            .CreateClient();
    }
}
