// Builds the CV PDFs into public/cv/ from the running site.
// One-time setup: `npx playwright install chromium`.
// Usage: npm run build:cv   (runs `next build`, serves on :3100, prints /cv and /cv/uz).
import { spawn, spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { PDFParse } from 'pdf-parse';

const PORT = 3100;
const base = `http://localhost:${PORT}`;
const outDir = path.join(process.cwd(), 'public', 'cv');
const targets = [
  { lang: 'en', route: '/cv' },
  { lang: 'uz', route: '/cv/uz' },
];

const build = spawnSync('npm', ['run', 'build'], { stdio: 'inherit', shell: true });
if (build.status !== 0) process.exit(build.status ?? 1);

const nextBin = path.join('node_modules', 'next', 'dist', 'bin', 'next');
const server = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], { stdio: 'inherit' });

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(base + '/cv')).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('server did not start');
}

let failed = false;
try {
  await waitForServer();
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const { lang, route } of targets) {
    await page.goto(base + route, { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print' });
    const pdf = await page.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true });
    const file = path.join(outDir, `Asilbek-Otajonov-CV-${lang}.pdf`);
    await writeFile(file, pdf);
    const parser = new PDFParse({ data: new Uint8Array(pdf) });
    const { total } = await parser.getText();
    await parser.destroy();
    console.log(`${file}: ${total} page(s)`);
    if (total > 1) {
      console.error(`FAIL: ${lang} CV is ${total} pages; shorten the copy in content/cv.ts`);
      failed = true;
    }
  }
  await browser.close();
} finally {
  server.kill();
}
process.exit(failed ? 1 : 0);
