# Input

> Atom · `atoms/input` · Status: stable · Owner: design-system-agent

The text-entry primitive. One `.input` class styles both `<input>` and `<textarea>`.

## Live preview

Open `atoms/input/preview.html`. Sizes × states × types × textarea are all on one page.

## API

| Class            | Purpose                         |
|------------------|---------------------------------|
| `.input`         | Base (input or textarea)        |
| `.input--sm/md/lg` | Size / density                |
| `[aria-invalid="true"]` | Invalid state            |
| `[readonly]`     | Read-only                       |
| `[disabled]`     | Disabled                        |

## Tokens consumed

All `--input-*` component tokens, which alias semantic tokens — never primitives.

## Use cases this solves well

- Single- and multi-line text entry
- Validation / invalid state
- Read-only and disabled display
- Density variants for dense vs. roomy layouts

## Known gaps

- Adornments (icon/prefix/unit) → InputGroup molecule
- Input masking
- Select / combobox

## Accessibility

WCAG 2.2 AA. Always paired with a label; `aria-invalid` + `aria-describedby` for errors; visible focus ring.

---
_Generated from `atoms/input/input.notion.md`. Edit the source file._
