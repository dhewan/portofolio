"use client";

import { useState } from "react";
import { projects, type Project } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Selected Work
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-charcoal sm:text-3xl">
          Featured Projects
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col overflow-hidden rounded-xl border border-sand-border bg-sand shadow-card transition-shadow hover:shadow-md"
          >
            {project.imageUrl && (
              <div className="aspect-video w-full overflow-hidden border-b border-sand-border bg-cream">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.imageUrl}
                  alt={project.name}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
            <h3 className="text-lg font-semibold text-charcoal">
              {project.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate">
              {project.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-sand-border bg-cream px-2 py-0.5 font-mono text-xs text-charcoal/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-1.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-sm text-charcoal"
                >
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-terracotta" />
                  <span className="font-mono text-xs text-terracotta">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-sand-border pt-4 text-sm">
              <button
                onClick={() => setActiveProject(project)}
                className="ml-auto font-medium text-forest transition-colors hover:text-terracotta"
              >
                Architecture Notes →
              </button>
            </div>
            </div>
          </div>
        ))}
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
