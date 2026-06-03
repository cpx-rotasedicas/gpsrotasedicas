
CREATE TABLE public.routes (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text,
  region text,
  difficulty text,
  distance_km numeric,
  elevation_m numeric,
  gpx_path text NOT NULL,
  author_name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.routes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.routes TO authenticated;
GRANT ALL ON public.routes TO service_role;

ALTER TABLE public.routes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view routes" ON public.routes FOR SELECT USING (true);
CREATE POLICY "Anyone can insert routes" ON public.routes FOR INSERT WITH CHECK (true);

CREATE TABLE public.route_comments (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  route_id uuid NOT NULL REFERENCES public.routes(id) ON DELETE CASCADE,
  author_name text NOT NULL,
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_route_comments_route_id ON public.route_comments(route_id);

GRANT SELECT, INSERT ON public.route_comments TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.route_comments TO authenticated;
GRANT ALL ON public.route_comments TO service_role;

ALTER TABLE public.route_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view comments" ON public.route_comments FOR SELECT USING (true);
CREATE POLICY "Anyone can insert comments" ON public.route_comments FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can view gpx files"
ON storage.objects FOR SELECT
USING (bucket_id = 'gpx-files');

CREATE POLICY "Anyone can upload gpx files"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'gpx-files');
