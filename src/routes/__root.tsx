import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  redirect,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { getActiveRedirectForFn, getRootHeadDataFn } from "@/lib/public-actions";
import { parseHeadFragment } from "@/lib/head-fragment";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 grain">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">
            Go to home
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
          Something went wrong. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-primary"
          >
            Try again
          </button>
          <a href="/" className="btn-ghost">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: async ({ location }) => {
    if (location.pathname.startsWith("/admin")) return;
    const redirectMatch = await getActiveRedirectForFn({ data: location.pathname });
    if (redirectMatch) {
      throw redirect({ href: redirectMatch.toPath, statusCode: redirectMatch.statusCode });
    }
  },
  loader: () => getRootHeadDataFn(),
  head: ({ loaderData }) => {
    const quickSnippetHead = loaderData?.seoDefaults.headCode
      ? parseHeadFragment(loaderData.seoDefaults.headCode)
      : { meta: [], links: [], scripts: [] };
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "author", content: "Shree Khodiyar Plastic" },
        { name: "theme-color", content: "#FDFEFE" },
        { title: "Shree Khodiyar Plastic — Wholesale Acrylic Sheet Supplier" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:type", content: "website" },
        { property: "og:image", content: "/og-image.jpg" },
        { name: "twitter:image", content: "/og-image.jpg" },
        ...(loaderData?.seoDefaults.googleSiteVerification
          ? [{ name: "google-site-verification", content: loaderData.seoDefaults.googleSiteVerification }]
          : []),
        ...(loaderData?.seoDefaults.bingSiteVerification
          ? [{ name: "msvalidate.01", content: loaderData.seoDefaults.bingSiteVerification }]
          : []),
        ...quickSnippetHead.meta,
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
        { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
        { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
        { rel: "icon", type: "image/png", sizes: "512x512", href: "/icon-512.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap",
        },
        ...quickSnippetHead.links,
      ],
      scripts: [
        ...[...(loaderData?.headStartTags ?? []), ...(loaderData?.headEndTags ?? [])].map((children) => ({
          children,
        })),
        ...quickSnippetHead.scripts,
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const loaderData = Route.useLoaderData();
  const bodyCode = loaderData?.seoDefaults.bodyCode;
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {bodyCode ? <div dangerouslySetInnerHTML={{ __html: bodyCode }} /> : null}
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
      <Outlet />
    </QueryClientProvider>
  );
}
