# 04: No `navigationTitle` on root views

Status: done

`raycast/extensions` reserves `navigationTitle` for pushed views, because Raycast shows the
command title on the root view. Recent Entries' list, Start Timer's list and the form it
opens in the list's place, and Continue Timer's form all set it. "Raycast Store rules" in
`docs/architecture/README.md` says the root command keeps its `navigationTitle`, so the
doc changes with the code.

## Acceptance criteria

- [x] The root views of Recent Entries, Start Timer, and Continue Timer set no
      `navigationTitle`, including Continue Timer's loading form
- [x] `TimerForm`'s `navigationTitle` is optional, and pushed forms (Edit and Start, Start
      Timer's New Timer) keep theirs, as does the pushed Show Entries list
- [x] "Raycast Store rules" in `docs/architecture/README.md` says root views set no
      `navigationTitle`
