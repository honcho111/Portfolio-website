import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TechStack } from "@/components/tech-stack";
import { about, site } from "@/lib/content";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: [`${site.url}/portrait.jpg`, `${site.url}/opengraph-image`],
  email: `mailto:${site.email}`,
  jobTitle: "Creative Designer & Web Developer",
  description: site.description,
  sameAs: [site.linkedin, site.github],
  worksFor: {
    "@type": "Organization",
    name: "Self-employed",
  },
  knowsAbout: [
    "Web Development",
    "React",
    "Node.js",
    "TypeScript",
    "Tailwind CSS",
    "UI Design",
    "Meta Advertising",
    "Conversion Optimisation",
    "Docker",
    "CI/CD",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: about.education.institution,
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <Hero />
        <TechStack />
        <Projects />
      </main>

      <SiteFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
