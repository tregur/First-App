# Input

The single-line text input atom. Pair with a `<label>` (in `<label class="field">…` shape or via the FormField molecule once it exists).

## When to use

- Capturing a single line of text, number, email, password, search query, or URL.
- Inside FormField (planned molecule) to get label + helper text + error.

## When not to use

- Multi-line text → future Textarea atom.
- A binary choice → Checkbox / Switch.
- Selecting from a fixed list → Select (planned).
- A combobox / autocomplete → Combobox (organism, planned).

## Sizes

`sm` / `md` (default) / `lg`. Match surrounding density. Search bars use `sm`; primary "enter your email" CTAs use `lg`.

## States

| State           | How to set                          |
|-----------------|-------------------------------------|
| default         | (none)                              |
| hover           | mouse-only, no aria change          |
| focus           | `:focus-visible` — never disable    |
| invalid         | `aria-invalid="true"`               |
| disabled        | `disabled`                          |
| readonly        | `readonly`                          |

## Accessibility contract

- Every Input MUST have an accessible name. Use a `<label>` (preferred) or `aria-label`.
- Errors are exposed via `aria-invalid="true"` AND linked via `aria-describedby` to a visible message.
- Focus ring is always visible. Don't override it.
- Disabled inputs don't receive focus — readonly inputs do (so users can copy).
- Placeholders are **hints**, not labels — they disappear on input. Don't put critical context only in the placeholder.

## Token references

This component reads only from `--input-*` tokens, which alias semantic tokens. To reskin, edit `tokens/component.json`.

## Known gaps (tracked for the agent)

- No leading / trailing slot for icons or units (e.g. `$`, `.com`, search glyph). Planned via FormField or a dedicated InputAddon pattern.
- No password show/hide toggle baked in.
- No native HTML validation styling beyond `aria-invalid` — relies on consumer to set it.
- No autocomplete dropdown (that's the Combobox organism, planned).

The nightly agent reviews these and proposes promotions to real work.
