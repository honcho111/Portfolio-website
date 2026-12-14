import { ArrowUp, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { siGithub } from "simple-icons";

import avatar from "@/public/portrait-avatar.jpg";
import { BrandIcon } from "@/components/brand-icon";
import { about, contact, experience, site } from "@/lib/content";
import { linkedin } from "@/lib/brand-paths";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.95fr_1fr] lg:gap-12">
          <section id="about" aria-labelledby="about-heading">
            <h2 id="about-heading" className="eyebrow">
              About
            </h2>
            <p className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-balance">
              {about.statement}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div className="size-14 shrink-0 overflow-hidden rounded-full border border-line bg-card">
                <Image
                  src={avatar}
                  alt=""
                  sizes="56px"
                  className="size-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">{site.name}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted">
                  {site.role}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              {about.bio}
            </p>

            <p className="mt-4 inline-flex items-start gap-2 text-xs text-muted">
              <MapPin
                className="mt-0.5 size-3.5 shrink-0"
                aria-hidden="true"
              />
              {site.location}
            </p>
          </section>

          <section id="experience" aria-labelledby="experience-heading">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="experience-heading" className="eyebrow">
                Experience
              </h2>
              <span className="text-[10px] tracking-[0.16em] text-muted">
                {String(experience.length).padStart(2, "0")} roles
              </span>
            </div>

            <ol className="timeline mt-5 space-y-5">
              {experience.map((job, index) => (
                <li
                  key={`${job.company}-${job.role}`}
                  className="timeline-item"
                  data-current={index === 0 ? "true" : undefined}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-sm font-medium text-ink">{job.role}</h3>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-muted">
                      {job.type}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed tabular-nums text-muted">
                    {job.company} · {job.start} —{" "}
                    {job.end ?? "Present"}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-8 border-t border-line pt-5">
              <h3 className="eyebrow">Education</h3>
              <p className="mt-3 text-sm font-medium text-ink">
                {about.education.degree}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">
                {about.education.institution}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                {about.education.period}
              </p>
            </div>
          </section>

          <section id="contact" aria-labelledby="contact-heading">
            <div className="flex h-full flex-col rounded-[8px] bg-ink p-6 text-canvas sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 id="contact-heading" className="eyebrow text-canvas/60">
                  Contact
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-canvas/60">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent"
                  />
                  Available
                </span>
              </div>

              <p className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-balance">
                {contact.headline}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-canvas/70">
                {contact.body}
              </p>

              <a
                href={`mailto:${site.email}`}
                className="btn group mt-6 w-full bg-canvas text-ink hover:bg-white"
              >
                <Mail className="size-4" aria-hidden="true" />
                {contact.cta}
              </a>

              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-block break-all text-xs text-canvas/75 underline decoration-canvas/30 underline-offset-4 transition-colors duration-200 hover:text-canvas hover:decoration-canvas"
              >
                {site.email}
              </a>

              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-canvas/20 px-3 text-xs text-canvas/75 transition-colors duration-200 hover:border-canvas hover:bg-canvas hover:text-ink"
                >
                  <BrandIcon icon={linkedin} className="size-3.5" />
                  LinkedIn
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-canvas/20 px-3 text-xs text-canvas/75 transition-colors duration-200 hover:border-canvas hover:bg-canvas hover:text-ink"
                >
                  <BrandIcon icon={siGithub} className="size-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-ink"
            >
              Back to top
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </a>
            <span>Built with Next.js &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
