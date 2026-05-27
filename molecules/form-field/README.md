# FormField

The only correct way to ship a text field in this system. Composes `<label>` + Input + helper/error text with the ARIA plumbing already wired.

## When to use

- Any text input in product UI. If you find yourself rendering a bare `Input`, you're skipping the label + describedby contract — promote to FormField.

## When not to use

- The label is implicit and short, and the surrounding context provides it (e.g. a search box in a toolbar — use Input with `aria-label`).
- The field is binary or a choice — those need their own molecule (ChoiceField, planned).

## Anatomy

```
.form-field
├── .form-field__label       <label for="id">
│   └── .form-field__required (optional)
├── .input                   <input id="id" aria-describedby="id-help">
└── .form-field__helper      <p id="id-help">   ← OR
    .form-field__error       <p id="id-err">     when aria-invalid="true"
```

## ARIA contract (non-negotiable)

- `<label for="…">` must equal the input's `id`.
- Helper or error `<p>` must have an `id` that the input references via `aria-describedby`.
- Error: set `aria-invalid="true"` on the input and render `.form-field__error` instead of `.form-field__helper`.
- The required asterisk is purely visual (`aria-hidden`); the input's native `required` attribute carries the semantics.

## Layouts

- Default: vertical stack.
- `.form-field--inline`: label beside the input. Use for dense forms (settings panels, table-row editors).

## Token references

Reads `--formField-*` component tokens. Input styling is owned by the Input atom — this molecule never restyles the input directly.

## Known gaps (tracked for the agent)

- Cannot host a Select (needs Select atom first).
- Cannot host Checkbox / Radio (needs ChoiceField — different label layout).
- No FieldGroup for side-by-side composition.
