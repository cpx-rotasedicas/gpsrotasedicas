DROP POLICY IF EXISTS stops_select_all ON public.trip_stops;
CREATE POLICY stops_select_visible_trip ON public.trip_stops
FOR SELECT TO anon, authenticated
USING (EXISTS (
  SELECT 1 FROM public.trips t WHERE t.id = trip_stops.trip_id
));