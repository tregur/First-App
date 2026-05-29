# Icon

A single-color, stroke-based SVG glyph on a 24×24 grid. Color inherits via `currentColor`, so an icon dropped into a button or link takes that context's text color for free.

## When to use

- Reinforce a labelled action (icon + text).
- Communicate status or category alongside text.

## When not to use

- As the only content of an interactive control without an accessible name — wrap it in a control that is labelled (`aria-label`), or give the icon `role="img"` + `<title>`.
- For brand logos or illustrations — those are assets, not system icons.

## Sizes

`sm` (16) / `md` (24, default) / `lg` (32). Driven by space tokens.

## Tone

- default — `--icon-color-default`
- `--muted` — secondary tone
- `--inherit` — take the host's `currentColor` (use inside buttons/links)

## Accessibility contract

- **Decorative** (next to a text label): `aria-hidden="true"` — the default in the canonical markup.
- **Meaningful** (conveys info on its own): `role="img"` + a `<title>` child, or label the wrapping control.
- Never rely on color alone to convey meaning.

## Token references

Reads only `--icon-*` component tokens for size/stroke/color.

## Known gaps (tracked for the agent)

- Single-color only — no duotone/multi-color glyphs.
- No centralized sprite/registry build step; icons are inlined per use.
