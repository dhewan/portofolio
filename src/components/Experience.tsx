import { experience } from "@/data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Career Path
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-charcoal sm:text-3xl">
          Experience
        </h2>
      </div>

      <div className="relative space-y-10 border-l border-sand-border pl-8">
        {experience.map((item) => (
          <div key={item.id} className="relative">
            <span className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full border-2 border-forest bg-cream" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-semibold text-charcoal">
                {item.role} · {item.company}
              </h3>
              <span className="font-mono text-xs text-slate">
                {item.period}
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate">
              {item.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-sand-border bg-sand px-2 py-0.5 font-mono text-xs text-charcoal/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
