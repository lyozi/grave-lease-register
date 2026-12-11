# Tesztelés

Az automatikus tesztek futtatása a projekt gyökeréből:

```
dotnet test
```

Elvárt eredmény: `Passed!`, 0 hibás teszt. A tesztek a valódi alkalmazást indítják el egy ideiglenes SQLite-fájllal, HTTP-kéréseket küldenek neki, és rögzített dátummal dolgoznak: a „ma” 2026.12.11., hacsak a teszt mást nem állít be. Így bármikor ugyanazt az eredményt adják.

## Elfogadási feltételek és ellenőrzésük

A tesztek a `tests/GraveLeases.Api.Tests` mappában vannak. A nevük elején álló `ACn` mutatja, melyik feltételt igazolják.

| # | Feltétel | Automatikus teszt | Kézi ellenőrzés |
|---|---|---|---|
| 1 | Rögzítés, lejárat, újraindítás után is megmarad | `AC1_Recorded_lease_is_active_for_25_years_and_survives_a_restart` | K2 |
| 2 | Február 29-i kezdet | `AC2_Lease_from_29_February_ends_on_28_February` | – |
| 3 | 91/90/0 nap, tegnap lejárt | `AC3_Days_left_decide_the_status`, `AC3_Status_changes_at_midnight_in_Romania` | K1 |
| 4 | Időben hosszabbítás | `AC4_Renewal_in_time_starts_the_day_after_the_latest_lease_ends`, `AC4_Renewal_on_the_last_day_is_still_in_time` | K3 |
| 5 | Késői hosszabbítás | `AC5_Late_renewal_starts_on_the_day_of_renewal`, `AC5_Late_renewal_starts_on_the_day_in_Romania` | K3 |
| 6 | Aktív bérlet, átfedés | Az összes `AC6_` teszt, köztük a 10 egyidejű kérés | K4 |
| 7 | Üres név, jövőbeli dátum | `AC7_Invalid_input_is_refused_and_saves_nothing` | K4 |
| 8 | Megtekintő, bejelentkezés nélkül | Az összes `AC8_` teszt | K5 |
| 9 | Vendég és regisztráció saját példatemetővel; más fiók sírhelye nem látható | Az összes `AC9_` teszt | K9, K10 |

## A kötelező esetek

| Eset | Példa |
|---|---|
| Normál | 1. feltétel: rögzítés 2026.12.01-jével → lejárat 2051.12.01., aktív |
| 1. határeset | 3. feltétel: 91 nap múlva lejáró bérlet aktív, a 90 nap múlva lejáró már „hamarosan lejár” |
| 2. határeset | 4. feltétel: a lejárat napján hosszabbított bérlet még időben van, az új a következő napon kezdődik |
| Hibás bemenet | 7. feltétel: üres név, jövőbeli vagy lehetetlen dátum (2026-02-30) → 400, nem ment |
| Jogosulatlan művelet | 8. feltétel: a megtekintő rögzítése és hosszabbítása → 403, nem változik semmi. 9. feltétel: más fiók sírhelyének lekérése, rögzítése és hosszabbítása → 404, nem változik semmi |
| Regresszió | A teljes `dotnet test` minden változtatás után lefut. Ide tartozik a `Restarting_keeps_the_same_graves_and_users` és a `Database_from_before_leases_keeps_its_graves_and_gets_no_sample_leases`: egy korábbi változattal létrehozott adatbázis adatai a temetőket bevezető migráció után is megmaradnak |

A regisztráció hibás bemeneteit (rövid vagy ékezetes név, foglalt név kis- és nagybetűtől függetlenül, rövid jelszó) az `A_registration_that_breaks_a_rule_is_refused` teszt nézi; a vendégek egynapos belépését és törlését az `A_guest_login_runs_out_after_a_day_and_its_graves_are_removed_later`, a címenkénti korlátot a `Too_many_new_accounts_from_one_address_are_refused_for_a_while`.

## Hibás és javított változat

Ez egy **szándékosan hibássá tett** változat, nem fejlesztés közben elkövetett hiba. A fájlok: `docs/evidence/`.

