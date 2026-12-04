import { profile } from "@/data/portfolioData";
import SystemSnapshotCard from "./SystemSnapshotCard";
import AvatarPhoto from "./AvatarPhoto";

export default function Hero() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-4">
            <AvatarPhoto />
            <div className="inline-flex items-center gap-2 rounded-full border border-sand-border bg-sand px-3 py-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-forest" />
              <span className="font-mono text-xs text-slate">
                {profile.availabilityStatus}
              </span>
            </div>
          </div>

          <h1 className="mt-6 text-3xl font-semibold leading-tight text-charcoal sm:text-4xl md:text-5xl">
            {profile.heroHeadline}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate">
            {profile.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-md bg-forest px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-terracotta"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-md border border-charcoal/15 bg-transparent px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-forest hover:text-forest"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-1 font-mono text-xs text-slate">
            <span>
              {profile.fullName} · {profile.role}
            </span>
            {profile.location && <span>{profile.location}</span>}
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <SystemSnapshotCard />
        </div>
      </div>

      {profile.aboutParagraph && (
        <p className="mt-16 max-w-2xl text-sm leading-relaxed text-slate">
          {profile.aboutParagraph}
        </p>
      )}
    </section>
  );
}
