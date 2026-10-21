const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const fs = require('node:fs');
const path = require('node:path');

// Baseline de acessibilidade automatizada (axe-core). NÃO é uma auditoria WCAG completa:
// axe cobre só uma fração dos critérios; leitor de tela, ordem de foco real e contraste
// em todos os estados continuam NOT VERIFIED.
//
// Política: falha se houver violações com impacto "critical" em qualquer página.
// Violações "serious"/"moderate" são registradas em test-results/a11y-baseline.json.
const PAGES = ['index', 'css', 'javascript', 'git', 'quiz', 'roadmap', 'glossario', 'cheatsheets'];
const summary = {};

for (const p of PAGES) {
  test(`axe: ${p}.html sem violações críticas`, async ({ page }) => {
    await page.goto(`/${p}.html`);
    await page.waitForTimeout(800);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    summary[p] = results.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }));
    fs.mkdirSync('test-results', { recursive: true });
    fs.writeFileSync(path.join('test-results', `a11y-${p}.json`), JSON.stringify(summary[p], null, 2));
    const critical = results.violations.filter((v) => v.impact === 'critical');
    expect(critical.map((v) => `${v.id} (${v.nodes.length})`)).toEqual([]);
  });
}
