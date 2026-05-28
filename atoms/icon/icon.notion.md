# Icon

> Atom · `atoms/icon` · Status: stable · Owner: design-system-agent

A token-sized inline SVG that inherits color from context via `currentColor`. The smallest visual atom that carries meaning.

## Live preview

Open `atoms/icon/preview.html`. Sizes, color modifiers, inherited color, inverse-surface, and a library sample are all on one page.

## API

| Class            | Purpose                                              |
|------------------|------------------------------------------------------|
| `.icon`          | Base (defaults to `md`, inherits `currentColor`)     |
| `.icon--sm/md/lg`| Size (16 / 24 / 32)                                  |
| `.icon--muted`   | Standalone muted color                               |
| `.icon--subtle`  | Standalone subtle color                              |
| `.icon--success` | Standalone success color                             |
| `.icon--warning` | Standalone warning color                             |
| `.icon--danger`  | Standalone danger color                              |

## Tokens consumed

`--icon-size-*`, `--icon-strokeWidth`, and (for modifiers) semantic `--color-fg-*` / `--color-status-*`. Color otherwise inherits via `currentColor`.

## Use cases this solves well

- Leading icon beside a text label
- Compact status indicator (paired with text)
- Sizing to match adjacent text
- Legible on inverse / dark surfaces
- Decorative icons correctly hidden from assistive tech
- Meaningful icons with an accessible name

## Known gaps

- Icon-only interactive control (needs `IconButton`)
- Managed / searchable icon set (paths currently inlined)
- RTL auto-flip for directional icons

## Accessibility

WCAG 2.2 AA. Decorative: `aria-hidden="true"` + `focusable="false"`. Meaningful: `role="img"` + `aria-label`. Never color-only meaning.

---
_This page is generated from `atoms/icon/icon.notion.md` by the nightly agent. Edit the source file._
