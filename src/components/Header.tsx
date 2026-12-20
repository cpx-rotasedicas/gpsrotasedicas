import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import logo from "@/assets/logo-gps-rotas-dicas.png";
import { useAuth } from "@/lib/useAuth";

type NavItem = {
  to: string;
  label: string;
  children?: NavItem[];
};

const nav: NavItem[] = [
  {
    to: "/rotas",
    label: "Rotas GPX",
    children: [
      { to: "/rotas", label: "Rotas GPX" },
      { to: "/mapas", label: "Mapas" },
    ],
  },
  { to: "/comunidade", label: "Comunidade" },
  { to: "/sos-motociclistas", label: "SOS Motociclistas" },
  {
    to: "/poi-radar",
    label: "Radares",
  },
  {
    to: "/dicas",
    label: "Dicas & Tutoriais",
    children: [
      { to: "/dicas", label: "Dicas & Tutoriais" },
      { to: "/faq", label: "FAQ" },
      { to: "/expedicao", label: "Expedição" },
    ],
  },
  {
    to: "/mototurismo",
    label: "Mototurismo",
    children: [
      { to: "/mototurismo", label: "Mototurismo" },
      { to: "/guia", label: "Guia do Viajante" },
      { to: "/guia/rota-em-grupo", label: "Rota em Grupo" },
    ],
  },
  {
    to: "/contato",
    label: "Contato",
    children: [
      { to: "/contato", label: "Contato" },
      { to: "/suporte", label: "Suporte" },
    ],
  },
];

function isActivePath(to: string, pathname: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y > 80 && y > lastY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeMobileMenu = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeMobileMenu);
    return () => desktop.removeEventListener("change", closeMobileMenu);
  }, []);

  const initials = (profile?.display_name || user?.email || "?")
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b border-border/50 transition-all duration-500 ease-out ${
          hidden ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        } ${scrolled ? "bg-background/60 backdrop-blur-md" : "bg-background/85 backdrop-blur-lg"}`}
      >
      <div className="mx-auto grid h-24 w-full max-w-screen-2xl grid-cols-[auto_1fr_auto] items-center gap-2 px-4 md:h-28 2xl:gap-4">
        <Link to="/" className="flex h-16 w-52 items-center lg:h-14 lg:w-40 xl:h-16 xl:w-52 2xl:h-20 2xl:w-[260px]" resetScroll={true} activeOptions={{ exact: true }}>
          <img
            src={logo}
            alt="GPS Rotas & Dicas"
            className="h-full w-full object-contain"
          />
        </Link>

        <nav className="hidden items-center justify-center gap-1 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <NavDropdown key={item.to} item={item} />
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className="whitespace-nowrap rounded-md px-1.5 py-2 text-[13px] xl:px-2 font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-primary 2xl:px-3 2xl:text-base"
                activeProps={{ className: "whitespace-nowrap rounded-md px-1.5 py-2 text-[13px] xl:px-2 font-semibold text-primary bg-secondary 2xl:px-3 2xl:text-base" }}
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
                  item.children ? (
                    <MobileNavGroup key={item.to} item={item} onNavigate={() => setOpen(false)} />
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
    <div className="h-24 md:h-28" aria-hidden="true" />
    </>
  );
}

function NavDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };
  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const handleEnter = () => {
    cancelClose();
    setOpen(true);
  };
  const handleLeave = () => {
    scheduleClose();
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-2 text-[13px] xl:px-2 font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-primary data-[state=open]:bg-secondary data-[state=open]:text-primary 2xl:px-3 2xl:text-base"
        >
          {item.label}{" "}
          <ChevronDown
            className={`h-4 w-4 text-[var(--logo-light-blue)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="min-w-[12rem]"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        {item.children!.map((child) => (
          <DropdownMenuItem key={child.to} asChild>
            <Link
              to={child.to}
              className="w-full cursor-pointer"
              activeProps={{ className: "font-semibold text-primary" }}
              activeOptions={{ exact: child.to === "/" }}
            >
              {child.label}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileNavGroup({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <button
          type="button"
          className="flex w-full items-center justify-between rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
        >
          {item.label}
          <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-1 border-l-2 border-border pl-4 ml-3">
          {item.children?.map((child) => (
            <Link
              key={child.to}
              to={child.to}
              onClick={onNavigate}
              className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
              activeProps={{ className: "rounded-md px-3 py-2.5 text-sm font-semibold text-primary bg-secondary" }}
              activeOptions={{ exact: child.to === "/" }}
            >
              {child.label}
            </Link>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
