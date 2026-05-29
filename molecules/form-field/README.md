# FormField

The smallest complete unit of a form: a label, the Input atom, and an optional help or error line — all wired together for assistive tech. This is the molecule every form is built from.

## When to use

- Any labelled input in a form.
- Whenever a control needs helper text, a required marker, or an error message.

## When not to use

- A bare control with no label/help (rare — almost always you want the label).
- Grouped choices (radios/checkboxes) — that's a FieldSet molecule (planned).

## Composition

This molecule composes the **Input** atom unchanged. It only owns the wrapper layout and the label/help/error typography. It never restyles the atom.

## Accessibility contract (the whole point)

- `label[for]` must equal `input[id]`.
- Help and error text get an `id`, referenced by the input's `aria-describedby`.
- Error state requires **both** `.form-field--invalid` on the wrapper **and** `aria-invalid="true"` on the input.
- The required asterisk is decorative (`aria-hidden`); use the native `required` attribute for real semantics.

## Token references

Reads only `--formField-*` component tokens for label/help/error styling. The control's own tokens are `--input-*`.

## Known gaps (tracked for the agent)

- No FieldSet grouping molecule for radio/checkbox sets.
- Vertical layout only — no horizontal (label-left) variant yet.
