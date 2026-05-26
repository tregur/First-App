# Runbook: Daily Changelog

**Trigger:** Claude Code on the web scheduled trigger, 23:30 local (user's timezone).
**Output:** a Google Doc capturing every change in the 24h window.

## Step 1 — Gather

```bash
git log --since="24 hours ago" --pretty="format:%h %cI %s%n%b%n---"
```

For each commit, classify:

- `feat` — new component or new variant
- `fix` — defect resolution
- `tokens` — token additions / renames / removals
- `docs` — README or Notion updates
- `scan` / `report` — agent-generated artifacts (group these into a single summary line)
- `inspiration` — log additions

Also diff `reports/scan-latest.json` vs. yesterday's scan to capture:

- new components added today (with their starting composite score)
- score deltas per component (old → new, with reason if known)
- newly closed vs. opened gaps

## Step 2 — Format

```
# Design System · Daily Changelog · {date}

## What changed
- {bulleted list, grouped by category above}

## Scorecard movement
- {component}: {old}/10 → {new}/10 — {reason}

## Components added
- {component} (layer · starting score)

## Components removed
- {component} (reason)

## Inspiration intake
- {n} new patterns logged; top: {top3 by score}

## Decisions executed today
- {yes/no items the user approved}

## Open questions for tomorrow's morning report
- {bullets}
```

## Step 3 — Publish

1. **Google Drive**: append today's section to `currentMonthChangelogDocId` (in `.agent-config.json`).
   - On the **first day of a new month**: create a fresh Doc titled `Design System Changelog · YYYY-MM` via `mcp__Google-Drive__create_file`, update `currentMonthChangelogDocId` + `currentMonth` in the config, commit the config change alongside today's local mirror.
   - On every other day: read the existing Doc, append the dated section to the top (newest first), and re-write.
2. **Local mirror**: write to `reports/daily/YYYY-MM-DD.md` and commit.

## Hard rules

- One Google Doc per month, dated sections inside it (avoids inbox sprawl).
- Never publish an empty changelog — if nothing changed, just commit "no-op day" locally and skip Google Doc update.
- Link every entry back to a commit SHA where possible.
