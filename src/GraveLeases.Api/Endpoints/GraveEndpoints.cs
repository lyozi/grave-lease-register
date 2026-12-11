using GraveLeases.Api.Data;
using GraveLeases.Api.Leasing;
using Microsoft.EntityFrameworkCore;

namespace GraveLeases.Api.Endpoints;

public record LeaseResponse(int Id, string Leaseholder, DateOnly Start, DateOnly End);

public record GraveResponse(int Id, int Section, int Row, int Place, string Status, LeaseResponse? LatestLease);

public record GraveDetailsResponse(int Id, int Section, int Row, int Place, string Status, List<LeaseResponse> Leases);

public record LeaseRequest(string? Leaseholder, string? Start);

public record RefusalResponse(string Code);

public static class GraveEndpoints
{
    public static void MapGraves(this RouteGroupBuilder api)
    {
        api.MapGet("/graves", ListGraves);
        api.MapGet("/graves/{id}", GetGrave);
        api.MapPost("/graves/{id}/leases", RecordLease).RequireAuthorization(policy => policy.RequireRole(Roles.Manager));
        api.MapPost("/graves/{id}/renewal", RenewLease).RequireAuthorization(policy => policy.RequireRole(Roles.Manager));
    }

    private static async Task<IResult> ListGraves(RegisterDb db, TimeProvider clock)
    {
        var graves = await db.Graves.Include(grave => grave.Leases)
            .OrderBy(grave => grave.Section).ThenBy(grave => grave.Row).ThenBy(grave => grave.Place)
            .ToListAsync();

        return Results.Ok(graves.Select(grave =>
        {
            var latest = LeaseRules.FindLatest(grave.Leases);
            return new GraveResponse(grave.Id, grave.Section, grave.Row, grave.Place,
                LeaseRules.GetStatus(grave.Leases, clock.GetRomanianDate()), latest is null ? null : ToResponse(latest));
        }));
    }

    private static async Task<IResult> GetGrave(int id, RegisterDb db, TimeProvider clock)
    {
        var grave = await FindGrave(db, id);
        if (grave is null)
            return Results.NotFound(new RefusalResponse(Refusals.GraveNotFound));

        return Results.Ok(new GraveDetailsResponse(grave.Id, grave.Section, grave.Row, grave.Place,
            LeaseRules.GetStatus(grave.Leases, clock.GetRomanianDate()),
            grave.Leases.OrderByDescending(lease => lease.End).Select(ToResponse).ToList()));
    }

    private static async Task<IResult> RecordLease(int id, LeaseRequest request, RegisterDb db, TimeProvider clock)
    {
        // Takes SQLite's only write lock before reading (BEGIN IMMEDIATE). A simultaneous request waits here,
        // then sees the lease this one saved. Returning before Commit saves nothing and frees the lock.
        await using var transaction = await db.Database.BeginTransactionAsync();

        var grave = await FindGrave(db, id);
        if (grave is null)
            return Results.NotFound(new RefusalResponse(Refusals.GraveNotFound));

        // The start arrives as text, so that a missing or impossible date gets our own code.
        if (!DateOnly.TryParseExact(request.Start, "yyyy-MM-dd", out var start))
            return Results.BadRequest(new RefusalResponse(Refusals.StartInvalid));

        var leaseholder = request.Leaseholder ?? "";
        var refusal = LeaseRules.FindRefusal(grave.Leases, leaseholder, start, clock.GetRomanianDate());
        if (refusal == Refusals.LeaseOverlaps)
            return Results.Conflict(new RefusalResponse(refusal));
        if (refusal is not null)
            return Results.BadRequest(new RefusalResponse(refusal));

        var lease = LeaseRules.CreateLease(leaseholder, start);
        grave.Leases.Add(lease);
        await db.SaveChangesAsync();
        await transaction.CommitAsync();

        return Results.Created($"/api/graves/{id}", ToResponse(lease));
    }

    private static async Task<IResult> RenewLease(int id, RegisterDb db, TimeProvider clock)
    {
        // Takes the write lock before reading, as in RecordLease, so a second simultaneous renewal sees the first.
        await using var transaction = await db.Database.BeginTransactionAsync();

        var grave = await FindGrave(db, id);
        if (grave is null)
            return Results.NotFound(new RefusalResponse(Refusals.GraveNotFound));

        // Read once, so that midnight cannot fall between the check and the renewal.
        var today = clock.GetRomanianDate();
        var refusal = LeaseRules.FindRenewalRefusal(grave.Leases, today);
        if (refusal is not null)
            return Results.Conflict(new RefusalResponse(refusal));

        var lease = LeaseRules.CreateRenewal(LeaseRules.FindLatest(grave.Leases)!, today);
        grave.Leases.Add(lease);
        await db.SaveChangesAsync();
        await transaction.CommitAsync();

        return Results.Created($"/api/graves/{id}", ToResponse(lease));
    }

    private static Task<Grave?> FindGrave(RegisterDb db, int id) =>
        db.Graves.Include(grave => grave.Leases).SingleOrDefaultAsync(grave => grave.Id == id);

    private static LeaseResponse ToResponse(Lease lease) =>
        new(lease.Id, lease.Leaseholder, lease.Start, lease.End);
}
