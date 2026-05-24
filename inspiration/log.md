# Inspiration Log

A ranked backlog of external components and patterns we are considering for our system. Each entry uses the same scorecard structure as our own components, so apples-to-apples ranking is possible.

The nightly agent appends new entries here. The morning report surfaces the top pending entries for a yes/no decision. Approved entries graduate into `agents/component-intake.md`. Rejected entries are marked `status: rejected` with a reason and stay in the log so we don't re-evaluate them every night.

## How to read this file

Entries are ordered by `score` descending, with `status: pending` entries first.

## Status legend

- `pending` — awaiting user decision
- `approved` — queued for intake, see linked PR
- `rejected` — declined with reason
- `shipped` — component now lives in this system

---

## Entries

### Radix UI · Dialog (modal)
- **Source:** https://www.radix-ui.com/primitives/docs/components/dialog
- **Status:** pending
- **Why it's worth studying:** widely-cited reference for accessible modal mechanics — focus trap, scroll lock, escape handling, portal rendering. Their compound-component API is a teaching example.
- **What we'd take:** the a11y mechanics and the compound subcomponent shape (`Dialog`, `Dialog.Trigger`, `Dialog.Content`, `Dialog.Title`, `Dialog.Description`, `Dialog.Close`).
- **What we'd leave:** the React coupling — we'd port the structural pattern, not the implementation.
- **Use cases it solves well:**
  1. Confirm destructive action
  2. Multi-step task without leaving the page
  3. Quick edit without a route change
  4. Light onboarding moments
  5. Error / blocking state
- **Score:** 9/10 (provisional — needs full evaluation by the nightly agent)

### shadcn/ui · Toast
- **Source:** https://ui.shadcn.com/docs/components/sonner
- **Status:** pending
- **Why it's worth studying:** the de facto modern reference for non-blocking notifications: stacking, swipe-to-dismiss, action affordances, screen-reader semantics via aria-live regions.
- **What we'd take:** the visual rhythm + the aria-live conventions.
- **What we'd leave:** the React-only library packaging.
- **Use cases it solves well:**
  1. Success confirmation after async action
  2. Soft error recovery with undo
  3. Background process completion ("Export ready")
  4. Connection / sync status
- **Score:** 8/10

### GitHub Primer · Segmented Control
- **Source:** https://primer.style/design/components/segmented-control
- **Status:** pending
- **Why it's worth studying:** clean, accessible alternative to tabs for view-mode switching. The keyboard model (arrow keys, home/end) is canonical.
- **Use cases it solves well:**
  1. Switch between equivalent view modes (list / grid / kanban)
  2. Toggle between time ranges (day / week / month)
  3. Filter scope (mine / team / all)
- **Score:** 7/10

### Stripe Dashboard · Inline empty state
- **Source:** observation
- **Status:** pending
- **Why it's worth studying:** their empty-state pattern (illustration + one-line headline + a single primary CTA + a "learn more" link) is opinionated and reduces decision fatigue. We don't have an empty-state component yet.
- **Use cases it solves well:**
  1. New account, no data yet
  2. Filtered list with zero results
  3. Permission-restricted region
- **Score:** 8/10

### Vercel Geist · Input
- **Source:** https://vercel.com/geist/input
- **Added:** 2026-05-24
- **Status:** pending
- **Why it's worth studying:** the canonical "clean input." Their treatment of prefix/suffix slots (icons, currency, units, `.com`) and inline error display is what we'd lift wholesale to close our Input gap #1.
- **What we'd take:** the slot pattern (leading/trailing visual + functional slot), inline error placement (right-aligned, color-coded, screen-reader-linked), and the resting-state typography weight.
- **What we'd leave:** the React/Geist component packaging — pattern only.
- **Use cases it solves well:**
  1. Money input (`$` prefix, `.00` suffix)
  2. URL input (`https://` prefix, `.com` suffix)
  3. Search bar (search-glyph prefix, clear-X suffix)
  4. Password with show/hide (eye toggle suffix)
  5. Inline-validated email (checkmark suffix on valid)
- **Score:** 8/10 (provisional — full evaluation by tomorrow's nightly)
