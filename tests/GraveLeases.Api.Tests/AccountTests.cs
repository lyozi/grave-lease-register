using System.Net;
using System.Net.Http.Json;
using GraveLeases.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace GraveLeases.Api.Tests;

/// <summary>Guests and registered accounts. Each gets its own copy of the sample graves.</summary>
public class AccountTests : ApiTest
{
    private record UserJson(string Name, string Role);

    private record LeaseJson(string Leaseholder);

    private record GraveJson(int Id, string Status, LeaseJson? LatestLease);

    private record RefusalJson(string Code);

    [Fact]
    public async Task AC9_A_guest_is_a_manager_of_its_own_sample_graves()
    {
        var client = StartApp().CreateClient();

        var guest = await client.PostAsJsonAsync("/api/guest", new { role = "manager" });
        Assert.Equal(HttpStatusCode.OK, guest.StatusCode);
        var user = (await guest.Content.ReadFromJsonAsync<UserJson>())!;
        Assert.StartsWith("guest-", user.Name);
        Assert.Equal("manager", user.Role);
        Assert.Equal(user, await client.GetFromJsonAsync<UserJson>("/api/me"));

        var graves = await ListGraves(client);
        Assert.Equal(12, graves.Count);
        Assert.Equal(["active", "expired", "expiringSoon", "free"], graves.Select(grave => grave.Status).Distinct().Order());
    }

    [Fact]
    public async Task AC9_A_guest_can_record_and_renew_on_its_own_graves()
    {
        var client = StartApp().CreateClient();
        await StartAsGuest(client, "manager");
        var graves = await ListGraves(client);

        var free = graves.First(grave => grave.Status == "free");
        var recorded = await client.PostAsJsonAsync($"/api/graves/{free.Id}/leases",
            new { leaseholder = "Vendég Vera", start = "2026-12-01" });
        Assert.Equal(HttpStatusCode.Created, recorded.StatusCode);

        var expiring = graves.First(grave => grave.Status == "expiringSoon");
        var renewed = await client.PostAsync($"/api/graves/{expiring.Id}/renewal", null);
        Assert.Equal(HttpStatusCode.Created, renewed.StatusCode);
    }

    [Fact]
    public async Task AC9_A_guest_viewer_can_look_but_not_change()
    {
        var client = StartApp().CreateClient();

        var user = await StartAsGuest(client, "viewer");
        Assert.Equal("viewer", user.Role);

        var free = (await ListGraves(client)).First(grave => grave.Status == "free");
        var recorded = await client.PostAsJsonAsync($"/api/graves/{free.Id}/leases",
            new { leaseholder = "Vendég Vera", start = "2026-12-01" });
        Assert.Equal(HttpStatusCode.Forbidden, recorded.StatusCode);
    }

    [Fact]
    public async Task AC9_Accounts_never_see_or_change_each_others_graves()
    {
        var app = StartApp();
        var guest = app.CreateClient();
        await StartAsGuest(guest, "manager");
        var manager = app.CreateClient();
        await LogIn(manager, "manager");

        var guestGraves = await ListGraves(guest);
        var managerGraves = await ListGraves(manager);
        Assert.Empty(guestGraves.Select(grave => grave.Id).Intersect(managerGraves.Select(grave => grave.Id)));

        var free = guestGraves.First(grave => grave.Status == "free");
        Assert.Equal(HttpStatusCode.NotFound, (await manager.GetAsync($"/api/graves/{free.Id}")).StatusCode);
        var recorded = await manager.PostAsJsonAsync($"/api/graves/{free.Id}/leases",
            new { leaseholder = "Teszt Elek", start = "2026-12-01" });
        Assert.Equal(HttpStatusCode.NotFound, recorded.StatusCode);
        Assert.Equal(HttpStatusCode.NotFound, (await manager.PostAsync($"/api/graves/{free.Id}/renewal", null)).StatusCode);

        // The guest's grave is still free.
        Assert.Null((await ListGraves(guest)).Single(grave => grave.Id == free.Id).LatestLease);
    }

    [Theory]
    [InlineData("admin")]
    [InlineData(null)]
    public async Task An_unknown_guest_role_is_refused(string? role)
    {
        var client = StartApp().CreateClient();

        var guest = await client.PostAsJsonAsync("/api/guest", new { role });

        Assert.Equal(HttpStatusCode.BadRequest, guest.StatusCode);
        Assert.Equal(new RefusalJson("requestInvalid"), await guest.Content.ReadFromJsonAsync<RefusalJson>());
    }

