DROP POLICY IF EXISTS "Anyone can view companions" ON public.route_companions;
CREATE POLICY companions_select_route_owner ON public.route_companions FOR SELECT TO authenticated
USING (EXISTS (SELECT 1 FROM public.routes r WHERE r.id = route_companions.route_id AND r.user_id = auth.uid()));

CREATE OR REPLACE FUNCTION public.get_route_companion_names(_route_id uuid)
RETURNS TABLE(id uuid, name text) LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT c.id, c.name FROM public.route_companions c WHERE c.route_id = _route_id ORDER BY c.created_at $$;
GRANT EXECUTE ON FUNCTION public.get_route_companion_names(uuid) TO anon, authenticated;

DROP POLICY IF EXISTS profiles_select_authenticated ON public.profiles;
CREATE POLICY profiles_select_visible ON public.profiles FOR SELECT TO authenticated
USING (
  auth.uid() = id OR public_listing = true
  OR EXISTS (SELECT 1 FROM public.routes r WHERE r.user_id = profiles.id)
  OR EXISTS (SELECT 1 FROM public.trips t WHERE t.organizer_id = profiles.id)
);

CREATE OR REPLACE FUNCTION public.is_trip_member(_trip_id uuid, _user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT EXISTS (SELECT 1 FROM public.trip_participants WHERE trip_id = _trip_id AND user_id = _user_id) $$;
REVOKE EXECUTE ON FUNCTION public.is_trip_member(uuid, uuid) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.is_trip_member(uuid, uuid) TO authenticated;

DROP POLICY IF EXISTS participants_select_all ON public.trip_participants;
CREATE POLICY participants_select_involved ON public.trip_participants FOR SELECT TO authenticated
USING (
  auth.uid() = user_id
  OR EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_participants.trip_id AND t.organizer_id = auth.uid())
  OR public.is_trip_member(trip_id, auth.uid())
);

CREATE OR REPLACE FUNCTION public.get_trip_participant_counts()
RETURNS TABLE(trip_id uuid, total bigint) LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT trip_id, count(*) FROM public.trip_participants GROUP BY trip_id $$;
GRANT EXECUTE ON FUNCTION public.get_trip_participant_counts() TO anon, authenticated;

DROP POLICY IF EXISTS "Authenticated can read gpx files" ON storage.objects;
CREATE POLICY "Owners can read own gpx files" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'gpx-files' AND owner = auth.uid());

DROP POLICY IF EXISTS "Public can view route photos" ON storage.objects;
CREATE POLICY "Public can view route photos" ON storage.objects FOR SELECT TO anon, authenticated
USING (
  bucket_id = 'gpx-files'
  AND ((storage.foldername(name))[1] = 'photos' OR (storage.foldername(name))[2] = 'photos')
  AND EXISTS (SELECT 1 FROM public.routes r WHERE r.image_path = storage.objects.name)
);