# 02: Continue Timer in an organization the user left

Status: todo

Continue Timer passes the entry's organization to the timer form. If the user has left
that organization, `loadOrganizations` in `src/components/timer-form.tsx` falls back to
the remembered one, or the first by name, without saying so. Greptile flags it as a silent
fallback, against `raycast/extensions`' "No silent failures" rule.

The fallback is decided ("Organizations" in `docs/architecture/README.md`), and the form's
Organization dropdown shows the result. A user with one organization doesn't see the
dropdown, though. Proposal: keep the fallback, and say in the form's intro that the entry's
organization is no longer available and which one the timer starts in. Greptile's
alternative leaves the organization unset until the user picks one.

## Acceptance criteria

- [ ] When the entry's organization is missing from `GET /api/v1/me`, the form says so and
      names the organization the timer starts in
- [ ] "Organizations" in `docs/architecture/README.md` records the case
- [ ] A test covers continuing an entry from an organization the user left
