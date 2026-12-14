import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const PAGE_SIZE = 500;

export async function getPublicRoutePaths(maxPaths: number): Promise<string[]> {
  const url = import.meta.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Missing public Supabase configuration for sitemap");

  // Use the public key and no visitor session. Row-level policies determine visibility.
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const paths: string[] = [];
  const timeout = AbortSignal.timeout(8000);
  let cursor: string | undefined;

  while (true) {
    const query = client.from("routes").select("slug").order("slug").limit(PAGE_SIZE);
    const { data, error } = await (
      cursor === undefined ? query : query.gt("slug", cursor)
    ).abortSignal(timeout);
    if (error || !data) throw new Error("Could not read public routes for sitemap");
    if (!data.length) return paths;

    for (const { slug } of data) {
      // Match the public route metadata endpoint's accepted slugs.
      if (/^[A-Za-z0-9-]{1,200}$/.test(slug)) paths.push(`/rotas/${slug}`);
    }
    if (paths.length > maxPaths) throw new Error("Sitemap exceeds the URL limit");
    cursor = data[data.length - 1].slug;
  }
}
