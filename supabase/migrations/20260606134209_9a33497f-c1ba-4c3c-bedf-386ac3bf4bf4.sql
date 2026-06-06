CREATE POLICY "gpx_owner_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'gpx-files' AND owner = auth.uid());

ALTER TABLE public.route_comments
  DROP CONSTRAINT IF EXISTS route_comments_route_id_fkey;
ALTER TABLE public.route_comments
  ADD CONSTRAINT route_comments_route_id_fkey
  FOREIGN KEY (route_id) REFERENCES public.routes(id) ON DELETE CASCADE;