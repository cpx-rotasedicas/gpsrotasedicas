import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Info, MapPin, Calendar, HardDrive, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { MapRegion } from "@/data/maps";

export function MapCard({ map }: { map: MapRegion }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <MapPin className="h-6 w-6" />
        </div>
        <Badge variant="secondary" className="bg-accent/15 text-accent-foreground hover:bg-accent/20">
          {map.version}
        </Badge>
      </div>

      <h3 className="text-lg font-bold text-foreground">{map.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{map.countries}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>{map.updatedAt}</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <HardDrive className="h-3.5 w-3.5" />
          <span>{map.size}</span>
        </div>
      </div>

      <div className="mt-4 border-t border-border pt-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Compatibilidade
        </p>
        <p className="mt-1 text-xs text-foreground">{map.compatibility.join(" · ")}</p>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="mt-5 w-full">
            <Info className="mr-2 h-4 w-4" /> Saiba mais
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" /> {map.name}
            </DialogTitle>
            <DialogDescription>{map.version} · Atualizado em {map.updatedAt}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Países incluídos
              </p>
              <p className="mt-1 text-foreground">{map.countries}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tamanho
                </p>
                <p className="mt-1 text-foreground">{map.size}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Versão
                </p>
                <p className="mt-1 text-foreground">{map.version}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Compatibilidade
              </p>
              <p className="mt-1 text-foreground">{map.compatibility.join(" · ")}</p>
            </div>
            <div className="rounded-lg border border-accent/30 bg-accent/10 p-3 text-xs text-foreground">
              Este mapa é um <strong>produto pago</strong>. Entre em contato para consultar valores,
              formas de pagamento e instalação.
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Fechar
            </Button>
            <Button asChild className="bg-green-600 text-white hover:bg-green-700">
              <a
                href="https://wa.me/5531992636979?text=Ol%C3%A1%21%20Tenho%20interesse%20no%20mapa%20para%20GPS.%20Pode%20me%20passar%20mais%20informa%C3%A7%C3%B5es%3F"
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  );
}
