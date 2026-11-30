# Development

## Getting started

Needs Node 22.22 or later and the Raycast app. The extension is in `extension/`, and its
tests are a package of their own in `tests/` ([architecture](architecture/README.md),
"Tests"). Each folder has its own `npm` commands.

```sh
cd extension
npm install
npm run dev
```

The tests use the extension's installed packages, so install `extension/` first:

```sh
cd tests
npm install
npm test
```

`npm run dev` (`ray develop`) adds the extension to Raycast and rebuilds it on every save.
On the first run of a command, Raycast asks for the preferences
([architecture](architecture/README.md), "Sign-in and preferences").

## Against a local Snowtime

1. Start Snowtime in its repository (`bun --bun run dev`, on `http://localhost:3000`).
2. Sign in as a seeded user, such as `noah@example.com` with the password `snowtime-local`,
   and create a key under Settings → API keys. A `write` key runs every command.
3. In Raycast, open the extension's preferences and set Instance URL to
   `http://localhost:3000` and API Key to the key.

Noah has no running timer, so starting and stopping one leaves the other seeded users'
timers alone.

## Checking a command

`npm test` in `tests/` covers every command against stand-ins for Raycast and Snowtime
([architecture](architecture/README.md), "Tests"). They can't show how Raycast draws a
view, and Raycast can't be driven by an agent, so a person checks each command in Raycast
before its task is done: every state its prototype shows, in light and dark, and against
the local Snowtime. The prototypes are checked by agents first
(`docs/skills/ui-review/SKILL.md`).

## Continuous integration

`.github/workflows/ci.yml` runs on Node 22, for every push to `main` and every pull request.
It runs `npm ci`, `npm run lint`, and `npm run build` in `extension/`, then `npm ci`,
`npm run lint`, and `npm test` in `tests/`. The build comes before the tests: it writes
`raycast-env.d.ts`, the generated types of the preferences and arguments, which git ignores
and the tests' type-check needs. `ray build` without `-e dist` skips the type-check, so
`npm run build` passes `-e dist`.

`ray lint` checks with Raycast's API that `owner`, the snowhound organization, exists, and
the organization isn't visible without signing in. The lint step therefore signs in with
the repository secret `RAY_TOKEN`, a Raycast access token that the Raycast CLI reads from
the environment. It is a personal token of the maintainer who set it, from
`npx ray token`; when it stops working, the lint fails with `Invalid owner "snowhound"`,
and someone with access to the organization sets it again (decided 2026-10-10).

## Scripts

In `extension/`:

| Command            | Does                                                                        |
| ------------------ | --------------------------------------------------------------------------- |
| `npm run dev`      | Runs the extension in Raycast and rebuilds it on save                       |
| `npm run build`    | `ray build -e dist`: type-checks and builds the extension as the Store does |
| `npm run lint`     | `ray lint`: the manifest, the icons, ESLint, and Prettier                   |
| `npm run fix-lint` | `ray lint --fix`                                                            |
| `npm run publish`  | Opens the pull request to `raycast/extensions` (task 004)                   |

In `tests/`:

| Command        | Does                                                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `npm test`     | Type-checks the tests, then runs them all in Europe/Tallinn; builds the extension first if `raycast-env.d.ts` is missing |
| `npm run lint` | Prettier                                                                                                                 |
