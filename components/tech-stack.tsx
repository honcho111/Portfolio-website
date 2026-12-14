import { SectionHeading } from "@/components/section-heading";
import { TechIcon } from "@/components/tech-icon";
import { sectionCopy, techCategories } from "@/lib/content";

export function TechStack() {
  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      className="shell py-20 md:py-24"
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

      <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {techCategories.map((category, index) => (
          <div key={category.name}>
            <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
              <h3
                id={`tech-category-${index}`}
                className="text-sm font-medium text-ink"
              >
                {category.name}
              </h3>
              <span className="text-[10px] tracking-[0.16em] text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {category.blurb}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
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
