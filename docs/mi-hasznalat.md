# Az MI használata

## Eszköz, modell, munkamódszer

- **Eszköz:** Claude Code, a Claude asztali alkalmazásban.
- **Modell:** Claude Opus 5.5. A részfeladatokat az eszköz alügynökei (subagent) végezték, ugyanezzel a modellel.
- **Kiegészítők:** Matt Pocock nyilvános skilljei (`grilling`, `to-spec`, `implement-spec`, `tdd`, `code-review`), valamint a projekt saját utasításai és skilljei (lent).

A munka menete:

1. **Kikérdezés** (`grilling`): az MI a követelmény-PDF alapján körönként kérdezett, mindegyikhez javaslattal. A döntéseket én hoztam meg.
2. **Specifikáció** (`to-spec`): ebből készült a `docs/spec.md`, a Moodle-szöveg és a GitHub-jegyek (#1–#6, függőségekkel).
3. **Megvalósítás** (`implement-spec`, `tdd`): minden jegyet egy alügynök külön git worktree-ben, tesztvezérelten valósított meg. Az eredményt ellenőrzés és a tesztek lefuttatása után olvasztottam be.
4. **Felülvizsgálat** (`code-review`): két független alügynök vizsgálta a kódot, külön a kódolási szabályok és külön a specifikáció szerint.
5. **Telepítés**: az MI az Azure CLI-vel hozta létre és ellenőrizte az ingyenes környezetet (`docs/telepites.md`).
6. **Megjelenés** (`implement`, `code-review`): kérésemre a weboldal a Temetőkataszter megjelenését kapta. Az MI a másik projekt forrásából átvette a témát (színek, betűk, sötét mód) és az elemeket (fejléc, lábléc, bejelentkezés, szűrőgombok, felugró üzenetek, párbeszédablakok), és maga választotta ki, mit érdemes még átvenni: a keresőt és a sorok elrendezését. Az eredményt böngészőben, asztali és telefonos méretben ellenőrizte.
7. **Vendégbelépés és regisztráció** (`tdd`): kérésemre az értékelő regisztráció nélkül, egy gombbal is beléphet, és regisztrálni is lehet. Azt, hogy minden vendég és új fiók saját példatemetőt kapjon, az MI választotta: így az értékelők nem írják át egymás adatait, és idegen nem módosíthatja a közös nyilvántartást. Előbb 18 új tesztet írt, amelyek mind elbuktak, csak utána a kódot; a régi adatbázisokat egy új migráció viszi át. A végén böngészőben is kipróbálta a vendégbelépést és a regisztráció hibaüzeneteit.
8. **Magyar dokumentáció:** kérésemre az MI minden dokumentumot magyarra fordított, a teljes specifikációt (`docs/spec.md`) is.

Az MI-t így legalább három fejlesztési fázisban használtam: követelményelemzés, implementáció, tesztelés. A telepítés a negyedik.

## MI-támogató elemek a kódbázisban

| Elem | Mire való |
|---|---|
| `AGENTS.md` (a `CLAUDE.md` erre hivatkozik) | Felépítés, parancsok és kötelező szabályok minden ügynöknek. Például: a bérletszabály csak a `Leasing/` mappában lehet; a mai dátum mindig romániai idő szerint, a beinjektált órából; új hibakódhoz öt nyelvű szöveg kell; a migrációk nem írhatók át. |
| `.claude/skills/change-lease-rule` | Lépések egy bérletszabály módosításához, a változtatási igényhez: érintett feltételek, specifikáció, előbb bukó teszt, migráció, öt nyelv, regresszió. |
| `.claude/skills/verify-register` | A kilenc elfogadási feltétel ellenőrzése bizonyítékokkal, verziózárás vagy beadás előtt. |
| `.claude/agents/spec-reviewer.md` | Csak olvasó felülvizsgáló ügynök: a változást a specifikációhoz méri, előbb a határeseteket nézi. A kódfelülvizsgálat egyik fele ezzel futott. |
| `docs/agents/` | A GitHub-jegykezelés és a címkék leírása a skillek számára. |
| `.claude/launch.json` | Az API és a weboldal indítása az eszköz böngészős előnézetéhez. |

A szabályok működtek. Például a jegyek alügynökei maguktól a beinjektált órát és a `DateOnly` típust használták, a felülvizsgálat pedig egy `AGENTS.md`-szabály megsértését (a weboldal megismételte a hosszabbíthatóság szabályát) találta meg.

## Döntési esetek

### 1. eset – Követelményelemzés: milyen hosszú legyen egy bérlet?

- **Probléma:** a bérlet hossza minden lejárati, állapot- és hosszabbítási szabályt meghatároz. Nem tudtam, mennyi a szokásos időtartam Romániában.
- **Eszköz és kontextus:** Claude Code webes kereséssel; a kikérdezés addigi döntései, köztük hogy a meglévő temetői nyilvántartásom (romániai temető) kiegészítője lesz.
- **Utasítás:** „Nézz utána, mennyi Romániában a szokásos sírhelybérlet, és azt használjuk, amit a leggyakoribbnak találsz.”
- **Javaslat:** 25 év. Több városi szabályzat 7, 25 vagy 49 évet enged, de a 25 év fordult elő a legtöbbször (Alba Iulia, Roman, Târgoviște, Ploiești). Országos statisztikát nem talált. Azt javasolta, hogy a specifikáció ezt saját szabályként, ne jogszabályként mondja ki.
- **Döntés és indok:** elfogadtam, a megkötéssel együtt. A pontos szám nem befolyásolja a tesztelhető szabályok szerkezetét, a valóságnak viszont megfelel. A forrásokat összefoglalóból olvasta, ezért nem jogszabályi állítás.
- **Ellenőrzés:** a szabályt az `AC1_Recorded_lease_is_active_for_25_years_and_survives_a_restart` és az `AC2_Lease_from_29_February_ends_on_28_February` teszt rögzíti. A „Bizonytalanságok” rész a `docs/specifikacio.md`-ben dokumentálja.
- **A módszer korlátja:** négy város szabályzata nem reprezentatív, és a régebbi (2001-es) szabályzat azóta változhatott.

### 2. eset – Implementáció: a hosszabbítás két módszerrel

- **Probléma:** az MSc-követelmény két munkamódszer összehasonlítását kéri. Kérdés volt, melyik hosszabbítás-megvalósítás kerüljön a végleges kódba.
- **Eszköz és kontextus:** két Claude Code-alügynök, ugyanabból a commitból (`80cca1d`), külön worktree-ben, ugyanazzal az `AGENTS.md`-vel és `docs/spec.md`-vel.
- **Utasítás:** mindkettő ugyanazt kapta: „Implement lease renewal in the API as docs/spec.md describes, with tests: POST /api/graves/{id}/renewal…”, a hibakódok listájával. A „sima” változat: „Don't use any skill.” A TDD-változat: „Call the Skill tool with `mattpocock-skills:tdd` and follow it.”
- **Javaslat (két eredmény):**

| | Sima utasítás (`comparison/renewal-plain`, `842eb06`) | TDD (`e43f41f`) |
|---|---|---|
| Idő | 1 perc 52 mp | 4 perc 21 mp |
| Felhasznált token | kb. 81 000 | kb. 104 000 |
| Tesztek | 13 új, első futásra mind átment | 11 új; 7 piros lépés a kód előtt, 4 teszt rögtön átment |
| A másik változat tesztjei a saját kódján | mind átment | mind átment |
| Szándékosan beültetett hibákból elkapott | 11 / 11 | 11 / 11 |

  A 11 beültetett hiba: a „következő nap” elhagyása, visszadátumozott késői hosszabbítás, az utolsó nap későnek számítása, aktív bérlet hosszabbítható, lejárt nem hosszabbítható, elvesző bérlőnév, a legutóbb rögzített bérlet a legkésőbbi helyett, tranzakció nélkül, megtekintő hosszabbíthat, UTC-dátum, mentés véglegesítése nélkül. Eredmény: `docs/evidence/method-comparison.txt`.
- **Döntés és indok:** a TDD-változatot olvasztottam be, ahogy előre rögzítettük. Ennél a tesztek többségéről a futás mutatta meg, hogy el tud bukni, mert a kód előtt elbukott; a sima változatnál erre nincs bizonyíték. Egy piros lépés valódi versenyhelyzetet mutatott: tranzakció nélkül 10 egyidejű kérésből 6 sikerült. Mérhető minőségi különbséget nem találtam. A sima módszer ennél a jól specifikált, kis feladatnál feleannyi idő alatt ugyanolyan jó eredményt adott.
- **A módszer korlátja:** egyetlen, kicsi és részletesen leírt feladat; mindkettő ugyanazt a mintakódot és `AGENTS.md`-t látta, ami kiegyenlíti a különbséget. A beültetett hibákat is az MI választotta. Bizonytalanabb követelménynél a TDD előnye nagyobb lehet.

### 3. eset – Tesztelés: a felülvizsgálat javaslatai

- **Probléma:** zöld tesztek mellett is lehetnek hiányzó ellenőrzések vagy szabálysértések.
- **Eszköz és kontextus:** a `code-review` skill két párhuzamos alügynöke a `main…feat/lease-register-v1` különbségen: az egyik az `AGENTS.md` szerint, a másik (`spec-reviewer`) a `docs/spec.md` szerint.
- **Javaslatok és döntések:**
  - *Ha az állapotot UTC szerint számolnánk, egyetlen teszt sem bukna el* (a felülvizsgáló ki is próbálta). **Elfogadtam.** Hajnali 0 és 2 óra között egy tegnap lejárt bérlet tévesen „hamarosan lejár” lenne. Új teszt: `AC3_Status_changes_at_midnight_in_Romania`, téli és nyári időszámítással is.
  - *A weboldal megismétli a hosszabbíthatóság szabályát* (`AGENTS.md`: „Bérletszabály csak a `Leasing/` mappában lehet”). **Elfogadtam:** az API `canRenew` mezőt ad (`AC6_Grave_says_whether_its_lease_can_be_renewed`).
  - *A rögzítés és a hosszabbítás közös lépéseit ki lehetne emelni.* **Elvetettem:** két rövid, könnyen olvasható függvény érthetőbb, mint egy közös absztrakció. A védésen magyaráznom kell a kódot.
  - *A dátummező a böngésző nyelvét követi, nem az alkalmazásét.* **Részben elfogadtam:** a mező alatt a választott nyelven megjelenik a dátum, így a nap és a hónap felcserélése mentés előtt látszik.
- **Ellenőrzés:** az állapotszámítást szándékosan UTC-re cseréltem; az új teszt 4 esetéből 2 elbukott, a helyes kódon mind a 4 átment. Utána a teljes készlet 69 tesztje átment (`298d1b2`).
- **A módszer korlátja:** a felülvizsgálók ugyanazzal a modellel dolgoztak, amely a kódot írta, ezért vakfoltjaik is közösek lehetnek. A fordításokat nem anyanyelvű ember nézte át, csak az MI.

## Ahol nem bíztam meg az MI-ben

- Minden alügynök-jelentés után magam futtattam le a teszteket a beolvasztás előtt.
- A jelentésekben nem fogadtam el „hibának” a TDD szokásos piros lépését: ezért szerepel a hibás–javított esetnél nyíltan egy szándékosan hibássá tett változat.
- A telepítés költségét az Azure saját adataiból ellenőriztem (F1, Free), és az alkalmazás saját erőforráscsoportba került, más erőforrásaimtól elkülönítve.
