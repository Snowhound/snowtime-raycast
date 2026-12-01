# 02: Continue Timer in an organization the user left

Status: in-progress

Continue Timer passes the entry's organization to the timer form. If that organization is
missing from `GET /api/v1/me`, `loadOrganizations` in `src/components/timer-form.tsx`
falls back to the remembered one, or the first by name, without saying so. Greptile flags
it as a silent fallback, against `raycast/extensions`' "No silent failures" rule.

The case is rare. Snowtime stops a removed member's timer in that organization
(`stopTimerOfRemovedMember`), and Continue Timer reads the newest entry only from an
organization in `GET /api/v1/me`. So the user has to be removed between loading the entry
and loading the form, or Snowtime's removal hook has to fail to stop the timer, which its
`timer_running_in_left_organization` refusal exists for. The user meant to work in that
organization, so the form fails instead of moving the work to another one (decided
2026-11-30).

The fallback stays for the remembered organization, which Start Timer and Recent Entries
use when no organization is passed.

## Acceptance criteria

- [x] When `TimerForm` gets an `organizationId` that isn't in `GET /api/v1/me`, it shows a
      failure, "You are not a member of this organization.", Snowtime's own wording, and
      starts nothing
- [x] "Organizations" in `docs/architecture/README.md` says the fallback covers only the
      remembered organization, not one passed in
- [x] A test covers continuing an entry from an organization missing from
      `GET /api/v1/me`
- [ ] The reply to Greptile says the case is rare and that the form now fails instead of
      falling back
