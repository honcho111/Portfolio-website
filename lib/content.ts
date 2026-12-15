const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://honcho111.netlify.app"
).replace(/\/$/, "");

export const site = {
  name: "Asogwa Dickson",
  brand: "ASOGWA DICKSON",
  initials: "AD",
  role: "Creative designer, web developer & Meta ads specialist",
  tagline:
    "I build clean, fast websites and run Meta ads to bring them traffic.",
  description:
    "Asogwa Dickson is a creative designer, web developer and Meta ads specialist. He designs and builds conversion-focused websites, then runs the Meta campaigns that bring them traffic.",
  url: siteUrl,
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "asogwadickson@gmail.com",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ??
    "https://www.linkedin.com/in/dicksonasogwa/",
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/honcho111",
  location: "Nigeria · Working with clients worldwide",
  country: "Nigeria",
  availability: "Open to opportunities",
  experienceYears: "4+",
} as const;

export const hero = {
  eyebrow: "Creative designer · Web developer · Meta\u00A0ads",
  title: ["Hey, I’m Dickson.", "I build, design and develop."],
  subtitle:
    "Creative designer and web developer who builds clean, fast websites and runs Meta ads to bring them traffic.",
  primaryCta: { label: "View projects", href: "#featured-projects" },
  secondaryCta: { label: "Get in touch", href: "#contact" },
  meta: [
    { label: "Experience", value: `${site.experienceYears} years` },
    { label: "Process", value: "Design → build → advertise" },
    { label: "Based", value: "Remote · Worldwide" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#featured-projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export type TechIconName =
  | "html5"
  | "css3"
  | "tailwindcss"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "nodejs"
  | "git"
  | "github"
  | "photoshop"
  | "illustrator"
  | "canva"
  | "capcut"
  | "premiere"
  | "meta"
  | "netlify"
  | "vercel"
  | "docker"
  | "cloud"
  | "cicd";

export type TechCategory = {
  name: string;
  blurb: string;
  items: { label: string; icon: TechIconName }[];
};

export const techCategories: TechCategory[] = [
  {
    name: "Development",
    blurb: "Semantic, accessible front ends and the APIs behind them.",
    items: [
      { label: "HTML5", icon: "html5" },
      { label: "CSS3", icon: "css3" },
      { label: "Tailwind CSS", icon: "tailwindcss" },
      { label: "JavaScript", icon: "javascript" },
      { label: "TypeScript", icon: "typescript" },
      { label: "React", icon: "react" },
      { label: "Next.js", icon: "nextjs" },
      { label: "Node.js", icon: "nodejs" },
      { label: "Git", icon: "git" },
      { label: "GitHub", icon: "github" },
    ],
  },
  {
    name: "Design",
    blurb: "Visual systems, interfaces and content that feels considered.",
    items: [
      { label: "Photoshop", icon: "photoshop" },
      { label: "Illustrator", icon: "illustrator" },
      { label: "Canva", icon: "canva" },
      { label: "CapCut", icon: "capcut" },
      { label: "Premiere Pro", icon: "premiere" },
    ],
  },
  {
    name: "Advertising",
    blurb: "Full-funnel Meta campaigns, tracking and measurement.",
    items: [
      { label: "Meta Ads Manager", icon: "meta" },
      { label: "Meta Business Suite", icon: "meta" },
      { label: "Meta Pixel", icon: "meta" },
      { label: "Conversions API", icon: "meta" },
      { label: "Events Manager", icon: "meta" },
    ],
  },
  {
    name: "Deployment",
    blurb: "Shipping, hosting and the plumbing that keeps it live.",
    items: [
      { label: "Netlify", icon: "netlify" },
      { label: "Vercel", icon: "vercel" },
      { label: "Docker", icon: "docker" },
      { label: "Cloud", icon: "cloud" },
      { label: "CI/CD", icon: "cicd" },
    ],
  },
];

export type ProjectArtVariant = "rate-limiter" | "analytics" | "deployment";

export type Project = {
  id: string;
  title: string;
  description: string;
  techTags: string[];
  art: ProjectArtVariant;
  links: { github: string | null; demo: string | null };
};

export const projects: Project[] = [
  {
    id: "api-rate-limiter",
    title: "API Rate Limiter",
    description:
      "High-performance rate limiting middleware with a sliding window algorithm, distributed Redis backend and configurable policies.",
    techTags: ["Node.js", "Redis", "TypeScript"],
    art: "rate-limiter",
    links: { github: null, demo: null },
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    description:
      "Real-time analytics dashboard with interactive charts, a PostgreSQL backend and a clean RESTful API layer.",
    techTags: ["React", "PostgreSQL", "API"],
    art: "analytics",
    links: { github: null, demo: null },
  },
  {
    id: "deployment-toolkit",
    title: "Deployment Toolkit",
    description:
      "Automated deployment pipeline with Docker containers, cloud infrastructure and CI/CD workflows that stay out of the way.",
    techTags: ["Docker", "Cloud", "CI/CD"],
    art: "deployment",
    links: { github: null, demo: null },
  },
];

export const about = {
  statement: "Designer’s eye. Engineer’s discipline.",
  bio: "I’m a creative designer and web developer with 4+ years of experience building conversion-focused websites and managing Meta ad campaigns for clients worldwide. I care as much about how a product feels as how it’s built, so the work looks sharp and performs where it counts.",
  education: {
    institution: "University of Nigeria, Nsukka",
    degree: "BSc, Electronic Engineering",
    period: "Sep 2020 — Aug 2025",
  },
};

export type Experience = {
  role: string;
  company: string;
  type: string;
  start: string;
  end: string | null;
};

export const experience: Experience[] = [
  {
    role: "Sales Lead",
    company: "ezysphere",
    type: "Contract",
    start: "Nov 2026",
    end: null,
  },
  {
    role: "Meta Ads Specialist",
    company: "Memoria",
    type: "Self-employed",
    start: "Oct 2024",
    end: null,
  },
  {
    role: "Meta Ads Specialist",
    company: "Upwork",
    type: "Freelance",
    start: "Oct 2022",
    end: null,
  },
  {
    role: "Meta Ads Specialist",
    company: "Fiverr",
    type: "Freelance",
    start: "Aug 2022",
    end: null,
  },
];

export const contact = {
  headline: "Let’s build something useful.",
  body: "Have a project in mind, or a site that needs to work harder? Send me a note about what you’re building and where you’re stuck.",
  cta: "Contact me",
} as const;

export const sectionCopy = {
  tech: {
    index: "01",
    label: "Tech stack",
    title: "The stack behind the work.",
    description:
      "Design, development, advertising and deployment in one toolkit, end to end.",
  },
  projects: {
    index: "02",
    label: "Featured projects",
    title: "Featured projects",
    description:
      "Three projects that show how I approach systems, interfaces, and shipping.",
  },
} as const;
