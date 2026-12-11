# Sírhelybérleti nyilvántartó (Grave Lease Register)

## Cél
A temetői nyilvántartásokból gyakran hiányzik, hogy ki és meddig bérel egy sírhelyet. Az alkalmazás nyilvántartja a bérleteket, kiszámítja a lejáratukat, és nem enged szabálytalan rögzítést vagy hosszabbítást.

Felépítés: React + TypeScript frontend, ASP.NET Core backend, SQLite adatbázis. Nyelvek: magyar, angol, román, német, szlovák. A megjelenés a Temetőkataszteré (sötét mód, kereső).

## Szerepkörök
- **Kezelő:** megtekint, bérletet rögzít és hosszabbít.
- **Megtekintő:** csak megtekint.
- **Vendég:** regisztráció nélkül, egy gombbal lép be kezelőként vagy megtekintőként; egy napig érvényes.
- Regisztrálni is lehet; az új fiók kezelő.
- A vendég és az új fiók saját, kitalált példatemetőt kap, amelyet más nem lát.
- Bejelentkezés nélkül semmilyen adat nem látható.

## Forgatókönyvek
1. A kezelő egy szabad sírhelyre bérletet rögzít; a lejáratot a rendszer számítja ki.
2. A kezelő kiszűri a hamarosan lejáró bérleteket, és meghosszabbít egyet.
3. A megtekintő megnézi egy sírhely állapotát és korábbi bérleteit.
4. Az értékelő vendégként belép, és a saját példaadatain kipróbálja a szabályokat.

## Szabályok
- A bérlet 25 évre szól, az utolsó napja még érvényes.
- **Aktív:** több mint 90 nap van hátra. **Hamarosan lejár:** 0–90 nap van hátra. **Lejárt:** az utolsó nap elmúlt.
- Egy sírhely két bérletének nem lehet közös napja.
- Csak hamarosan lejáró vagy lejárt bérlet hosszabbítható.

## Elfogadási feltételek
1. **Normál:** a kezelő egy szabad sírhelyre 2026.12.01-jei kezdettel bérletet rögzít. → A lejárat 2051.12.01., az állapot aktív, és az adat újraindítás után is megmarad.
2. **Határeset:** a bérlet kezdete 2024.02.29. → A lejárat 2049.02.28.
3. **Határeset:** a bérlet 91 nap múlva, 90 nap múlva, illetve ma jár le, vagy tegnap járt le. → Az állapot rendre: aktív, hamarosan lejár, hamarosan lejár, lejárt.
4. **Normál:** 2026.12.11-én a kezelő meghosszabbítja a 2027.01.10-én lejáró bérletet. → Az új bérlet kezdete 2027.01.11.
5. **Határeset:** 2026.12.11-én a kezelő meghosszabbítja a 2026.12.01-jén lejárt bérletet. → Az új bérlet kezdete 2026.12.11.
6. **Hibás:** a kezelő aktív bérletet hosszabbít, vagy egy meglévővel átfedő bérletet rögzít. → A rendszer indoklással elutasítja, az adatok nem változnak.
7. **Hibás:** a bérlő neve üres, vagy a kezdet jövőbeli. → Hibaüzenet jelenik meg, mentés nem történik.
8. **Jogosulatlan:** a megtekintő rögzíteni vagy hosszabbítani próbál, illetve valaki bejelentkezés nélkül nyitja meg a nyilvántartást. → A rendszer elutasítja; adat nem jelenik meg és nem változik.
9. **Normál:** valaki vendégként belép vagy regisztrál. → Saját, 12 sírhelyes példatemetőt kap; egy másik fiók ennek sírhelyét nem látja és nem módosíthatja.

## Bizonytalanságok és feloldásuk
- **Mennyi időre szól a bérlet?** Romániában temetőnként eltér (például 7, 25 vagy 49 év). Az alkalmazás egységesen 25 évvel számol; ez saját szabály, nem jogszabályi állítás.
- **Mi történik szökőnapi kezdetnél?** Ha a lejárat évében nincs február 29., a bérlet február 28-án jár le.
- **Elvesznek-e napok korai hosszabbításkor?** Nem, az új bérlet a régi lejárata utáni napon kezdődik. Késve a hosszabbítás napján, visszamenőleg nem.
- **Melyik nap a „ma”?** A romániai (Europe/Bucharest) dátum.

## Nem része
Fizetés, e-mail, térkép, jelszó-visszaállítás, bérlet szerkesztése és törlése.

## Változások
1.0: első változat. A később kiadott változtatási igény ide kerül.
