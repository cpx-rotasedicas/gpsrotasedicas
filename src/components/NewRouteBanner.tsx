import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type LatestRoute = { id: string; slug: string; title: string; author_name: string; vehicle: string; created_at: string };

const VEHICLE_EMOJI: Record<string, string> = { moto: "🏍️", carro: "🚗", bike: "🚴", bicicleta: "🚴", "4x4": "🚙", jipe: "🚙", ape: "🥾", a_pe: "🥾" };
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const DISMISS_KEY = "new-route-banner-dismissed";

export function NewRouteBanner() {
  const [route, setRoute] = useState<LatestRoute | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);

  useEffect(() => {
    setDismissed(window.localStorage.getItem(DISMISS_KEY));
    let active = true;
    void supabase
      .from("routes")
      .select("id, slug, title, author_name, vehicle, created_at")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => { if (active && data) setRoute(data as LatestRoute); });

    const channel = supabase
      .channel(`new-routes-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "routes" }, (payload) => {
        setRoute(payload.new as LatestRoute);
      })
      .subscribe();
    return () => { active = false; void supabase.removeChannel(channel); };
  }, []);

  if (!route || dismissed === route.id) return null;
  if (Date.now() - new Date(route.created_at).getTime() > MAX_AGE_MS) return null;

  return (
    <div role="status" className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-white/25 bg-white/15 px-4 py-3 text-white backdrop-blur-md sm:flex sm:max-w-2xl">
      <Link to="/rotas/$slug" params={{ slug: route.slug }} className="flex min-w-0 flex-1 items-center gap-3 hover:underline">
        <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-xs font-bold uppercase text-accent-foreground">Nova rota</span>
        <span className="min-w-0 truncate text-sm">
          {VEHICLE_EMOJI[route.vehicle] ?? "🏍️"} <strong>{route.title}</strong> — enviada por {route.author_name}
        </span>
        <span className="hidden shrink-0 items-center gap-1 text-sm font-semibold sm:inline-flex">Ver rota <ArrowRight className="h-4 w-4" /></span>
      </Link>
      <button type="button" aria-label="Fechar aviso" className="shrink-0 rounded p-1 hover:bg-white/20"
        onClick={() => { window.localStorage.setItem(DISMISS_KEY, route.id); setDismissed(route.id); }}>
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
