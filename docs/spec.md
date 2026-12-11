# Sírhelybérleti nyilvántartó: teljes specifikáció

Ez a részletes specifikáció. Ha a kód eltér tőle, a specifikáció az irányadó. A Moodle-ra beadott rövid változat: `docs/specifikacio.md`.

## A probléma

A temető dolgozói tudják, ki hol nyugszik, azt viszont nem, hogy ki és meddig bérli az egyes sírhelyeket. A lejárt bérlet észrevétlen marad, ugyanarra a sírhelyre és napokra két bérletet is fel lehet venni, a lejárat pedig azon múlik, hogy valaki jól számolja-e az éveket, a február 29-én kezdődő bérletnél is.

## A megoldás

Kis webalkalmazás, amely felsorolja egy temető sírhelyeit és mindegyik bérlet állapotát. A kezelő bérletet rögzít és hosszabbít; minden lejáratot az alkalmazás számít ki, és mindent elutasít, ami sérti a szabályokat. A megtekintő nézhet, de nem változtathat. Az alkalmazás magyarul, angolul, románul, németül és szlovákul használható.

Aki csak ki szeretné próbálni, regisztráció nélkül, vendégként léphet be, kezelőként vagy megtekintőként. Regisztrálni is lehet. A vendég és az új fiók is saját példatemetőt kap, ugyanazokkal a kitalált sírhelyekkel és bérletekkel. Más fiók ebből semmit sem lát, és semmit sem változtathat rajta.

### Fogalmak

- **Sírhely:** tábla, sor és hely azonosítja, ahogy a Temetőkatasztert is.
- **Bérlet:** egy bérlő joga egy sírhelyhez a kezdő naptól a lejárat napjáig, mindkét napot beleértve.
- **Bérlő:** a bérleten szereplő személy. Nem felhasználója az alkalmazásnak.
- **Legutóbbi bérlet:** a sírhely legkésőbb lejáró bérlete. Ez határozza meg a sírhely állapotát.
- **A sírhely állapota:** szabad (nincs bérlete), aktív, hamarosan lejár vagy lejárt.
- **Temető:** sírhelyek csoportja, amelyet csak a hozzá tartozó felhasználók látnak. A két mintafelhasználó közös temetőt lát; minden vendég és minden regisztrált fiók sajátot kap.
- **Vendég:** jelszó nélküli, ideiglenes felhasználó. Egy napig marad bejelentkezve, utána a temetőjével együtt törlődik.

### Szabályok

1. A bérlet a kezdete után 25 évvel, ugyanazon a naptári napon jár le. A február 29-én kezdődő bérlet február 28-án jár le, ha a lejárat éve nem szökőév.
2. A lejárat napja az utolsó érvényes nap.
3. Ha *d* nap van hátra a mai naptól a legutóbbi bérlet lejáratáig: *d* > 90 aktív, 0 és 90 között hamarosan lejár, 0 alatt lejárt.
4. Egy sírhely két bérletének nem lehet közös napja.
5. A kézzel rögzített bérlet ma vagy korábban kezdődhet, később soha.
6. Csak a legutóbbi bérlet hosszabbítható meg, és csak akkor, ha hamarosan lejár vagy már lejárt.
7. Az időben meghosszabbított bérlet a régi lejárata utáni napon kezdődik. A késve meghosszabbított a hosszabbítás napján. A bérlő ugyanaz marad.
8. A bérlő neve kötelező; a csak szóközökből álló név nem számít.
9. A felhasználónév 3–32 karakter: ékezet nélküli betű, számjegy, „.”, „-” vagy „_”. Nem kezdődhet „guest-” előtaggal, és kis- és nagybetűtől függetlenül sem egyezhet meglévő névvel. A jelszó legalább 8 karakter.
10. Egy felhasználó csak a saját temetőjének sírhelyeit látja és változtatja. Más temető sírhelye számára nem létezik.

