import { ArrowUpRight } from "lucide-react";

import { ProjectArt } from "@/components/project-art";
import { SectionHeading } from "@/components/section-heading";
import { projects, sectionCopy, site } from "@/lib/content";

export function Projects() {
  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-title"
      className="shell py-16 md:py-20"
    >
      <div className="reveal">
        <SectionHeading
          id="featured-projects-title"
          index={sectionCopy.projects.index}
          label={sectionCopy.projects.label}
          title={sectionCopy.projects.title}
          description={sectionCopy.projects.description}
        />
      </div>

      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.id} className="reveal">
            <article className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-white transition-colors duration-300 hover:border-ink/30">
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-card">
                <ProjectArt
                  variant={project.art}
                  className="block h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute left-3 top-3 rounded-full border border-ink/15 bg-canvas/85 px-2.5 py-1 text-[10px] font-medium tabular-nums tracking-[0.12em] text-ink backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-medium tracking-[-0.015em] text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.techTags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[11px] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center gap-2 border-t border-line pt-5">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-line"
                  />
                  <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
                    Case study soon
                  </span>
                </div>
              </div>
            </article>
          </li>
        ))}

        <li className="reveal">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[8px] bg-ink p-6 text-canvas transition-colors duration-300 hover:bg-black sm:p-7"
          >
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={0.5}
              className="pointer-events-none absolute -right-8 top-1/2 size-56 -translate-y-1/2 text-canvas/[0.07]"
            />

            <span className="eyebrow relative text-canvas/60">More work</span>

            <div className="relative">
              <p className="max-w-[19rem] text-2xl font-semibold tracking-[-0.03em] text-balance">
                Browse repositories, experiments and side builds.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-canvas/25 px-4 py-2 text-xs font-medium text-canvas transition-colors duration-200 group-hover:bg-canvas group-hover:text-ink">
                GitHub
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </a>
        </li>
      </ul>
    </section>
  );
}
