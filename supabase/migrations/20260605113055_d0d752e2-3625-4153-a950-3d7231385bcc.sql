
-- Profiles
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  bio text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.profiles TO anon, authenticated;
GRANT UPDATE, INSERT ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "profiles_select_all" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Add user_id to routes and route_comments
ALTER TABLE public.routes ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.route_comments ADD COLUMN user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;

-- Replace routes policies: read public, write only authenticated owners
DROP POLICY IF EXISTS "Anyone can insert routes" ON public.routes;
CREATE POLICY "routes_insert_authenticated" ON public.routes
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "routes_update_own" ON public.routes
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "routes_delete_own" ON public.routes
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Replace comments policies
DROP POLICY IF EXISTS "Anyone can insert comments" ON public.route_comments;
CREATE POLICY "comments_insert_authenticated" ON public.route_comments
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "comments_delete_own" ON public.route_comments
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

GRANT UPDATE, DELETE ON public.routes TO authenticated;
GRANT DELETE ON public.route_comments TO authenticated;

-- Storage policies: signed downloads work, but uploads now require auth
CREATE POLICY "gpx_authenticated_upload" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'gpx-files');
CREATE POLICY "gpx_owner_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'gpx-files' AND owner = auth.uid());
