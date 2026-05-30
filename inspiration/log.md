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

### Vercel Geist · Skeleton
- **Source:** https://vercel.com/geist/skeleton
- **Status:** pending
- **Added:** 2026-05-30
- **Why it's worth studying:** Geist's skeleton is a shimmer-free, geometry-first loading primitive that composes 1:1 with the final layout. The discipline is "skeleton = empty version of the real thing," not a separate visual language.
- **What we'd take:** the shape primitives (rect, circle, text-line) and the rule that a skeleton's bounding box must match the rendered component's bounding box exactly.
- **What we'd leave:** the React component shape; ours stays declarative HTML + tokens.
- **Use cases it solves well:**
  1. Async list loading (rows materialising in place)
  2. Above-the-fold deferral on slow networks
  3. Optimistic UI before round-trip resolves
  4. Tab/panel switch with cached layout, uncached data
- **Score:** 8/10

### Shopify Polaris · Banner (inline alert)
- **Source:** https://polaris.shopify.com/components/feedback-indicators/banner
- **Status:** pending
- **Added:** 2026-05-30
- **Why it's worth studying:** Polaris's banner is the cleanest take on persistent, non-blocking inline messaging — status tone, dismissibility, optional action, and a strict information hierarchy. Toast (transient) and Banner (persistent) are two distinct components, and Polaris is explicit about it.
- **What we'd take:** the tone scale (info/success/warning/critical) mapped to our semantic color tokens, and the "one action, one dismiss" affordance contract.
- **Use cases it solves well:**
  1. Top-of-page system status (incident, maintenance window)
  2. Form-level validation summary
  3. Plan / billing / quota nudges
  4. Reversible just-happened confirmations that need to persist past a toast lifetime
  5. Inline permission requests
- **Score:** 8/10

### Material 3 · Tonal button
- **Source:** https://m3.material.io/components/buttons/overview
- **Status:** pending
- **Added:** 2026-05-30
- **Why it's worth studying:** the "tonal" emphasis level sits cleanly between filled and outlined — softer than primary, more present than secondary. Several products end up reinventing it badly as a custom "muted primary."
- **What we'd take:** as a fifth Button variant (`btn--tonal`) referencing a new `--button-tonal-*` token family. Cheapest possible expansion of our existing atom.
- **What we'd leave:** Material's elevation language; we stay flat.
- **Use cases it solves well:**
  1. Secondary CTA that still needs to feel "primary-ish" on dense screens
  2. Bulk-action toolbar buttons
  3. Card-level action without competing with page-level primary
- **Score:** 7/10

### IBM Carbon · Tag
- **Source:** https://carbondesignsystem.com/components/tag/usage
- **Status:** pending
- **Added:** 2026-05-30
- **Why it's worth studying:** Carbon's tag separates two concerns we usually collapse — "tag" (metadata about a thing) and "selectable filter" (a control). Their interactive vs. read-only split is a model.
- **What we'd take:** the dual-mode contract (read-only vs. interactive) and the size scale (sm/md).
- **Use cases it solves well:**
  1. Categorisation metadata on cards/rows
  2. Active filter chips above a list
  3. Multi-select tag input
  4. Status pill (read-only)
- **Score:** 7/10
