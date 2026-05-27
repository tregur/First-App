# FormField

> Molecule · `molecules/form-field` · Status: stable · Composite 8/10

Composes Label + Input + helper / error text with correct ARIA wiring. This is the only correct way to ship a text field in this system.

## Live preview

Open `molecules/form-field/preview.html`. Default + helper + required + error + disabled + textarea + inline layouts on one page.

## API

| Class                       | Purpose                                                                                  |
|-----------------------------|------------------------------------------------------------------------------------------|
| `.form-field`               | Vertical stack: label → input → helper/error                                             |
| `.form-field--inline`       | Horizontal layout for compact controls                                                   |
| `.form-field__label`        | Label styling                                                                            |
| `.form-field__required`     | Asterisk; `aria-hidden` because native `required` carries the semantics                  |
| `.form-field__helper`       | Helper text (muted)                                                                      |
| `.form-field__error`        | Error text (danger color)                                                                |

## ARIA contract

- `<label for="…">` must reference the input's `id`.
- Helper or error `<p>` must have an `id` referenced by the input's `aria-describedby`.
- Error state: input gets `aria-invalid="true"`; show `.form-field__error` instead of `.form-field__helper`.

## Use cases this solves well

- Standard labeled text field (with or without helper text)
- Required indicator
- Validation error with described-by message
- Disabled field
- Textarea host
- Inline layout

## Known gaps

- Select / dropdown host (waiting on Select atom)
- Checkbox / Radio host (label layout differs — needs ChoiceField molecule)
- Side-by-side field groups (first / last name) — needs FieldGroup molecule

---
_Generated from `molecules/form-field/form-field.notion.md`._
