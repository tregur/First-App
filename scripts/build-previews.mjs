#!/usr/bin/env node
// Walks the atomic layers and emits previews/index.html — a single browsable
// index of every component preview. Treat this as the system's Storybook.

import { readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const layers = ["atoms", "molecules", "organisms", "templates", "pages"];

const sections = layers.map((layer) => {
  const layerDir = resolve(root, layer);
  let entries = [];
  try { entries = readdirSync(layerDir); } catch { return { layer, items: [] }; }
  const items = entries
    .filter((name) => {
      try { return statSync(resolve(layerDir, name)).isDirectory(); } catch { return false; }
    })
    .map((name) => {
      const previewPath = resolve(layerDir, name, "preview.html");
      let hasPreview = false;
      try { hasPreview = statSync(previewPath).isFile(); } catch {}
      return {
        name,
        hasPreview,
        href: hasPreview ? relative(resolve(root, "previews"), previewPath) : null,
      };
    });
  return { layer, items };
});

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Design System · Index</title>
  <link rel="stylesheet" href="../tokens/build/tokens.css" />
  <style>
    body {
      font-family: var(--fontFamily-sans);
      background: var(--color-bg-surface);
      color: var(--color-fg-default);
      margin: 0;
      padding: var(--space-8);
      max-width: 960px;
      margin-inline: auto;
    }
    h1 { font-size: var(--fontSize-3xl); margin: 0 0 var(--space-3); }
    p.lede { color: var(--color-fg-muted); margin: 0 0 var(--space-8); }
    h2 { font-size: var(--fontSize-xl); margin: var(--space-8) 0 var(--space-4); text-transform: capitalize; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: var(--space-3); grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
    li a {
      display: block;
      padding: var(--space-5);
      background: var(--color-bg-raised);
      border: 1px solid var(--color-border-default);
      border-radius: var(--radius-surface);
      color: var(--color-fg-default);
      text-decoration: none;
      transition: border-color var(--motion-duration-fast) var(--motion-easing-standard);
    }
    li a:hover { border-color: var(--color-border-focus); }
    .missing { color: var(--color-fg-subtle); font-style: italic; padding: var(--space-5); }
    .empty { color: var(--color-fg-subtle); }
  </style>
</head>
<body>
  <h1>Design System</h1>
  <p class="lede">Atomic Design hierarchy · token-driven · agent-maintained.</p>
  ${sections.map(({ layer, items }) => `
    <h2>${layer}</h2>
    ${items.length === 0
      ? `<p class="empty">No components yet.</p>`
      : `<ul>${items.map((item) => item.hasPreview
          ? `<li><a href="${item.href}">${item.name}</a></li>`
          : `<li><span class="missing">${item.name} — preview missing</span></li>`
        ).join("")}</ul>`}
  `).join("")}
</body>
</html>
`;

writeFileSync(resolve(root, "previews", "index.html"), html);
console.log("Wrote previews/index.html");
