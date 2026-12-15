import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  index?: string;
  label?: string;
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
  const hasEyebrow = Boolean(index || label);

  return (
    <div className="border-t border-line pt-7 md:pt-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="max-w-2xl">
          {hasEyebrow ? (
            <p className="eyebrow flex items-center gap-3">
              {index ? <span>{index}</span> : null}
              {index && label ? (
                <span aria-hidden="true" className="h-px w-8 bg-ink/20" />
              ) : null}
              {label ? <span>{label}</span> : null}
            </p>
          ) : null}
          <h2
            id={id}
            className={`${hasEyebrow ? "mt-5 " : ""}text-[clamp(2.2rem,4.5vw,3.35rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-balance`}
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
