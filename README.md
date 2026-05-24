# Agentic Design System

A best-in-class, token-driven design system built on Brad Frost's Atomic Design methodology and maintained by an autonomous Claude agent that reviews, scores, and improves the system on a nightly cadence.

## The Atomic Hierarchy

```
tokens/      → the smallest decisions (color, space, type, motion, radius)
atoms/       → indivisible UI primitives (Button, Input, Icon, Badge)
molecules/   → simple groupings of atoms (FormField, SearchBar, Card)
organisms/   → complex, standalone sections (Header, ProductCard, DataTable)
templates/   → page-level layouts (no real content, just structure)
pages/       → concrete instances of templates with real content
```

Every level depends only on the level below. Atoms reference **only** tokens. Molecules reference atoms + tokens. And so on. No layer skips, no shortcuts.

## Token Architecture (W3C-aligned)

Three tiers, in order of abstraction:

1. **Primitive tokens** — raw values (`color.blue.500: #2563eb`)
2. **Semantic tokens** — intent-based (`color.action.primary: {color.blue.500}`)
3. **Component tokens** — component-scoped (`button.primary.bg: {color.action.primary}`)

Components reference **semantic** or **component** tokens. Never primitives. This is the rule that lets us reskin everything by editing one file.

Tokens live in `tokens/*.json` and compile to CSS custom properties in `tokens/build/tokens.css` via `scripts/build-tokens.mjs`.

## Component Contract

Every component shipped to this system MUST have:

- `<name>.html` — the component markup
- `<name>.css` — styles using token variables only (no raw values)
- `preview.html` — a self-contained preview showing every variant + state
- `<name>.scorecard.json` — the use-case scorecard (see `agents/scoring-rubric.md`)
- `<name>.notion.md` — the Notion documentation source (synced nightly)
- `README.md` — short rationale: when to use, when not to use, accessibility notes

A component that doesn't meet the contract is flagged on the next nightly scan.

## The Principles File

`agents/principles.md` is the agent's internalized study of Brad Frost's Atomic Design and the surrounding design-systems lineage. The agent re-reads it before every nightly scan. **Edit this file to change how the agent thinks** — there is no other channel.

## The Agent Loop

The agent runs on two schedules:

- **Nightly (02:00 UTC)** — scans the whole system, scores every component, drafts improvement recommendations, updates Notion, appends to the inspiration log. See `agents/nightly-scan.md`.
- **Morning (07:00 local)** — emits the morning report: yes/no decisions, ranked inspirations awaiting approval, scorecard deltas. See `agents/morning-report.md`.

Every change made by the agent in a 24-hour window is captured in a Google Doc daily changelog. See `agents/daily-changelog.md`.

## Inspiration Pipeline

External patterns we're studying live in `inspiration/log.md`, scored on the same rubric as our own components. The morning report ranks pending entries and asks for a yes/no. Approved entries graduate into a real component PR; rejected entries are archived with the reason.

## Conventions

- **Brad Frost discipline:** atoms are never aware of their context. A Button doesn't know it's in a Header.
- **Token purity:** if you find yourself typing a hex code in a component file, you're doing it wrong.
- **One source of truth:** tokens.json is canonical. CSS is generated. Don't edit the generated file.
- **Accessibility is non-negotiable:** every component ships with documented a11y behavior and meets WCAG 2.2 AA.

## Getting Started

```bash
npm run build:tokens   # regenerate tokens/build/tokens.css
npm run preview        # open previews/index.html
```

## Repository Map

| Path | What it is |
|---|---|
| `tokens/` | Source-of-truth design tokens (JSON) + compiled CSS |
| `atoms/` … `pages/` | Atomic Design layers |
| `previews/` | Generated browsable index of every component preview |
| `inspiration/` | External patterns awaiting evaluation |
| `agents/` | Runbooks that the scheduled Claude session executes |
| `reports/` | Local mirror of daily changelogs and morning reports |
| `scripts/` | Build + scan utilities |
| `.github/workflows/` | CI for token build + structural validation |
