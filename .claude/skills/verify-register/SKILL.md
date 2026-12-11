---
name: verify-register
description: Az egész alkalmazás ellenőrzése a kilenc elfogadási feltétel alapján, mindegyikhez bizonyítékkal. Verziócímke vagy beadás előtt használd.
---

# A nyilvántartó ellenőrzése

1. Futtasd a `dotnet test` és az `npm run build --prefix web` parancsot.
2. A `docs/spec.md` minden feltételéhez nevezd meg az azt igazoló teszteket. Teszt nélküli feltétel hibának számít.
3. Indítsd el a lefordított alkalmazást új adatbázissal, és böngészőben kövesd a `docs/teszteles.md` kézi ellenőrzéseit.
4. Feltételenként egy sorban jelentsd: sikerült vagy nem, és a bizonyítékot. Amit nem futtattál, azt soha ne jelentsd sikeresnek.