A „ma” a romániai (Europe/Bucharest) dátum. A 25 év az alkalmazás saját szabálya, nem jogszabályi állítás.

### Elfogadási feltételek

| # | Típus | Helyzet | Elvárt eredmény |
|---|---|---|---|
| 1 | Normál | A kezelő egy szabad sírhelyre 2026.12.01-jei kezdettel bérletet rögzít | A lejárat 2051.12.01., az állapot aktív, és újraindítás után is megmarad |
| 2 | Határeset | A bérlet kezdete 2024.02.29. | A lejárat 2049.02.28. |
| 3 | Határeset | A legutóbbi bérlet 91 nap múlva, 90 nap múlva, ma jár le, vagy tegnap járt le | Aktív, hamarosan lejár, hamarosan lejár, lejárt |
| 4 | Normál | 2026.12.11-én a kezelő meghosszabbítja a 2027.01.10-én lejáró bérletet | Az új bérlet 2027.01.11-től 2052.01.11-ig tart |
| 5 | Határeset | 2026.12.11-én a kezelő meghosszabbítja a 2026.12.01-jén lejárt bérletet | Az új bérlet 2026.12.11-én kezdődik |
| 6 | Hibás | A kezelő aktív bérletet hosszabbít, vagy egy meglévővel átfedő bérletet rögzít | Indoklással elutasítva; semmi sem változik |
| 7 | Hibás | A bérlő neve üres, vagy a kezdet jövőbeli | Hibaüzenet jelenik meg; semmi sem mentődik |
| 8 | Jogosulatlan | A megtekintő rögzíteni vagy hosszabbítani próbál, vagy valaki bejelentkezés nélkül nyitja meg a nyilvántartást | Elutasítva; adat nem jelenik meg és nem változik |
| 9 | Normál | Valaki vendégként belép vagy regisztrál, majd egy másik fiók az ő sírhelyét kéri le vagy módosítaná | Saját, 12 sírhelyes példatemetőt kap a választott szerepkörrel; a másik fiók kérése „nincs ilyen sírhely” választ kap, és semmi sem változik |

## Felhasználói történetek

### Bejelentkezés

1. Kezelőként be szeretnék jelentkezni, hogy a bérletekkel dolgozhassak.
2. Megtekintőként be szeretnék jelentkezni, hogy bérleteket nézhessek meg.
3. Felhasználóként azt szeretném, hogy a hibás név vagy jelszó üzenettel legyen elutasítva, hogy tudjam: újra kell próbálnom.
4. Felhasználóként ki szeretnék jelentkezni, hogy ezen a gépen más ne használhassa a fiókomat.
5. Bérlőként azt szeretném, hogy a nyilvántartás rejtve maradjon a be nem jelentkezettek elől, hogy a nevem ne legyen nyilvános.

### Bérletek megtekintése

6. Megtekintőként látni szeretném az összes sírhelyet a táblájával, sorával és helyével, hogy megtaláljam, amelyiket keresem.
7. Megtekintőként látni szeretném minden sírhely állapotát, hogy tudjam, érvényes-e a bérlete.
8. Megtekintőként látni szeretném a bérlőt és a lejáratot, hogy válaszolni tudjak egy sírhellyel kapcsolatos kérdésre.
9. Megtekintőként látni szeretném egy sírhely összes korábbi és mostani bérletét, hogy ismerjem az előzményeit.
10. Kezelőként csak a kiválasztott állapotú sírhelyeket szeretném látni, hogy megtaláljam a figyelmet igénylő bérleteket.
11. Kezelőként azt szeretném, hogy a szabad sírhelyek szabadként jelenjenek meg, hogy tudjam, melyiket lehet bérbe adni.
12. Kezelőként azt szeretném, hogy a bérlet az utolsó napján még érvényes legyen, hogy senki ne veszítsen el egy napot.

### Bérlet rögzítése

