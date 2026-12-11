# Sírhelybérleti nyilvántartó (Grave Lease Register)

Nyilvántartja, ki és meddig bérli az egyes sírhelyeket. Házi feladat az MI-támogatott szoftverfejlesztés egyetemi tárgyhoz.

- `docs/spec.md`: szabályok, fogalmak és elfogadási feltételek. Eltérés esetén ez az irányadó, nem a kód.
- `docs/specifikacio.md`: a Moodle-ra beadott rövid változat. Legfeljebb 4000 karakter.

## Felépítés

| Útvonal | Tartalom |
|---|---|
| `src/GraveLeases.Api/` | ASP.NET Core API (.NET 10), EF Core, SQLite |
| `src/GraveLeases.Api/Leasing/` | Minden bérletszabály. Nincs benne HTTP és adatbázis |
| `src/GraveLeases.Api/Endpoints/AccountEndpoints.cs` | Bejelentkezés, vendégbelépés, regisztráció |
| `tests/GraveLeases.Api.Tests/` | xUnit-tesztek, amelyek HTTP-n hívják az API-t |
| `web/` | React + TypeScript + Vite + Chakra UI |
| `web/src/theme/`, `web/src/components/primitives/` | A Temetőkataszter frontendjéből átvéve, hogy a két alkalmazás egyformán nézzen ki |

## Parancsok

| Parancs | Mit csinál |
|---|---|
| `dotnet test` | Az összes automatikus teszt |
| `dotnet run --project src/GraveLeases.Api` | API a http://localhost:5080 címen |
| `npm run dev --prefix web` | Weboldal a http://localhost:5173 címen, az `/api` kéréseket az API-nak továbbítja |
| `npm run build --prefix web` | Típusellenőrzés, majd fordítás az API `wwwroot` mappájába |
| `scripts/deploy.ps1` | Tesztel, fordít és Azure-ra telepít (docs/telepites.md) |
| `scripts/package.ps1` | Elkészíti a Moodle-ZIP-et és a dokumentumokat a `submission/` mappában |

## Szabályok a változtatásokhoz

- Bérletszabály csak a `Leasing/` mappában lehet. A weboldal soha nem számol újra állapotot vagy lejáratot.
- A mai dátumot a beinjektált `TimeProvider` adja, Europe/Bucharest szerint. Soha nem `DateTime.Now` vagy `UtcNow`.
- Az időrész nélküli dátum `DateOnly`, JSON-ban `yyyy-MM-dd`.
- Az állapotot soha nem tároljuk.
- Minden végponthoz bejelentkezés kell, kivéve a bejelentkezést, a vendégbelépést és a regisztrációt. Minden módosításhoz kezelői szerepkör kell.
- Egy felhasználó csak a saját temetőjének sírhelyeit látja: minden sírhely-lekérdezés a bejelentkezett felhasználó temetőjére szűr.
- Az API elutasító kódot küld, nem mondatot. Új kódhoz mind az öt nyelven kell szöveg.
- Sémaváltozás új migrációval jár. Meglévő migrációt soha ne módosíts, és adatbázist se törölj, hogy illeszkedjen: a tárolt bérleteknek meg kell maradniuk.
- HTTP API-n keresztül tesztelj, rögzített dátummal és ideiglenes SQLite-fájllal. Nevezd meg a feltételt: `AC6_...`.
- A weboldal úgy néz ki, mint a Temetőkataszter. A témájának tokenjeit (`surface`, `accent`, `warm`, `danger`…) és elemeit használd, ne nyers színeket, hogy a világos és a sötét mód is működjön.
- A kód és a megjegyzések angolul, a dokumentáció magyarul készül. Minden név és sírhely kitalált, mert a repository nyilvános.

## Ügynök-skillek

### Jegykezelő

GitHub Issues a `lyozi/grave-lease-register` repositoryban. Lásd: `docs/agents/issue-tracker.md`.

### Osztályozó címkék

Az öt alapértelmezett címke. Lásd: `docs/agents/triage-labels.md`.

### Szakterületi dokumentáció

Egyetlen kontextus; a fogalmak a `docs/spec.md`-ben vannak. Lásd: `docs/agents/domain.md`.
