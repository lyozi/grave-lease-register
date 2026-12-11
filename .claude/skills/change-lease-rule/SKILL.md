---
name: change-lease-rule
description: Bérletszabály módosítása vagy új szabály, például a bérlet hossza, az állapothatárok, az átfedés vagy a hosszabbítás. Ezt használd az oktató változtatási igényéhez és minden `Leasing/` alatti módosításhoz.
---

# Bérletszabály módosítása

1. Keresd meg a `docs/spec.md`-ben azokat a szabályokat és elfogadási feltételeket, amelyeket a változás érint. Sorold fel őket a mögöttük álló kóddal és tesztekkel együtt.
2. Frissítsd a `docs/spec.md`-t, majd a `docs/specifikacio.md`-t: a szabályt, a feltételt és a változások részt. A magyar fájl maradjon 4000 karakteren belül.
3. Írj az új szabályra a HTTP API-n keresztül egy elbukó tesztet. Minden határ mindkét oldalán lévő napot vedd bele. Futtasd, és őrizd meg a bukó kimenetet.
4. Módosítsd a szabályt a `src/GraveLeases.Api/Leasing/` mappában.
5. Ha a séma változik, adj hozzá migrációt, és teszteld, hogy az előző változattal készült adatbázis megtartja a bérleteit.
6. Ha új elutasító kód van, add meg a szövegét mind az öt nyelven.
7. Futtasd a `dotnet test` és az `npm run build --prefix web` parancsot. Minden korábbi tesztnek át kell mennie. Ha valamelyiket módosítani kell, mondd meg, melyik feltétel változott.
