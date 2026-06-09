DROP POLICY IF EXISTS "Authenticated can view gpx files" ON storage.objects;

CREATE POLICY "comments_update_own"
ON public.route_comments
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);