using System.Net;
using System.Net.Http.Json;
using GraveLeases.Api.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace GraveLeases.Api.Tests;

public class LeaseTests : ApiTest
{
    private record LeaseJson(int Id, string Leaseholder, string Start, string End);

    private record GraveJson(int Id, string Status, LeaseJson? LatestLease);

    private record GraveDetailsJson(int Id, int Section, int Row, int Place, string Status, List<LeaseJson> Leases);

    private record RefusalJson(string Code);

    [Fact]
    public async Task AC1_Recorded_lease_is_active_for_25_years_and_survives_a_restart()
    {
        var firstApp = StartApp();
        var firstClient = firstApp.CreateClient();
        await LogIn(firstClient, "manager");
        var graveId = await FindFreeGrave(firstClient);

        var response = await RecordLease(firstClient, graveId, "2026-12-01");
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var lease = await response.Content.ReadFromJsonAsync<LeaseJson>();
        firstApp.Dispose();

        var secondClient = StartApp().CreateClient();
        await LogIn(secondClient, "manager");
        var grave = await GetGrave(secondClient, graveId);
        Assert.Equal("active", grave.Status);
        Assert.Equal(lease, Assert.Single(grave.Leases));
        Assert.Equal(new LeaseJson(lease!.Id, "Minta Anna", "2026-12-01", "2051-12-01"), lease);
    }

    [Fact]
    public async Task AC2_Lease_from_29_February_ends_on_28_February()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");

        var response = await RecordLease(client, await FindFreeGrave(client), "2024-02-29");

