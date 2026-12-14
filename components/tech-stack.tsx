import { SectionHeading } from "@/components/section-heading";
import { TechIcon } from "@/components/tech-icon";
import { sectionCopy, techCategories } from "@/lib/content";

export function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      className="shell py-16 md:py-20"
    >
      <div className="reveal">
        <SectionHeading
          id="tech-stack-title"
          index={sectionCopy.tech.index}
          label={sectionCopy.tech.label}
          title={sectionCopy.tech.title}
          description={sectionCopy.tech.description}
        />
      </div>

      <div className="mt-12 border-t border-line">
        {techCategories.map((category, index) => (
          <div
            key={category.name}
            className="grid gap-5 border-b border-line py-7 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-start md:gap-12 md:py-8"
          >
            <div className="flex gap-4">
              <span className="mt-1 text-[10px] font-medium tabular-nums tracking-[0.16em] text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-medium tracking-[-0.01em] text-ink">
                  {category.name}
                </h3>
                <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">
                  {category.blurb}
                </p>
              </div>
            </div>

            <ul className="flex flex-wrap gap-2 md:justify-end">
              {category.items.map((item) => (
                <li key={item.label}>
                  <span className="chip">
                    <TechIcon name={item.icon} className="size-3.5" />
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
