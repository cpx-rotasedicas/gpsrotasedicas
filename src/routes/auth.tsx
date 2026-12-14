import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuth, REDIRECT_KEY } from "@/lib/useAuth";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Entrar — Comunidade GPS Rotas & Dicas" },
      { name: "description", content: "Entre com sua conta Google para enviar rotas e participar da comunidade GPS Rotas & Dicas." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { user, signInGoogle, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    let target = "/rotas";
    try {
      const saved = sessionStorage.getItem(REDIRECT_KEY);
      if (saved && saved.startsWith("/") && !saved.startsWith("//")) target = saved;
      sessionStorage.removeItem(REDIRECT_KEY);
    } catch {
      /* storage indisponível */
    }
    void navigate({ to: target, replace: true });
  }, [user, navigate]);

  async function handleGoogle() {
    try {
      await signInGoogle("/rotas");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Falha ao entrar");
    }
  }

  if (loading || user) {
    return (
      <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-10">
        <p className="text-sm text-muted-foreground">Entrando…</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Entrar na comunidade</CardTitle>
          <CardDescription>
            Use sua conta Google para enviar rotas, baixar arquivos GPX e comentar.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            onClick={handleGoogle}
            disabled={loading}
            size="lg"
            className="w-full"
            variant="outline"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" className="mr-2">
              <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.12-.84 2.07-1.79 2.7v2.24h2.9c1.7-1.56 2.69-3.87 2.69-6.58z"/>
              <path fill="#34A853" d="M9 18c2.43 0 4.47-.81 5.95-2.18l-2.9-2.25c-.81.54-1.83.86-3.05.86-2.35 0-4.34-1.59-5.05-3.71H.96v2.32A9 9 0 009 18z"/>
              <path fill="#FBBC05" d="M3.95 10.71c-.18-.54-.28-1.12-.28-1.71s.1-1.17.28-1.71V4.96H.96A9 9 0 000 9c0 1.45.35 2.83.96 4.04l2.99-2.33z"/>
              <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 00.96 4.96l2.99 2.32C4.66 5.17 6.65 3.58 9 3.58z"/>
            </svg>
            Entrar com Google
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Seu cadastro é criado automaticamente ao entrar com Google — não precisa de senha. Ao
            entrar você concorda em compartilhar nome e foto do perfil com a comunidade.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
