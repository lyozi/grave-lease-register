using GraveLeases.Api.Leasing;

namespace GraveLeases.Api.Data;

/// <summary>One grave, found by its section, row and place within its cemetery.</summary>
public class Grave
{
    public int Id { get; set; }
    public int CemeteryId { get; set; }
    public int Section { get; set; }
    public int Row { get; set; }
    public int Place { get; set; }
    public List<Lease> Leases { get; set; } = [];
}
