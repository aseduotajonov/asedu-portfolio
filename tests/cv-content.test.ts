import { describe, expect, test } from 'vitest';
import { buildCv, type Lang } from '@/content/cv';

const langs: Lang[] = ['en', 'uz'];
const all = (lang: Lang) => JSON.stringify(buildCv(lang));

describe.each(langs)('buildCv(%s)', (lang) => {
  const cv = buildCv(lang);

  test('lists the four projects in order with statuses', () => {
    expect(cv.projects.map((p) => p.name)).toEqual(['PrepNova', 'Shaxmat Polvon', 'Asha Market', 'Reja']);
    expect(cv.projects.map((p) => p.status)).toEqual(['live', 'live', 'done', 'wip']);
  });

  test('has the three contact links', () => {
    const hrefs = cv.contacts.map((c) => c.href);
    expect(hrefs).toContain('mailto:aseducoder@gmail.com');
    expect(hrefs).toContain('https://t.me/Asilbek_Otajonov');
    expect(hrefs).toContain('https://github.com/aseduotajonov');
  });

  test('never contains forbidden copy', () => {
    expect(all(lang)).not.toMatch(/40\+|7\+ clients|\d+%|\.apk/i);
  });

  test('each project line has at most 2 sentences', () => {
    for (const p of cv.projects) {
      const sentences = p.line.split(/(?<=[.!?])\s+/).filter(Boolean);
      expect(sentences.length).toBeLessThanOrEqual(2);
    }
  });

  test('education has university and front-end study, languages one entry', () => {
    expect(cv.education).toHaveLength(2);
    expect(cv.languages).toHaveLength(1);
  });

  test('each project has a few bullets and a tech list', () => {
    for (const p of cv.projects) {
      expect(p.bullets.length).toBeGreaterThanOrEqual(2);
      expect(p.bullets.length).toBeLessThanOrEqual(4);
      expect(p.tech.length).toBeGreaterThanOrEqual(3);
    }
  });

  test('skills only list technologies used in a project', () => {
    const used = new Set(cv.projects.flatMap((p) => p.tech));
    const listed = cv.skills.flatMap((g) => g.items);
    expect(listed.length).toBeGreaterThan(0);
    for (const item of listed) expect(used.has(item)).toBe(true);
  });

  test('has three how-I-work points', () => {
    expect(cv.how).toHaveLength(3);
  });

  test('Asha Market links to its public showcase', () => {
    expect(cv.projects[2].url).toBe('https://github.com/aseduotajonov/asha-market-showcase');
  });

  test('experience is empty for now', () => {
    expect(cv.experience).toEqual([]);
  });

  test('uses no relative dates that go stale in a PDF', () => {
    expect(all(lang)).not.toMatch(/a week ago|bir hafta oldin|yesterday|kecha|last week/i);
  });

  test('keeps confirmed numbers', () => {
    expect(cv.projects[0].line).toMatch(/~15/);
    expect(all(lang)).not.toMatch(/1100/);
    expect(all(lang)).not.toMatch(/markaz|learning cent/i);
    expect(cv.projects[1].line).toMatch(/33/);
    expect(cv.projects[1].line).toMatch(/1281/);
  });
});

test('en and uz have identical shape', () => {
  const en = buildCv('en');
  const uz = buildCv('uz');
  expect(Object.keys(uz)).toEqual(Object.keys(en));
  expect(Object.keys(uz.labels)).toEqual(Object.keys(en.labels));
  expect(uz.projects).toHaveLength(en.projects.length);
});
