import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  index: string;
  label: string;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function SectionHeading({
  id,
  index,
  label,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="border-t border-line pt-7 md:pt-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3">
            <span>{index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-ink/20" />
            <span>{label}</span>
          </p>
          <h2
            id={id}
            className="mt-5 text-[clamp(2.2rem,4.5vw,3.35rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance"
          >
            {title}
          </h2>
        </div>
        <div className="flex flex-col gap-3 md:max-w-xs md:items-end md:text-right">
          {description ? (
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {description}
            </p>
          ) : null}
          {action}
        </div>
      </div>
    </div>
  );
}
