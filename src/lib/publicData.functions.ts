import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";

/**
 * Public, read-only data for SSR loaders.
 *
 * These run on the server during the initial render so the lists are
 * already present in the HTML (SEO + no "Carregando…" flash). They read
 * through the same public, RLS-protected access path as the browser
 * client — no service-role key and no session — so anything a visitor
 * cannot see in the browser is also absent here.
 *
 * IMPORTANT: return only plain, serializable data (strings, numbers,
 * booleans, null, arrays and plain objects). Returning a React
 * component or a function breaks SSR serialization — that was the root
 * cause of the article pages failing on direct access.
 */

export type PublicRoute = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  region: string | null;
  difficulty: string | null;
  distance_km: number | null;
  elevation_m: number | null;
  gpx_path: string;
  image_path: string | null;
  author_name: string;
  user_id: string | null;
  created_at: string;
  vehicle: "moto" | "bike" | "carro" | null;
  route_comments: { count: number }[];
  route_companions: { name: string }[];
  image_url: string | null;
  comment_count: number;
  avg_rating: number;
  rating_count: number;
};

/** Route list for /rotas, with comment counts and average ratings. */
export const getPublicRoutes = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicRoute[]> => {
    const [routesRes, ratingsRes] = await Promise.all([
      supabase
        .from("routes")
        .select(
          "id, slug, title, description, region, difficulty, distance_km, elevation_m, gpx_path, image_path, author_name, user_id, created_at, vehicle, route_comments(count), route_companions(name)",
        )
        .order("created_at", { ascending: false }),
      supabase.from("route_comments").select("route_id, rating").not("rating", "is", null),
    ]);

    if (routesRes.error || !routesRes.data) return [];

    const ratingsByRoute = new Map<string, number[]>();
    ((ratingsRes.data ?? []) as Array<{ route_id: string; rating: number | null }>).forEach(
      (c) => {
        if (c.rating == null) return;
        const arr = ratingsByRoute.get(c.route_id) ?? [];
        arr.push(c.rating);
        ratingsByRoute.set(c.route_id, arr);
      },
    );

    return (routesRes.data as unknown as Array<Omit<PublicRoute, "image_url" | "comment_count" | "avg_rating" | "rating_count">>).map(
      (r) => {
        const ratings = ratingsByRoute.get(r.id) ?? [];
        return {
          ...r,
          route_companions: r.route_companions ?? [],
          // Signed image URLs are short-lived and are filled in on the
          // client after mount; the text content is what SSR needs.
          image_url: null,
          comment_count: r.route_comments?.[0]?.count ?? 0,
          avg_rating: ratings.length > 0 ? ratings.reduce((s, n) => s + n, 0) / ratings.length : 0,
          rating_count: ratings.length,
        };
      },
    );
  },
);

export type PublicMember = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  routes_count: number;
  comments_count: number;
  last_route_title: string | null;
};

/**
 * Member list for /comunidade.
 *
 * NOTE: the current RLS policy on `profiles`
 * (migration 20260607121302, `profiles_select_authenticated`) only
 * allows SELECT for authenticated users, so for anonymous visitors —
 * including search-engine crawlers — this returns an empty list. That
 * is why the page showed "Nenhum membro encontrado" in the audit.
 * To make the community list public, add a SELECT policy for the
 * `anon` role (ideally exposing only id/display_name/avatar_url/bio,
 * e.g. via a public view) — a deliberate product/privacy decision,
 * not something to bypass with the service-role key.
 */
export const getPublicMembers = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicMember[]> => {
    const [{ data: profilesData }, { data: routesData }] = await Promise.all([
      supabase
        .from("profiles")
        .select("id, display_name, avatar_url, bio")
        .order("created_at", { ascending: false }),
      supabase
        .from("routes")
        .select("user_id, title, created_at")
        .order("created_at", { ascending: false }),
    ]);

    const profiles = (profilesData ?? []) as Array<{
      id: string;
      display_name: string | null;
      avatar_url: string | null;
      bio: string | null;
    }>;

    const latestRouteMap = new Map<string, string>();
    (routesData ?? []).forEach((r: { user_id: string | null; title: string }) => {
      if (r.user_id && !latestRouteMap.has(r.user_id)) {
        latestRouteMap.set(r.user_id, r.title);
      }
    });

    const enriched = await Promise.all(
      profiles.map(async (p) => {
        const [r, c] = await Promise.all([
          supabase.from("routes").select("id", { count: "exact", head: true }).eq("user_id", p.id),
          supabase
            .from("route_comments")
            .select("id", { count: "exact", head: true })
            .eq("user_id", p.id),
        ]);
        return {
          ...p,
          routes_count: r.count ?? 0,
          comments_count: c.count ?? 0,
          last_route_title: latestRouteMap.get(p.id) ?? null,
        };
      }),
    );
    enriched.sort((a, b) => b.routes_count + b.comments_count - (a.routes_count + a.comments_count));
    return enriched;
  },
);
