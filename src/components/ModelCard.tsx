import { Cpu, Check, Lightbulb } from "lucide-react";
import type { GpsModel } from "@/data/models";

export function ModelCard({ model }: { model: GpsModel }) {
  return (
    <article className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Cpu className="h-5 w-5" />
        </div>
        <h2 className="text-lg font-bold text-foreground">{model.name}</h2>
      </div>

      <ul className="space-y-2">
        {model.specs.map((s) => (
          <li key={s} className="flex items-start gap-2 text-sm text-foreground/80">
            <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
            <span>{s}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-lg bg-secondary/60 p-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Mapas compatíveis</p>
        <p className="mt-1 text-xs text-foreground">{model.compatibleMaps}</p>
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-accent/30 bg-accent/10 p-3">
        <Lightbulb className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" />
        <p className="text-xs text-foreground">{model.tip}</p>
      </div>
    </article>
  );
}
