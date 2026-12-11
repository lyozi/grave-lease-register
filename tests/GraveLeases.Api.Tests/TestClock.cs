namespace GraveLeases.Api.Tests;

/// <summary>A clock that shows the date and time (UTC) the test sets, noon by default.</summary>
public class TestClock(DateOnly today) : TimeProvider
{
    public DateOnly Today { get; set; } = today;
    public TimeOnly Time { get; set; } = new(12, 0);

    public override DateTimeOffset GetUtcNow() => new(Today, Time, TimeSpan.Zero);
}
