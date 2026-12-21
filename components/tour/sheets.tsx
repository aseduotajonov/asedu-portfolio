"use client";

import Link from "next/link";
import ProjectImage from "@/components/ProjectImage";
import { useEffect, useRef, useState } from "react";
import Sketch from "@/components/Sketch";
import Stamp from "@/components/Stamp";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { ui } from "@/content/ui";
import { statusLabel } from "@/lib/status";
import { monthLabel, timeline, toolbox } from "@/lib/toolbox";

const TOOLS = toolbox(projects);
const WORK = timeline(projects);
/** When every project shares one month, repeating it four times says nothing. */
const SHOW_DATES = new Set(WORK.map((w) => w.date)).size > 1;

const handle = (url: string) => url.split("/").pop();

/** The opening: the name, big, straight on the night scene. */
export function IntroSheet({ next }: { next: string }) {
  return (
    <div className="intro">
      <p className="intro-kicker">
        <span>{profile.nick}</span>
        <span aria-hidden="true">/</span>
        <span>{ui.sheetTitleValue}</span>
      </p>
      <h1 id="intro-title" className="intro-name">
        {profile.name}
      </h1>
      <p className="intro-role">{profile.role}</p>
      <p className="intro-about">{profile.about}</p>
      <div className="intro-more">
        <h2 className="intro-more-title">{ui.interestsLabel}</h2>
        <ul className="chips chips-small intro-chips">
          {profile.interests.map((i) => (
            <li key={i.name} title={i.why}>
              {i.name}
            </li>
          ))}
        </ul>
        <p className="intro-why">{profile.interests.map((i) => i.why).join(" ")}</p>
        <p className="intro-links">
          <span>{ui.elsewhereLabel}:</span>
          {profile.elsewhere.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="ink-link">
              {l.label}
            </a>
          ))}
        </p>
      </div>
      <div className="intro-actions">
        <a href={`#${next}`} className="scroll-cue">
          <span>{ui.scrollCue}</span>
          <svg viewBox="0 0 16 24" aria-hidden="true">
            <rect x="1" y="1" width="14" height="22" rx="7" />
            <line className="scroll-cue-dot" x1="8" y1="6" x2="8" y2="10" />
          </svg>
        </a>
        <Link href="/quick" className="night-button">
          {ui.backToQuick}
        </Link>
      </div>
    </div>
  );
}

/** Draws the sketch in once most of it has come into view (at once where that can't be watched). */
function SeenSketch({ project }: { project: Project }) {
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      const t = setTimeout(() => setSeen(true));
      return () => clearTimeout(t);
    }
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="card-sketch">
      <Sketch project={project} visible={seen} />
    </div>
  );
}

export function ProjectSheet({ slug }: { slug: string }) {
  const p = projects.find((x) => x.slug === slug)!;
  return (
    <>
      <header className="card-head">
        <div>
          <h2 id={`${slug}-title`} className="card-title">
            {p.name}
          </h2>
          {p.launched && (
            <p className="card-meta">
              {ui.launchedLabel} {p.launched}
            </p>
          )}
        </div>
        <Stamp title={p.name} status={p.status} date={p.date} />
      </header>
      <SeenSketch project={p} />
      <p>
        <span className="field-label">{ui.problem}. </span>
        {p.problem}
      </p>
      <p>
        <span className="field-label">{ui.built}. </span>
        {p.built}
      </p>
      <div>
        <h3 className="card-subtitle">{ui.highlights}</h3>
        <ul className="card-list">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
      {p.screens.length > 1 && (
        <div className="card-shots">
          {p.screens.slice(1).map((src) => (
            <ProjectImage key={src} src={src} alt={`${ui.screenshotOf} ${p.name}`} />
          ))}
        </div>
      )}
      <div>
        <h3 className="card-subtitle">{ui.stack}</h3>
        <ul className="chips chips-small">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      {(p.url || p.repoUrl) && (
        <div className="card-actions">
          {p.url && (
            <a href={p.url} className="drafting-button" target="_blank" rel="noreferrer">
              <span className="font-display text-lg font-semibold">{ui.liveSite}</span>
            </a>
          )}
          {p.repoUrl && (
            <a href={p.repoUrl} className="drafting-button" target="_blank" rel="noreferrer">
              <span className="font-display text-lg font-semibold">{ui.screenshots}</span>
            </a>
          )}
        </div>
      )}
    </>
  );
}

export function AboutSheet() {
  return (
    <>
      <header className="card-head">
        <h2 id="about-title" className="card-title">
          {ui.about}
        </h2>
      </header>
      <p className="card-lead">{profile.about}</p>

      <div className="card-block">
        <h3 className="card-subtitle">{ui.teachingLabel}</h3>
        <p>{profile.teaching}</p>
      </div>
      <div className="card-block">
        <h3 className="card-subtitle">{ui.howIWork}</h3>
        <p>{profile.howIWork}</p>
      </div>
      <div className="card-block">
        <h3 className="card-subtitle">{ui.services}</h3>
        <ul className="service-list">
          {profile.services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="card-block">
        <h3 id="about-toolbox" className="card-subtitle">
          {ui.toolbox}
        </h3>
        <ul className="chips" aria-labelledby="about-toolbox">
          {TOOLS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <div className="card-block">
        <h3 id="about-work" className="card-subtitle">
          {ui.recentWork}
        </h3>
        <ol className="timeline" aria-labelledby="about-work">
          {WORK.map((w) => (
            <li key={w.slug}>
              <a href={`#${w.slug}`} className="ink-link timeline-name">
                {w.name}
              </a>
              <span className="status-mark" data-status={w.status}>
                {statusLabel(w.status)}
              </span>
              {SHOW_DATES && <span className="timeline-date">{monthLabel(w.date)}</span>}
            </li>
          ))}
        </ol>
      </div>

      <div className="card-actions">
        <Link href="/cv" className="drafting-button">
          <span className="font-display text-lg font-semibold">{ui.cv}</span>
        </Link>
      </div>
    </>
  );
}

export function ContactSheet() {
  return (
    <>
      <header className="card-head">
        <h2 id="contact-title" className="card-title">
          {ui.contact}
        </h2>
      </header>
      <p className="card-lead">{ui.writeToMe}</p>
      <ul className="contact-list">
        <li>
          <a className="ink-link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </li>
        <li>
          <a className="ink-link" href={profile.telegram} target="_blank" rel="noreferrer">
            {ui.telegram}: @{handle(profile.telegram)}
          </a>
        </li>
        <li>
          <a className="ink-link" href={profile.github} target="_blank" rel="noreferrer">
            {ui.github}: {handle(profile.github)}
          </a>
        </li>
      </ul>
      <div className="card-actions">
        <Link href="/cv" className="drafting-button">
          <span className="font-display text-lg font-semibold">{ui.cv}</span>
        </Link>
        <Link href="/quick" className="drafting-button">
          <span className="font-display text-lg font-semibold">{ui.backToQuick}</span>
        </Link>
      </div>
    </>
  );
}
