import { heroSystemSnapshot } from "@/data/portfolioData";

export default function SystemSnapshotCard() {
  return (
    <div className="w-full max-w-md rounded-xl border border-sand-border bg-sand shadow-card">
      <div className="flex items-center justify-between border-b border-sand-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-terracotta" />
          <span className="font-mono text-xs text-slate">
            {heroSystemSnapshot.serviceName}
          </span>
        </div>
        <span className="rounded-full bg-forest/10 px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-forest">
          {heroSystemSnapshot.status}
        </span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-sand-border border-b border-sand-border">
        {heroSystemSnapshot.metrics.map((metric) => (
          <div key={metric.label} className="px-4 py-3 text-center">
            <p className="font-mono text-sm font-semibold text-charcoal">
              {metric.value}
            </p>
            <p className="mt-1 text-[11px] text-slate">{metric.label}</p>
          </div>
        ))}
      </div>

      <pre className="overflow-x-auto px-4 py-4 font-mono text-xs leading-relaxed text-charcoal/80">
        {heroSystemSnapshot.jsonSnippet}
      </pre>
    </div>
  );
}
