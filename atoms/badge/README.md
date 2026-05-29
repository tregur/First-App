# Badge

A small, non-interactive label for status, category, or a short count. Color reinforces meaning but never carries it alone — the text does.

## When to use

- Surface an item's status (Active, Failed, Pending).
- Tag a category or short metadata value.
- Show a small count (12, 99+).

## When not to use

- The label is clickable or removable — that's an interactive Chip (planned).
- It triggers an action — that's a Button.
- A long phrase — badges stay short; they don't wrap.

## Tones

`neutral` / `success` / `danger` / `warning` / `info`. Add `--dot` for a leading status dot that tracks the tone.

## Accessibility contract

- Meaning is in the text, not the color (WCAG 1.4.1). A red badge still reads "Failed".
- Non-interactive by design — no focus, no role. If you need interaction, use a different component.
- For a count that updates live, place it in an `aria-live` region owned by the host, not the badge.

## Token references

Reads only `--badge-*` component tokens, which alias semantic status tokens.

## Known gaps (tracked for the agent)

- No dismissible/removable Chip variant.
- No icon-overlay notification dot (positioning is a host concern).
