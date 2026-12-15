import { Cloud, Scissors, Workflow } from "lucide-react";
import {
  siCss,
  siDocker,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMeta,
  siNetlify,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

import { BrandIcon, type BrandIconData } from "@/components/brand-icon";
import {
  adobeIllustrator,
  adobePhotoshop,
  adobePremierePro,
  canva,
} from "@/lib/brand-paths";
import type { TechIconName } from "@/lib/content";

const brandIcons: Record<
  Exclude<TechIconName, "cloud" | "cicd" | "capcut">,
  BrandIconData
> = {
  html5: siHtml5,
  css3: siCss,
  tailwindcss: siTailwindcss,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nextjs: siNextdotjs,
  nodejs: siNodedotjs,
  git: siGit,
  github: siGithub,
  photoshop: adobePhotoshop,
  illustrator: adobeIllustrator,
  canva,
  premiere: adobePremierePro,
  meta: siMeta,
  netlify: siNetlify,
  vercel: siVercel,
  docker: siDocker,
};

type TechIconProps = {
  name: TechIconName;
  className?: string;
};

export function TechIcon({ name, className }: TechIconProps) {
  if (name === "cloud") {
    return <Cloud className={className} aria-hidden="true" strokeWidth={1.75} />;
  }

  if (name === "cicd") {
    return (
      <Workflow className={className} aria-hidden="true" strokeWidth={1.75} />
    );
  }

  if (name === "capcut") {
    return (
      <Scissors className={className} aria-hidden="true" strokeWidth={1.75} />
    );
  }

  return <BrandIcon icon={brandIcons[name]} className={className} />;
}
