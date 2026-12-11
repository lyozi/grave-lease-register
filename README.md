# Sírhelybérleti nyilvántartó (Grave Lease Register)

Nyilvántartja, ki és meddig bérli egy temető sírhelyeit. Egyetemi házi feladat; a szabályok a [docs/spec.md](docs/spec.md) fájlban vannak.

Online: https://grave-lease-register.azurewebsites.net

A kipróbáláshoz nem kell regisztrálni: a bejelentkezésnél a **„Kipróbálom kezelőként”** vagy a **„Kipróbálom megtekintőként”** gombbal saját, kitalált példaadatokat kap, amelyeket más nem lát. Regisztrálni is lehet.

| Dokumentum | Tartalom |
|---|---|
| [Specifikáció (Moodle)](docs/specifikacio.md) | A beadott rövid specifikáció |
| [Teljes specifikáció](docs/spec.md) | Szabályok, elfogadási feltételek, felhasználói történetek, döntések |
| [Tesztelés](docs/teszteles.md) | Feltételek, kézi ellenőrzések, eredmények |
| [Az MI használata](docs/mi-hasznalat.md) | Eszközök, munkamenet, döntési esetek |
| [Telepítés](docs/telepites.md) | Az Azure-környezet és az újratelepítés |
| [Ügynökutasítások](AGENTS.md) | Szabályok az MI-ügynököknek |

## Futtatás

Kell hozzá a [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) és a [Node.js](https://nodejs.org) 22.

```
npm ci --prefix web
npm run build --prefix web
dotnet run --project src/GraveLeases.Api
```

Utána nyissa meg a http://localhost:5080 címet. Az első parancs letölti a weboldal csomagjait, a második felépíti a weboldalt, így később csak a harmadik kell.

Első induláskor az alkalmazás létrehozza az adatbázisát (`src/GraveLeases.Api/grave-leases.db`) kitalált sírhelyekkel, bérletekkel és két felhasználóval.

A weboldal fejlesztéséhez az API mellett futtassa az `npm run dev --prefix web` parancsot, és nyissa meg a http://localhost:5173 címet. Ez minden változtatást azonnal megmutat.

## Belépés

- **Vendégként:** egy gombnyomással, kezelőként vagy megtekintőként. Saját példatemetőt kap, a belépés egy napig érvényes.
- **Regisztrációval:** a bejelentkezés alatti „Regisztráció” gombbal. Az új fiók kezelő, saját példatemetővel.
- **Mintafelhasználókkal**, helyi futtatásnál:

| Név | Jelszó | Mit tehet |
|---|---|---|
| `manager` | `manager-demo` | megtekint és módosít |
| `viewer` | `viewer-demo` | megtekint |

Ezek a jelszavak nyilvánosak, csak bemutatásra valók. Ha az első indulás előtt be vannak állítva, a `Passwords__Manager` és a `Passwords__Viewer` beállítás felülírja őket; online ez történt. Ilyen jelszavakkal működő nyilvántartásba soha ne kerüljön valódi adat.

## Tesztek

```
dotnet test
```
