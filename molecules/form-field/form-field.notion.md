# FormField

> Molecule · `molecules/form-field` · Status: flagship · Owner: design-system-agent

Label + Input atom + help/error, wired for assistive tech. The unit every form is built from.

## Live preview

Open `molecules/form-field/preview.html`. Default / required / invalid / disabled / multi-line all shown.

## API

| Class                   | Purpose                          |
|-------------------------|----------------------------------|
| `.form-field`           | Vertical wrapper                 |
| `.form-field__label`    | Label typography                 |
| `.form-field__required` | Decorative required marker       |
| `.form-field__help`     | Helper text                      |
| `.form-field__error`    | Error text                       |
| `.form-field--invalid`  | Invalid modifier (pair with `aria-invalid`) |

## Composition

Composes the **Input** atom unchanged. Load `atoms/input/input.css` alongside `form-field.css`.

## Wiring rules

- `label[for]` === `input[id]`
- help/error `id` referenced by `input[aria-describedby]`
- invalid → `.form-field--invalid` + `aria-invalid="true"`

## Known gaps

- FieldSet grouping (radio/checkbox sets)
- Horizontal (label-left) layout

## Accessibility

WCAG 2.2 AA. Programmatic label, describedby help/error, invalid wiring.

---
_Generated from `molecules/form-field/form-field.notion.md`. Edit the source file._
