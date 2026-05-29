# Card

A surface that groups related content and, optionally, actions. The workhorse container for dashboards, lists, and settings. Composes the Badge and Button atoms without restyling them.

## When to use

- Group a title, body, status, and actions into one scannable unit.
- Lay out a grid of comparable items (deploys, projects, plans).

## When not to use

- A bare list of text — that's a list, not a card per row (cards have weight; don't over-use them).
- A modal or dialog — that's the Dialog organism.

## Slots

| Element            | Purpose                         |
|--------------------|---------------------------------|
| `.card__header`    | Title + optional status badge   |
| `.card__title`     | The heading (`h3` by default)   |
| `.card__body`      | Supporting copy                 |
| `.card__actions`   | Footer buttons                  |

## Interactive cards

Use `.card--interactive` **only** when the entire card is a single link or button. It adds hover elevation and a `:focus-within` ring. Do **not** nest other interactive controls inside an interactive card (nested click targets are an accessibility trap).

## Accessibility contract

- Use a real heading (`h3`) for the title so the card appears in the document outline.
- Interactive cards must wrap a genuine `<a>`/`<button>`; the ring comes from `:focus-within`.
- Status is conveyed by the Badge's text, never color alone.

## Token references

Reads only `--card-*` component tokens for the surface. Inner atoms use their own `--badge-*` / `--button-*` tokens.

## Known gaps (tracked for the agent)

- No media/cover-image slot.
- No selectable (checkbox) card state.
