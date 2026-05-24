# Input

> Atom · `atoms/input` · Status: stable · Owner: design-system-agent

The single-line text input. Every form starts here.

## Live preview

Open `atoms/input/preview.html` in a browser. Sizes × states × common types on one page.

## API

| Class                  | Purpose                                |
|------------------------|----------------------------------------|
| `.input`               | Base                                   |
| `.input--sm/md/lg`     | Size                                   |
| `[aria-invalid="true"]`| Invalid state — pair with describedby  |
| `[disabled]`           | Disabled                               |
| `[readonly]`           | Readonly (focusable, copyable)         |

## Tokens consumed

All `--input-*` component tokens. Component tokens alias semantic tokens — never primitives.

## Use cases this solves well

- Capture an email address
- Capture a password
- Capture a search query
- Capture a numeric value
- Display an invalid-state message
- Show a copyable read-only token

## Known gaps

- Prefix/suffix slot (icons or units)
- Password show/hide toggle
- Autocomplete dropdown (future Combobox organism)
- Multi-line entry (future Textarea atom)

## Accessibility

WCAG 2.2 AA. Always have an accessible name (label or `aria-label`). Errors use `aria-invalid` + `aria-describedby`. Focus ring is always visible. Readonly stays focusable.

---
_This page is generated from `atoms/input/input.notion.md` by the nightly agent. Edit the source file._
