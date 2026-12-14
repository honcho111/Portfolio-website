import { ArrowDown, Mail } from "lucide-react";
import Image from "next/image";

import portrait from "@/public/portrait.jpg";
import { hero, site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="shell pt-10 pb-16 md:pt-14 md:pb-20 lg:pt-20"
    >
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="order-2 min-w-0 md:order-1">
          <p className="eyebrow intro intro-1 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hidden h-px w-8 shrink-0 bg-ink/25 sm:block"
            />
            <span className="min-w-0">{hero.eyebrow}</span>
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(2.6rem,6.2vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.05em] md:text-[2.6rem] lg:text-[clamp(2.6rem,6.2vw,4.4rem)]"
          >
            {hero.title[0]}
            <br />
            I build, design
            <br />
            and develop.
          </h1>

          <p className="intro intro-2 mt-6 max-w-[31rem] text-[1.0625rem] leading-[1.65] text-muted">
            {hero.subtitle}
          </p>

          <div className="intro intro-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={hero.primaryCta.href}
              className="btn btn-primary group"
            >
              {hero.primaryCta.label}
              <ArrowDown
                className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="btn btn-secondary group"
            >
              <Mail className="size-4" aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>

          <dl className="intro intro-4 mt-11 grid gap-px overflow-hidden border-y border-line bg-line sm:grid-cols-[0.75fr_1.25fr_0.9fr]">
            {hero.meta.map((item) => (
              <div
                key={item.label}
                className="bg-canvas py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0"
              >
                <dt className="eyebrow">{item.label}</dt>
                <dd className="mt-1.5 text-sm font-medium tabular-nums text-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-1 mx-auto w-full max-w-[320px] md:order-2 md:max-w-[340px] md:justify-self-end lg:max-w-[400px]">
          <div className="group relative">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[10px] border border-line"
            />
            <div className="relative overflow-hidden rounded-[8px] border border-line bg-card">
              <Image
                src={portrait}
                alt={`${site.name}, wearing a black t-shirt, photographed against a light backdrop`}
                preload
                fetchPriority="high"
                placeholder="blur"
                quality={90}
                sizes="(max-width: 639px) 320px, (max-width: 767px) 340px, (max-width: 1023px) 300px, 400px"
                className="block aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />

              <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-canvas/90 px-3 py-1.5 text-[11px] font-medium text-ink backdrop-blur-sm">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {site.availability}
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <span className="eyebrow">Portrait / 2026</span>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <span className="eyebrow">{site.country}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
