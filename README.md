# Grave Lease Register

Records who leases each grave in a cemetery and until when. University homework; the rules are in [docs/spec.md](docs/spec.md).

## Run

Needs the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0).

```
dotnet run --project src/GraveLeases.Api
```

The API starts on http://localhost:5080. On the first start it creates its database, `src/GraveLeases.Api/grave-leases.db`, with invented graves, leases and two users.

## Sample users

| Name | Password | May |
|---|---|---|
| `manager` | `manager-demo` | look and change |
| `viewer` | `viewer-demo` | look |

The passwords are public and for demonstration only. Never put real data in a register that uses them.

## Test

```
dotnet test
```
