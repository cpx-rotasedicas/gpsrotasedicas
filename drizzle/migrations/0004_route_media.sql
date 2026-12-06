ALTER TABLE public.routes ADD COLUMN IF NOT EXISTS image2_path text, ADD COLUMN IF NOT EXISTS video_path text, ADD COLUMN IF NOT EXISTS youtube_url text;
ALTER TABLE public.route_companions ADD COLUMN IF NOT EXISTS avatar_path text;

DROP FUNCTION IF EXISTS public.get_route_companion_names(uuid);
CREATE FUNCTION public.get_route_companion_names(_route_id uuid)
RETURNS TABLE(id uuid, name text, avatar_path text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT c.id, c.name, c.avatar_path FROM public.route_companions c WHERE c.route_id = _route_id ORDER BY c.created_at $$;
GRANT EXECUTE ON FUNCTION public.get_route_companion_names(uuid) TO anon, authenticated;

DROP FUNCTION IF EXISTS public.get_route_companions_private(uuid);
CREATE FUNCTION public.get_route_companions_private(_route_id uuid)
RETURNS TABLE(id uuid, name text, phone text, avatar_path text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT c.id, c.name, c.phone, c.avatar_path FROM public.route_companions c JOIN public.routes r ON r.id = c.route_id
  WHERE c.route_id = _route_id AND r.user_id = auth.uid() ORDER BY c.created_at $$;
REVOKE EXECUTE ON FUNCTION public.get_route_companions_private(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_route_companions_private(uuid) TO authenticated;