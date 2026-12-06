import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Marquee, Header, FloatingButtons } from "../components/site-chrome";
import { PremiumFooter } from "../components/premium-footer";
import { IntentPopup } from "../components/intent-popup";
import { FestiveSeasonChrome } from "../components/seasonal-features";
import { useFestiveSeason } from "../lib/festive-season";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "RaylarPro , Shopify Development Agency for Ambitious Brands" },
      { name: "description", content: "RaylarPro builds high-converting Shopify stores that grow faster, sell more, and scale better. Shopify Plus, CRO, headless commerce and store optimization." },
      { name: "author", content: "RaylarPro" },
      { property: "og:title", content: "RaylarPro , Shopify Development Agency for Ambitious Brands" },
      { property: "og:description", content: "RaylarPro builds high-converting Shopify stores that grow faster, sell more, and scale better. Shopify Plus, CRO, headless commerce and store optimization." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "RaylarPro , Shopify Development Agency for Ambitious Brands" },
      { name: "twitter:description", content: "RaylarPro builds high-converting Shopify stores that grow faster, sell more, and scale better. Shopify Plus, CRO, headless commerce and store optimization." },
      { name: "google-site-verification", content: "4QrqcHi_HS_AMfazY6kumcSQ2_ab8rqlYgIC6uTLWro" },


    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": "https://www.raylarpro.com/#organization",
          name: "RaylarPro",
          url: "https://www.raylarpro.com",
          logo: "https://www.raylarpro.com/favicon.png",
          description:
            "RaylarPro builds high-converting Shopify stores that grow faster, sell more, and scale better.",
          areaServed: "Worldwide",
          address: { "@type": "PostalAddress", addressCountry: "GB" },
          sameAs: ["https://calendly.com/raylarpro"],
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "sales",
              email: "raylarpro@gmail.com",
              availableLanguage: ["English"],
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": "https://www.raylarpro.com/#website",
          name: "RaylarPro",
          url: "https://www.raylarpro.com",
          publisher: { "@id": "https://www.raylarpro.com/#organization" },
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: "https://www.raylarpro.com/blog?q={search_term_string}",
            },
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
  const { queryClient } = Route.useRouteContext();
  const isFestive = useFestiveSeason();

  useEffect(() => {
    const iconHref = isFestive ? "/favicon-festive.png" : "/favicon.png";
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    const touchIcon = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]');
    if (icon && icon.getAttribute("href") !== iconHref) icon.href = iconHref;
    if (touchIcon && touchIcon.getAttribute("href") !== iconHref) touchIcon.href = iconHref;
  }, [isFestive]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className={`min-h-screen bg-background text-foreground ${isFestive ? "holiday-theme" : ""}`}>
        <FestiveSeasonChrome active={isFestive} />
        <Marquee />
        <Header festive={isFestive} />
        <main>
          <Outlet />
        </main>
        <PremiumFooter festive={isFestive} />
        <FloatingButtons />
        <IntentPopup />
      </div>
    </QueryClientProvider>
  );
}

