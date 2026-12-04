"use client";

import { useEffect } from "react";
import type { Project } from "@/data/portfolioData";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/40 px-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[80vh] w-full max-w-xl overflow-y-auto rounded-xl border border-sand-border bg-cream p-6 shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
              Architecture Notes
            </p>
            <h3 className="mt-1 text-xl font-semibold text-charcoal">
              {project.name}
            </h3>
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="rounded-md border border-sand-border px-2 py-1 text-sm text-slate transition-colors hover:border-forest hover:text-forest"
          >
            Close
          </button>
        </div>

        <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-slate">
          {project.architectureNotes}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-sand-border bg-sand px-2.5 py-1 font-mono text-xs text-charcoal/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
