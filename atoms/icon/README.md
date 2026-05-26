# Icon

A consistent wrapper for SVG glyphs. Handles sizing, color inheritance, and the decorative-vs-meaningful accessibility decision in one place.

## When to use

- You need a glyph next to (or instead of) text.
- The icon is **decorative** — supporting nearby text. Hide it from assistive tech.
- The icon is **meaningful** — communicating something text doesn't. Label it.

## When not to use

- You need a brand asset (logo) — that's a `Brand` atom, not an Icon.
- You need a complex illustration — render the SVG inline, don't shoehorn it.
- The icon needs to convey state alone — pair it with text instead.

## Sizes

`sm` / `md` (default) / `lg` / `xl`. Sizes are based on font-size and inherit cleanly when an icon sits inline within copy.

## Tones

Default uses `currentColor` so icons match surrounding text automatically. Use a tone modifier (`--muted`, `--subtle`, `--danger`, `--success`) only when the icon should diverge from text colour for emphasis or status.

## Accessibility contract

- Default: `aria-hidden="true"`. Decorative icons must be hidden from screen readers.
- Meaningful: `role="img"` and `aria-label="…"`. The label should describe the meaning ("Error", "Sent"), not the glyph ("X mark").
- Never use icon-only without one of the above.
- Animation respects `prefers-reduced-motion`.

## Token references

Only `--icon-*` component tokens. To add a new size or tone, edit `tokens/component.json`.

## Known gaps (tracked for the agent)

- No multicolor / bitmap support. Multi-fill icons need a separate `Sprite` atom.
- Only one motion (spin). Other micro-interactions belong to dedicated components.

## Implementation note

The wrapper sets `font-size`; the inner `<svg>` uses `width: 1em; height: 1em`. This means an icon inside a `<p>` automatically matches the paragraph's font size with no extra rules.
