# Review Fixes

Changes applied after AI-assisted code review:

1. **Test isolation** — `initTestDb()` + dedicated test DB file (see debugging-notes.md)
2. **Gitignore** — Exclude `database/*.db` and `node_modules/`
3. **Error messages** — Actionable "run db:setup" message in getDb()
4. **UI feedback** — Success banner on update/status/comment actions
5. **Documentation** — Filled candidate-info.md template, test-results.md with actual results

No functional bugs found in state machine logic after review.
