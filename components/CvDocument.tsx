import Link from 'next/link';
import { buildCv, type Lang } from '@/content/cv';

export function CvDocument({ lang }: { lang: Lang }) {
  const cv = buildCv(lang);
  const { labels } = cv;
  const h2 = 'mt-3.5 mb-1 border-b border-[#1d4ed8] pb-0.5 text-[11pt] font-bold uppercase tracking-wide text-[#1d4ed8]';
  const extra = [
    { label: labels.experience, items: cv.experience },
    { label: labels.education, items: cv.education },
    { label: labels.languages, items: cv.languages },
  ].filter((s) => s.items.length > 0);

  return (
    <div lang={lang} className="cv-page min-h-screen bg-neutral-100 text-black py-6 print:min-h-0 print:bg-white print:py-0">
      <nav className="mx-auto mb-4 flex max-w-[210mm] justify-between px-2 text-sm print:hidden">
        <Link href="/" className="underline">{labels.home}</Link>
        <a href={`/cv/Asilbek-Otajonov-CV-${lang}.pdf`} className="underline" download>{labels.download}</a>
      </nav>

      <article className="mx-auto max-w-[210mm] bg-white p-[12mm] text-[10pt] leading-[1.3] text-black shadow print:max-w-none print:p-0 print:shadow-none">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-[20pt] font-bold leading-tight">{cv.name}</h1>
            <p className="text-[12pt]">{cv.role}</p>
          </div>
          <p className="shrink-0 border border-[#1d4ed8] px-2 py-1 text-[8pt] text-[#1d4ed8]">
            {cv.nick} · 2026-12
          </p>
        </header>
        <ul className="mt-1.5 flex flex-wrap gap-x-5 break-words">
          {cv.contacts.map((c) => (
            <li key={c.href}><a href={c.href}>{c.label}</a></li>
          ))}
        </ul>

        <h2 className={h2}>{labels.about}</h2>
        <p>{cv.summary}</p>

        <h2 className={h2}>{labels.projects}</h2>
        <ul className="space-y-2">
          {cv.projects.map((p) => (
            <li key={p.name}>
              <p>
                <span className="font-bold">{p.name}</span>
                <span className="text-neutral-600"> ({labels[p.status]})</span>
                {p.url && (
                  <>
                    {' · '}
                    <a href={p.url} className="text-[#1d4ed8] break-all">{p.url.replace('https://', '')}</a>
                  </>
                )}
              </p>
              <p>{p.line}</p>
              <ul className="ml-4 list-disc">
                {p.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <p className="text-[9pt] text-neutral-600">{p.tech.join(', ')}</p>
            </li>
          ))}
        </ul>

        <h2 className={h2}>{labels.skills}</h2>
        <dl className="space-y-0.5">
          {cv.skills.map((g) => (
            <div key={g.label} className="grid grid-cols-[34mm_1fr] gap-2">
              <dt className="font-bold">{g.label}</dt>
              <dd>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>

        <h2 className={h2}>{labels.how}</h2>
        <ul className="ml-4 list-disc">
          {cv.how.map((h) => <li key={h}>{h}</li>)}
        </ul>

        {extra.map((s) => (
          <section key={s.label}>
            <h2 className={h2}>{s.label}</h2>
            <ul>{s.items.map((e) => <li key={e}>{e}</li>)}</ul>
          </section>
        ))}
      </article>
    </div>
  );
}