13. Kezelőként szabad sírhelyre szeretnék bérletet rögzíteni, hogy a nyilvántartás naprakész legyen.
14. Kezelőként azt szeretném, hogy a lejáratot a rendszer számítsa ki, hogy ne számolhassam el.
15. Kezelőként azt szeretném, hogy a február 29-i kezdet is helyesen legyen kezelve, hogy a lejárat létező dátum legyen.
16. Kezelőként múltbeli kezdetű bérletet is szeretnék rögzíteni, hogy a papíralapú nyilvántartást is felvihessem.
17. Kezelőként azt szeretném, hogy a jövőbeli kezdet el legyen utasítva, hogy egy elírás ne kerüljön mentésre.
18. Kezelőként azt szeretném, hogy a lehetetlen dátum el legyen utasítva, hogy a nyilvántartásban csak valódi dátumok legyenek.
19. Kezelőként azt szeretném, hogy az üres bérlőnév el legyen utasítva, hogy minden bérlet megnevezzen valakit.
20. Kezelőként azt szeretném, hogy az átfedő bérlet el legyen utasítva, hogy egy sírhelyet soha ne béreljen egyszerre két ember.
21. Kezelőként lejárt sírhelyre új bérlőnek szeretnék bérletet rögzíteni, hogy a sírhely újra használható legyen.
22. Kezelőként azt szeretném, hogy elutasításkor a beírt adatok megmaradjanak, hogy csak a hibát kelljen kijavítanom.

### Bérlet meghosszabbítása

23. Kezelőként meg szeretném hosszabbítani a hamarosan lejáró bérletet, hogy a bérlő megtarthassa a sírhelyet.
24. Bérlőként azt szeretném, hogy az időben meghosszabbított bérlet a mostani lejárta után kezdődjön, hogy ne veszítsek napokat.
25. Kezelőként a lejárt bérletet a mai naptól szeretném meghosszabbítani, hogy a nyilvántartás ne állítson fedezetet a kimaradt időre.
26. Kezelőként azt szeretném, hogy az aktív bérlet hosszabbítása el legyen utasítva, hogy véletlenül ne halmozódjanak a bérletek.
27. Kezelőként azt szeretném, hogy a Meghosszabbítás gomb második megnyomása ne hozzon létre újabb bérletet, hogy egy bérlet egyszer hosszabbodjon meg.

### Mindenki

28. Megtekintőként nem szeretnék rögzítés- és hosszabbításgombot látni, hogy ne kínáljon fel az alkalmazás olyat, amit nem tehetek meg.
29. Kezelőként azt szeretném, hogy a szerver gombok nélkül is elutasítsa a megtekintő módosításait, hogy a szabályt ne lehessen megkerülni.
30. Felhasználóként öt nyelv közül szeretnék választani, hogy a saját nyelvemen olvashassam az alkalmazást.
31. Felhasználóként azt szeretném, hogy az alkalmazás megjegyezze a nyelvet, hogy csak egyszer kelljen választanom.
32. Felhasználóként a hibaüzeneteket a saját nyelvemen szeretném látni, hogy értsem, mit kell javítanom.
33. Kezelőként azt szeretném, hogy a bérletek újraindítás után is megmaradjanak, hogy egy adat se vesszen el.
34. Értékelőként minden állapothoz kitalált mintaadatot szeretnék, hogy azonnal kipróbálhassak minden szabályt.
35. Értékelőként egyetlen paranccsal szeretném futtatni a teszteket, hogy magam is ellenőrizhessem az eredményt.
36. Felhasználóként azt szeretném, hogy az alkalmazás úgy nézzen ki és úgy működjön, mint a Temetőkataszter, hogy a kettő egy rendszernek hasson.
37. Megtekintőként bérlő vagy sírhely szerint szeretnék keresni, ékezetek nélkül is, hogy gyorsan megtaláljak egy sírhelyet.
38. Felhasználóként világos és sötét módot szeretnék, amelyet az alkalmazás megjegyez, hogy kényelmesen olvashassak.

