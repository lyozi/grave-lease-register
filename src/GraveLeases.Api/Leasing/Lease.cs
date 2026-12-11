namespace GraveLeases.Api.Leasing;

/// <summary>One leaseholder's right to one grave. The start and end dates are both included.</summary>
public class Lease
{
    public int Id { get; set; }
    public int GraveId { get; set; }
    public required string Leaseholder { get; set; }
    public DateOnly Start { get; set; }
    public DateOnly End { get; set; }
}
