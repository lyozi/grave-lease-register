namespace GraveLeases.Api;

public static class RomanianDate
{
    private static readonly TimeZoneInfo Bucharest = TimeZoneInfo.FindSystemTimeZoneById("Europe/Bucharest");

    /// <summary>Today's date in Romania, which can differ from the date on the server.</summary>
    public static DateOnly GetRomanianDate(this TimeProvider clock) =>
        DateOnly.FromDateTime(TimeZoneInfo.ConvertTime(clock.GetUtcNow(), Bucharest).DateTime);
}
