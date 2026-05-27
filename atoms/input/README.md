# Input

The text-capture primitive: a single class that handles `<input>` (any text-like type) and `<textarea>`. Always pair with a `<label>`; in product code that's the FormField molecule's job.

## When to use

- A user types into a control. Anything else is a different component.

## When not to use

- The user is **picking** from a fixed set — that's a Select or RadioGroup.
- The control is binary — that's a Checkbox or Switch.
- The user is **searching** with type-ahead suggestions — that's the Combobox organism (planned).

## Variants

| Class             | Use for                                  |
|-------------------|------------------------------------------|
| `.input`          | Base                                     |
| `.input--sm/md/lg`| Size — match surrounding density         |
| `.input--inline`  | Auto-width (default is `width: 100%`)    |

## States

- Hover · Focus (always visible) · `[aria-invalid="true"]` · `:disabled` · `[readonly]`
- `textarea.input` enables multi-line + vertical resize.

## Accessibility contract

- Always associate with a `<label for="id">`. FormField does this automatically.
- Error state: set `aria-invalid="true"` and reference the error text via `aria-describedby` on the input (FormField wires this).
- Disabled state uses the native `disabled` attribute, not just CSS.
- The focus halo is required — do not remove the outline.

## Token references

Reads `--input-*` component tokens only.

## Known gaps (tracked for the agent)

- No prefix / suffix adornment slots — promoted to the `InputGroup` molecule once a real use case lands.
- No autocomplete dropdown — that's the Combobox organism.
- No masked input (phone / card / date).
