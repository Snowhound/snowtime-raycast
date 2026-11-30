# 06: Manifest fixes

Status: todo

Three findings in `extension/package.json`.

## Acceptance criteria

- [ ] Every command has `"subtitle": "Snowtime"`, so Start Timer and Stop Timer say which
      service they belong to in root search
- [ ] `instanceUrl` is `"required": false` and keeps its default. A cleared field falls back
      to `https://snowtime.snowhound.eu` in `siteUrl`, because today an empty value makes
      every request go to a relative `/api/v1`
- [ ] The extension's `description` says it needs a Snowtime account and API key, such as
      "Start and stop Snowtime timers, browse entries, and see elapsed time in the menu
      bar. Requires a Snowtime account and API key."
- [ ] The README and `help.md` still match
