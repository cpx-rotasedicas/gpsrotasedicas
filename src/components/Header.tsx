import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, LogOut, Bike } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import logoMobile from "@/assets/gpsrotas_dicas_logo_v3.png.asset.json";
import { useAuth } from "@/lib/useAuth";

type NavItem =
  | { to: string; label: string; icon?: never; isHash?: false }
  | { to: string; label: string; icon: React.ComponentType<{ className?: string }>; isHash: true };

const nav: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/mapas", label: "Mapas" },
  { to: "/rotas", label: "Rotas GPX" },
  { to: "/guia", label: "Guia do Viajante" },
  { to: "/#expedicao", label: "Expedição", icon: Bike, isHash: true },
  { to: "/comunidade", label: "Comunidade" },
  { to: "/dicas", label: "Dicas & Tutoriais" },
  { to: "/faq", label: "FAQ" },
  { to: "/suporte", label: "Suporte" },
  { to: "/contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const initials = (profile?.display_name || user?.email || "?")
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-lg">
      <div className="container mx-auto grid h-24 grid-cols-[auto_1fr_auto] items-center gap-4 px-4 md:h-28">
        <Link to="/" className="flex items-center" resetScroll={true} activeOptions={{ exact: true }}>
          <img src={logoMobile.url} alt="GPS Rotas e Dicas" className="h-16 w-auto object-contain sm:h-20 md:h-24" />
        </Link>

        <nav className="hidden items-center justify-center gap-1 lg:flex">
          {nav.map((item) =>
            item.isHash ? (
              <a
                key={item.to}
                href={item.to}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-base font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-primary"
              >
                {item.icon && <item.icon className="h-4 w-4" />}
                {item.label}
              </a>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className="whitespace-nowrap rounded-md px-3 py-2 text-base font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-primary"
                activeProps={{ className: "whitespace-nowrap rounded-md px-3 py-2 text-base font-semibold text-primary bg-secondary" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center justify-end gap-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={profile?.avatar_url ?? undefined} alt={profile?.display_name ?? "Perfil"} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{profile?.display_name ?? user.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate({ to: "/rotas" })}>Rotas GPX</DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: "/comunidade" })}>Comunidade</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => void signOut()}>
                  <LogOut className="mr-2 h-4 w-4" /> Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild size="sm" className="hidden md:inline-flex">
              <Link to="/auth">Entrar</Link>
            </Button>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="28" viewBox="0 0 28 24" fill="none" stroke="currentColor" strokeWidth="0" className="text-[var(--logo-light-blue)]">
                  <rect y="2" width="28" height="4" rx="2" fill="currentColor"/>
                  <rect y="10" width="28" height="4" rx="2" fill="currentColor"/>
                  <rect y="18" width="28" height="4" rx="2" fill="currentColor"/>
                </svg>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
              <div className="mt-8 flex flex-col gap-1">
                {nav.map((item) =>
                  item.isHash ? (
                    <a
                      key={item.to}
                      href={item.to}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-2 rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
                    >
                      {item.icon && <item.icon className="h-4 w-4" />}
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
                      activeProps={{ className: "rounded-md px-3 py-3 text-base font-semibold text-primary bg-secondary" }}
                      activeOptions={{ exact: item.to === "/" }}
                    >
                      {item.label}
                    </Link>
                  )
                )}
                {!user && (
                  <Link
                    to="/auth"
                    onClick={() => setOpen(false)}
                    className="mt-2 rounded-md bg-primary px-3 py-3 text-center text-base font-semibold text-primary-foreground"
                  >
                    Entrar com Google
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
