using GraveLeases.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace GraveLeases.Api.Endpoints;

public record GraveResponse(int Id, int Section, int Row, int Place);

public static class GraveEndpoints
{
    public static void MapGraves(this RouteGroupBuilder api)
    {
        api.MapGet("/graves", (RegisterDb db) => db.Graves
            .OrderBy(grave => grave.Section).ThenBy(grave => grave.Row).ThenBy(grave => grave.Place)
            .Select(grave => new GraveResponse(grave.Id, grave.Section, grave.Row, grave.Place))
            .ToListAsync());
    }
}
