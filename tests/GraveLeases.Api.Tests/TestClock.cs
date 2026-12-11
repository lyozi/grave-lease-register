namespace GraveLeases.Api.Tests;

/// <summary>A clock that shows noon UTC on the date the test sets.</summary>
public class TestClock(DateOnly today) : TimeProvider
{
    public DateOnly Today { get; set; } = today;

    public override DateTimeOffset GetUtcNow() => new(Today, new TimeOnly(12, 0), TimeSpan.Zero);
}