- **A hiba** (`broken-last-day.patch`): a hosszabbítás a lejárat napján is „későinek” számít. A régi bérlet utolsó napja ma van, az új mégis ma kezdődik. A két bérletnek így közös napja lenne, ami sérti az átfedési szabályt és a 4. feltételt.
- **Elvárt működés:** a lejárat napján a bérlet még érvényes, ezért az új a következő napon kezdődik (2026.12.11-i lejárat → 2026.12.12-i kezdet).
- **Hibás futás** (`broken-last-day-fails.txt`): a teszt elbukik: `Expected ("2026-12-12", "2051-12-12")`, `Actual ("2026-12-11", "2051-12-11")`.
- **Javított futás** (`fixed-last-day-passes.txt`): ugyanaz a teszt átmegy.

Fejlesztés közben valódi hiányosságot is találtunk: a felülvizsgálat kimutatta, hogy ha az állapotot romániai idő helyett UTC szerint számolnánk, egyetlen teszt sem bukna el. Az új `AC3_Status_changes_at_midnight_in_Romania` teszt ezt már elkapja; a hibás változaton 4 esetből 2 elbukik. Részletek: `docs/mi-hasznalat.md`, 3. eset.

## Kézi ellenőrzések

Indítás: `README.md`. Belépés a „Kipróbálom kezelőként” gombbal, ha a lépés mást nem mond.

| # | Lépések | Elvárt eredmény |
|---|---|---|
| K1 | Nyissa meg a listát, és kattintson a kereső alatti „Hamarosan lejár” gombra. | Csak ilyen állapotú sírhelyek látszanak, a gombon a számuk áll; az állapot szövegként is ki van írva, nem csak színnel. |
| K2 | Nyisson meg egy szabad sírhelyet, és az „Új bérlet” gombbal rögzítsen bérletet 2026.12.01-jével. Állítsa le, majd indítsa újra az alkalmazást, és frissítse az oldalt. | Zöld felugró üzenet: 2026. december 1. – 2051. december 1.; a bérlet „Új” jelzéssel a bérletek élén áll, és újraindítás után is megvan. |
| K3 | Nyisson meg egy „Hamarosan lejár”, majd egy „Lejárt” állapotú sírhelyet, kattintson a Meghosszabbítás gombra, és erősítse meg. | Az első új bérlete a régi lejárata utáni napon, a másodiké ma kezdődik; a gomb ezután eltűnik. |
| K4 | Az „Új bérlet” ablakban: (a) üres név, (b) holnapi dátum, (c) egy meglévővel átfedő dátum. | Mindhárom esetben piros, érthető hibaüzenet; a beírt adat megmarad; nem jön létre bérlet. |
| K5 | Lépjen be a „Kipróbálom megtekintőként” gombbal, és nyisson meg egy lejárt sírhelyet. Ezután jelentkezzen ki. | Nincs „Új bérlet” és Meghosszabbítás gomb. Kijelentkezés után csak a bejelentkezés látszik. |
| K6 | Váltsa végig az öt nyelvet, és ismételje meg a K4 (a) lépést mindegyiken. Töltse újra az oldalt. | Minden szöveg és hibaüzenet a választott nyelven jelenik meg; újratöltés után a nyelv megmarad. |
| K7 | Szűkítse az ablakot telefon méretűre (kb. 375 px), nézze meg a listát, és nyissa meg a menüt (☰). | A sírhelyek egymás alatti sorokban, az állapot a szöveg alatt; vízszintes görgetés nem kell. A menüben van a kijelentkezés, a sötét mód és a nyelv. |
| K8 | Írja a keresőbe: „proba”. Ezután váltson sötét módra a hold ikonnal, és töltse újra az oldalt. | Csak Próba Péter és Probă Elena sírhelye látszik: ékezet nélkül is megtalálja őket. Sötét módban minden olvasható, és újratöltés után is sötét marad. |
| K9 | Lépjen be a „Kipróbálom kezelőként” gombbal, és rögzítsen bérletet egy szabad sírhelyre. Egy másik böngészőben (vagy privát ablakban) lépjen be ugyanígy. | Mindkét helyen 12 sírhely látszik, a fejlécben „Vendég · kezelő”. A második vendégnél a sírhely még szabad: az első vendég bérlete nem látszik. |
| K10 | A bejelentkezésnél kattintson a „Regisztráció” gombra. Próbálja: (a) „manager” név, (b) 7 karakteres jelszó, (c) két eltérő jelszó, végül (d) helyes adatok. Jelentkezzen ki, majd be az új névvel. | (a)–(c): a hiba a hibás mező alatt, a beírt adat megmarad. (d): belép kezelőként, 12 sírhellyel; újbóli bejelentkezés után ugyanazok az adatok látszanak. |
