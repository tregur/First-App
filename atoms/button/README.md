# Button

The primary affordance for actions. One of the few atoms a user touches dozens of times in a session — so it carries the design system's whole personality. Treat it as a tier-1 component.

## When to use

- The user is about to **do** something (submit, save, delete, advance).
- The action is the most important thing on the current line / region.

## When not to use

- The user is **going** somewhere — that's a link. (Yes, even if it looks like a button. Semantics first; styling can match.)
- The action is one of many equal-weight options — that's a tab, segmented control, or menu.
- The action toggles a binary value — that's a switch or toggle button.

## Variants

| Variant     | Use for                                      |
|-------------|----------------------------------------------|
| `primary`   | The single most important action on a view   |
| `secondary` | Supporting actions; one or many per view     |
| `ghost`     | Low-emphasis actions inside dense UI         |
| `danger`    | Destructive actions (delete, remove, leave)  |

## Sizes

`sm` / `md` (default) / `lg`. Match the density of the surrounding UI. Toolbars use `sm`; landing page CTAs use `lg`.

## Accessibility contract

- Always use `<button>` for actions; `<a>` for navigation. Style is shared, semantics are not.
- Provide a visible, descriptive label. Avoid "Click here" / "OK".
- For icon-only buttons, supply `aria-label`. (Icon-only is a known gap — see scorecard.)
- Loading state is communicated with `aria-busy="true"` and the spinner overlay; disable other interactions while busy.
- Disabled state uses the `disabled` attribute (not just CSS) — keyboard users must skip it.
- Focus ring is always visible via `:focus-visible`. Do not remove it.

## Token references

This component reads **only** from `--button-*` component tokens (which alias semantic tokens). To reskin, edit `tokens/component.json` — not this file.

## Known gaps (tracked for the agent)

- No dedicated `IconButton` variant — square, icon-only, accessible.
- No `loading` text option (currently the label disappears under the spinner).
- No `toggle` variant for binary on/off actions.

The nightly agent reviews these and proposes promotions to real work.
