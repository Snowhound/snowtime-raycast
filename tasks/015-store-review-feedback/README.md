# 015: Store review feedback

Status: in-progress

Greptile reviewed the Store pull request, `raycast/extensions#34158` (task 004), on
2026-11-30 and left nine findings. Each subtask takes one finding, or for the manifest,
three. Subtasks 02, 04, and 07 conflict with recorded decisions in
`docs/architecture/README.md`, so they update that doc too.

## Subtasks

- [01: An interrupted answer isn't an empty one](01-interrupted-answer.md)
- [02: Continue Timer in an organization the user left](02-continue-left-organization.md)
- [03: README images in `media/`](03-readme-media.md)
- [04: No `navigationTitle` on root views](04-root-navigation-title.md)
- [05: Catch `launchCommand` failures](05-launch-command-failures.md)
- [06: Manifest fixes](06-manifest.md)
- [07: Tests out of the published extension](07-tests-out-of-extension.md)

## Acceptance criteria

- [ ] Subtasks 01–07 are done (02 waits for its reply to Greptile)
- [ ] `npm run publish` updates the pull request, and its checks pass
- [ ] Each Greptile comment has a reply that says what changed, or why nothing did
