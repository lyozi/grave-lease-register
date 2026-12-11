# Grave Lease Register

Records who leases each grave and until when. Homework for a university course on software development with AI.

- `docs/spec.md`: rules, vocabulary and acceptance criteria. It wins over the code.
- `docs/specifikacio.md`: the Hungarian version submitted to Moodle. At most 4000 characters.

## Layout

| Path | What |
|---|---|
| `src/GraveLeases.Api/` | ASP.NET Core API (.NET 10), EF Core, SQLite |
| `src/GraveLeases.Api/Leasing/` | Every lease rule. No HTTP, no database |
| `tests/GraveLeases.Api.Tests/` | xUnit tests that call the API over HTTP |
| `web/` | React + TypeScript + Vite + Chakra UI |
| `web/src/theme/`, `web/src/components/primitives/` | Copied from the Cemetery Registry's frontend, so both apps look alike |

## Commands

| Command | What |
|---|---|
| `dotnet test` | All automated tests |
| `dotnet run --project src/GraveLeases.Api` | API on http://localhost:5080 |
| `npm run dev --prefix web` | Website on http://localhost:5173, forwards `/api` to the API |
| `npm run build --prefix web` | Type-checks, builds into the API's `wwwroot` |
| `scripts/deploy.ps1` | Tests, builds and deploys to Azure (docs/telepites.md) |
| `scripts/package.ps1` | Makes the Moodle ZIP and documents in `submission/` |

## Rules for changes

- A lease rule lives in `Leasing/` and nowhere else. The website never recalculates a status or an end date.
- Read today's date from the injected `TimeProvider`, in Europe/Bucharest. Never from `DateTime.Now` or `UtcNow`.
- Dates without a time are `DateOnly`, and `yyyy-MM-dd` in JSON.
- Status is never stored.
- Every endpoint needs a login unless it is the login itself. Every change needs the manager role.
- The API returns refusal codes, not sentences. A new code needs a text in all five languages.
- A schema change is a new migration. Never edit an existing one or delete a database to make it fit: stored leases must survive.
- Test through the HTTP API, with a fixed date and a temporary SQLite file. Name the criterion: `AC6_...`.
- The website looks like the Cemetery Registry. Use its theme tokens (`surface`, `accent`, `warm`, `danger`…) and primitives, not raw colours, so light and dark mode both work.
- Code and comments are in English. All names and graves are invented, because the repository is public.

## Agent skills

### Issue tracker

GitHub Issues on `lyozi/grave-lease-register`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context; the vocabulary is in `docs/spec.md`. See `docs/agents/domain.md`.
