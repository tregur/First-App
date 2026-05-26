# FormField

The composition primitive for text fields. Label + Input + helper / error text — wired up with the ARIA attributes screen readers need to make sense of it.

Brad Frost's atomic design calls this kind of composition a "molecule" precisely because the parts only work in context. A label without an input is meaningless; an input without a label is inaccessible.

## When to use

- Any time you'd otherwise render a naked `<input>` in production. Always.
- Whenever a user fills out a form field that has a label.

## When not to use

- Choice controls (checkbox, radio, switch) — those need a `ChoiceField` molecule (planned). The label layout is different.
- A field you need to wrap in its own server-validated control — wrap a FormField, don't re-implement it.

## ARIA contract — the whole reason this exists

- `<label for="ID">` ↔ `<input id="ID">` are mandatory.
- Helper / error text needs an `id` so the input can `aria-describedby` it.
- Error state: `aria-invalid="true"` on the input; show `.form-field__error` and point `aria-describedby` at the error id.
- Required: prefer the native `required` attribute; the asterisk is decorative (`aria-hidden`).

If you can't ship a FormField with the correct wiring, ship a FormField bug instead — `aria-describedby` is not optional.

## Layouts

- Default — vertical stack (label above input).
- `--inline` — label to the left of the input (useful for compact filters / dense forms).

## Token references

`--formField-*` tokens for spacing and colour. To re-skin, edit `tokens/component.json`.

## Known gaps (tracked for the agent)

- No Select / dropdown host yet.
- No Checkbox / Radio host yet (those need a different layout — separate molecule).
- No side-by-side field group (e.g., first/last name).

## A note on patterns

This molecule is intentionally thin. It doesn't own validation logic, doesn't try to be a form library, doesn't render its own input. It hosts atoms and gets the wiring right. That's the whole job.
