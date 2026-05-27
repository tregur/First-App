# Icon

A thin wrapper that gives every inline SVG glyph the same sizing, colour, and accessibility discipline. The wrapper is `1em × 1em`; the SVG inside inherits `width: 1em; height: 1em` so the icon scales with `font-size`.

## When to use

- You need to render a glyph alongside text or inside a control.
- You want every icon in the system to obey one a11y contract.

## When not to use

- Multicolor / bitmap icons — this atom is currentColor-only by design.
- Complex animated illustrations — those belong in their own component.

## Sizes

`sm` (14) · `md` (16, default) · `lg` (20) · `xl` (24). The wrapper sets `font-size`; the SVG follows via `1em`.

## Tones

- default — `--color-fg-default`
- `--muted`, `--subtle` — for low-emphasis ornamentation
- `--danger`, `--success` — for status indicators (always paired with text)

## Accessibility contract

- **Decorative** (the default assumption): `aria-hidden="true"` on the wrapper.
- **Meaningful**: `role="img"` + `aria-label="<description of the meaning>"`.
- Never communicate state with colour alone — pair the icon with text or an aria-label.
- The spin animation honours `prefers-reduced-motion: reduce` automatically.

## Token references

Reads `--icon-size-*` and `--icon-color-*` only. To reskin, edit `tokens/component.json`.

## Known gaps (tracked for the agent)

- No multicolor / bitmap support.
- No morph / micro-interaction primitives beyond spin.
