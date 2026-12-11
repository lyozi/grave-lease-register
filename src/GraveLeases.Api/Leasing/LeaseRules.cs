namespace GraveLeases.Api.Leasing;

/// <summary>The rules in docs/spec.md. Nothing here knows about HTTP or the database.</summary>
public static class LeaseRules
{
    private const int LengthInYears = 25;
    private const int ExpiringSoonDays = 90;

    /// <summary>The reason a lease may not be recorded. Null if it may.</summary>
    public static string? FindRecordingRefusal(List<Lease> leases, string leaseholder, DateOnly start, DateOnly today)
    {
        if (string.IsNullOrWhiteSpace(leaseholder))
            return Refusals.LeaseholderRequired;
        if (start > today)
            return Refusals.StartInFuture;
        if (leases.Any(lease => start <= lease.End && GetEnd(start) >= lease.Start))
            return Refusals.LeaseOverlaps;
        return null;
    }

    public static Lease CreateLease(string leaseholder, DateOnly start) => new()
    {
        Leaseholder = leaseholder.Trim(),
        Start = start,
        End = GetEnd(start),
    };

    /// <summary>The reason the latest lease may not be renewed. Null if it may.</summary>
    public static string? FindRenewalRefusal(List<Lease> leases, DateOnly today) =>
        GetStatus(leases, today) switch
        {
            GraveStatus.ExpiringSoon or GraveStatus.Expired => null,
            GraveStatus.Free => Refusals.NoLeaseToRenew,
            _ => Refusals.LeaseStillActive,
        };

    /// <summary>The lease that follows the latest one, for the same leaseholder.</summary>
    public static Lease CreateRenewal(List<Lease> leases, DateOnly today)
    {
        var latest = FindLatest(leases)!;
        var dayAfter = latest.End.AddDays(1);
        return CreateLease(latest.Leaseholder, dayAfter > today ? dayAfter : today);
    }

    /// <summary>The lease that decides the grave's status. Null if the grave has none.</summary>
    public static Lease? FindLatest(List<Lease> leases) => leases.MaxBy(lease => lease.End);

    public static string GetStatus(List<Lease> leases, DateOnly today)
    {
        var latest = FindLatest(leases);
        if (latest is null)
            return GraveStatus.Free;

        var daysLeft = latest.End.DayNumber - today.DayNumber;
        if (daysLeft < 0)
            return GraveStatus.Expired;
        if (daysLeft <= ExpiringSoonDays)
            return GraveStatus.ExpiringSoon;
        return GraveStatus.Active;
    }

    // AddYears turns 29 February into 28 February when the end year is not a leap year.
    private static DateOnly GetEnd(DateOnly start) => start.AddYears(LengthInYears);
}
