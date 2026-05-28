# Input

The bare text control surface. The atom every form is built from. It owns appearance and interaction states — **not** labelling, helper text, or error messaging. Those belong to the `FormField` molecule that wraps it.

## When to use

- Capture a single line (or, as a textarea, a few lines) of free-form text from the user.
- As the control inside a `FormField`, a `SearchBar`, or any composite that needs a typed value.

## When not to use

- **Never** ship it without a programmatic label. A naked input is an accessibility defect — wrap it in `FormField`.
- For a fixed set of choices — use a select, radio group, or segmented control.
- For boolean state — use a checkbox or switch.

## States

| State      | How to trigger                         | What happens                                  |
|------------|----------------------------------------|-----------------------------------------------|
| default    | —                                      | Strong border, raised background              |
| hover      | pointer over                           | Border darkens                                |
| focus      | keyboard or click                      | Focus ring + focus-colored border             |
| invalid    | `aria-invalid="true"`                  | Danger border; danger focus ring              |
| disabled   | `disabled` attribute                   | Subtle background, not-allowed cursor, skipped by keyboard |

## Sizes

`sm` / `md` (default) / `lg`. The `.input` class is element-agnostic — apply it to `<input>`, `<textarea>`, and `<select>` for one consistent control surface.

## Accessibility contract

- The atom carries **no** label by itself. Always provide one (via `FormField`, a wrapping `<label>`, or `aria-label`).
- Invalid state is driven by `aria-invalid="true"`, not color alone — the wrapping `FormField` also renders a text error.
- Disabled uses the real `disabled` attribute so keyboard users skip the control.
- Focus ring is always visible on `:focus-visible` and meets WCAG 2.2 AA non-text contrast.

## Token references

Reads only `--input-*` component tokens (which alias semantic tokens). To reskin every input in the system, edit `tokens/component.json` — not this file.

## Known gaps (tracked for the agent)

- No leading/trailing adornment slot (icon, prefix `$`, unit, clear button). Highest-priority follow-on.
- No explicit `readonly` styling distinct from `disabled`.
- No `success`/`valid` confirmation state to mirror invalid.
