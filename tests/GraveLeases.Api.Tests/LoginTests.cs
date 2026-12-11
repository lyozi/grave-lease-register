using System.Net;
using System.Net.Http.Json;

namespace GraveLeases.Api.Tests;

public class LoginTests : ApiTest
{
    private record UserJson(string Name, string Role);

    [Theory]
    [InlineData("manager", "manager-demo")]
    [InlineData("viewer", "viewer-demo")]
    public async Task Both_roles_can_log_in_and_ask_who_they_are(string name, string password)
    {
        var client = StartApp().CreateClient();

        var login = await client.PostAsJsonAsync("/api/login", new { name, password });
        Assert.Equal(HttpStatusCode.OK, login.StatusCode);
        Assert.Equal(new UserJson(name, name), await login.Content.ReadFromJsonAsync<UserJson>());

        Assert.Equal(new UserJson(name, name), await client.GetFromJsonAsync<UserJson>("/api/me"));
    }

    [Theory]
    [InlineData("manager", "viewer-demo")]
    [InlineData("manager", "")]
    [InlineData("manager", null)]
    [InlineData("nobody", "manager-demo")]
    [InlineData(null, null)]
    public async Task Wrong_credentials_are_refused(string? name, string? password)
    {
        var client = StartApp().CreateClient();

        var login = await client.PostAsJsonAsync("/api/login", new { name, password });
        Assert.Equal(HttpStatusCode.Unauthorized, login.StatusCode);

        var me = await client.GetAsync("/api/me");
        Assert.Equal(HttpStatusCode.Unauthorized, me.StatusCode);
    }

    [Fact]
    public async Task Login_cookie_is_hidden_from_scripts_and_other_sites()
    {
        var client = StartApp().CreateClient();

        var login = await LogIn(client, "manager");

        var cookie = Assert.Single(login.Headers.GetValues("Set-Cookie"));
        Assert.Contains("httponly", cookie);
        Assert.Contains("samesite=strict", cookie);
    }

    // Also proves that the app reads the date from the clock the tests set.
    [Fact]
    public async Task Login_has_run_out_15_days_later()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");

        Clock.Today = Clock.Today.AddDays(15);

        var me = await client.GetAsync("/api/me");
        Assert.Equal(HttpStatusCode.Unauthorized, me.StatusCode);
    }

    [Fact]
    public async Task Logging_out_ends_the_login()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");

        var logout = await client.PostAsync("/api/logout", null);
        Assert.Equal(HttpStatusCode.NoContent, logout.StatusCode);

        var me = await client.GetAsync("/api/me");
        Assert.Equal(HttpStatusCode.Unauthorized, me.StatusCode);
    }
}
