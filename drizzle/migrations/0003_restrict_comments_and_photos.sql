DROP POLICY IF EXISTS "Anyone can view comments" ON public.route_comments;
CREATE POLICY comments_select_existing_routes ON public.route_comments FOR SELECT TO anon, authenticated
USING (EXISTS (SELECT 1 FROM public.routes r WHERE r.id = route_comments.route_id));

DROP POLICY IF EXISTS "Public can view route photos" ON storage.objects;