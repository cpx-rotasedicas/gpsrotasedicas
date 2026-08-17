CREATE TABLE public.route_companions (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  route_id uuid NOT NULL REFERENCES public.routes(id) ON DELETE CASCADE,
  name text NOT NULL,
  phone text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX route_companions_route_id_idx ON public.route_companions(route_id);

GRANT SELECT ON public.route_companions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.route_companions TO authenticated;
GRANT ALL ON public.route_companions TO service_role;

ALTER TABLE public.route_companions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view companions" ON public.route_companions FOR SELECT USING (true);

CREATE POLICY "companions_insert_route_owner" ON public.route_companions FOR INSERT TO authenticated
WITH CHECK (EXISTS (SELECT 1 FROM public.routes r WHERE r.id = route_id AND r.user_id = auth.uid()));

CREATE POLICY "companions_update_route_owner" ON public.route_companions FOR UPDATE TO authenticated
USING (EXISTS (SELECT 1 FROM public.routes r WHERE r.id = route_id AND r.user_id = auth.uid()))
WITH CHECK (EXISTS (SELECT 1 FROM public.routes r WHERE r.id = route_id AND r.user_id = auth.uid()));

CREATE POLICY "companions_delete_route_owner" ON public.route_companions FOR DELETE TO authenticated
USING (EXISTS (SELECT 1 FROM public.routes r WHERE r.id = route_id AND r.user_id = auth.uid()));