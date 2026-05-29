# Dialog

A modal dialog built on the **native `<dialog>` element**. The platform gives us focus trap, Escape-to-close, an inert background, top-layer stacking, and `::backdrop` for free — so this organism is mostly tokenized structure, not re-implemented mechanics. Inspired by Radix UI's Dialog (see `inspiration/log.md`).

## When to use

- Confirm a destructive or consequential action.
- A short, focused task that shouldn't lose the user's place (quick edit, invite).
- A blocking error or onboarding moment.

## When not to use

- Non-blocking feedback — that's a Toast.
- Long, complex flows or anything that deserves its own URL — use a page/route.
- Lightweight, anchored UI — that's a Popover/Menu (not modal).

## How to drive it

```js
dialog.showModal();          // open as a modal (focus trap + inert background)
dialog.close('confirm');     // close, set returnValue
```

- Buttons inside `<form method="dialog">` close the dialog on submit and set `returnValue` to their `value` — read it on the `close` event to branch confirm vs. cancel.
- Backdrop-click-to-dismiss is opt-in: the host listens for a click whose `target` is the dialog element itself (see `preview.html`).

## Accessibility contract

- `aria-labelledby` → the `.dialog__title`; `aria-describedby` → the `.dialog__desc`.
- Focus moves into the dialog on open and **returns to the opener** on close — handled by the platform.
- Escape closes (platform). The visible close button is `type="submit" value="cancel"`.
- Background is inert while open (platform) — no manual `aria-hidden` juggling.
- Entrance animation is gated behind `prefers-reduced-motion`.

## Token references

Reads only `--dialog-*` component tokens. The overlay's alpha lives in `color.overlay` (token layer), so no `rgba()` ever appears in this component's CSS. Inner controls use `--button-*` / `--icon-*`.

## Known gaps (tracked for the agent)

- Modal only — no non-modal/popover mode.
- No internal scroll region with sticky header/footer for long content.
- No multi-step (wizard) shell.
