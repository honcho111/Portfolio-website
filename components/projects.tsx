import { ArrowUpRight } from "lucide-react";

import { ProjectArt } from "@/components/project-art";
import { SectionHeading } from "@/components/section-heading";
import { projects, sectionCopy, site } from "@/lib/content";

export function Projects() {
  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-title"
      className="shell py-20 md:py-24"
    >
      <div className="reveal">
        <SectionHeading
          id="featured-projects-title"
          index={sectionCopy.projects.index}
          label={sectionCopy.projects.label}
          title={sectionCopy.projects.title}
          description={sectionCopy.projects.description}
          action={
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:decoration-ink"
            >
              More on GitHub
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          }
        />
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.id} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-white transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-ink/50">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-card">
                <ProjectArt
                  variant={project.art}
                  className="block h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full border border-ink/15 bg-canvas/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-ink backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-medium tracking-[-0.01em] text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.techTags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[11px] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted">
                    View project
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-line px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-muted">
                    Link soon
                  </span>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