### Vendégek és regisztráció

39. Értékelőként regisztráció nélkül, egy gombnyomással szeretnék belépni, hogy azonnal kipróbálhassam az alkalmazást.
40. Értékelőként vendégként kezelőként és megtekintőként is be szeretnék lépni, hogy mindkét szerepkört kipróbálhassam.
41. Vendégként saját példaadatokat szeretnék, hogy amit kipróbálok, ne zavarjon más értékelőt, és engem se zavarjon más.
42. Látogatóként regisztrálni szeretnék, hogy később ugyanazzal a névvel és jelszóval visszatérhessek a saját adataimhoz.
43. Látogatóként a regisztrációs mezők alatt látni szeretném a név- és jelszószabályt, és szabálysértéskor érthető hibaüzenetet szeretnék, hogy tudjam, mit javítsak.
44. Üzemeltetőként azt szeretném, hogy a régi vendégek adatai törlődjenek, és egy cím ne hozhasson létre korlátlanul fiókot, hogy az ingyenes tárhely ne teljen meg.

## Megvalósítási döntések

- **Külön projekt.** A Temetőkataszterrel nem oszt meg adatot, kapcsolatot vagy backendkódot; a sírhelyek azonosítása megegyezik.
- **A Temetőkataszter megjelenése.** A weboldal átveszi a Temetőkataszter Chakra UI-témáját (színek, betűk, világos és sötét mód) és elemeit: a sötét fejlécet a logóval, a zászlós nyelvválasztót és a telefonos menüt, a láblécet, a bejelentkezési kártyát, a szűrőgombokat, a találati sorokat, a felugró üzeneteket és a párbeszédablakokat. A rögzítés és a hosszabbítás párbeszédablakban nyílik. A keresés és a színmód csak megjelenítés: a weboldal továbbra sem számol állapotot vagy dátumot.
- **Felépítés.** ASP.NET Core (.NET 10) API SQLite-fájllal, React + TypeScript frontenddel. A kész változatban az API szolgálja ki a frontendet is, így egy cím és egy folyamat van.
- **A bérletszabályok modulja.** Egyetlen modul felel a fenti 1–8. szabályért. Megkapja a mai dátumot és egy sírhely bérleteit, és állapotot, új bérletet vagy megnevezett elutasítást ad vissza. Semmit sem tud a HTTP-ről vagy az adatbázisról.
- **Óra.** Az aktuális időt az alkalmazás kívülről kapja, nem közvetlenül olvassa, így a teszt beállíthatja a dátumot.
- **Adatok.** Temetők; sírhelyek (temetőn belül tábla, sor és hely szerint egyediek); bérletek (sírhely, bérlő, kezdet, lejárat); felhasználók (név, jelszó-hash, szerepkör, temető, vendégnél a belépés napja). A dátumoknak nincs időrésze. Az állapotot olvasáskor számítjuk, sosem tároljuk, mert éjfélkor változik.
- **API.** Bejelentkezés, vendégbelépés, regisztráció, kijelentkezés, ki vagyok, sírhelyek listája, egy sírhely a bérleteivel, bérlet rögzítése, a legutóbbi bérlet meghosszabbítása.
- **Elutasítások.** A be nem jelentkezett felhasználó 401-et kap, a jogosulatlan 403-at, a hibás bemenet 400-at, a sértett bérletszabály és a foglalt felhasználónév 409-et, a túl sok új fiók 429-et. Minden 400, a nyilvántartás 404-e és minden 409 állandó kódot visz, amelyet a frontend fordít le; az API nem küld megjelenítendő mondatot.
- **Egyidejű módosítások.** A szabályok ellenőrzése és a mentés egy írási tranzakcióban történik, így két egyidejű hosszabbítás közül az egyik sikerül, a másik elutasítást kap. A regisztráció ugyanígy véd a kétszer kiosztott név ellen.
- **Bejelentkezés.** Süti, amelyet szkript nem olvashat, és más oldal nem küldhet el. A süti a nevet, a szerepkört és a temetőt hordozza. Első induláskor két mintafelhasználó jön létre közös temetővel. A jelszavukat bemutató célúként dokumentáljuk.
- **Vendégek.** A vendég neve „guest-” és nyolc véletlen karakter; jelszava nincs, ezért jelszóval nem léphet be. A sütije egy nap múlva lejár. Minden új vendég törli a tegnapelőtti és régebbi vendégeket a temetőjükkel és bérleteikkel együtt. A fejléc „Vendég” felirattal mutatja.
- **Regisztráció.** Az új fiók kezelő, saját példatemetővel, és azonnal be is jelentkezik. Jelszó-visszaállítás nincs.
- **Korlát.** Egy IP-cím óránként legfeljebb 20 vendéget vagy regisztrációt hozhat létre.
- **Nyelvek.** Az alapértelmezés a magyar. Egy hiányzó fordítás miatt a frontend fordítása elbukik.
- **Sémaváltozások.** Az adatbázist kezdettől migrációk verziózzák. A temetőket bevezető migráció a meglévő sírhelyeket és felhasználókat az első temetőbe teszi, így a már rögzített bérletek megmaradnak.

