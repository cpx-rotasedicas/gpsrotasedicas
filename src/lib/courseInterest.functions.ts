import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";

const interestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().regex(/^55[0-9]{10,11}$/),
  email: z.string().trim().email().max(255),
  campaign: z.string().regex(/^[a-zA-Z0-9_-]{1,80}$/),
  consent: z.literal(true),
  website: z.string().max(200).default(""),
});

export const registerCourseInterest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => interestSchema.parse(input))
  .handler(async ({ data }) => {
    // A hidden field rejects simple automated submissions without revealing the contact list.
    if (data.website) return { ok: false };
    const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
    const publicClient = createClient<Database>(process.env['SUPABASE_URL']!, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      } },
    });
    const { error } = await publicClient.rpc("register_course_interest", {
      _name: data.name,
      _phone: data.phone,
      _email: data.email.toLowerCase(),
      _campaign: data.campaign,
      _consent: data.consent,
    });
    if (error) throw new Error("Não foi possível salvar seu interesse. Tente novamente.");
    return { ok: true };
  });

export const listCourseInterests = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: allowed, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError || !allowed) throw new Error("Acesso não autorizado.");
    const { data, error } = await context.supabase.from("course_interests")
      .select("id,name,phone,email,campaign,consent_at,created_at")
      .order("created_at", { ascending: false });
    if (error) throw new Error("Não foi possível carregar os interessados.");
    return data;
  });