import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, LogOut } from "lucide-react";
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

const nav = [
  { to: "/", label: "Home" },
  { to: "/mapas", label: "Mapas" },
  { to: "/rotas", label: "Rotas GPX" },
  { to: "/guia", label: "Guia do Viajante" },

  { to: "/comunidade", label: "Comunidade" },
  { to: "/dicas", label: "Dicas & Tutoriais" },
  { to: "/faq", label: "FAQ" },
  { to: "/suporte", label: "Suporte" },
  { to: "/contato", label: "Contato" },
] as const;

const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/Hbm4QKKeHgtFbwAqKogvAs";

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
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap rounded-md px-3 py-2 text-base font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-primary"
              activeProps={{ className: "whitespace-nowrap rounded-md px-3 py-2 text-base font-semibold text-primary bg-secondary" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <Button
            asChild
            size="lg"
            className="hidden sm:inline-flex bg-[var(--logo-light-blue)] text-white hover:bg-[var(--logo-light-blue-hover)] shadow-md gap-2"
          >
            <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer" aria-label="Entrar no Grupo do WhatsApp">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M20.52 3.48A11.94 11.94 0 0 0 12.05 0C5.5 0 .2 5.3.2 11.85c0 2.09.55 4.13 1.6 5.93L0 24l6.38-1.67a11.86 11.86 0 0 0 5.67 1.44h.01c6.55 0 11.85-5.3 11.85-11.85 0-3.17-1.23-6.15-3.39-8.44ZM12.06 21.4h-.01a9.55 9.55 0 0 1-4.87-1.33l-.35-.21-3.79.99 1.01-3.7-.23-.38a9.53 9.53 0 0 1-1.46-5.07c0-5.27 4.29-9.55 9.56-9.55 2.55 0 4.95.99 6.76 2.8a9.5 9.5 0 0 1 2.79 6.76c0 5.27-4.29 9.55-9.56 9.55Zm5.24-7.15c-.29-.14-1.7-.84-1.96-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.9 1.12-.17.19-.33.21-.62.07-.29-.14-1.21-.45-2.31-1.42-.85-.76-1.42-1.7-1.59-1.98-.17-.29-.02-.44.13-.58.13-.13.29-.33.43-.5.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.49l-.55-.01c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.39s1.02 2.77 1.16 2.96c.14.19 2.01 3.07 4.87 4.31.68.29 1.21.47 1.63.6.68.22 1.31.19 1.8.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33Z"/>
              </svg>
              <span className="text-base">Grupo WhatsApp</span>
            </a>
          </Button>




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
                {nav.map((item) => (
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
                ))}
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-md bg-[var(--logo-light-blue)] px-3 py-3 text-center text-base font-semibold text-white hover:bg-[var(--logo-light-blue-hover)]"
                >
                  Grupo WhatsApp
                </a>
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