    [Fact]
    public async Task A_guest_cannot_log_in_with_a_password()
    {
        var client = StartApp().CreateClient();
        var user = await StartAsGuest(client, "manager");

        var other = StartApp().CreateClient();
        var login = await other.PostAsJsonAsync("/api/login", new { name = user.Name, password = "" });

        Assert.Equal(HttpStatusCode.Unauthorized, login.StatusCode);
    }

    [Fact]
    public async Task A_guest_login_runs_out_after_a_day_and_its_graves_are_removed_later()
    {
        var app = StartApp();
        var oldGuest = app.CreateClient();
        await StartAsGuest(oldGuest, "manager");

        Clock.Today = Clock.Today.AddDays(2);
        Assert.Equal(HttpStatusCode.Unauthorized, (await oldGuest.GetAsync("/api/me")).StatusCode);

        // The next guest clears out guests from before yesterday.
        await StartAsGuest(app.CreateClient(), "manager");

        await using var db = OpenDatabase();
        Assert.Equal(1, await db.Users.CountAsync(user => user.Name.StartsWith("guest-")));
        Assert.Equal(12 + 12, await db.Graves.CountAsync());
    }

    [Fact]
    public async Task AC9_Someone_registers_and_gets_their_own_sample_graves()
    {
        var client = StartApp().CreateClient();

        var registered = await client.PostAsJsonAsync("/api/register", new { name = "Kovacs.Anna", password = "titkos-jelszo" });
        Assert.Equal(HttpStatusCode.OK, registered.StatusCode);
        Assert.Equal(new UserJson("Kovacs.Anna", "manager"), await registered.Content.ReadFromJsonAsync<UserJson>());
        Assert.Equal(12, (await ListGraves(client)).Count);

        // The account stays: logging out and in again shows the same graves.
        var before = await ListGraves(client);
        await client.PostAsync("/api/logout", null);
        var login = await client.PostAsJsonAsync("/api/login", new { name = "Kovacs.Anna", password = "titkos-jelszo" });
        Assert.Equal(HttpStatusCode.OK, login.StatusCode);
        Assert.Equal(before, await ListGraves(client));
    }

    [Theory]
    [InlineData("manager", "titkos-jelszo", HttpStatusCode.Conflict, "nameTaken")]
    [InlineData("MANAGER", "titkos-jelszo", HttpStatusCode.Conflict, "nameTaken")]
    [InlineData("ab", "titkos-jelszo", HttpStatusCode.BadRequest, "nameInvalid")]
    [InlineData("Kovács Anna", "titkos-jelszo", HttpStatusCode.BadRequest, "nameInvalid")]
    [InlineData("guest-anna", "titkos-jelszo", HttpStatusCode.BadRequest, "nameInvalid")]
    [InlineData(null, "titkos-jelszo", HttpStatusCode.BadRequest, "nameInvalid")]
    [InlineData("kovacs.anna", "rovid12", HttpStatusCode.BadRequest, "passwordTooShort")]
    [InlineData("kovacs.anna", null, HttpStatusCode.BadRequest, "passwordTooShort")]
    public async Task A_registration_that_breaks_a_rule_is_refused(string? name, string? password,
        HttpStatusCode status, string code)
    {
        var client = StartApp().CreateClient();

        var registered = await client.PostAsJsonAsync("/api/register", new { name, password });

        Assert.Equal(status, registered.StatusCode);
        Assert.Equal(new RefusalJson(code), await registered.Content.ReadFromJsonAsync<RefusalJson>());
        Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync("/api/me")).StatusCode);
    }

    [Fact]
    public async Task Too_many_new_accounts_from_one_address_are_refused_for_a_while()
    {
        var client = StartApp().CreateClient();

        for (var i = 0; i < 20; i++)
            Assert.Equal(HttpStatusCode.OK, (await client.PostAsJsonAsync("/api/guest", new { role = "viewer" })).StatusCode);

        var tooMany = await client.PostAsJsonAsync("/api/register", new { name = "kovacs.anna", password = "titkos-jelszo" });
        Assert.Equal(HttpStatusCode.TooManyRequests, tooMany.StatusCode);
    }

    private static async Task<UserJson> StartAsGuest(HttpClient client, string role)
    {
        var response = await client.PostAsJsonAsync("/api/guest", new { role });
        return (await response.EnsureSuccessStatusCode().Content.ReadFromJsonAsync<UserJson>())!;
    }

    private static async Task<List<GraveJson>> ListGraves(HttpClient client) =>
        (await client.GetFromJsonAsync<List<GraveJson>>("/api/graves"))!;

    // Only to see what the cleanup removed, which no account can see through the API.
    private RegisterDb OpenDatabase() =>
        new(new DbContextOptionsBuilder<RegisterDb>().UseSqlite(Connection).Options);
}
