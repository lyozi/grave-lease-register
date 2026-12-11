---
name: change-lease-rule
description: Change or add a lease rule, such as lease length, status limits, overlap or renewal. Use for the instructor's change request and for any edit under Leasing/.
---

# Change a lease rule

1. Find the rules and acceptance criteria in `docs/spec.md` that the change touches. List them, with the code and tests behind each.
2. Update `docs/spec.md`, then `docs/specifikacio.md`: the rule, the criterion and the changes section. Keep the Hungarian file within 4000 characters.
3. Write a failing test for the new rule through the HTTP API. Include the days on both sides of any limit. Run it and keep the failing output.
4. Change the rule in `src/GraveLeases.Api/Leasing/`.
5. If the schema changes, add a migration, and test that a database made by the previous version keeps its leases.
6. If there is a new refusal code, add its text in all five languages.
7. Run `dotnet test` and `npm run build --prefix web`. Every earlier test must pass. If one must change, say which criterion changed.
