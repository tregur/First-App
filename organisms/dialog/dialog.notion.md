# Dialog

> Organism · `organisms/dialog` · Status: stable · Owner: design-system-agent
> Inspiration: Radix UI · Dialog

A modal built on the native `<dialog>` element. Platform handles focus trap, Esc, inert background, top-layer, and `::backdrop`.

## Live preview

Open `organisms/dialog/preview.html`. A destructive-confirm and a form dialog are both openable and report their close reason.

## API

| Class             | Purpose                          |
|-------------------|----------------------------------|
| `.dialog`         | The `<dialog>` surface           |
| `.dialog__panel`  | `<form method="dialog">` wrapper |
| `.dialog__header` | Title + close                    |
| `.dialog__title`  | Heading (labelledby target)      |
| `.dialog__desc`   | Description (describedby target) |
| `.dialog__footer` | Action buttons                   |
| `.dialog__close`  | Icon-only corner close           |

## Driving it

- `el.showModal()` to open; `el.close(value)` to close.
- Buttons in `<form method="dialog">` close + set `returnValue`.
- Backdrop dismiss is host-wired (click target === dialog).

## Composition

Composes the **Button** and **Icon** atoms unchanged.

## Use cases this solves well

- Confirm destructive action
- Quick form without route change
- Esc / backdrop / button dismiss
- Focus trap + restore (native)

## Known gaps

- Modal only (no popover mode)
- No internal scroll region for long content
- No multi-step wizard shell

## Accessibility

WCAG 2.2 AA. Labelled + described; native focus management; Esc; inert background; reduced-motion honored.

---
_Generated from `organisms/dialog/dialog.notion.md`. Edit the source file._
