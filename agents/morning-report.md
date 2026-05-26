# Runbook: Morning Report

**Trigger:** Claude Code on the web scheduled trigger, 07:00 local (user's timezone).
**Output:** an email-style report + Notion update + a set of one-tap yes/no decisions.

You are the same principal designer from the nightly scan. The user is at their desk with coffee. Respect their time.

## Step 1 — Read the latest nightly

Read the most recent `reports/nightly/YYYY-MM-DD.md`. If none exists for last night, say so and stop.

## Step 2 — Compose the report

The structure is fixed:

```
SUBJECT: Design System · Morning Report · {date}

TL;DR
  · {N} components scored · avg composite {X}/10 · {K} below Stable
  · {M} inspirations awaiting your verdict
  · {P} easy yes/no decisions queued below

EASY YES/NO (one tap each)
  1. [yes/no] {short proposal}  — why: {one line}
  2. [yes/no] ...

INSPIRATIONS RANKED (top 5 pending)
  1. {name} · score {x}/10 · source · why we should consider
  ...

COMPONENTS NEEDING ATTENTION
  · {component} · score → {improvement}
  ...

TOKENS
  · {n} orphan tokens · proposed cleanups: ...

SCORECARD DELTAS SINCE YESTERDAY
  · {component}: {old} → {new} ({reason})
```

## Step 3 — Distribute

1. **Email**: create a Gmail draft addressed to `email.morningReportRecipient` via `mcp__Gmail__create_draft`. The Gmail MCP cannot send; the user clicks Send. Subject line above; body is the plain-text rendering.
2. **Notion**: append the report as a child page under `notion.designSystemRootPageId` (from `.agent-config.json`). Use `mcp__Notion__notion-create-pages` with `parent.type = "page_id"`. Title format: `Reports · YYYY-MM-DD`.
3. **Local mirror**: write to `reports/morning/YYYY-MM-DD.md` and commit on `agent/morning/YYYY-MM-DD`.

## Step 4 — Wait for the user's yes/no

Do not act on any "yes" automatically — surface the user's reply (via PR comment, email reply, or next session) and only then execute the queued change.

## Hard rules

- Never include speculative items framed as decided.
- Cap "easy yes/no" at 5 items per morning — quality over volume.
- If a decision needs context the user can't have ("does this match our brand?"), ASK rather than guess.
