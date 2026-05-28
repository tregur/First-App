# Icon

A single, token-sized inline SVG that inherits its color from context. The smallest visual atom that carries meaning. Pairs with text far more often than it stands alone.

## When to use

- Reinforce a text label (leading icon in a button, menu item, field).
- Communicate status compactly (success check, warning triangle) **alongside** a text equivalent.
- Provide affordance in dense UI where a full label would not fit (toolbars) — but only with an accessible name.

## When not to use

- As the sole meaning of a control with no accessible name. An icon-only control needs `aria-label` (see `IconButton`, planned).
- For brand logos or illustrations — those are not part of the icon system.
- To decorate for decoration's sake. Every icon should earn its place.

## Sizes

`sm` (16) / `md` (24, default) / `lg` (32). Match the line-height of adjacent text: `sm` beside body text, `md` for standalone, `lg` for feature moments.

## Color

By default the icon inherits the surrounding text color (`currentColor`). This is the right choice next to a label, so the icon and text always agree. Use a color modifier (`--muted`, `--subtle`, `--success`, `--warning`, `--danger`) **only** when the icon stands alone and needs its own semantic color.

## Accessibility contract

- **Decorative** icon (a visible text label is present): `aria-hidden="true"` and `focusable="false"`. The screen reader skips it.
- **Meaningful** icon (the icon IS the label): `role="img"` plus `aria-label="…"`.
- Never rely on color alone to convey status — pair the warning/danger color with a shape and/or text.
- Icons scale with token sizes, not viewport units, so they remain crisp and predictable.

## Token references

Reads only `--icon-*` component tokens for size and stroke width; color comes from `currentColor` or semantic `--color-*` tokens via modifiers. No raw values.

## Known gaps (tracked for the agent)

- No managed icon set / sprite — paths are inlined per use. A build step that emits a sprite or per-icon partials is the next step.
- No `IconButton` atom yet (icon-only, square, accessible hit target). Highest-priority follow-on.
- No directional auto-flip for RTL on directional icons (arrows, chevrons).
