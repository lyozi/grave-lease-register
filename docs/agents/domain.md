# Szakterületi dokumentáció

Hogyan használják a fejlesztői skillek a repository szakterületi dokumentációját, amikor a kódot vizsgálják.

## Vizsgálat előtt olvasd el

- a repository gyökerében lévő **`GLOSSARY.md`** fájlt, vagy
- a gyökérben lévő **`GLOSSARY-MAP.md`** fájlt, ha van: ez kontextusonként egy-egy `GLOSSARY.md`-re mutat. Olvasd el mindegyiket, amelyik a témához tartozik.
- a **`docs/adr/`** mappát: olvasd el azokat a döntési feljegyzéseket (ADR), amelyek érintik a területet, amelyen dolgozni fogsz. Több kontextusú repositoryban nézd meg a `src/<kontextus>/docs/adr/` mappát is a kontextushoz tartozó döntésekért.

Ha ezek közül valamelyik fájl nem létezik, **csendben haladj tovább**. Ne jelezd a hiányukat, és ne javasold előre a létrehozásukat. A `/domain-modeling` skill (a `/grill-with-docs` és az `/improve-codebase-architecture` hívja) akkor hozza létre őket, amikor egy fogalom vagy döntés ténylegesen eldől.

Ebben a projektben a fogalomtár a `docs/spec.md` „Fogalmak” része.

## Fájlszerkezet

Egy kontextusú repository (a legtöbb ilyen):

```
/
├── GLOSSARY.md
├── docs/adr/
│   ├── 0001-event-sourced-orders.md
│   └── 0002-postgres-for-write-model.md
└── src/
```

Több kontextusú repository (a gyökérben van `GLOSSARY-MAP.md`):

```
/
├── GLOSSARY-MAP.md
├── docs/adr/                          ← az egész rendszerre vonatkozó döntések
└── src/
    ├── ordering/
    │   ├── GLOSSARY.md
    │   └── docs/adr/                  ← a kontextus saját döntései
    └── billing/
        ├── GLOSSARY.md
        └── docs/adr/
```

## Használd a fogalomtár szavait

Ha a kimenetedben szakterületi fogalom szerepel (jegy címében, átalakítási javaslatban, feltevésben, teszt nevében), a fogalomtárban megadott kifejezést használd. Ne térj át olyan szinonimára, amelyet a fogalomtár kifejezetten kerül.

Ha a szükséges fogalom még nincs a fogalomtárban, az jelzés: vagy olyan nyelvet találsz ki, amelyet a projekt nem használ (gondold újra), vagy valódi hiányról van szó (jegyezd fel a `/domain-modeling` számára).

## Jelezd az ADR-ekkel való ütközést

Ha a kimeneted ellentmond egy meglévő ADR-nek, ezt mondd ki, ne írd felül csendben:

> _Ellentmond az ADR-0007-nek (eseményalapú rendelések), de érdemes újranyitni, mert…_