## Tesztelési döntések

- **Egyetlen varrat: a HTTP API.** A tesztek valódi kéréseket küldenek a valódi alkalmazásnak, valódi ideiglenes SQLite-fájllal és rögzített dátummal, és csak a válaszokat vizsgálják. Mind a kilenc feltétel ott megfigyelhető, és a tesztek nem függenek a belső kód elrendezésétől. Egyetlen kivétel: a vendégek törlését semmilyen fiók nem látja, ezért azt egy teszt közvetlenül az adatbázisban számolja meg.
- **A jó teszt** megnevezi az igazolt feltételt, az adatait lehetőleg az alkalmazás saját felületén keresztül hozza létre, és elbukna, ha a szabály sérülne.
- **Újraindítás (1. feltétel):** a teszt egy második példányt indít ugyanazon az adatbázisfájlon.
- **Kézzel ellenőrizzük**, leírt lépésekkel és elvárt eredménnyel: az öt nyelvet, a rejtett gombokat, a képernyőn megjelenő hibaüzeneteket, a vendégbelépést és a regisztrációs űrlapot.
- **Hibás és javított változat.** Legalább egy teszt bukó és sikeres futását megőrizzük. Ha valódi hiba nem kerül elő, szándékosan hibássá tett változatot használunk, és ezt egyértelműen jelöljük.
- **Két módszer összehasonlítása.** A hosszabbítási szabályt (4–6. feltétel) kétszer építjük meg ugyanabból a kiinduló commitból: egyszer egy egyszerű utasításból, egyszer a `tdd` skill-lel. Utána mindkettőt ugyanazokkal a tesztekkel futtatjuk, és rögzítjük az eredményt.
- **Előzmény.** A Temetőkataszter API-integrációs tesztjei ugyanezt a megközelítést követik. Kódot nem másolunk belőlük.

## Nem része

Fizetés, e-mail, térkép, jelszó-visszaállítás, fiókok törlése és felhasználók kezelése, egy temető megosztása több fiók között, sírhelyek kezelése, bérletek szerkesztése és törlése, a bérlő megváltoztatása hosszabbításkor, importálás a Temetőkataszterből.

## További megjegyzések

- Az oktató még nem adta ki a változtatási igényt. Az 1. változatot a munka előtt verziócímkével lezárjuk, és a commitok a valódi dátumukat viselik.
- A repository nyilvános, ezért minden név és sírhely kitalált.
- A Moodle-csomag a teljes forrás ZIP-ben, binárisok és `node_modules` nélkül; a szoftver- és az MI-használati dokumentáció benne van, és külön fájlként is.
