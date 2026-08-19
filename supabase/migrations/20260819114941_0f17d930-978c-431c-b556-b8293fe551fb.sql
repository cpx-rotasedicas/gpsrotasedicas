DROP POLICY IF EXISTS "participants_insert" ON public.trip_participants;
DROP POLICY IF EXISTS "participants_delete" ON public.trip_participants;
DROP POLICY IF EXISTS "requests_select_involved" ON public.trip_join_requests;
DROP POLICY IF EXISTS "requests_update_organizer" ON public.trip_join_requests;
DROP POLICY IF EXISTS "requests_delete_own" ON public.trip_join_requests;
DROP POLICY IF EXISTS "stops_insert_organizer" ON public.trip_stops;
DROP POLICY IF EXISTS "stops_update_organizer" ON public.trip_stops;
DROP POLICY IF EXISTS "stops_delete_organizer" ON public.trip_stops;

DROP FUNCTION IF EXISTS public.is_trip_organizer(uuid, uuid);

CREATE POLICY "participants_insert" ON public.trip_participants FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()));
CREATE POLICY "participants_delete" ON public.trip_participants FOR DELETE TO authenticated
  USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()));

CREATE POLICY "requests_select_involved" ON public.trip_join_requests FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()));
CREATE POLICY "requests_update_organizer" ON public.trip_join_requests FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()));
CREATE POLICY "requests_delete_own" ON public.trip_join_requests FOR DELETE TO authenticated
  USING (auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()));

CREATE POLICY "stops_insert_organizer" ON public.trip_stops FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()));
CREATE POLICY "stops_update_organizer" ON public.trip_stops FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()));
CREATE POLICY "stops_delete_organizer" ON public.trip_stops FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.trips t WHERE t.id = trip_id AND t.organizer_id = auth.uid()));