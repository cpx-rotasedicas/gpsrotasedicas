import { Link } from "@tanstack/react-router";
import {
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Home,
  Map,
  BookOpen,
  HelpCircle,
  MessageSquare,
  Route,
  Users,
  Lightbulb,
  Compass,
} from "lucide-react";
import logo from "@/assets/gpsrotas_dicas_logo_v3.png.asset.json";

const navGroup1 = [
  { to: "/", label: "Home", icon: Home },
  { to: "/mapas", label: "Mapas", icon: Map },
  { to: "/rotas", label: "Rotas GPX", icon: Route },
  { to: "/guia", label: "Guia do Viajante", icon: Compass },
];

const navGroup2 = [
  { to: "/comunidade", label: "Comunidade", icon: Users },
  { to: "/dicas", label: "Dicas & Tutoriais", icon: BookOpen },
  { to: "/faq", label: "FAQ", icon: HelpCircle },
  { to: "/suporte", label: "Suporte", icon: Lightbulb },
  { to: "/contato", label: "Contato", icon: MessageSquare },
];

function NavLink({ to, label, icon: Icon }: { to: string; label: string; icon: typeof Home }) {
  return (
    <li>
      <Link
        to={to}
        className="group inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
      >
        <Icon className="h-4 w-4 transition-colors group-hover:text-white" />
        {label}
      </Link>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 bg-[#013F94]">
      <div className="container mx-auto px-4 py-14">
        {/* Main grid */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
            <div className="flex items-center justify-center rounded-2xl bg-white p-4 shadow-lg shadow-black/10">
              <img
                src={logo.url}
                alt="GPS Rotas"
                className="h-36 w-36 object-contain sm:h-44 sm:w-44"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              Plataforma dedicada a entusiastas de navegação. Mapas atualizados, tutoriais práticos e
              suporte para os principais modelos de GPS Garmin.
            </p>
          </div>

          {/* Navegação — Mapas & Dispositivos */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Mapas & Dispositivos
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navGroup1.map((item) => (
                <NavLink key={item.to} {...item} />
              ))}
            </ul>
          </div>

          {/* Navegação — Comunidade & Suporte */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Comunidade & Suporte
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navGroup2.map((item) => (
                <NavLink key={item.to} {...item} />
              ))}
            </ul>
          </div>

          {/* Redes & Suporte Garmin */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
              Redes Sociais
            </h4>
            <div className="flex gap-2">
              <a
                href="mailto:contato@gpsrotas.com"
                aria-label="E-mail"
                className="rounded-lg border border-white/30 bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="rounded-lg border border-white/30 bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="rounded-lg border border-white/30 bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="rounded-lg border border-white/30 bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
            <a
              href="https://support.garmin.com/en-US/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-white/80 transition-colors hover:text-white"
            >
              Suporte oficial Garmin <span className="text-base leading-none">→</span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} GPS Rotas Dicas Atualizações. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-white">
              Privacidade
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
