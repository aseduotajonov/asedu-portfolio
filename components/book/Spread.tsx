import type { Project } from "@/content/types";
import { ui } from "@/content/ui";
import BlueprintDiagram from "./BlueprintDiagram";
import Stamp from "./Stamp";

export default function Spread({ project }: { project: Project }) {
  const link = project.url ?? project.repoUrl;
  return (
    <div className="grid h-full gap-10 md:grid-cols-2">
      <div className="spread-left">
        <BlueprintDiagram project={project} />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h2 className="font-display text-5xl font-semibold leading-none tracking-tight">{project.name}</h2>
          <Stamp title={project.name} status={project.status} date={project.date} />
        </div>
        <p><span className="field-label">{ui.problem}. </span>{project.problem}</p>
        <p><span className="field-label">{ui.built}. </span>{project.built}</p>
        <p className="text-sm opacity-80"><span className="field-label">{ui.stack}: </span>{project.stack.join(", ")}</p>
        {link && (
          <a href={link} className="drafting-button self-start" target="_blank" rel="noreferrer">
            <span className="font-display text-lg font-semibold">{project.url ? ui.liveSite : ui.screenshots}</span>
          </a>
        )}
      </div>
    </div>
  );
}
