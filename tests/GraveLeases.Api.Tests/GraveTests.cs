using System.Net;
using System.Net.Http.Json;

namespace GraveLeases.Api.Tests;

public class GraveTests : ApiTest
{
    private record GraveJson(int Id, int Section, int Row, int Place);

    [Fact]
    public async Task AC8_Grave_list_is_refused_without_a_login()
    {
        var client = StartApp().CreateClient();

        var response = await client.GetAsync("/api/graves");

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
        Assert.Empty(await response.Content.ReadAsStringAsync());
    }

    [Theory]
    [InlineData("manager")]
    [InlineData("viewer")]
    public async Task Every_grave_has_its_own_section_row_and_place(string user)
    {
        var client = StartApp().CreateClient();
        await LogIn(client, user);

        var graves = await ListGraves(client);

        Assert.NotEmpty(graves);
        Assert.All(graves, grave => Assert.True(grave is { Section: > 0, Row: > 0, Place: > 0 }));
        Assert.Distinct(graves.Select(grave => (grave.Section, grave.Row, grave.Place)));
        Assert.Distinct(graves.Select(grave => grave.Id));
    }

    [Fact]
    public async Task Restarting_keeps_the_same_graves_and_users()
    {
        var firstApp = StartApp();
        var firstClient = firstApp.CreateClient();
        await LogIn(firstClient, "manager");
        var before = await ListGraves(firstClient);
        firstApp.Dispose();

        var secondClient = StartApp().CreateClient();
        await LogIn(secondClient, "manager");
        var after = await ListGraves(secondClient);

        Assert.Equal(before, after);
    }

    private static async Task<List<GraveJson>> ListGraves(HttpClient client) =>
        (await client.GetFromJsonAsync<List<GraveJson>>("/api/graves"))!;
}
