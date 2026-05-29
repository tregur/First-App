# Icon

> Atom · `atoms/icon` · Status: flagship · Owner: design-system-agent

Single-color, stroke-based SVG glyph on a 24×24 grid. Inherits `currentColor`.

## Live preview

Open `atoms/icon/preview.html`. Library, sizes, tone, and composed-in-button are all on one page.

## API

| Class            | Purpose                          |
|------------------|----------------------------------|
| `.icon`          | Base                             |
| `.icon--sm/md/lg`| Size (16 / 24 / 32)              |
| `.icon--muted`   | Secondary tone                   |
| `.icon--inherit` | Inherit host `currentColor`      |

## Tokens consumed

All `--icon-*` component tokens (size, stroke, color).

## Use cases this solves well

- Decorative glyph beside a label
- Inherit host text color inside buttons/links
- Density-matched sizing
- Meaningful standalone icon (with role + title)

## Known gaps

- Single-color only (no duotone)
- No sprite registry / build step

## Accessibility

WCAG 2.2 AA. Decorative → `aria-hidden`; meaningful → `role="img"` + `<title>`. Never color-only meaning.

---
_Generated from `atoms/icon/icon.notion.md`. Edit the source file._
