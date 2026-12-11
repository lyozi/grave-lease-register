# Grave Lease Register: version 1 spec

## Problem Statement

Cemetery staff know who is buried where, but not who leases each grave or until when. A lease that has run out goes unnoticed, two leases can be recorded for the same grave and days, and the end date depends on someone counting years correctly, including for a lease that starts on 29 February.

## Solution

A small web app that lists a cemetery's graves and the state of each lease. A manager records and renews leases; the app calculates every end date and refuses anything that breaks the rules. A viewer can look but not change. The app runs in English, Hungarian, Romanian, German and Slovak.

### Vocabulary

- **Grave**: identified by section, row and place, as in the Cemetery Registry.
- **Lease**: one leaseholder's right to one grave, from a start date to an end date, both included.
- **Leaseholder**: the person named on the lease. Not a user of the app.
- **Latest lease**: the lease on a grave with the latest end date. It decides the grave's status.
- **Grave status**: free (no lease), active, expiring soon, or expired.

### Rules

1. A lease ends on the same calendar date 25 years after it starts. One that starts on 29 February ends on 28 February when the end year is not a leap year.
2. The end date is the last valid day.
3. With *d* days from today to the latest lease's end date: *d* > 90 is active, 0 to 90 is expiring soon, below 0 is expired.
4. No two leases on a grave may share a day.
5. A manually recorded lease may start today or earlier, never later.
6. Only the latest lease can be renewed, and only when it is expiring soon or expired.
7. A renewal made in time starts the day after the old lease ends. A late renewal starts on the day of renewal. The leaseholder stays the same.
8. The leaseholder's name is required; spaces alone do not count.

"Today" is the date in Romania (Europe/Bucharest). 25 years is this app's rule, not a statement of law.

### Acceptance criteria

| # | Type | Situation | Expected result |
|---|---|---|---|
| 1 | Normal | A manager records a lease starting 1 Dec 2026 on a free grave | It ends 1 Dec 2051, shows as active, and is still there after a restart |
| 2 | Boundary | A lease starts 29 Feb 2024 | It ends 28 Feb 2049 |
| 3 | Boundary | The latest lease ends in 91 days, in 90 days, today, or ended yesterday | Active, expiring soon, expiring soon, expired |
| 4 | Normal | On 11 Dec 2026 a manager renews a lease ending 10 Jan 2027 | The new lease runs from 11 Jan 2027 to 11 Jan 2052 |
| 5 | Boundary | On 11 Dec 2026 a manager renews a lease that ended 1 Dec 2026 | The new lease starts 11 Dec 2026 |
| 6 | Invalid | A manager renews an active lease, or records one that overlaps another | Refused with an explanation; nothing changes |
| 7 | Invalid | The leaseholder's name is empty, or the start date is in the future | An error is shown; nothing is saved |
| 8 | Unauthorised | A viewer tries to record or renew a lease, or someone not logged in opens the register | Refused; no data is shown or changed |

## User Stories

### Logging in

1. As a manager, I want to log in, so that I can work with leases.
2. As a viewer, I want to log in, so that I can look up leases.
3. As a user, I want a wrong name or password refused with a message, so that I know to try again.
4. As a user, I want to log out, so that nobody else on this computer can use my account.
5. As a leaseholder, I want the register hidden from anyone not logged in, so that my name is not public.

### Looking up leases

6. As a viewer, I want to see every grave with its section, row and place, so that I can find the one I need.
7. As a viewer, I want to see each grave's status, so that I know whether its lease is valid.
8. As a viewer, I want to see the leaseholder and end date, so that I can answer a question about a grave.
9. As a viewer, I want to see all past and current leases of a grave, so that I know its history.
10. As a manager, I want to show only graves with a chosen status, so that I can find leases that need attention.
11. As a manager, I want free graves shown as free, so that I know which can be leased.
12. As a manager, I want a lease to count as valid on its last day, so that nobody loses a day.

### Recording a lease

13. As a manager, I want to record a lease on a free grave, so that the register is up to date.
14. As a manager, I want the end date calculated for me, so that I cannot miscount it.
15. As a manager, I want a 29 February start handled, so that the end date is a real date.
16. As a manager, I want to record a lease that started in the past, so that I can enter paper records.
17. As a manager, I want a future start date refused, so that a typing mistake is not saved.
18. As a manager, I want an impossible date refused, so that the register holds only real dates.
19. As a manager, I want an empty leaseholder name refused, so that every lease names someone.
20. As a manager, I want an overlapping lease refused, so that a grave is never leased twice at once.
21. As a manager, I want to record a lease for a new leaseholder on an expired grave, so that the grave can be used again.
22. As a manager, I want what I typed kept when it is refused, so that I only correct the mistake.