        var lease = await response.Content.ReadFromJsonAsync<LeaseJson>();
        Assert.Equal("2049-02-28", lease!.End);
    }

    // The grave already has a lease from 1 December 1990 to 1 December 2015.
    [Theory]
    [InlineData("1965-12-01")] // ends on the first day of the other lease
    [InlineData("1990-12-01")] // the same days
    [InlineData("2015-12-01")] // starts on the last day of the other lease
    public async Task AC6_Lease_sharing_a_day_with_another_is_refused(string start)
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);
        await RecordLease(client, graveId, "1990-12-01");

        var response = await RecordLease(client, graveId, start);

        await AssertRefused(response, HttpStatusCode.Conflict, "leaseOverlaps");
        Assert.Single((await GetGrave(client, graveId)).Leases);
    }

    [Fact]
    public async Task AC6_Simultaneous_overlapping_requests_save_one_lease()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);

        // Task.Run starts each request on its own thread, so they really run at the same time.
        var requests = Enumerable.Range(0, 10).Select(_ => Task.Run(() => RecordLease(client, graveId, "2026-12-01")));
        var responses = await Task.WhenAll(requests);

        Assert.Single(responses, response => response.StatusCode == HttpStatusCode.Created);
        foreach (var refused in responses.Where(response => response.StatusCode != HttpStatusCode.Created))
            await AssertRefused(refused, HttpStatusCode.Conflict, "leaseOverlaps");
        Assert.Single((await GetGrave(client, graveId)).Leases);
    }

    [Fact]
    public async Task Leases_that_share_no_day_are_listed_latest_first()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);
        await RecordLease(client, graveId, "1990-12-01");

        await RecordLease(client, graveId, "2015-12-02"); // starts the day after the first one ends
        await RecordLease(client, graveId, "1965-11-30"); // ends the day before the first one starts

        var grave = await GetGrave(client, graveId);
        Assert.Equal(["2015-12-02", "1990-12-01", "1965-11-30"], grave.Leases.Select(lease => lease.Start));
        Assert.Equal("active", grave.Status);
        var listed = (await ListGraves(client)).Single(listed => listed.Id == graveId);
        Assert.Equal("2040-12-02", listed.LatestLease!.End);
    }

    // Today is 11 December 2026 and a lease lasts 25 years, so the start decides how long is left.
    [Theory]
    [InlineData("2002-03-12", "active")] // ends in 91 days
    [InlineData("2002-03-11", "expiringSoon")] // ends in 90 days
    [InlineData("2001-12-11", "expiringSoon")] // ends today
    [InlineData("2001-12-10", "expired")] // ended yesterday
    public async Task AC3_Days_left_decide_the_status(string start, string status)
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);

        await RecordLease(client, graveId, start);

        Assert.Equal(status, (await GetGrave(client, graveId)).Status);
        Assert.Equal(status, (await ListGraves(client)).Single(grave => grave.Id == graveId).Status);
    }

    [Theory]
    [InlineData("", "2026-12-01", "leaseholderRequired")]
    [InlineData("   ", "2026-12-01", "leaseholderRequired")]
    [InlineData(null, "2026-12-01", "leaseholderRequired")]
    [InlineData("Minta Anna", "2026-12-12", "startInFuture")] // tomorrow
    [InlineData("Minta Anna", "9999-12-31", "startInFuture")] // 25 years later is past the last date .NET knows
    [InlineData("Minta Anna", "2026-02-30", "startInvalid")] // no such day
    [InlineData("Minta Anna", "01/12/2026", "startInvalid")]
    [InlineData("Minta Anna", "", "startInvalid")]
    [InlineData("Minta Anna", null, "startInvalid")]
    public async Task AC7_Invalid_input_is_refused_and_saves_nothing(string? leaseholder, string? start, string code)
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);

        var response = await RecordLease(client, graveId, start, leaseholder);

        await AssertRefused(response, HttpStatusCode.BadRequest, code);
        Assert.Empty((await GetGrave(client, graveId)).Leases);
    }

    [Fact]
    public async Task AC7_Lease_may_start_once_the_day_has_begun_in_Romania()
    {
        Clock.Today = new DateOnly(2026, 12, 10);
        Clock.Time = new TimeOnly(22, 30); // already 00:30 on 11 December in Romania
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);

        await AssertRefused(
            await RecordLease(client, graveId, "2026-12-12"), HttpStatusCode.BadRequest, "startInFuture");
        Assert.Equal(HttpStatusCode.Created, (await RecordLease(client, graveId, "2026-12-11")).StatusCode);
    }

    // A lease lasts 25 years, so each start decides on which day the lease to renew ends.
    [Theory]
    [InlineData("2002-03-11", "2027-03-12", "2052-03-12")] // ends in 90 days
    [InlineData("2002-01-10", "2027-01-11", "2052-01-11")] // AC4: ends on 10 January 2027
    [InlineData("2001-12-11", "2026-12-12", "2051-12-12")] // ends today
    [InlineData("2001-12-10", "2026-12-11", "2051-12-11")] // ended yesterday
    [InlineData("2001-12-01", "2026-12-11", "2051-12-11")] // AC5: ended on 1 December 2026
    public async Task AC4_AC5_Renewal_starts_after_the_old_lease_or_today_if_late(
        string start, string newStart, string newEnd)
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);
        await RecordLease(client, graveId, start, "Teszt Elek");
        var old = Assert.Single((await GetGrave(client, graveId)).Leases);

        var response = await RenewLease(client, graveId);

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var lease = await response.Content.ReadFromJsonAsync<LeaseJson>();
        Assert.Equal(new LeaseJson(lease!.Id, "Teszt Elek", newStart, newEnd), lease);
        var grave = await GetGrave(client, graveId);
        Assert.Equal([lease, old], grave.Leases);
        Assert.Equal("active", grave.Status);
    }

    [Fact]
    public async Task AC2_Renewal_from_29_February_ends_on_28_February()
    {
        Clock.Today = new DateOnly(2028, 2, 1);
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);
        await RecordLease(client, graveId, "2003-02-28");

        var lease = await (await RenewLease(client, graveId)).Content.ReadFromJsonAsync<LeaseJson>();

        Assert.Equal(("2028-02-29", "2053-02-28"), (lease!.Start, lease.End));
    }

    [Fact]
    public async Task AC5_Late_renewal_starts_on_the_day_it_is_in_Romania()
    {
        Clock.Today = new DateOnly(2026, 12, 10);
        Clock.Time = new TimeOnly(22, 30); // already 00:30 on 11 December in Romania
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);
        await RecordLease(client, graveId, "2001-12-01");

        var lease = await (await RenewLease(client, graveId)).Content.ReadFromJsonAsync<LeaseJson>();

        Assert.Equal("2026-12-11", lease!.Start);
    }

    [Fact]
    public async Task Renewal_continues_the_latest_lease_not_the_last_recorded_one()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);
        await RecordLease(client, graveId, "2002-01-10", "Teszt Elek");
        await RecordLease(client, graveId, "1970-01-10", "Minta Anna");

        var lease = await (await RenewLease(client, graveId)).Content.ReadFromJsonAsync<LeaseJson>();

        Assert.Equal(("Teszt Elek", "2027-01-11"), (lease!.Leaseholder, lease.Start));
    }

    [Fact]
    public async Task AC6_Active_lease_cannot_be_renewed_even_if_an_older_one_has_expired()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);
        await RecordLease(client, graveId, "1970-01-10");
        await RecordLease(client, graveId, "2002-03-12"); // ends in 91 days
        var before = await GetGrave(client, graveId);

        var response = await RenewLease(client, graveId);

        await AssertRefused(response, HttpStatusCode.Conflict, "leaseStillActive");
        Assert.Equal(before.Leases, (await GetGrave(client, graveId)).Leases);
    }

    [Fact]
    public async Task AC6_Grave_without_a_lease_cannot_be_renewed()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);

        await AssertRefused(await RenewLease(client, graveId), HttpStatusCode.Conflict, "noLeaseToRenew");
        Assert.Empty((await GetGrave(client, graveId)).Leases);
    }

    [Theory]
    [InlineData("2002-01-10")] // expiring soon
    [InlineData("2001-12-01")] // expired
    public async Task AC6_Simultaneous_renewals_save_one_lease(string start)
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var graveId = await FindFreeGrave(client);
        await RecordLease(client, graveId, start);

        // Task.Run starts each request on its own thread, so they really run at the same time.
        var requests = Enumerable.Range(0, 10).Select(_ => Task.Run(() => RenewLease(client, graveId)));
        var responses = await Task.WhenAll(requests);

        Assert.Single(responses, response => response.StatusCode == HttpStatusCode.Created);
        foreach (var refused in responses.Where(response => response.StatusCode != HttpStatusCode.Created))
            await AssertRefused(refused, HttpStatusCode.Conflict, "leaseStillActive");
        Assert.Equal(2, (await GetGrave(client, graveId)).Leases.Count);
    }

    [Theory]
    [InlineData("2026-12-11")]
    [InlineData("2044-02-29")]
    public async Task Sample_leases_cover_every_status_on_the_day_of_the_first_start(string firstStart)
    {
        Clock.Today = DateOnly.Parse(firstStart);
        var client = StartApp().CreateClient();
        await LogIn(client, "viewer");

        var graves = await ListGraves(client);

        var statuses = graves.Select(grave => grave.Status).Distinct().Order();
        Assert.Equal(["active", "expired", "expiringSoon", "free"], statuses);
    }

    [Fact]
    public async Task Database_from_before_leases_keeps_its_graves_and_gets_no_sample_leases()
    {
        CreateDatabaseWithoutLeases();

        var client = StartApp().CreateClient();
        await LogIn(client, "manager");
        var grave = await GetGrave(client, Assert.Single(await ListGraves(client)).Id);
        Assert.Equal((7, 8, 9, "free"), (grave.Section, grave.Row, grave.Place, grave.Status));
        Assert.Equal(HttpStatusCode.Created, (await RecordLease(client, grave.Id, "2026-12-01")).StatusCode);
    }

    /// <summary>Makes the database of ticket #2: its one migration, a user and a grave.</summary>
    private void CreateDatabaseWithoutLeases()
    {
        using var db = new RegisterDb(new DbContextOptionsBuilder<RegisterDb>().UseSqlite(Connection).Options);
        db.Database.Migrate("CreateUsersAndGraves");

        var user = new User { Name = "manager", Role = Roles.Manager };
        user.PasswordHash = new PasswordHasher<User>().HashPassword(user, "manager-demo");
        db.Users.Add(user);
        db.Graves.Add(new Grave { Section = 7, Row = 8, Place = 9 });
        db.SaveChanges();
    }

    [Fact]
    public async Task Unknown_grave_is_refused()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "manager");

        await AssertRefused(await client.GetAsync("/api/graves/9999"), HttpStatusCode.NotFound, "graveNotFound");
        await AssertRefused(await RecordLease(client, 9999, "2026-12-01"), HttpStatusCode.NotFound, "graveNotFound");
        await AssertRefused(await RenewLease(client, 9999), HttpStatusCode.NotFound, "graveNotFound");
    }

    [Fact]
    public async Task AC8_Viewer_cannot_record_but_can_look()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "viewer");
        var graveId = await FindFreeGrave(client);

        var response = await RecordLease(client, graveId, "2026-12-01");

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
        Assert.Empty((await GetGrave(client, graveId)).Leases);
    }

    [Fact]
    public async Task AC8_Viewer_cannot_renew()
    {
        var client = StartApp().CreateClient();
        await LogIn(client, "viewer");
        var graveId = (await ListGraves(client)).First(grave => grave.Status == "expired").Id;
        var before = await GetGrave(client, graveId);

        var response = await RenewLease(client, graveId);

        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
        Assert.Equal(before.Leases, (await GetGrave(client, graveId)).Leases);
    }

    [Fact]
    public async Task AC8_Without_a_login_nothing_is_shown_recorded_or_renewed()
    {
        var client = StartApp().CreateClient();

        Assert.Equal(HttpStatusCode.Unauthorized, (await client.GetAsync("/api/graves/1")).StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, (await RecordLease(client, 1, "2026-12-01")).StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, (await RenewLease(client, 1)).StatusCode);
    }

    private static async Task AssertRefused(HttpResponseMessage response, HttpStatusCode status, string code)
    {
        Assert.Equal(status, response.StatusCode);
        Assert.Equal(new RefusalJson(code), await response.Content.ReadFromJsonAsync<RefusalJson>());
    }

    private static Task<HttpResponseMessage> RecordLease(
        HttpClient client, int graveId, string? start, string? leaseholder = "Minta Anna") =>
        client.PostAsJsonAsync($"/api/graves/{graveId}/leases", new { leaseholder, start });

    private static Task<HttpResponseMessage> RenewLease(HttpClient client, int graveId) =>
        client.PostAsync($"/api/graves/{graveId}/renewal", null);

    private static async Task<GraveDetailsJson> GetGrave(HttpClient client, int graveId) =>
        (await client.GetFromJsonAsync<GraveDetailsJson>($"/api/graves/{graveId}"))!;

    private static async Task<List<GraveJson>> ListGraves(HttpClient client) =>
        (await client.GetFromJsonAsync<List<GraveJson>>("/api/graves"))!;

    private static async Task<int> FindFreeGrave(HttpClient client) =>
        (await ListGraves(client)).First(grave => grave.Status == "free").Id;
}
