
-- 1) Tighten storage INSERT policy: require path to start with auth.uid()
DROP POLICY IF EXISTS gpx_authenticated_upload ON storage.objects;
CREATE POLICY gpx_authenticated_upload
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'gpx-files'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- 2) Extend public photo SELECT to also cover new user-scoped photo paths
DROP POLICY IF EXISTS "Public can view route photos" ON storage.objects;
CREATE POLICY "Public can view route photos"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (
  bucket_id = 'gpx-files'
  AND (
    (storage.foldername(name))[1] = 'photos'
    OR (storage.foldername(name))[2] = 'photos'
  )
);

-- 3) Harden route_comments: enforce non-null user_id at column + policy level
ALTER TABLE public.route_comments ALTER COLUMN user_id SET NOT NULL;

DROP POLICY IF EXISTS comments_insert_authenticated ON public.route_comments;
CREATE POLICY comments_insert_authenticated
ON public.route_comments
FOR INSERT
TO authenticated
WITH CHECK (user_id IS NOT NULL AND auth.uid() = user_id);
