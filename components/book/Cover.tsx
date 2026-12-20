import { profile } from "@/content/profile";
import TitleBlock from "@/components/TitleBlock";

export default function Cover() {
  return (
    <div className="flex h-full flex-col justify-between gap-10">
      <div>
        <h1 className="font-display text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.88] tracking-tight">
          {profile.name}
        </h1>
        <p className="mt-5 max-w-xl text-xl">{profile.role}.</p>
      </div>
      <TitleBlock className="self-end" />
    </div>
  );
}
