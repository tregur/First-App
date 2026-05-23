# Component Scoring Rubric

Every component is scored on two dimensions, combined into a composite.

## 1. Use-case coverage (0–10)

Each component's `*.scorecard.json` lists `useCases[]` with `supported: true|false`. Score:

```
useCaseScore = round(10 * (supported / total))
```

The agent should propose new use cases as the system evolves — a component that "covers all its use cases" only because the list is short is not a good component.

## 2. Quality axes (each 0–5)

| Axis            | Definition                                                                 |
|-----------------|----------------------------------------------------------------------------|
| `tokenPurity`   | 5 = zero raw values in CSS. -1 per kind of raw value found.                |
| `accessibility` | 5 = documented a11y contract met (focus, ARIA, semantics, reduced-motion). |
| `composability` | 5 = works cleanly inside ≥3 documented host contexts.                      |
| `documentation` | 5 = README + Notion + preview all present and current.                     |
| `previewCoverage` | 5 = every variant × every state visible in preview.html.                 |

```
qualityScore = average of all 5 axes, scaled to 0–10
compositeScore = round( 0.5 * useCaseScore + 0.5 * qualityScore )   // 0–10
```

## Banding

| Score | Band     | Meaning                                              |
|-------|----------|------------------------------------------------------|
| 9–10  | Flagship | Reference quality. Use as a model for new components |
| 7–8   | Stable   | Production-ready                                     |
| 5–6   | Working  | Functional but flagged for improvement               |
| 3–4   | Beta     | Behind the contract — agent proposes blockers        |
| 0–2   | Broken   | Do not ship; agent recommends removal or rewrite     |

The morning report sorts components by composite descending, then surfaces every component below the **Stable** band as an actionable item.
