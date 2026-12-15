"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siGithub } from "simple-icons";

import { BrandIcon } from "@/components/brand-icon";
import { linkedin } from "@/lib/brand-paths";
import { navLinks, site } from "@/lib/content";

const sectionIds = ["hero", "featured-projects", "about", "contact"];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#hero");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActive(`#${visible.target.id}`);
        }
      },
      {
        rootMargin: "-38% 0px -52% 0px",
        threshold: [0, 0.2, 0.5, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div aria-hidden="true" className="scroll-progress" />

      <div className="shell flex h-16 items-center justify-end md:grid md:h-[72px] md:grid-cols-[1fr_auto_1fr] md:items-center">
        <nav aria-label="Primary" className="hidden md:col-start-2 md:block md:justify-self-center">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.href;

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex min-h-10 items-center rounded-full px-3.5 text-sm transition-colors duration-200 ${
                      isActive
                        ? "bg-ink font-medium text-canvas"
                        : "text-muted hover:bg-ink/[0.05] hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:col-start-3 md:justify-self-end">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            className="inline-flex size-11 items-center justify-center gap-2 rounded-full border border-line text-muted transition-colors duration-200 hover:border-ink hover:text-ink sm:w-auto sm:px-3"
          >
            <BrandIcon icon={linkedin} className="size-4" />
            <span className="hidden text-xs font-medium sm:inline">LinkedIn</span>
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="inline-flex size-11 items-center justify-center gap-2 rounded-full border border-line text-muted transition-colors duration-200 hover:border-ink hover:text-ink sm:w-auto sm:px-3"
          >
            <BrandIcon icon={siGithub} className="size-4" />
            <span className="hidden text-xs font-medium sm:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-ink md:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!open}
        className="max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain border-t border-line bg-canvas md:hidden"
      >
        <nav aria-label="Mobile" className="shell py-4">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => {
              const isActive = active === link.href;

              return (
                <li key={link.href} className="border-b border-line last:border-0">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-12 items-center justify-between text-sm transition-colors duration-200 hover:text-ink ${
                      isActive ? "font-medium text-ink" : "text-muted"
                    }`}
                  >
                    {link.label}
                    <span aria-hidden="true" className="text-xs text-muted">
                      0{index + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-col gap-1">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-ink"
            >
              <BrandIcon icon={linkedin} className="size-4" />
              LinkedIn profile
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-ink"
            >
              <BrandIcon icon={siGithub} className="size-4" />
              GitHub profile
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
