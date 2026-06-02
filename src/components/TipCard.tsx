import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import type { Tip } from "@/data/tips";
import { Badge } from "@/components/ui/badge";

export function TipCard({ tip }: { tip: Tip }) {
  const Icon = tip.icon;
  return (
    <article
      onClick={() =>
        toast("Artigo em breve", {
          description: `O conteúdo completo de "${tip.title}" será publicado em breve.`,
        })
      }
      className="group cursor-pointer rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-elegant)]"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70 text-primary-foreground">
          <Icon className="h-5 w-5" />
        </div>
        <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
          {tip.category}
        </Badge>
      </div>
      <h3 className="mt-4 text-base font-bold text-foreground">{tip.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{tip.description}</p>
      <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
        Ler mais <ArrowRight className="h-4 w-4" />
      </div>
    </article>
  );
}
