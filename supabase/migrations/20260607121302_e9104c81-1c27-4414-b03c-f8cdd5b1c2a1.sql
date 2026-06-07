-- Restrict GPX bucket reads to authenticated users (signed URLs still work via storage API)
DROP POLICY IF EXISTS "Anyone can view gpx files" ON storage.objects;
CREATE POLICY "Authenticated can view gpx files"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'gpx-files');

-- Restrict profile reads to authenticated users
DROP POLICY IF EXISTS profiles_select_all ON public.profiles;
CREATE POLICY profiles_select_authenticated
ON public.profiles FOR SELECT
TO authenticated
USING (true);