import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";
import { ArrowLeft, Home } from "lucide-react";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/portfolio/SiteHeader";
import { SiteFooter } from "@/components/portfolio/SiteFooter";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { BackToTop } from "@/components/portfolio/BackToTop";

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] animate-float-slow rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-8rem] top-40 h-[520px] w-[520px] animate-blob rounded-full bg-accent/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-6rem] left-1/3 h-[380px] w-[380px] animate-float-slow rounded-full bg-primary/10 blur-[110px]" />

      <div className="relative z-10 max-w-lg text-center">
        <h1 className="text-[clamp(6rem,20vw,12rem)] font-semibold leading-none tracking-tight text-gradient-orange">
          404
        </h1>

        <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">Page not found</h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          The page you're looking for doesn't exist — or it moved to another shelf.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30"
          >
            <Home className="h-4 w-4" />
            Back to studio
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </button>
        </div>

        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-muted-foreground/60">
          Error 404 — Lost in the pixels
        </p>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  if (
    error &&
    typeof error === "object" &&
    "isRedirect" in error &&
    (error as { isRedirect: boolean }).isRedirect
  ) {
    throw error;
  }

  const message = error instanceof Error ? error.message : "";
  if (message.includes("localStorage") || message.includes("admin")) {
    window.location.href = "/login";
    return null;
  }

  console.error(error);
  const router = useRouter();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] animate-float-slow rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-8rem] top-40 h-[520px] w-[520px] animate-blob rounded-full bg-accent/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-[-6rem] left-1/3 h-[380px] w-[380px] animate-float-slow rounded-full bg-primary/10 blur-[110px]" />

      <div className="relative z-10 max-w-lg text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-destructive/30 bg-destructive/10">
          <span className="text-3xl font-semibold text-destructive">!</span>
        </div>

        <h1 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
          Something went wrong
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          An unexpected error occurred. Try again or head back home.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-accent hover:shadow-xl hover:shadow-primary/30"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-foreground"
          >
            <Home className="h-4 w-4" />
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
      { title: "Shumaila Parveen — Creative Studio" },
      {
        name: "description",
        content:
          "Graphic design, web & app development, and social media marketing for founders and creative teams.",
      },
      { name: "author", content: "Shumaila Parveen" },
      { name: "theme-color", content: "#050505" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Shumaila Parveen — Studio" },
      { property: "og:title", content: "Shumaila Parveen — Creative Studio" },
      {
        property: "og:description",
        content:
          "Graphic design, web & app development, and social media marketing for founders and creative teams.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@shumaila" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap",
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
      <body className="bg-background text-foreground antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const isAdmin = router.state.location.pathname.startsWith("/admin");
  const isLogin = router.state.location.pathname.startsWith("/login");

  if (isAdmin || isLogin) {
    return (
      <QueryClientProvider client={queryClient}>
        <Outlet />
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="hide-cursor">
        <SmoothScroll />
        <ScrollProgress />
        <CustomCursor />
        <SiteHeader />
        <main className="relative">
          <Outlet />
        </main>
        <SiteFooter />
        <BackToTop />
      </div>
    </QueryClientProvider>
  );
}
