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

### Vercel Geist · Command Menu (cmdk)
- **Source:** https://vercel.com/geist (cmdk package)
- **Status:** pending
- **Why it's worth studying:** the modern reference for keyboard-driven navigation and action invocation. Pairs naturally with our scoring habit (every command is a scored use case).
- **What we'd take:** the input-driven filtering model, the grouped result shape, the keyboard contract (cmd-k to open, ↑/↓ to navigate, enter to commit, escape to dismiss).
- **What we'd leave:** the React package itself — we'd port the structural pattern.
- **Use cases it solves well:**
  1. Global search / "go anywhere" navigation
  2. Action launcher (run a command without finding a button)
  3. Recently-used / contextual recall
  4. Lightweight inline picker (project, account, theme)
- **Score:** 8/10
- **Added:** 2026-05-31 nightly

### Carbon · Notification Banner
- **Source:** https://carbondesignsystem.com/components/notification/
- **Status:** pending
- **Why it's worth studying:** fills the gap between transient Toast and blocking Dialog — a persistent inline message bound to a region. Carbon's variants (info / success / warning / error) and roles (low-contrast / high-contrast) are well-thought-through.
- **What we'd take:** the role taxonomy + the inline placement contract (banner belongs to the region it warns about, not the global frame).
- **Use cases it solves well:**
  1. Persistent system status (degraded service)
  2. Inline error explaining a failed save
  3. Permission / trial / quota warnings on a specific surface
  4. Migration / deprecation notice scoped to a page
- **Score:** 7/10
- **Added:** 2026-05-31 nightly

### Apple HIG · Action Sheet
- **Source:** https://developer.apple.com/design/human-interface-guidelines/action-sheets
- **Status:** pending
- **Why it's worth studying:** the canonical mobile pattern for destructive confirmation — slides up from bottom, lists the action in red, cancel beneath, dismisses by tap-outside. Defines a contract we'll want when we add a mobile surface.
- **Use cases it solves well:**
  1. Confirm destructive action on mobile
  2. Choose-one-of-few without a full modal
  3. Sheet-anchored secondary menu
- **Score:** 6/10 (lower web leverage; included to set the mobile contract early)
- **Added:** 2026-05-31 nightly

### Stripe Dashboard · Inline empty state
- **Source:** observation
- **Status:** pending
- **Why it's worth studying:** their empty-state pattern (illustration + one-line headline + a single primary CTA + a "learn more" link) is opinionated and reduces decision fatigue. We don't have an empty-state component yet.
- **Use cases it solves well:**
  1. New account, no data yet
  2. Filtered list with zero results
  3. Permission-restricted region
- **Score:** 8/10
