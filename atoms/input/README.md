# Input

The text-capture primitive. One atom for every native text-like input type — and for textareas.

## When to use

- The user is typing freeform text, a number, an email, a URL, a phone number, etc.
- You need a single-line or multi-line text capture.

## When not to use

- The user is picking from a known list — that's a `Select` or `Combobox` (planned).
- The user is toggling a binary — that's a `Checkbox` or `Switch` (planned).
- The input has a prefix / suffix slot — wait for `InputGroup` (planned).
- You'd ship it without a label — that's never. Use `FormField` (molecule).

## Sizes

`sm` / `md` (default) / `lg`. Match the surrounding control density.

## States

| State            | How to apply                       |
|------------------|------------------------------------|
| Default          | `<input class="input input--md">`  |
| Hover            | Automatic on `:hover`              |
| Focus            | Automatic on `:focus-visible`      |
| Disabled         | `disabled` attribute               |
| Read-only        | `readonly` attribute               |
| Error            | `aria-invalid="true"` attribute    |

## Accessibility contract

- **Always** pair with a `<label>` — use `FormField` molecule.
- Use the right `type` for the data: native validation + correct mobile keyboard.
- `aria-invalid="true"` signals error visually and to assistive tech.
- `aria-describedby` should point at helper / error text — `FormField` wires this.
- Focus is always visible via `:focus-visible` halo.

## Token references

Only `--input-*` component tokens. Halo colors use semantic primitives that map cleanly to the brand (`--color-blue-100`, `--color-red-100`).

## Known gaps (tracked for the agent)

- No prefix / suffix slots — needs `InputGroup`.
- No autocomplete / dropdown — needs `Combobox` (organism).
- No masked input — phone / card / date formatting.

## Implementation note

`width: 100%` is the default so inputs fill their `FormField`. Use `.input--inline` to opt out (e.g., a "12 items per page" stepper-style input).
