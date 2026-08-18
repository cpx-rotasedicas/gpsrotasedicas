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
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Toaster } from "../components/ui/sonner";
import { AuthProvider } from "../lib/useAuth";
import { InstallPrompt } from "../components/InstallPrompt";
import { BackToTop } from "../components/BackToTop";
import { ScrollIndicator } from "../components/ScrollIndicator";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="max-w-md text-center">
          <h1 className="text-7xl font-bold text-primary">404</h1>
          <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            A página que você procura não existe ou foi movida.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
      <Footer />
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
        <h1 className="text-xl font-semibold tracking-tight text-foreground">Esta página não carregou</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo deu errado. Tente novamente ou volte ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Início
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
      { title: "GPS Rotas Dicas Atualizações — Mapas Garmin e tutoriais" },
      {
        name: "description",
        content:
          "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais.",
      },
      { property: "og:title", content: "GPS Rotas Dicas Atualizações — Mapas Garmin e tutoriais" },
      {
        property: "og:description",
        content:
          "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "GPS Rotas Dicas Atualizações" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "GPS Rotas Dicas Atualizações — Mapas Garmin e tutoriais" },
      { name: "description", content: "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais." },
      { property: "og:description", content: "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais." },
      { name: "twitter:description", content: "Mapas Garmin atualizados para América do Sul, Central, Norte e Europa, blog com dicas e suporte para Navigator V, VI, Zumo XT e mais." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/2TVjfBImiKZqfTb5NAklcCvlNrD3/social-images/social-1781536119788-logo_concept_2.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/2TVjfBImiKZqfTb5NAklcCvlNrD3/social-images/social-1781536119788-logo_concept_2.webp" },
      { name: "theme-color", content: "#105647" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-title", content: "GPS Rotas" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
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
      <AuthProvider>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
        <Toaster />
        <InstallPrompt />
        <BackToTop />
        <ScrollIndicator />
      </AuthProvider>
    </QueryClientProvider>
  );
}
