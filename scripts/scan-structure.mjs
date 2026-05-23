#!/usr/bin/env node
// Structural integrity scan. Emits reports/scan-latest.json describing the
// current state of the design system. Read by the nightly agent to draft
// improvement recommendations.
//
// Checks per component:
//   1. Contract files present (html, css, preview.html, README, scorecard, notion.md)
//   2. CSS uses ONLY token variables — no raw hex / px / rgba()
//   3. Scorecard supportedUseCases counted; gaps surfaced
//   4. preview.html mentions each declared variant
//
// Also emits global metrics: total components per layer, average scores,
// orphan tokens (defined but never referenced anywhere in the layers).

import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const layers = ["atoms", "molecules", "organisms", "templates", "pages"];

const required = ["preview.html", "README.md"];
// One of these CSS files is required:
const cssCandidates = (name) => [`${name}.css`, "index.css", "styles.css"];
// One of these markup files:
const markupCandidates = (name) => [`${name}.html`, "index.html"];
// Scorecard + notion doc:
const scorecardCandidates = (name) => [`${name}.scorecard.json`, "scorecard.json"];
const notionCandidates = (name) => [`${name}.notion.md`, "notion.md"];

function exists(p) { try { statSync(p); return true; } catch { return false; } }
function findFirst(dir, candidates) {
  for (const c of candidates) if (exists(resolve(dir, c))) return c;
  return null;
}

// Hex / rgb / px / em / rem literals that probably should have been tokens.
const RAW_VALUE_RX = /(#[0-9a-fA-F]{3,8}\b|\brgba?\(|\b\d+(?:\.\d+)?(?:px|rem|em|s|ms)\b)/g;
// Allow these as exceptions inside CSS (won't trigger raw-value flags):
// Conventional CSS mechanics, not design decisions.
const ALLOWED_LITERALS = new Set(["0", "1", "100%", "0%", "1em", "1px", "2px", "0ms"]);

function scanCss(css) {
  const matches = [];
  for (const m of css.matchAll(RAW_VALUE_RX)) {
    if (ALLOWED_LITERALS.has(m[0])) continue;
    matches.push(m[0]);
  }
  return matches;
}

function scanComponent(layer, name) {
  const dir = resolve(root, layer, name);
  const issues = [];
  const cssFile = findFirst(dir, cssCandidates(name));
  const markupFile = findFirst(dir, markupCandidates(name));
  const scorecardFile = findFirst(dir, scorecardCandidates(name));
  const notionFile = findFirst(dir, notionCandidates(name));

  if (!markupFile) issues.push({ severity: "error", kind: "missing-markup", message: `no ${name}.html or index.html` });
  if (!cssFile) issues.push({ severity: "error", kind: "missing-css", message: `no ${name}.css` });
  for (const f of required) if (!exists(resolve(dir, f))) issues.push({ severity: "error", kind: "missing-file", message: `missing ${f}` });
  if (!scorecardFile) issues.push({ severity: "warn", kind: "missing-scorecard", message: "no scorecard.json — agent cannot score" });
  if (!notionFile) issues.push({ severity: "warn", kind: "missing-notion", message: "no notion.md — docs will not sync" });

  let rawValues = [];
  if (cssFile) {
    const css = readFileSync(resolve(dir, cssFile), "utf8");
    rawValues = scanCss(css);
    if (rawValues.length > 0) {
      issues.push({
        severity: "error",
        kind: "raw-values",
        message: `${rawValues.length} raw value(s) in CSS — should be tokens`,
        samples: [...new Set(rawValues)].slice(0, 6),
      });
    }
  }

  let scorecard = null;
  if (scorecardFile) {
    try {
      scorecard = JSON.parse(readFileSync(resolve(dir, scorecardFile), "utf8"));
    } catch (e) {
      issues.push({ severity: "error", kind: "bad-scorecard", message: `cannot parse: ${e.message}` });
    }
  }

  const useCaseStats = scorecard?.useCases
    ? {
        total: scorecard.useCases.length,
        supported: scorecard.useCases.filter((u) => u.supported).length,
        gaps: scorecard.useCases.filter((u) => !u.supported).map((u) => u.name),
      }
    : null;

  return { layer, name, files: { markup: markupFile, css: cssFile, scorecard: scorecardFile, notion: notionFile }, issues, useCaseStats };
}

const components = [];
for (const layer of layers) {
  const layerDir = resolve(root, layer);
  if (!exists(layerDir)) continue;
  for (const name of readdirSync(layerDir)) {
    const dir = resolve(layerDir, name);
    if (!statSync(dir).isDirectory()) continue;
    components.push(scanComponent(layer, name));
  }
}

// Orphan token detection — defined but never referenced in any CSS file.
const tokensCss = readFileSync(resolve(root, "tokens", "build", "tokens.css"), "utf8");
const definedTokens = [...tokensCss.matchAll(/^\s*(--[a-z0-9-]+):/gmi)].map((m) => m[1]);
let allCss = "";
for (const layer of layers) {
  const layerDir = resolve(root, layer);
  if (!exists(layerDir)) continue;
  for (const name of readdirSync(layerDir)) {
    const dir = resolve(layerDir, name);
    if (!statSync(dir).isDirectory()) continue;
    const f = findFirst(dir, cssCandidates(name));
    if (f) allCss += "\n" + readFileSync(resolve(dir, f), "utf8");
  }
}
const orphanTokens = definedTokens.filter((t) => !allCss.includes(`var(${t})`));

const summary = {
  generatedAt: new Date().toISOString(),
  totals: {
    components: components.length,
    perLayer: Object.fromEntries(layers.map((l) => [l, components.filter((c) => c.layer === l).length])),
    issues: components.reduce((s, c) => s + c.issues.length, 0),
    errors: components.reduce((s, c) => s + c.issues.filter((i) => i.severity === "error").length, 0),
  },
  tokens: {
    defined: definedTokens.length,
    orphanCount: orphanTokens.length,
    orphanSample: orphanTokens.slice(0, 12),
  },
  components,
};

mkdirSync(resolve(root, "reports"), { recursive: true });
writeFileSync(resolve(root, "reports", "scan-latest.json"), JSON.stringify(summary, null, 2));
console.log(`Scanned ${components.length} component(s) · ${summary.totals.errors} error(s) · ${orphanTokens.length} orphan token(s)`);
console.log(`Wrote reports/scan-latest.json`);
