import Link from "next/link";
import { caseStudies, caseStudyPath } from "@/content/case-studies";
import type { Project, Status } from "@/content/types";
import { ui } from "@/content/ui";
import { statusLabel } from "@/lib/status";
import ProjectImage from "./ProjectImage";

export function StatusMark({ status }: { status: Status }) {
  return (
    <span data-testid="status" data-status={status} className="status-mark">
      {statusLabel(status)}
    </span>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const link = project.url ?? project.repoUrl;
  return (
    <article className="project-row grid gap-x-10 gap-y-4 py-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]">
      <header className="flex flex-col items-start gap-3">
        <h3 className="font-display text-3xl font-semibold leading-none tracking-tight">{project.name}</h3>
        <StatusMark status={project.status} />
        {project.launched && (
          <p className="text-sm opacity-75">
            {ui.launchedLabel} {project.launched}
          </p>
        )}
        {link && (
          <a href={link} className="ink-link text-sm" target="_blank" rel="noreferrer">
            {project.url ? ui.liveSite : ui.screenshots}
          </a>
        )}
        {caseStudies[project.slug] && (
          <Link href={caseStudyPath(project.slug)} className="ink-link text-sm">
            Case study
          </Link>
        )}
      </header>
      <div className="flex max-w-prose flex-col gap-3">
        <p>
          <span className="field-label">{ui.problem}. </span>
          {project.problem}
        </p>
        <p>
          <span className="field-label">{ui.built}. </span>
          {project.built}
        </p>
        <ul className="list-inside list-[square] space-y-1">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <p className="text-sm opacity-80">
          <span className="field-label">{ui.stack}: </span>
          {project.stack.join(", ")}
        </p>
        {project.screens[0] && (
          <ProjectImage src={project.screens[0]} alt={`${ui.screenshotOf} ${project.name}`} />
        )}
      </div>
    </article>
  );
}
