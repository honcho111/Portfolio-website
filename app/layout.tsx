import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Asogwa Dickson — Creative Designer, Web Developer & Meta Ads Specialist",
    template: "%s — Asogwa Dickson",
  },
  description: site.description,
  keywords: [
    "Asogwa Dickson",
    "creative designer",
    "web developer",
    "Meta ads specialist",
    "Facebook ads",
    "landing page design",
    "conversion optimisation",
    "React developer",
    "Node.js developer",
    "portfolio",
  ],
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  publisher: site.name,
  category: "design",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title:
      "Asogwa Dickson — Creative Designer, Web Developer & Meta Ads Specialist",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Asogwa Dickson — Creative Designer, Web Developer & Meta Ads Specialist",
    description: site.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3F2EF",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[6px] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-canvas focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 focus:ring-offset-canvas"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
