import { Download, MapPin, Calendar, HardDrive } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { MapRegion } from "@/data/maps";

export function MapCard({ map }: { map: MapRegion }) {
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
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Compatibilidade</p>
        <p className="mt-1 text-xs text-foreground">{map.compatibility.join(" · ")}</p>
      </div>

      <Button
        className="mt-5 w-full"
        onClick={() =>
          toast.success("Download em breve", {
            description: `O download de ${map.name} estará disponível em breve.`,
          })
        }
      >
        <Download className="mr-2 h-4 w-4" /> Baixar Mapa
      </Button>
    </article>
  );
}
