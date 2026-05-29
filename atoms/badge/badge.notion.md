# Badge

> Atom · `atoms/badge` · Status: stable · Owner: design-system-agent

A small, non-interactive status / category / count label.

## Live preview

Open `atoms/badge/preview.html`. Tones, status dot, and count usages are all on one page.

## API

| Class             | Purpose                       |
|-------------------|-------------------------------|
| `.badge`          | Base                          |
| `.badge--neutral` | Default / metadata            |
| `.badge--success` | Positive status               |
| `.badge--danger`  | Error / negative status       |
| `.badge--warning` | Caution / pending             |
| `.badge--info`    | Informational                 |
| `.badge--dot`     | Leading status dot            |

## Tokens consumed

All `--badge-*` component tokens (alias the semantic status bg/fg pairs).

## Use cases this solves well

- Status labels
- Category/metadata tags
- Short counts
- Color-independent meaning (text always present)

## Known gaps

- Dismissible Chip variant
- Icon-overlay notification dot

## Accessibility

WCAG 2.2 AA. Text-bearing, not color-only. Non-interactive by design.

---
_Generated from `atoms/badge/badge.notion.md`. Edit the source file._
