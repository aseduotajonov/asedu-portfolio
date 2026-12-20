import Link from "next/link";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";

export default function AboutSheet() {
  return (
    <div className="grid h-full gap-10 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-5xl font-semibold leading-none tracking-tight">{ui.about}</h2>
        <p>{profile.about}</p>
        <p>{profile.teaching}</p>
        <h3 className="section-title mt-4">{ui.howIWork}</h3>
        <p>{profile.howIWork}</p>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="section-title">{ui.contact}</h3>
        <a className="ink-link" href={`mailto:${profile.email}`}>{ui.email}: {profile.email}</a>
        <a className="ink-link" href={profile.telegram} target="_blank" rel="noreferrer">{ui.telegram}</a>
        <a className="ink-link" href={profile.github} target="_blank" rel="noreferrer">{ui.github}</a>
        <Link href="/cv" className="drafting-button mt-4 self-start">
          <span className="font-display text-lg font-semibold">{ui.cv}</span>
        </Link>
      </div>
    </div>
  );
}
