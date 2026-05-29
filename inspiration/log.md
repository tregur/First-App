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
- **Status:** shipped → `organisms/dialog` (2026-05-29)
- **Why it mattered:** widely-cited reference for accessible modal mechanics — focus trap, scroll lock, escape handling, portal rendering. Their compound-component API is a teaching example.
- **What we took:** the a11y contract (labelledby/describedby, focus trap + restore, Esc, inert background) and the structural slots (header/title/desc/footer/close).
- **What we left:** the React coupling and JS-reimplemented focus trap — we ported the structure onto the **native `<dialog>` element**, which gives focus trap, Esc, inert background, and `::backdrop` for free.
- **Outcome:** Dialog organism scored 8/10 (Stable) on first commit. Remaining gaps tracked in its scorecard (non-modal mode, long-content scroll, wizard).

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

### Vercel Geist · Switch (toggle)
- **Source:** https://vercel.com/geist/switch
- **Status:** pending
- **Why it's worth studying:** the canonical binary on/off control. Directly closes our tracked **Button → toggle** gap. Crisp thumb motion, clear checked/unchecked affordance, `role="switch"` + `aria-checked` semantics, keyboard space/enter toggle.
- **What we'd take:** the `role="switch"` a11y contract and the motion (gated on reduced-motion).
- **What we'd leave:** Vercel-specific sizing scale; we'd map to our space tokens.
- **Use cases it solves well:**
  1. Toggle a setting on/off instantly (no save button)
  2. Enable/disable a feature flag
  3. Compact on/off inside a list row
  4. Opt in/out of a preference
- **Score:** 8/10

### shadcn/ui · Select (combobox)
- **Source:** https://ui.shadcn.com/docs/components/select
- **Status:** pending
- **Why it's worth studying:** closes our tracked **Input → "Select / combobox" gap**. Strong keyboard model (type-ahead, arrow/Home/End, Esc), listbox semantics, and a trigger that visually matches our Input atom.
- **What we'd take:** the listbox/option ARIA pattern and trigger-matches-input styling.
- **What we'd leave:** the popover-positioning library; we'd start with the native `<select>` styled to match, then layer a custom listbox only if needed.
- **Use cases it solves well:**
  1. Choose one option from a known set
  2. Type-ahead filtering of a long list
  3. Grouped options
  4. Form field selection (composes into FormField)
- **Score:** 8/10

### Radix UI · Tooltip
- **Source:** https://www.radix-ui.com/primitives/docs/components/tooltip
- **Status:** pending
- **Why it's worth studying:** the reference for hover/focus hint mechanics done accessibly — delay timing, focus parity (not hover-only), `aria-describedby` wiring, dismiss on Esc. Pairs naturally with icon-only buttons (another tracked gap).
- **What we'd take:** the focus-parity rule and describedby wiring.
- **What we'd leave:** the controlled-state React API.
- **Use cases it solves well:**
  1. Explain an icon-only control
  2. Surface a truncated label in full
  3. Give a keyboard shortcut hint
- **Score:** 7/10

### Carbon Design System · Data Table
- **Source:** https://carbondesignsystem.com/components/data-table/usage/
- **Status:** pending
- **Why it's worth studying:** the most rigorous open data-table spec — sortable headers, selection, density, sticky header, empty/loading/error states, and a thorough a11y story. A high-leverage organism once our atoms/molecules are mature.
- **What we'd take:** the state matrix (loading/empty/error) and the sort + selection a11y semantics.
- **What we'd leave:** the heavy theming layer; we'd ride our own tokens.
- **Use cases it solves well:**
  1. Browse/sort a list of records
  2. Select rows for a bulk action
  3. Dense admin/data views
  4. Paginated server-driven data
  5. Empty / loading / error states
- **Score:** 7/10
