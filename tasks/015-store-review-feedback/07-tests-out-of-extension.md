# 07: Tests out of the published extension

Status: done

`raycast/extensions` doesn't accept tests in a new extension: test files, stand-ins,
configs, the `pretest` and `test` scripts, and test-only packages stay in the author's
repository. They sat in `extension/` beside the commands, so `npm run publish` sent them.

The tests moved to `tests/` at the repository root, a package of their own (chosen
2026-11-30). Removing them from the pull request branch only was rejected, because every
`npm run publish` would send them again.

## Acceptance criteria

- [x] The choice is recorded in "Tests" in `docs/architecture/README.md`
- [x] `extension/` has no test files, stand-ins, or test configs, and its `package.json`
      has no `pretest` or `test` script and no test-only packages; `package-lock.json` is
      regenerated
- [x] The tests pass from their new place, and CI runs them
- [x] `docs/development.md` says how to run the tests
