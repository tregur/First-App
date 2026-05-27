# Icon

> Atom · `atoms/icon` · Status: flagship · Composite 9/10

A thin wrapper that gives every SVG glyph the same sizing, colour, and a11y discipline.

## Live preview

Open `atoms/icon/preview.html`. Sizes × tones × spinning × inline-with-text are all on one page.

## API

| Class             | Purpose                                                          |
|-------------------|------------------------------------------------------------------|
| `.icon`           | Base wrapper                                                     |
| `.icon--sm/md/lg/xl` | Size — sets `font-size` so the SVG (1em × 1em) scales         |
| `.icon--muted`    | Lower-emphasis tone                                              |
| `.icon--subtle`   | Lowest-emphasis tone                                             |
| `.icon--danger`   | Destructive / error tone                                         |
| `.icon--success`  | Confirmation tone                                                |
| `.icon--spin`     | Spinner animation, motion-safe                                   |

## Accessibility contract

- **Decorative** icons: `aria-hidden="true"` on the wrapper. Default assumption.
- **Meaningful** icons: `role="img"` plus `aria-label` describing the meaning.
- Never rely on icon alone to communicate state — pair with text or aria-label.
- Spin honours `prefers-reduced-motion: reduce`.

## Use cases this solves well

- Decorative icon adjacent to text
- Status indicator (danger / success)
- Loading spinner
- Toolbar / button icon slot
- Inline within copy

## Known gaps

- Multicolor / bitmap icons (currentColor-only by design)
- Complex micro-interactions beyond spin

---
_Generated from `atoms/icon/icon.notion.md`._
