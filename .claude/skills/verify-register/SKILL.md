---
name: verify-register
description: Check the whole app against its eight acceptance criteria and report the evidence for each. Use before tagging a version or submitting.
---

# Verify the register

1. Run `dotnet test` and `npm run build --prefix web`.
2. For each criterion in `docs/spec.md`, name the tests that prove it. A criterion without one is a failure.
3. Start the built app on a new database and follow the manual checks in `docs/teszteles.md` in a browser.
4. Report one line per criterion: passed or failed, and the evidence. Never report a check you did not run as passed.
