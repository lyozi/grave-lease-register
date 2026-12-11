namespace GraveLeases.Api.Data;

/// <summary>
/// A set of graves that only its own users see. The two sample users share the first one;
/// each guest and each registered account gets its own copy of the sample graves.
/// </summary>
public class Cemetery
{
    public int Id { get; set; }
    public List<Grave> Graves { get; set; } = [];
}
