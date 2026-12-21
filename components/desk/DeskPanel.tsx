"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import type { DeskItem } from "@/lib/desk";
import Sketch from "@/components/Sketch";
import Stamp from "@/components/Stamp";

/** The sheet that slides in beside (or, on phones, under) the focused desk object. */
export default function DeskPanel({ item, onClose }: { item: DeskItem; onClose: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const headingId = `desk-panel-${item.id}`;

  // Move reading focus into the sheet so screen readers start at its title.
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [item.id]);

  return (
    <section className="desk-panel" aria-labelledby={headingId}>
      <button type="button" className="panel-back" onClick={onClose}>
        <span aria-hidden="true">←</span> {ui.backToDesk}
      </button>
      <div className="panel-body">
        {item.kind === "project" && <ProjectSheet slug={item.slug!} headingId={headingId} heading={heading} />}
        {item.kind === "about" && <AboutSheet headingId={headingId} heading={heading} />}
        {item.kind === "contact" && <ContactSheet headingId={headingId} heading={heading} />}
      </div>
    </section>
  );
}

type HeadingProps = { headingId: string; heading: React.RefObject<HTMLHeadingElement | null> };

function ProjectSheet({ slug, headingId, heading }: { slug: string } & HeadingProps) {
  const p = projects.find((x) => x.slug === slug)!;
  return (
    <>
      <div className="panel-head">
        <h2 id={headingId} ref={heading} tabIndex={-1} className="panel-title">{p.name}</h2>
        <Stamp title={p.name} status={p.status} date={p.date} />
      </div>
      {p.launched && <p className="panel-meta">{ui.launchedLabel} {p.launched}</p>}
      <Sketch key={p.slug} project={p} visible />
      <p><span className="field-label">{ui.problem}. </span>{p.problem}</p>
      <p><span className="field-label">{ui.built}. </span>{p.built}</p>
      <p className="panel-meta"><span className="field-label">{ui.stack}: </span>{p.stack.join(", ")}</p>
      <div className="panel-actions">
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
    </>
  );
}

function AboutSheet({ headingId, heading }: HeadingProps) {
  return (
    <>
      <h2 id={headingId} ref={heading} tabIndex={-1} className="panel-title">{ui.about}</h2>
      <p>{profile.about}</p>
      <p>{profile.teaching}</p>
      <h3 className="panel-subtitle">{ui.howIWork}</h3>
      <p>{profile.howIWork}</p>
      <h3 className="panel-subtitle">{ui.services}</h3>
      <ul className="list-inside list-[square]">
        {profile.services.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="panel-actions">
        <Link href="/cv" className="drafting-button">
          <span className="font-display text-lg font-semibold">{ui.cv}</span>
        </Link>
      </div>
    </>
  );
}

function ContactSheet({ headingId, heading }: HeadingProps) {
  return (
    <>
      <h2 id={headingId} ref={heading} tabIndex={-1} className="panel-title">{ui.contact}</h2>
      <p className="panel-lead">{ui.writeToMe}</p>
      <ul className="contact-list">
        <li><a className="ink-link" href={`mailto:${profile.email}`}>{profile.email}</a></li>
        <li><a className="ink-link" href={profile.telegram} target="_blank" rel="noreferrer">{ui.telegram}: @{profile.telegram.split("/").pop()}</a></li>
        <li><a className="ink-link" href={profile.github} target="_blank" rel="noreferrer">{ui.github}: {profile.github.split("/").pop()}</a></li>
      </ul>
      <div className="panel-actions">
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
