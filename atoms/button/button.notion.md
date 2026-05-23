# Button

> Atom · `atoms/button` · Status: stable · Owner: design-system-agent

The primary affordance for actions. Every product surface uses this — treat it as tier 1.

## Live preview

Open `atoms/button/preview.html` in a browser. Variants × sizes × states are all on one page.

## API

| Class                | Purpose                          |
|----------------------|----------------------------------|
| `.btn`               | Base                             |
| `.btn--sm/md/lg`     | Size                             |
| `.btn--primary`      | Default high-emphasis variant    |
| `.btn--secondary`    | Supporting actions               |
| `.btn--ghost`        | Low-emphasis, dense UI           |
| `.btn--danger`       | Destructive actions              |
| `.btn--block`        | Full-width                       |
| `[disabled]`         | Disabled state                   |
| `[aria-busy="true"]` | Loading state with spinner       |

## Tokens consumed

All `--button-*` component tokens. Component tokens alias semantic tokens — never primitives.

## Use cases this solves well

- Submit a form
- Cancel / dismiss
- Trigger destructive action (with confirmation pattern)
- Navigate (as anchor, styled `.btn`)
- Trigger async work (loading state)
- Toolbar action with leading icon

## Known gaps

- Icon-only / square variant
- Toggle (on/off) variant
- Split-button menu

## Accessibility

WCAG 2.2 AA. Always visible focus ring, semantic `<button>`, `aria-busy` for loading, `disabled` for disabled.

---
_This page is generated from `atoms/button/button.notion.md` by the nightly agent. Edit the source file._
