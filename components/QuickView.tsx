import Link from "next/link";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import ProjectCard from "./ProjectCard";
import ThemeToggle from "./ThemeToggle";

export default function QuickView() {
  const live = projects.filter((p) => p.status === "live");
  return (
    <main className="sheet mx-auto w-full max-w-5xl break-words px-5 py-6 sm:px-10 sm:py-10">
      <div className="flex justify-end gap-4 text-sm">
        <Link href="/book" className="ink-link">{ui.openBook}</Link>
        <Link href="/cv" className="ink-link">{ui.cv}</Link>
        <ThemeToggle />
      </div>

      <section className="hero relative mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <h1 className="font-display text-[clamp(3rem,11vw,7.5rem)] font-semibold leading-[0.88] tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-xl text-lg sm:text-xl">{profile.role}.</p>
          <div data-testid="hero-links" className="mt-8 flex flex-wrap gap-3">
            {live.map((p) => (
              <a key={p.slug} href={p.url} className="drafting-button" target="_blank" rel="noreferrer">
                <span className="font-display text-xl font-semibold">{p.name}</span>
                <span className="text-xs opacity-80">{ui.liveSite}</span>
              </a>
            ))}
          </div>
        </div>
        <table className="title-block text-sm" aria-label={ui.sheetTitle}>
          <tbody>
            <tr><th scope="row">{ui.sheetDrawnBy}</th><td>{profile.nick}</td></tr>
            <tr><th scope="row">{ui.sheetTitle}</th><td>{ui.sheetTitleValue}</td></tr>
            <tr><th scope="row">{ui.sheetDate}</th><td>{ui.sheetDateValue}</td></tr>
          </tbody>
        </table>
      </section>

      <section className="mt-20" aria-labelledby="projects-title">
        <h2 id="projects-title" className="section-title">{ui.projects}</h2>
        <div data-testid="projects">
          {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      <section className="mt-16 grid gap-12 md:grid-cols-2">
        <div aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">{ui.about}</h2>
          <p className="mt-4 max-w-prose">{profile.about}</p>
          <p className="mt-3 max-w-prose">{profile.teaching}</p>
          <p className="mt-6 field-label">{ui.services}</p>
          <ul className="mt-2 list-inside list-[square]">
            {profile.services.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div aria-labelledby="how-title">
          <h2 id="how-title" className="section-title">{ui.howIWork}</h2>
          <p className="mt-4 max-w-prose">{profile.howIWork}</p>
        </div>
      </section>

      <footer className="mt-20 border-t border-dashed border-ink/40 pt-8" aria-labelledby="contact-title">
        <h2 id="contact-title" className="section-title">{ui.contact}</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          <li><a className="ink-link" href={`mailto:${profile.email}`}>{ui.email}: {profile.email}</a></li>
          <li><a className="ink-link" href={profile.telegram} target="_blank" rel="noreferrer">{ui.telegram}</a></li>
          <li><a className="ink-link" href={profile.github} target="_blank" rel="noreferrer">{ui.github}</a></li>
          <li><Link className="ink-link" href="/cv">{ui.cv}</Link></li>
        </ul>
      </footer>
    </main>
  );
}
