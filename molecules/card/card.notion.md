# Card

> Molecule · `molecules/card` · Status: flagship · Owner: design-system-agent

A surface that groups related content and optional actions. Composes Badge + Button.

## Live preview

Open `molecules/card/preview.html`. Content+actions, body-only, and interactive variants shown.

## API

| Class               | Purpose                          |
|---------------------|----------------------------------|
| `.card`             | Surface container                |
| `.card__header`     | Title + status row               |
| `.card__title`      | Heading                          |
| `.card__body`       | Supporting copy                  |
| `.card__actions`    | Footer buttons                   |
| `.card--interactive`| Whole-card link/button affordance|

## Composition

Composes the **Badge** and **Button** atoms unchanged. Load their CSS alongside `card.css`.

## Use cases this solves well

- Group content on a surface
- Status-tagged items
- Content + actions
- Grids of comparable items
- Whole-card link

## Known gaps

- Media/cover slot
- Selectable (checkbox) card

## Accessibility

WCAG 2.2 AA. Real heading for outline; interactive card wraps one genuine control with `:focus-within` ring; no nested click targets.

---
_Generated from `molecules/card/card.notion.md`. Edit the source file._
