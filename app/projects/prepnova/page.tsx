import type { Metadata } from "next";
import Link from "next/link";
import PrepNovaDiagram from "@/components/case-study/PrepNovaDiagram";
import ThemeToggle from "@/components/ThemeToggle";
import { prepnova } from "@/content/case-studies/prepnova";
import type { CaseStudySection } from "@/content/case-studies/types";
import { ui } from "@/content/ui";

export const metadata: Metadata = {
  title: "PrepNova case study, Asilbek Otajonov",
  description: prepnova.summary,
  alternates: { canonical: "/projects/prepnova" },
};

function Section({ section }: { section: CaseStudySection }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="project-row py-8">
      <h2 id={`${section.id}-title`} className="section-title">{section.heading}</h2>
      {section.diagram && <PrepNovaDiagram />}
      <div className="mt-4 flex max-w-prose flex-col gap-3">
        {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
        {section.bullets && (
          <ul className="list-inside list-[square] space-y-2">
            {section.bullets.map((b) => (
              <li key={b.text}>
                {b.lead && <span className="field-label">{b.lead}{b.lead.endsWith(".") ? " " : ": "}</span>}
                {b.text}
              </li>
            ))}
          </ul>
        )}
        {section.steps && (
          <ol className="list-inside list-decimal space-y-2">
            {section.steps.map((s) => (
              <li key={s.lead}>
                <span className="field-label">{s.lead} </span>
                {s.text}
              </li>
            ))}
          </ol>
        )}
      </div>
      {section.table && (
        <div className="mt-5 overflow-x-auto">
          <table className="case-table w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr>
                {section.table.head.map((h) => (
                  <th key={h} scope="col" className="border-b border-ink px-3 py-2 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="border-b border-dashed border-ink/40 px-3 py-2 align-top font-semibold">{cell}</th>
                    ) : (
                      <td key={i} className="border-b border-dashed border-ink/40 px-3 py-2 align-top">{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.after && (
        <div className="mt-4 flex max-w-prose flex-col gap-3">
          {section.after.map((p) => <p key={p}>{p}</p>)}
        </div>
      )}
    </section>
  );
}

export default function PrepNovaCaseStudy() {
  return (
    <main className="sheet mx-auto w-full max-w-5xl break-words px-5 py-6 sm:px-10 sm:py-10">
      <div className="flex justify-end gap-4 text-sm">
        <Link href="/quick" className="ink-link">{ui.backToQuick}</Link>
        <Link href="/cv" className="ink-link">{ui.cv}</Link>
        <ThemeToggle />
      </div>

      <header className="mt-10">
        <p className="field-label text-sm opacity-80">Case study</p>
        <h1 className="mt-2 font-display text-[clamp(2.5rem,8vw,5rem)] font-semibold leading-[0.9] tracking-tight">
          {prepnova.title}
        </h1>
        <p className="mt-5 max-w-prose text-lg">{prepnova.summary}</p>
        <p className="mt-3 text-sm opacity-80">
          <span className="field-label">Status: </span>
          {prepnova.status}. Numbers measured on {prepnova.measured}.
        </p>
        <p className="mt-5">
          <a href="https://prepnova.uz" className="drafting-button" target="_blank" rel="noreferrer">
            <span className="font-display text-xl font-semibold">PrepNova</span>
            <span className="text-xs opacity-80">{ui.liveSite}</span>
          </a>
        </p>
      </header>

      <div className="mt-12">
        {prepnova.sections.map((s) => <Section key={s.id} section={s} />)}
      </div>

      <footer className="mt-12 text-sm">
        <Link href="/quick" className="ink-link">{ui.backToQuick}</Link>
      </footer>
    </main>
  );
}
