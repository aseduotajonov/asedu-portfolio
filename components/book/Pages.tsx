import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import type { BookPage } from "@/lib/book";
import { buildPages, pageLabel } from "@/lib/book";
import TitleBlock from "@/components/TitleBlock";
import Sketch from "./Sketch";
import Stamp from "./Stamp";
import { statusLabel } from "@/lib/status";

const TOTAL_PAGES = buildPages(projects).length;

export interface PageProps {
  page: BookPage;
  index: number;
  visible: boolean;
  /** Turn to a page; used by the contents. */
  onJump: (index: number) => void;
  /** Page index of each contents entry. */
  toc: { label: string; index: number }[];
}

function Paper({ index, side, children }: { index: number; side: "left" | "right"; children: ReactNode }) {
  return (
    <div className={`paper paper-${side}`}>
      <div className="paper-inner">{children}</div>
      <div className="paper-folio">{pageLabel(index)}</div>
    </div>
  );
}

const project = (slug: string) => projects.find((p) => p.slug === slug)!;

export function pageTitle(page: BookPage): string {
  switch (page.kind) {
    case "cover":
      return profile.name;
    case "contents":
      return ui.contents;
    case "intro":
      return ui.about;
    case "sketch":
    case "text":
      return project(page.slug).name;
    case "contact":
      return ui.contact;
    case "colophon":
      return ui.thanks;
    case "back":
      return profile.nick;
  }
}

export default function PageContent({ page, index, visible, onJump, toc }: PageProps) {
  const side = index % 2 === 0 ? "right" : "left";
  switch (page.kind) {
    case "cover":
      return (
        <div className="cloth cloth-front">
          <div className="cover-frame">
            <p className="cover-kicker">{ui.bookSubtitle}</p>
            <h1 className="cover-title">{profile.name}</h1>
            <p className="cover-role">{profile.role}</p>
            <svg className="cover-mark" viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="44" />
              <circle cx="60" cy="60" r="30" />
              <path d="M60 8v104M8 60h104M29 29l62 62M91 29l-62 62" />
            </svg>
            <div className="cover-foot">
              <span className="cover-open">{ui.openTheBook}</span>
              <Link href="/quick" className="cover-quick">
                {ui.backToQuick}
              </Link>
            </div>
          </div>
        </div>
      );
    case "back":
      return (
        <div className="cloth cloth-back">
          <div className="cover-frame justify-end">
            <p className="cover-kicker">{ui.bookEdition}</p>
            <p className="cover-role">{profile.nick}</p>
          </div>
        </div>
      );
    case "contents":
      return (
        <Paper index={index} side={side}>
          <h2 className="page-title">{ui.contents}</h2>
          <ol className="toc">
            {toc.map((t) => (
              <li key={t.index}>
                <button type="button" onClick={() => onJump(t.index)}>
                  <span>{t.label}</span>
                  <span className="toc-dots" aria-hidden="true" />
                  <span className="toc-num">{String(t.index + 1).padStart(2, "0")}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <Link href="/quick" className="drafting-button">
              <span className="font-display text-lg font-semibold">{ui.backToQuick}</span>
            </Link>
            <Link href="/cv" className="drafting-button">
              <span className="font-display text-lg font-semibold">{ui.cv}</span>
            </Link>
          </div>
        </Paper>
      );
    case "intro":
      return (
        <Paper index={index} side={side}>
          <h2 className="page-title">{ui.about}</h2>
          <p>{profile.about}</p>
          <p>{profile.teaching}</p>
          <h3 className="page-subtitle">{ui.howIWork}</h3>
          <p>{profile.howIWork}</p>
          <h3 className="page-subtitle">{ui.services}</h3>
          <ul className="list-inside list-[square]">
            {profile.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <TitleBlock className="mt-auto self-end" />
        </Paper>
      );
    case "sketch":
      return (
        <Paper index={index} side={side}>
          <Sketch project={project(page.slug)} visible={visible} />
          <dl className="drawing-block">
            <div><dt>{ui.drawingLabel}</dt><dd>{project(page.slug).name}</dd></div>
            <div><dt>{ui.statusLabel}</dt><dd>{statusLabel(project(page.slug).status)}</dd></div>
            <div><dt>{ui.sheetLabel}</dt><dd>{String(index + 1).padStart(2, "0")} / {String(TOTAL_PAGES).padStart(2, "0")}</dd></div>
          </dl>
        </Paper>
      );
    case "text": {
      const p = project(page.slug);
      const link = p.url ?? p.repoUrl;
      return (
        <Paper index={index} side={side}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="page-title">{p.name}</h2>
            <Stamp title={p.name} status={p.status} date={p.date} />
          </div>
          {p.launched && (
            <p className="text-[0.85em] opacity-75">
              {ui.launchedLabel} {p.launched}
            </p>
          )}
          <p><span className="field-label">{ui.problem}. </span>{p.problem}</p>
          <p><span className="field-label">{ui.built}. </span>{p.built}</p>
          <p className="text-[0.85em] opacity-80"><span className="field-label">{ui.stack}: </span>{p.stack.join(", ")}</p>
          {link && (
            <a href={link} className="drafting-button mt-auto self-start" target="_blank" rel="noreferrer">
              <span className="font-display text-lg font-semibold">{p.url ? ui.liveSite : ui.screenshots}</span>
            </a>
          )}
        </Paper>
      );
    }
    case "contact":
      return (
        <Paper index={index} side={side}>
          <h2 className="page-title">{ui.contact}</h2>
          <p className="text-[1.25em] leading-snug">{ui.writeToMe}</p>
          <ul className="contact-list">
            <li><a className="ink-link" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="ink-link" href={profile.telegram} target="_blank" rel="noreferrer">{ui.telegram}: @{profile.telegram.split("/").pop()}</a></li>
            <li><a className="ink-link" href={profile.github} target="_blank" rel="noreferrer">{ui.github}: {profile.github.split("/").pop()}</a></li>
          </ul>
        </Paper>
      );
    case "colophon":
      return (
        <Paper index={index} side={side}>
          <h2 className="page-title">{ui.thanks}</h2>
          <p>{ui.colophon}</p>
          <div className="mt-auto flex flex-wrap gap-3">
            <Link href="/cv" className="drafting-button">
              <span className="font-display text-lg font-semibold">{ui.cv}</span>
            </Link>
            <Link href="/quick" className="drafting-button">
              <span className="font-display text-lg font-semibold">{ui.backToQuick}</span>
            </Link>
          </div>
        </Paper>
      );
  }
}
