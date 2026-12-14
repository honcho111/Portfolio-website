import { ArrowDown, Mail } from "lucide-react";
import Image from "next/image";

import portrait from "@/public/portrait.jpg";
import { hero, site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="shell pt-10 pb-20 md:pt-14 md:pb-24 lg:pt-20"
    >
      <div className="grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-10 lg:gap-16">
        <div className="order-2 min-w-0 md:order-1">
          <p className="eyebrow flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hidden h-px w-8 shrink-0 bg-line sm:block"
            />
            <span className="min-w-0">{hero.eyebrow}</span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(2.5rem,6.2vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          >
            {hero.title[0]}
            <br />
            I build, design
            <br />
            and develop.
          </h1>

          <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-muted">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-secondary">
              <Mail className="size-4" aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5">
            {hero.meta.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 text-xs text-muted"
              >
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-line"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[320px] md:order-2 md:max-w-[300px] md:justify-self-end lg:max-w-[400px]">
          <div className="overflow-hidden rounded-[8px] border border-line bg-card">
            <Image
              src={portrait}
              alt={`${site.name}, wearing a black t-shirt, photographed against a light backdrop`}
              preload
              fetchPriority="high"
              placeholder="blur"
              quality={90}
              sizes="(max-width: 639px) 300px, (max-width: 767px) 320px, (max-width: 1023px) 300px, 400px"
              className="block aspect-[4/5] w-full object-cover"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3 py-1.5 text-[11px] font-medium text-ink">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </span>
            <span className="eyebrow">Portrait / 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
