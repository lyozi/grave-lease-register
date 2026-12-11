namespace GraveLeases.Api.Leasing;

/// <summary>The codes for what the API refuses. The website turns each one into a sentence: add new ones to web/src/api.ts too.</summary>
public static class Refusals
{
    public const string RequestInvalid = "requestInvalid";
    public const string GraveNotFound = "graveNotFound";
    public const string LeaseholderRequired = "leaseholderRequired";
    public const string StartInvalid = "startInvalid";
    public const string StartInFuture = "startInFuture";
    public const string LeaseOverlaps = "leaseOverlaps";
    public const string NoLeaseToRenew = "noLeaseToRenew";
    public const string LeaseStillActive = "leaseStillActive";
    public const string NameInvalid = "nameInvalid";
    public const string PasswordTooShort = "passwordTooShort";
    public const string NameTaken = "nameTaken";
}
