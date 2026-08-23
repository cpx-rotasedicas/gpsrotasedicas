-- 1) Storage: remove anonymous read of the whole gpx-files bucket
DROP POLICY IF EXISTS "Anon can read gpx files" ON storage.objects;

-- 2) route_companions: hide phone numbers from public/authenticated readers
REVOKE SELECT ON public.route_companions FROM anon, authenticated;
GRANT SELECT (id, route_id, name, created_at) ON public.route_companions TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.route_companions TO authenticated;
GRANT ALL ON public.route_companions TO service_role;

-- Route owners can read companion phone numbers through this function only
CREATE OR REPLACE FUNCTION public.get_route_companions_private(_route_id uuid)
RETURNS TABLE (id uuid, name text, phone text)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT c.id, c.name, c.phone
  FROM public.route_companions c
  JOIN public.routes r ON r.id = c.route_id
  WHERE c.route_id = _route_id
    AND r.user_id = auth.uid()
  ORDER BY c.created_at
$$;

REVOKE ALL ON FUNCTION public.get_route_companions_private(uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_route_companions_private(uuid) TO authenticated;