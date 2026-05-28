# Input

> Atom · `atoms/input` · Status: stable · Owner: design-system-agent

The bare text control surface. Owns appearance + interaction states; labelling and messaging belong to the `FormField` molecule.

## Live preview

Open `atoms/input/preview.html`. States, sizes, input types, and textarea all on one page.

## API

| Class             | Purpose                                  |
|-------------------|------------------------------------------|
| `.input`          | Base control (element-agnostic)          |
| `.input--sm/md/lg`| Size                                     |
| `[aria-invalid]`  | Invalid state (danger border + ring)     |
| `[disabled]`      | Disabled state                           |
| `textarea.input`  | Multi-line variant, vertical resize      |

## Tokens consumed

All `--input-*` component tokens (alias semantic tokens; never primitives).

## Use cases this solves well

- Single-line text capture
- Typed inputs (email, password, number, date, search)
- Multi-line text (textarea)
- Invalid-value communication
- Disabled / non-editable control
- Sizing to UI density

## Known gaps

- Leading/trailing adornment slot (icon, prefix, clear button)
- Distinct read-only state
- Success / valid confirmation state

## Accessibility

WCAG 2.2 AA. Never shipped without a label (use `FormField`). Invalid is `aria-invalid` + a text error, never color alone. Real `disabled` attribute. Always-visible focus ring.

---
_This page is generated from `atoms/input/input.notion.md` by the nightly agent. Edit the source file._
