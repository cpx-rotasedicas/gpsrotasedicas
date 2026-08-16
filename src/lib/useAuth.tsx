import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";

type Profile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
};

type AuthCtx = {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  signInGoogle: (redirectTo?: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const Ctx = createContext<AuthCtx | null>(null);

export const REDIRECT_KEY = "gpsrotas:auth:redirect";
const RETURNING_KEY = "gpsrotas:auth:returning";
const SILENT_TRIED_KEY = "gpsrotas:auth:silent-tried";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(uid: string) {
    const { data } = await supabase.from("profiles").select("*").eq("id", uid).maybeSingle();
    setProfile((data as Profile) ?? null);
  }

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) {
        try {
          localStorage.setItem(RETURNING_KEY, "1");
        } catch {
          /* storage indisponível */
        }
        setTimeout(() => void loadProfile(s.user.id), 0);
      } else {
        setProfile(null);
      }
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        void loadProfile(data.session.user.id);
      } else {
        void trySilentSignIn();
      }
      setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function trySilentSignIn() {
    try {
      if (localStorage.getItem(RETURNING_KEY) !== "1") return;
      if (sessionStorage.getItem(SILENT_TRIED_KEY) === "1") return;
      sessionStorage.setItem(SILENT_TRIED_KEY, "1");
      await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
        extraParams: { prompt: "none" },
      });
    } catch {
      /* login silencioso falhou: segue com o botão manual */
    }
  }

  async function signInGoogle(redirectTo?: string) {
    try {
      const target = redirectTo ?? window.location.pathname + window.location.search;
      if (target.startsWith("/") && !target.startsWith("//") && !target.startsWith("/auth")) {
        sessionStorage.setItem(REDIRECT_KEY, target);
      }
    } catch {
      /* storage indisponível */
    }
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) throw result.error;
  }

  async function signOut() {
    try {
      localStorage.removeItem(RETURNING_KEY);
      sessionStorage.setItem(SILENT_TRIED_KEY, "1");
    } catch {
      /* storage indisponível */
    }
    await supabase.auth.signOut();
  }

  async function refreshProfile() {
    if (user) await loadProfile(user.id);
  }

  return (
    <Ctx.Provider value={{ user, session, profile, loading, signInGoogle, signOut, refreshProfile }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}
