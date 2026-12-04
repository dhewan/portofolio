import { techStack } from "@/data/portfolioData";

export default function TechStack() {
  return (
    <section id="tech-stack" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Core Expertise
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-charcoal sm:text-3xl">
          Tech Stack
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-sand-border bg-sand p-5 shadow-card"
          >
            <h3 className="mb-4 text-sm font-semibold text-charcoal">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-sand-border bg-cream px-2.5 py-1 font-mono text-xs text-charcoal/80 transition-colors hover:border-forest hover:text-forest"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
