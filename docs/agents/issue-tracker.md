# Jegykezelő: GitHub

A repository jegyei és specifikációi GitHub-jegyek (issue). Minden művelethez a `gh` parancssori eszközt használd.

## Szokások

- **Jegy létrehozása**: `gh issue create --title "..." --body "..."`. Többsoros szöveghez használj heredocot.
- **Jegy olvasása**: `gh issue view <szám> --json number,title,body,labels,comments`.
- **Jegyek listázása**: `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'` a megfelelő `--label` és `--state` szűrőkkel.
- **Jegy alárendelése egy szülőjegynek**: `gh issue create --parent <szülő> ...`, vagy utólag `gh issue edit <szülő> --add-sub-issue <gyerek>` (`gh` 2.94-től). Régebbi `gh`: `gh api --method POST repos/<owner>/<repo>/issues/<szülő>/sub_issues -F sub_issue_id=<gyerek-adatbázis-azonosító>` (adatbázis-azonosító, ahogy lent, a **Blokkolás** pontban). Alárendelés nélkül írd a gyerekjegy elejére: `Part of #<szülő>`.
- **Hozzászólás egy jegyhez**: `gh issue comment <szám> --body "..."`
- **Címke felvétele / levétele**: `gh issue edit <szám> --add-label "..."` / `--remove-label "..."`
- **Lezárás**: `gh issue close <szám> --comment "..."`

A repositoryt a `git remote -v` adja meg; a `gh` ezt magától megteszi, ha a klónon belül fut.

## Pull requestek mint osztályozandó kérések

**A pull requestek kérésnek számítanak: nem.** _(Állítsd `yes`-re, ha a repository a külső pull requesteket funkciókérésnek tekinti; a `/triage` ezt a jelzőt olvassa.)_

Ha `yes`, a pull requestek ugyanazokat a címkéket és állapotokat kapják, mint a jegyek, a megfelelő `gh pr` parancsokkal:

- **Pull request olvasása**: `gh pr view <szám> --comments`, a különbséghez `gh pr diff <szám>`.
- **Külső pull requestek listázása osztályozáshoz**: `gh api --paginate 'repos/{owner}/{repo}/pulls?state=open' --jq '.[] | select(.author_association | IN("OWNER","MEMBER","COLLABORATOR") | not) | {number, title, author: .user.login, author_association, labels: [.labels[].name]}'`.
- **Hozzászólás / címke / lezárás**: `gh pr comment`, `gh pr edit --add-label`/`--remove-label`, `gh pr close`.

A GitHubon a jegyek és a pull requestek számai közösek, így egy puszta `#42` bármelyik lehet: előbb `gh pr view 42`, ha az nem talál, `gh issue view 42`.

## Ha egy skill azt mondja: „tedd közzé a jegykezelőben”

Hozz létre egy GitHub-jegyet.

## Ha egy skill azt mondja: „olvasd be a vonatkozó jegyet”

A fenti **Jegy olvasása** szerint olvasd be.

## Útkereső műveletek

A `/wayfinder` használja. A **térkép** egyetlen jegy, a feladatok a **gyerek**jegyei.

- **Térkép**: egyetlen `wayfinder:map` címkéjű jegy, a Notes / Decisions-so-far / Fog szöveggel. `gh issue create --label wayfinder:map`.
- **Gyerekjegy**: GitHub-aljegyként a térképhez kapcsolt jegy (lásd: **Jegy alárendelése egy szülőjegynek**). Ahol nincs aljegy, vedd fel a gyereket a térkép feladatlistájába, és írd a gyerekjegy elejére: `Part of #<térkép>`. Címkék: `wayfinder:<típus>` (`research`/`prototype`/`grilling`/`task`). Elvállaláskor a jegy a munkát végző fejlesztőhöz kerül.
- **Blokkolás**: a GitHub **saját jegyfüggőségei**, a hivatalos, a felületen is látható forma. Új él: `gh api --method POST repos/<owner>/<repo>/issues/<gyerek>/dependencies/blocked_by -F issue_id=<blokkoló-adatbázis-azonosító>`, ahol a `<blokkoló-adatbázis-azonosító>` a blokkoló jegy számszerű **adatbázis-azonosítója** (`gh api repos/<owner>/<repo>/issues/<n> --jq .id`), _nem_ a `#szám` és nem a `node_id`. A GitHub az `issue_dependencies_summary.blocked_by` mezőben adja meg (csak a nyitott blokkolókat, ez az élő kapu). Ahol nincs függőség, írd a gyerekjegy elejére: `Blocked by: #<n>, #<n>`. Egy jegy akkor szabad, ha minden blokkolója le van zárva.
- **Határ lekérdezése**: listázd a térkép nyitott gyerekeit (`gh issue list --state open`, a térkép aljegyeire vagy feladatlistájára szűkítve), hagyd ki azokat, amelyeknek nyitott blokkolójuk (`issue_dependencies_summary.blocked_by > 0`, vagy nyitott jegy a `Blocked by` sorban) vagy felelősük van; a térkép sorrendjében az első nyer.
- **Elvállalás**: `gh issue edit <n> --add-assignee @me`, a munkamenet első írása.
- **Lezárás**: `gh issue comment <n> --body "<válasz>"`, majd `gh issue close <n>`, végül egy hivatkozás (lényeg + link) a térkép Decisions-so-far részéhez.
