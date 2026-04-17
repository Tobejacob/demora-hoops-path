import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="heading-eyebrow">Out of bounds</p>
        <h1 className="mt-4 font-display font-bold text-7xl text-foreground">404</h1>
        <h2 className="mt-2 font-display uppercase tracking-wider text-xl text-foreground">
          Page not found
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          The play you ran isn't in the book. Let's get you back on court.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-gold text-gold-foreground px-6 py-3 font-display uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "D'Emora Basketball Academy — Developing Excellence in Nigeria" },
      {
        name: "description",
        content:
          "D'Emora Basketball Academy is a structured youth basketball development program in Abuja, Nigeria — shaping discipline, talent and opportunity.",
      },
      { name: "author", content: "D'Emora Basketball Academy" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "D'Emora Basketball Academy — Developing Excellence in Nigeria" },
      { name: "twitter:title", content: "D'Emora Basketball Academy — Developing Excellence in Nigeria" },
      { name: "description", content: "D'Emora Elite is a professional NBA-inspired website for a youth basketball development academy." },
      { property: "og:description", content: "D'Emora Elite is a professional NBA-inspired website for a youth basketball development academy." },
      { name: "twitter:description", content: "D'Emora Elite is a professional NBA-inspired website for a youth basketball development academy." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/5DZQaW1o0HWcwZmIzG1jSlGcr3p1/social-images/social-1776434347691-De_emora_logo.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/5DZQaW1o0HWcwZmIzG1jSlGcr3p1/social-images/social-1776434347691-De_emora_logo.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
