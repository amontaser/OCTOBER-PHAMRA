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

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import i18n from "../i18n";
import { Toaster } from "../components/ui/sonner";
import { I18nextProvider, useTranslation } from "react-i18next";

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

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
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
      { title: "October Pharma — Trusted Egyptian Pharmaceutical Manufacturer" },
      { name: "description", content: "October Pharma is a trusted Egyptian pharmaceutical company delivering high-quality medicines, herbal, food supplement, and cosmeceutical products across 35+ countries." },
      { name: "author", content: "October Pharma" },
      { property: "og:title", content: "October Pharma — Trusted Egyptian Pharmaceutical Manufacturer" },
      { property: "og:description", content: "October Pharma is a trusted Egyptian pharmaceutical company delivering high-quality medicines, herbal, food supplement, and cosmeceutical products across 35+ countries." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "October Pharma" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "October Pharma — Trusted Egyptian Pharmaceutical Manufacturer" },
      { name: "twitter:description", content: "October Pharma is a trusted Egyptian pharmaceutical company delivering high-quality medicines, herbal, food supplement, and cosmeceutical products across 35+ countries." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4de3c525-c4f9-4ef5-933f-a423b3db4263/id-preview-12c4476c--02aa4352-f217-4c2b-8ce2-71e5800ef76c.lovable.app-1782372662579.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/4de3c525-c4f9-4ef5-933f-a423b3db4263/id-preview-12c4476c--02aa4352-f217-4c2b-8ce2-71e5800ef76c.lovable.app-1782372662579.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=Tajawal:wght@300;400;500;700;800;900&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Keep the i18n module in the production bundle so translation initialization
// is not tree-shaken away when package.json marks the app as side-effect free.
void i18n;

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

  return (
    <QueryClientProvider client={queryClient}>
      <I18nextProvider i18n={i18n}>
        <RootContent />
      </I18nextProvider>
    </QueryClientProvider>
  );
}

function RootContent() {
  const { i18n } = useTranslation();
  const isAr = i18n.language?.startsWith("ar");

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = isAr ? "ar" : "en";
      document.documentElement.dir = isAr ? "rtl" : "ltr";
    }
  }, [isAr]);

  return (
    <>
      <Outlet />
      <Toaster richColors position="top-center" />
    </>
  );
}
