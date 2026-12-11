# Grave Lease Register

Records who leases each grave in a cemetery and until when. University homework; the rules are in [docs/spec.md](docs/spec.md).

Online: https://grave-lease-register.azurewebsites.net (its passwords are not the demo ones below).

| Document | Language |
|---|---|
| [Specification for Moodle](docs/specifikacio.md) | Hungarian |
| [Testing: criteria, checks and results](docs/teszteles.md) | Hungarian |
| [Use of AI and decision cases](docs/mi-hasznalat.md) | Hungarian |
| [Deployment to Azure](docs/telepites.md) | Hungarian |
| [Full specification](docs/spec.md), [agent instructions](AGENTS.md) | English |

## Run

Needs the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) and [Node.js](https://nodejs.org) 22.

```
npm ci --prefix web
npm run build --prefix web
dotnet run --project src/GraveLeases.Api
```

Then open http://localhost:5080. The first command downloads the website's packages and the second builds the website, so later only the third is needed.

On the first start the app creates its database, `src/GraveLeases.Api/grave-leases.db`, with invented graves, leases and two users.

To work on the website, run `npm run dev --prefix web` beside the API and open http://localhost:5173. It shows each change at once.

## Sample users

| Name | Password | May |
|---|---|---|
| `manager` | `manager-demo` | look and change |
| `viewer` | `viewer-demo` | look |

The passwords are public and for demonstration only. The settings `Passwords__Manager` and `Passwords__Viewer` replace them, if set before the first start. Never put real data in a register that uses them.

## Test

```
dotnet test
```
