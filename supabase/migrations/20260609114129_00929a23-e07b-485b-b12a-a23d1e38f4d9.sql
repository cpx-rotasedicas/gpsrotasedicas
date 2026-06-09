
CREATE POLICY "Public can view route photos"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (bucket_id = 'gpx-files' AND (storage.foldername(name))[1] = 'photos');

DELETE FROM public.route_comments WHERE route_id = '791bd4d5-7b36-4e10-a502-d6194bd5a151';
DELETE FROM public.routes WHERE id = '791bd4d5-7b36-4e10-a502-d6194bd5a151';