### Renewing a lease

23. As a manager, I want to renew a lease that is expiring soon, so that the leaseholder keeps the grave.
24. As a leaseholder, I want an in-time renewal to start after my current lease ends, so that I lose no days.
25. As a manager, I want to renew an expired lease from today, so that the register does not claim cover for the gap.
26. As a manager, I want renewal of an active lease refused, so that leases do not pile up by accident.
27. As a manager, I want a second click on Renew to create nothing more, so that a lease is renewed once.

### Everyone

28. As a viewer, I want no record or renew buttons, so that I am not offered what I cannot do.
29. As a manager, I want the server to refuse a viewer's changes even without the buttons, so that the rule cannot be bypassed.
30. As a user, I want to choose one of five languages, so that I can read the app in mine.
31. As a user, I want my language remembered, so that I choose it once.
32. As a user, I want errors in my language, so that I understand what to correct.
33. As a manager, I want leases to survive a restart, so that no record is lost.
34. As an evaluator, I want invented sample data for every status, so that I can try each rule at once.
35. As an evaluator, I want one command to run the tests, so that I can check the results myself.
36. As a user, I want the app to look and work like the Cemetery Registry, so that the two feel like one system.
37. As a viewer, I want to search the graves by leaseholder or grave number, without typing accents, so that I find one quickly.
38. As a user, I want a light and a dark mode that is remembered, so that I can read the app comfortably.

## Implementation Decisions

- **Separate project.** It shares no data, connection or backend code with the Cemetery Registry, and the way graves are identified matches.
- **The Cemetery Registry's look.** The website copies the Cemetery Registry's Chakra UI theme (colours, fonts, light and dark mode) and its pieces: the dark header with the logo, flag menu and phone drawer, the footer, the login card, filter chips, result rows, toasts and dialogs. Recording and renewing open a dialog. Searching and the colour mode are display only: the website still never calculates a status or a date.
- **Architecture.** An ASP.NET Core (.NET 10) API with a SQLite file, and a React + TypeScript frontend. In the finished build the API also serves the frontend, so there is one address and one process.
- **Lease rules module.** One module owns every rule above. It takes today's date and a grave's leases, and returns a status, a new lease or a named refusal. It knows nothing of HTTP or the database.
- **Clock.** The current time is supplied to the app rather than read directly, so a test can set the date.
- **Data.** Graves (unique by section, row and place), leases (grave, leaseholder, start, end) and users (name, password hash, role). Dates have no time part. Status is calculated on reading and never stored, because it changes overnight.
- **API.** Log in, log out, who am I, list graves, one grave with its leases, record a lease, renew the latest lease.
- **Refusals.** Not logged in is 401, not allowed is 403, invalid input is 400, and a broken lease rule is 409. Each 400, 404 from the register and 409 carries a stable code that the frontend translates; the API sends no sentences for display.
- **Simultaneous changes.** Checking the rules and saving happen in one write transaction, so of two simultaneous renewals one succeeds and the other is refused.
- **Login.** A cookie that scripts cannot read and other sites cannot send. Two sample users are created on first start. Their passwords are documented as demo-only.
- **Languages.** Hungarian is the default. A missing translation fails the frontend build.
- **Schema changes.** The database is versioned with migrations from the start, so the instructor's change can be shown to keep version 1's data.

## Testing Decisions

- **One seam: the HTTP API.** Tests send requests to the real app with a real temporary SQLite file and a fixed date, and check only the responses. All eight criteria can be observed there, and tests do not depend on how the code inside is arranged.
- **A good test** names the criterion it proves, sets up its data through the app's own interface where it can, and would fail if the rule were broken.
- **Restart (criterion 1)** is tested by starting a second copy of the app on the same database file.
- **Checked by hand**, with written steps and expected results: the five languages, hidden buttons and error messages on screen.
- **Broken and fixed versions.** At least one test's failing and passing runs are kept. If no real bug turns up, a deliberately broken version is used and clearly labelled as such.
- **Comparing two methods.** The renewal rule (criteria 4 to 6) is built twice, from the same starting commit: once from one plain prompt, once with the `tdd` skill. Both are then run against the same tests, and the results recorded.
- **Prior art.** The Cemetery Registry's API integration tests take the same approach. No code is copied from them.

## Out of Scope

Payments, emails, the map, registration, managing users or graves, editing or deleting leases, changing the leaseholder at renewal, and importing from the Cemetery Registry.

## Further Notes

- The instructor has not yet issued the change request. Version 1 is tagged before that work starts, and commits carry their real dates.
- The repository is public, so all names and graves are invented.
- The Moodle package is a ZIP of the full source without binaries or `node_modules`, with the software and AI-use documentation inside it and as separate files.
