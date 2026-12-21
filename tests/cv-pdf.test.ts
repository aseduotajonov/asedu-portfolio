// @vitest-environment node
import { describe, expect, test } from 'vitest';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { PDFParse } from 'pdf-parse';
import { buildCv, type Lang } from '@/content/cv';

async function readPdf(lang: Lang) {
  const file = path.join(process.cwd(), 'public', 'cv', `Asilbek-Otajonov-CV-${lang}.pdf`);
  const parser = new PDFParse({ data: new Uint8Array(await readFile(file)) });
  const result = await parser.getText();
  await parser.destroy();
  return { pages: result.total, text: result.text };
}

describe.each<Lang>(['en', 'uz'])('CV PDF (%s)', (lang) => {
  test('is exactly one page', async () => {
    expect((await readPdf(lang)).pages).toBe(1);
  });

  test('has selectable text with contact and all four projects in order', async () => {
    const { text } = await readPdf(lang);
    expect(text.length).toBeGreaterThan(800);
    expect(text).toContain('aseducoder@gmail.com');
    const positions = ['PrepNova', 'Shaxmat Polvon', 'Asha Market', 'Reja'].map((n) => text.indexOf(n));
    expect(positions.every((i) => i >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  test('matches the current CV copy (PDF is not stale)', async () => {
    const flat = (await readPdf(lang)).text.replace(/\s+/g, ' ');
    const cv = buildCv(lang);
    expect(flat).toContain(cv.summary);
    for (const p of cv.projects) {
      expect(flat).toContain(p.line);
      for (const b of p.bullets) expect(flat).toContain(b);
    }
  });

  test('has no placeholder text', async () => {
    expect((await readPdf(lang)).text).not.toMatch(/TODO/);
  });
});

test('uz PDF keeps Uzbek apostrophes and labels', async () => {
  const { text } = await readPdf('uz');
  expect(text).toMatch(/o['ʻ’]zim/);
  expect(text.toLowerCase()).toContain(buildCv('uz').labels.projects.toLowerCase());
});
