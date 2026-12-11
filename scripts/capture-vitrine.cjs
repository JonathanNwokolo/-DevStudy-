// Captura miniaturas dos sites da Vitrine de Design (src/pages/vitrine.html).
// Uso: node scripts/capture-vitrine.cjs [--force]   (sem --force, pula as que já existem)
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('@playwright/test');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'src', 'assets', 'vitrine');
const force = process.argv.includes('--force');
// Sites com verificação anti-bot (Cloudflare/Vercel): as imagens foram capturadas manualmente num navegador real.
// Não recapturar automaticamente. design.promptheus.dev não resolve; tailwindcss.com/plus cai num login; phosphoricons.com dá timeout.
const SKIP = ['land-book.com', 'landing.love', 'lapa.ninja', 'saasframe.io', 'tympanus.net', 'uiverse.io', 'design.promptheus.dev', 'tailwindcss.com', 'phosphoricons.com'];

const html = fs.readFileSync(path.join(ROOT, 'src', 'pages', 'vitrine.html'), 'utf8');
const urls = [...new Set([...html.matchAll(/<article class="vit-card"[\s\S]*?<h3><a href="([^"]+)"/g)].map((m) => m[1]))];
const slug = (u) => new URL(u).hostname.replace(/^www\./, '').replace(/[^a-z0-9]+/gi, '-');

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.5, locale: 'pt-BR' });
  const failed = [];
  let i = 0;
  const queue = urls.filter((u) => !SKIP.includes(new URL(u).hostname.replace(/^www\./, ''))).filter((u) => force || !fs.existsSync(path.join(OUT, `${slug(u)}.jpg`)));

  await Promise.all(Array.from({ length: 4 }, async () => {
    while (i < queue.length) {
      const url = queue[i++];
      const page = await context.newPage();
      try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(4000); // deixa animações/hero carregarem
        await page.screenshot({ path: path.join(OUT, `${slug(url)}.jpg`), type: 'jpeg', quality: 72 });
        console.log('ok  ', url);
      } catch (e) {
        failed.push(url);
        console.log('FAIL', url, e.message.split('\n')[0]);
      } finally {
        await page.close();
      }
    }
  }));

  await browser.close();
  console.log(`\n${queue.length - failed.length}/${queue.length} capturadas.`);
  if (failed.length) process.exitCode = 1;
})();
