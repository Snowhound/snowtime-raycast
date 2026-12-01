# 03: README images in `media/`

Status: done

The README's icon loads from `assets/`. `raycast/extensions` wants images that only the
README uses in a top-level `media/` folder, and keeps `assets/` for what the extension
uses at runtime.

## Acceptance criteria

- [x] `extension/media/` holds copies of `extension-icon.png` and `extension-icon@dark.png`,
      and the README's `<picture>` loads them from there
- [x] `assets/` keeps both icons, which the manifest uses
- [x] "Raycast Store rules" in `docs/architecture/README.md` says where README images go
