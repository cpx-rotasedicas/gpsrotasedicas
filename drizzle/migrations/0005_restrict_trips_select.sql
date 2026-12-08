DROP POLICY IF EXISTS trips_select_all ON public.trips;
CREATE POLICY trips_select_public_listed ON public.trips FOR SELECT TO anon, authenticated
  USING (status IN ('open','closed'));
CREATE POLICY trips_select_involved ON public.trips FOR SELECT TO authenticated
  USING (auth.uid() = organizer_id OR public.is_trip_member(id, auth.uid()));