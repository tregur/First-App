# Input

> Atom · `atoms/input` · Status: stable · Owner: design-system-agent

The text-capture primitive. Always composed inside a `FormField` for production use.

## Live preview

Open `atoms/input/preview.html`. Sizes × states × types × textarea on one page.

## API

| Class                  | Purpose                                  |
|------------------------|------------------------------------------|
| `.input`               | Base                                     |
| `.input--sm/md/lg`     | Size                                     |
| `.input--inline`       | Auto-width (default is full width)       |
| `[aria-invalid="true"]`| Error state — red border + halo on focus |
| `:disabled`, `[readonly]` | Non-interactive states                |
| `textarea.input`       | Multi-line capture, same class           |

## Tokens consumed

All `--input-*` component tokens. Component tokens alias semantic tokens — never primitives.

## Use cases this solves well

- Single-line text capture (text/email/url/number/tel/search/password)
- Multi-line capture (textarea)
- Disabled + readonly states
- Validation error indication via `aria-invalid`

## Known gaps

- Prefix / suffix adornments (needs `InputGroup` molecule)
- Autocomplete dropdown (needs `Combobox` organism)
- Masked input for phone / card / date

## Accessibility

WCAG 2.2 AA. Always pair with `<label for="id">` (provided by FormField). `aria-invalid` for error state; `aria-describedby` should reference helper / error text (FormField wires this up). Focus halo always visible via `:focus-visible`.

---
_This page is generated from `atoms/input/input.notion.md` by the nightly agent. Edit the source file._
