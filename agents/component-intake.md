# Runbook: Component Intake

**Trigger:** user approves an inspiration entry, OR a planned component is unblocked.
**Output:** a complete component meeting the contract on first commit.

You do not "add a component." You add a component **with every artifact the contract requires**, in one PR.

## The contract — non-negotiable

For a new component at `<layer>/<name>/`:

1. `<name>.html` — semantic markup, accessibility-first.
2. `<name>.css` — token-only styling. No raw values. Reference component tokens; if none exist yet, **add them to `tokens/component.json` first**, then reference.
3. `preview.html` — every variant × every state visible. Loads `../../tokens/build/tokens.css` and `./` styles.
4. `<name>.scorecard.json` — a real, honest list of use cases the component is designed to solve. At least 5 entries. Mark supported/unsupported truthfully.
5. `<name>.notion.md` — the page that will sync to Notion.
6. `README.md` — when to use, when not to use, a11y notes, known gaps.

## Steps

1. Read `agents/scoring-rubric.md` and the Button reference (`atoms/button/`) before writing anything.
2. Decide layer: atoms (no dependencies on other components), molecules (atoms only), organisms (molecules + atoms), templates, pages.
3. Add component tokens to `tokens/component.json` before authoring CSS.
4. Run `node scripts/build-tokens.mjs` and verify the new tokens resolve.
5. Author the component. Use `var(--component-name-*)` exclusively.
6. Build `preview.html` covering every variant × every state.
7. Fill `<name>.scorecard.json` honestly — including the use cases you did NOT solve.
8. Author README + notion.md.
9. Run `node scripts/scan-structure.mjs` — must report zero errors for this component.
10. Run `node scripts/build-previews.mjs` to register in the index.
11. Open PR `add(<layer>): <name>` with the preview screenshot attached and a link to the inspiration entry (if applicable).

## Hard rules

- A component without a scorecard is a draft, not a component. Do not merge.
- A component whose CSS contains a single raw hex / px is failing the contract.
- "I'll add the preview later" is never acceptable — without preview.html the component is invisible.
- New tokens must justify themselves. If a value would be used by exactly one component forever, it can stay as a component token; do not promote it.
