# 05: Catch `launchCommand` failures

Status: done

`launchCommand` rejects when the target command is disabled. Two calls don't catch it:
`launch` in `src/running-timer.tsx`, which the menu's Start Timer and Recent Entries items
use, and Recent Entries' empty view action. The menu bar's background launch in
`src/timer/cache.ts` already catches, because a menu bar that is off is expected.

## Acceptance criteria

- [x] Both calls go through `openCommand` in `src/components/launch.ts`, which catches the
      failure and shows it with `showApiFailure`, naming the command that couldn't open: a
      toast, or a HUD from the menu bar
- [x] Tests cover a rejected launch from the menu and from the empty view
