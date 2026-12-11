# Telepítés Azure-ra

Élő változat: https://grave-lease-register.azurewebsites.net

A jelszavak itt nem a nyilvános bemutató jelszavak. A repository-ban nem szerepelnek, csak az Azure beállításaiban. Az értékelőnek nincs rájuk szüksége: a vendégbelépés és a regisztráció jelszó nélkül, illetve saját jelszóval működik.

## Felépítés és költség

| Erőforrás | Beállítás | Költség |
|---|---|---|
| Erőforráscsoport `grave-lease-rg` | Sweden Central | – |
| App Service-csomag `grave-lease-plan` | Linux, **F1 (Free)** | 0 € |
| Webalkalmazás `grave-lease-register` | .NET 10, csak HTTPS, TLS 1.2+ | 0 € |

Az F1 csomag naponta 60 CPU-percet ad, és kihasználatlanság után leáll. Egy csendes időszak utáni első kérés ezért lassú (fél perc körüli). Bemutatás előtt érdemes néhány perccel korábban megnyitni.

Az adatbázis a `/home/grave-leases.db` fájl, amely a telepítések és újraindítások között is megmarad. Az Azure ezt a mappát hálózati meghajtón tárolja, ahol az SQLite írás előtti naplója (WAL) nem működik megbízhatóan. Az alkalmazás ezért induláskor a hagyományos naplózási módra vált (`PRAGMA journal_mode = DELETE`, `Program.cs`).

## Ellenőrizve, 2026.12.11.

- Bejelentkezés nélkül a `/api/graves` → 401. A bemutató jelszó online → 401.
- A megtekintő rögzítése → 403.
- 10 egyidejű, ugyanarra a sírhelyre küldött kérésből pontosan 1 sikerült (201), 9 elutasítva (409).
- Újraindítás után a bérlet és a bejelentkezés is megmaradt. A szerveren csak a `grave-leases.db` fájl van, WAL-fájl nincs.
- A bejelentkezési süti `secure; samesite=strict; httponly`.

## Ellenőrizve a vendégbelépés után, 2026.12.11.

- A temetőket bevezető migráció az élő adatbázison lefutott, az alkalmazás elindult.
- A „Kipróbálom kezelőként” gomb belép, 12 sírhely látszik mind a négy állapottal; bérlet rögzíthető (201).
- Egy második, megtekintő vendég az első vendég sírhelyét nem látja (404), a saját sírhelyére nem rögzíthet (403).
- A „manager” névvel regisztrálni nem lehet (`nameTaken`).

## Újratelepítés

Bejelentkezett Azure CLI-vel (`az login`), PowerShellben:

```
powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1
```

A szkript felépíti a weboldalt, lefuttatja a teszteket, és csak siker esetén tölti fel a csomagot.

## Az egyszeri létrehozás parancsai

```
az group create -n grave-lease-rg -l swedencentral
az appservice plan create -g grave-lease-rg -n grave-lease-plan --is-linux --sku F1
az webapp create -g grave-lease-rg -p grave-lease-plan -n grave-lease-register --runtime "DOTNETCORE:10.0"
az webapp update -g grave-lease-rg -n grave-lease-register --https-only true --client-affinity-enabled false
az webapp config set -g grave-lease-rg -n grave-lease-register --ftps-state Disabled --min-tls-version 1.2 --startup-file "dotnet GraveLeases.Api.dll"
az webapp config appsettings set -g grave-lease-rg -n grave-lease-register --settings Passwords__Manager=<jelszó> Passwords__Viewer=<jelszó> "ConnectionStrings__Register=Data Source=/home/grave-leases.db" ASPNETCORE_FORWARDEDHEADERS_ENABLED=true SCM_DO_BUILD_DURING_DEPLOYMENT=false
```

A jelszavak csak az adatbázis első létrehozásakor érvényesülnek. A `ASPNETCORE_FORWARDEDHEADERS_ENABLED` miatt az alkalmazás tudja, hogy HTTPS-en érik el, és ezért biztonságos (`secure`) sütit küld.

Az egész törlése: `az group delete -n grave-lease-rg`.
