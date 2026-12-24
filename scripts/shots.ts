/**
 * Gera public/projects/<id>.jpg em pagina inteira (o card rola o print no hover).
 * So cobre os projetos com site publico. Zelo, Selo e Laco sao montagens de telas
 * dos repositorios de cada um; Caminu e o painel da Unidas sao imagens fixas.
 */
import path from 'node:path';
import { chromium } from '@playwright/test';

const targets = [
  { id: 'winner', url: 'https://winnertecnologia.com.br' },
  { id: 'inutre', url: 'https://inutre.com' },
  { id: 'alianca', url: 'https://alianca.winnertecnologia.com.br' },
  { id: 'unidas', url: 'https://unidasexpress.com.br' },
] as const;

const MAX_HEIGHT = 4000;

async function main(): Promise<void> {
  const onlyId = process.argv[process.argv.indexOf('--only') + 1];
  const selected = process.argv.includes('--only') ? targets.filter((t) => t.id === onlyId) : targets;
  if (selected.length === 0) throw new Error(`--only: id desconhecido "${onlyId}"`);

  const browser = await chromium.launch();
  try {
    for (const { id, url } of selected) {
      const page = await browser.newPage({ viewport: { width: 1200, height: 750 }, reducedMotion: 'reduce' });
      try {
        await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
        await page.waitForTimeout(4000);
        const reject = page.getByRole('button', { name: /rejeitar|recusar/i }).first();
        if (await reject.isVisible()) await reject.click();
        // Rola a pagina inteira para carregar as imagens lazy.
        for (let i = 0; i < 40; i++) {
          await page.mouse.wheel(0, 500);
          await page.waitForTimeout(200);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(2000);
        const height = await page.evaluate(() => document.documentElement.scrollHeight);
        await page.screenshot({
          path: path.join(process.cwd(), 'public', 'projects', `${id}.jpg`),
          type: 'jpeg',
          quality: 70,
          fullPage: true,
          clip: { x: 0, y: 0, width: 1200, height: Math.min(height, MAX_HEIGHT) },
        });
        console.log(`ok ${id}`);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
