import { Link } from "@tanstack/react-router";
import { Mail, Facebook, Instagram, Youtube, Home, Map, BookOpen, HelpCircle, MessageSquare, Route, Users, Cpu } from "lucide-react";
import logo from "@/assets/logo.png.asset.json";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={logo.url} alt="GPS Rotas" className="h-12 w-12 object-contain" />
              <div>
                <p className="text-base font-bold text-primary">GPS Rotas Dicas Atualizações</p>
                <p className="text-xs text-muted-foreground">Mapas, dicas e suporte para o seu GPS</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Plataforma dedicada a entusiastas de navegação. Mapas atualizados, tutoriais práticos e suporte para
              os principais modelos de GPS Garmin.
            </p>
          </div>

          <div className="text-center md:text-left">
            <h4 className="mb-3 text-sm font-semibold text-foreground">Navegação</h4>
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground md:flex-col md:gap-x-0">
              <li><Link to="/" className="inline-flex items-center gap-2 hover:text-primary"><Home className="h-4 w-4" /> Home</Link></li>
              <li><Link to="/mapas" className="inline-flex items-center gap-2 hover:text-primary"><Map className="h-4 w-4" /> Mapas</Link></li>
              <li><Link to="/rotas" className="inline-flex items-center gap-2 hover:text-primary"><Route className="h-4 w-4" /> Rotas GPX</Link></li>
              <li><Link to="/comunidade" className="inline-flex items-center gap-2 hover:text-primary"><Users className="h-4 w-4" /> Comunidade</Link></li>
              <li><Link to="/dicas" className="inline-flex items-center gap-2 hover:text-primary"><BookOpen className="h-4 w-4" /> Dicas & Tutoriais</Link></li>
              <li><Link to="/modelos" className="inline-flex items-center gap-2 hover:text-primary"><Cpu className="h-4 w-4" /> Modelos de GPS</Link></li>
              <li><Link to="/suporte" className="inline-flex items-center gap-2 hover:text-primary"><HelpCircle className="h-4 w-4" /> Suporte</Link></li>
              <li><Link to="/contato" className="inline-flex items-center gap-2 hover:text-primary"><MessageSquare className="h-4 w-4" /> Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Redes</h4>
            <div className="flex gap-3">
              <a href="mailto:contato@gpsrotas.com" aria-label="E-mail" className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Mail className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Facebook" className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Instagram" className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="YouTube" className="rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
            <a
              href="https://support.garmin.com/en-US/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-xs text-muted-foreground hover:text-primary"
            >
              Suporte oficial Garmin →
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} GPS Rotas Dicas Atualizações. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">Privacidade</a>
            <a href="#" className="hover:text-primary">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
