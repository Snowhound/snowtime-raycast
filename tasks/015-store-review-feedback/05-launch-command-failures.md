# 05: Catch `launchCommand` failures

Status: todo

`launchCommand` rejects when the target command is disabled. Two calls don't catch it:
`launch` in `src/running-timer.tsx`, which the menu's Start Timer and Recent Entries items
use, and Recent Entries' empty view action. The menu bar's background launch in
`src/timer/cache.ts` already catches, because a menu bar that is off is expected.

## Acceptance criteria

- [ ] Both calls catch the failure and show it with `showFailureToast`, naming the command
      that couldn't open
- [ ] Tests cover a rejected launch from the menu and from the empty view
