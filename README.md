# Asogwa Dickson — Portfolio

Single-page portfolio for **Asogwa Dickson** — creative designer, web developer and Meta ads specialist.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript. Fully static: no CMS, no database, no backend.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the development server (Turbopack).  |
| `npm run build`     | Production build.                          |
| `npm start`         | Serve the production build locally.        |
| `npm run typecheck` | Run TypeScript without emitting files.     |

## Editing content

All copy and data live in [`lib/content.ts`](lib/content.ts):

- `site` — name, role, email, social URLs, availability, location.
- `hero` — eyebrow, headline, subtitle, CTAs, meta row.
- `navLinks` — anchor navigation.
- `techCategories` — tech stack grouped into Development, Design, Advertising and Deployment.
- `projects` — featured projects, tags and links.
- `about`, `experience`, `contact` — footer sections.

Everything else is presentation. Replace the placeholder project links (`links.github` / `links.demo`) when the case studies are ready; a `null` link renders as a "Link soon" badge.

## Images

- `public/portrait.jpg` — hero portrait, 4:5 (1200 × 1500), also used in the social card and JSON-LD. Optimised automatically by `next/image`.
- `public/portrait-avatar.jpg` — square avatar, 320 × 320, used in the footer.

Keep the aspect ratios when swapping in a new photo. Project artwork is inline SVG in [`components/project-art.tsx`](components/project-art.tsx); replace it with real screenshots when available.

## Environment variables

Copy [`.env.example`](.env.example) to `.env.local`. All values are public and optional:

| Variable                   | Purpose                          |
| -------------------------- | -------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | Canonical URL, sitemap, OG image. |
| `NEXT_PUBLIC_CONTACT_EMAIL`| `mailto:` address.               |
| `NEXT_PUBLIC_LINKEDIN_URL` | LinkedIn profile.                |
| `NEXT_PUBLIC_GITHUB_URL`   | GitHub profile.                  |

Reserved for later (commented out): `RESEND_API_KEY`, `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, `NEXT_PUBLIC_CALENDLY_URL`.

Never commit `.env.local`.

## Deployment

[`netlify.toml`](netlify.toml) is set up for Netlify with `@netlify/plugin-nextjs`:

- Build command: `npm run build`
- Publish directory: `.next`

Add the `NEXT_PUBLIC_*` variables in the Netlify dashboard (or leave the defaults in `lib/content.ts`), then deploy from Git. The dev-only agent files (`AGENTS.md`, `.agents/`) are not required at runtime.

## Structure

```
app/
  layout.tsx           metadata, fonts, skip link
  page.tsx             page composition + Person JSON-LD
  globals.css          Tailwind theme, component classes, timeline
  opengraph-image.tsx  generated social preview
  icon.svg             favicon
  manifest.ts          web app manifest
  robots.ts, sitemap.ts
components/
  site-header.tsx      sticky nav, mobile menu, scroll spy
  hero.tsx             portrait, headline, CTAs, availability
  tech-stack.tsx       grouped tool index
  projects.tsx         featured project cards
  site-footer.tsx      about, experience, education, contact
  project-art.tsx      inline SVG project thumbnails
  tech-icon.tsx        brand and Lucide icon mapping
  brand-icon.tsx
  section-heading.tsx
lib/
  content.ts           all site content
  brand-paths.ts       inlined brand SVG paths
public/
  portrait.jpg
  portrait-avatar.jpg
```

## Accessibility

Semantic landmarks and heading order, a skip link, visible `:focus-visible` styles, descriptive alt text, `aria-expanded` on the mobile menu, and `prefers-reduced-motion` support for the hero intro, scroll-reveal, scroll progress and availability pulse. The accent green (`#10B981`) is used only for the availability dot.
