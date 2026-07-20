# Prompt History — Code Review Phase

## Prompt 1: Review against acceptance criteria

**Prompt:**
> Review the implementation against acceptance-criteria.md and the exercise requirements. List gaps and suggest fixes.

**AI response summary:**
- All Core criteria met
- Suggested: ensure .gitignore covers .db files, verify no secrets, confirm README instructions work
- Noted frontend shows transition errors via ErrorBanner

**Accepted:**
- .gitignore for database/*.db
- .env.example without real values

**Changed:**
- Added candidate-info.md placeholder for name/role

**Rejected:**
- AI suggested adding authentication as "quick win" — rejected, Stretch only and would distract from Core artifacts

---

## Prompt 2: Security review

**Prompt:**
> Check for secrets, SQL injection, and input validation gaps.

**AI response summary:**
- Parameterized queries throughout (no SQL injection)
- Validation on all write endpoints
- No .env committed

**Accepted:**
- Confirmed safe patterns

**Changed:**
- None

**Rejected:**
- None
