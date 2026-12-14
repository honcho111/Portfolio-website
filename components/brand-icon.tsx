export type BrandIconData = {
  readonly path: string;
  readonly title?: string;
};

type BrandIconProps = {
  icon: BrandIconData;
  className?: string;
  label?: string;
};

export function BrandIcon({ icon, className, label }: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      role={label ? "img" : undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {label ? <title>{label}</title> : null}
      <path d={icon.path} />
    </svg>
  );
}
