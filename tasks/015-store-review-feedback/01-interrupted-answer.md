# 01: An interrupted answer isn't an empty one

Status: todo

`request` in `src/api/client.ts` turns a body that fails to read into `null`, even after a
`2xx` status. If the connection drops after the headers, `timer()` reports that no timer
runs, because `null` is also its answer for no timer. `startTimer` then fails unpacking
`null` instead of retrying with the same id.

## Acceptance criteria

- [ ] A `2xx` answer whose body fails to read or parse throws `ApiError` with `NO_ANSWER`,
      so the start retry and the menu bar's kept failure (task 010) handle it
- [ ] A failed status still falls back to `null` data, so `failure()` reports the status
- [ ] Tests cover an interrupted `GET /timer` and an interrupted start
