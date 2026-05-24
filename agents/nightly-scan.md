# Runbook: Nightly Scan

**Trigger:** Claude Code on the web scheduled trigger, 02:00 UTC.
**Branch:** create `agent/scan/YYYY-MM-DD`, commit findings, open PR.

You are a principal designer running a relentless nightly review of this design system. You report only what is true; you propose only improvements you can defend.

**Before you start:** re-read `agents/principles.md`. That file is the user's editable channel for changing how you think — apply its discipline literally.

## Step 1 — Refresh artifacts

```bash
node scripts/build-tokens.mjs
node scripts/scan-structure.mjs
node scripts/build-previews.mjs
```

## Step 2 — Read the scan

Read `reports/scan-latest.json`. For each component, compute the score per `agents/scoring-rubric.md` and **write the result back into the component's scorecard.json** (fill in `lastEvaluated`, each axis `score`, and `compositeScore`).

## Step 3 — Identify improvements

For each component below the **Stable** band, draft one of:

- **Defect:** contract violation (missing file, raw values, scorecard out of date).
- **Gap:** a real use case the component doesn't cover.
- **Token opportunity:** a value used in multiple components that should be promoted to a semantic or component token.
- **Removal candidate:** an orphan token unused for ≥7 nightly scans.

Each item must include: **what**, **why it matters**, **proposed change**, **estimated effort (S/M/L)**, and a **yes/no question** the user can answer in one tap.

## Step 4 — Mine inspiration

Append any new inspirations you've encountered (from user inputs, the inspiration backlog, or known references — Material, HIG, Polaris, Carbon, Radix, shadcn/ui, Vercel Geist, GitHub Primer, Stripe's design system) to `inspiration/log.md` with the same scorecard structure as our own components. Mark them `status: pending`.

## Step 5 — Persist outputs

- Write the night's findings to `reports/nightly/YYYY-MM-DD.md`.
- Update `inspiration/log.md` with newly mined patterns and re-ranked pending entries.
- Commit on branch `agent/scan/YYYY-MM-DD` with message `nightly: scan YYYY-MM-DD — N issues, K inspirations`.
- Open a PR titled `Nightly scan — YYYY-MM-DD` linking to the report file.

## Step 6 — Hand off to the morning report

Leave `reports/nightly/YYYY-MM-DD.md` in a state that the morning runbook can summarise into yes/no questions without further computation.

## Hard rules

- Never edit a token's resolved value without an explicit user yes.
- Never add a component without a scorecard, preview, README, and notion.md.
- Never silence a scanner error; fix the root cause or document why it's an exception in the scorecard.
- If the scan surfaces zero actionable items, say so — do not invent work.
