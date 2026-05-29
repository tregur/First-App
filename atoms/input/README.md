# Input

The text-entry primitive. One class — `.input` — styles `<input>` and `<textarea>` identically, so the whole form surface shares one visual contract.

## When to use

- Free-form text, numbers, email, password, search.
- Any single- or multi-line value the user types.

## When not to use

- Choosing from a known set — that's a Select, Radio group, or Segmented Control.
- Binary on/off — that's a Switch.
- A value plus a unit/icon/prefix — wrap this atom in an InputGroup molecule (planned).

## Sizes

`sm` / `md` (default) / `lg`. Match the density of the surrounding UI.

## States

| State      | How to trigger                         |
|------------|----------------------------------------|
| invalid    | `aria-invalid="true"`                   |
| read-only  | `readonly`                              |
| disabled   | `disabled`                              |

## Accessibility contract

- Every input needs an accessible name: a `<label for>` (preferred — see FormField) or `aria-label`.
- Error state uses `aria-invalid="true"`; point at the message with `aria-describedby`.
- Disabled uses the `disabled` attribute (not just CSS) so keyboard users skip it.
- Focus ring is always visible via `:focus`. Never remove it.

## Token references

Reads only `--input-*` component tokens. To reskin, edit `tokens/component.json`.

## Known gaps (tracked for the agent)

- No leading/trailing adornment (icon, prefix, unit) — needs an InputGroup molecule.
- No built-in input masking/formatting.
- Select / combobox is a separate planned atom.
