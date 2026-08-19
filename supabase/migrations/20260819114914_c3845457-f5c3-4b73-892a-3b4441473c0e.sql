-- Perfil de motociclista (colunas opcionais, aditivas)
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS city text,
  ADD COLUMN IF NOT EXISTS state text,
  ADD COLUMN IF NOT EXISTS bike_category text,
  ADD COLUMN IF NOT EXISTS bike_model text,
  ADD COLUMN IF NOT EXISTS riding_style text,
  ADD COLUMN IF NOT EXISTS experience_level text,
  ADD COLUMN IF NOT EXISTS interests text,
  ADD COLUMN IF NOT EXISTS availability text,
  ADD COLUMN IF NOT EXISTS pace text,
  ADD COLUMN IF NOT EXISTS public_listing boolean NOT NULL DEFAULT false;

-- Viagens em grupo
CREATE TABLE IF NOT EXISTS public.trips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE,
  organizer_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  organizer_name text,
  title text NOT NULL,
  destination text NOT NULL,
  region text,
  origin_city text,
  origin_state text,
  start_date date NOT NULL,
  end_date date,
  riding_style text NOT NULL DEFAULT 'On-road',
  terrain text,
  pace text,
  distance_km numeric,
  max_participants integer NOT NULL DEFAULT 10,
  bike_recommendation text,
  experience_level text,
  description text,
  rules text,
  regroup_points text,
  fuel_plan text,
  lodging text,
  notes text,
  status text NOT NULL DEFAULT 'open',
  is_demo boolean NOT NULL DEFAULT false,
  seed_participants integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.trips TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.trips TO authenticated;
GRANT ALL ON public.trips TO service_role;
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;

CREATE POLICY "trips_select_all" ON public.trips FOR SELECT USING (true);
CREATE POLICY "trips_insert_own" ON public.trips FOR INSERT TO authenticated WITH CHECK (auth.uid() = organizer_id);
CREATE POLICY "trips_update_own" ON public.trips FOR UPDATE TO authenticated USING (auth.uid() = organizer_id) WITH CHECK (auth.uid() = organizer_id);
CREATE POLICY "trips_delete_own" ON public.trips FOR DELETE TO authenticated USING (auth.uid() = organizer_id);

CREATE OR REPLACE FUNCTION public.is_trip_organizer(_trip_id uuid, _user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.trips t WHERE t.id = _trip_id AND t.organizer_id = _user_id)
$$;

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trips_set_updated_at ON public.trips;
CREATE TRIGGER trips_set_updated_at BEFORE UPDATE ON public.trips
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Participantes
CREATE TABLE IF NOT EXISTS public.trip_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES public.trips(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  role text NOT NULL DEFAULT 'member',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (trip_id, user_id)
);

GRANT SELECT ON public.trip_participants TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.trip_participants TO authenticated;
GRANT ALL ON public.trip_participants TO service_role;
ALTER TABLE public.trip_participants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "participants_select_all" ON public.trip_participants FOR SELECT USING (true);
CREATE POLICY "participants_insert" ON public.trip_participants FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id OR public.is_trip_organizer(trip_id, auth.uid()));
CREATE POLICY "participants_update_own" ON public.trip_participants FOR UPDATE TO authenticated
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "participants_delete" ON public.trip_participants FOR DELETE TO authenticated
  USING (auth.uid() = user_id OR public.is_trip_organizer(trip_id, auth.uid()));

-- Solicitações de participação
CREATE TABLE IF NOT EXISTS public.trip_join_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES public.trips(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (trip_id, user_id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.trip_join_requests TO authenticated;
GRANT ALL ON public.trip_join_requests TO service_role;
ALTER TABLE public.trip_join_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "requests_select_involved" ON public.trip_join_requests FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.is_trip_organizer(trip_id, auth.uid()));
CREATE POLICY "requests_insert_own" ON public.trip_join_requests FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);
CREATE POLICY "requests_update_organizer" ON public.trip_join_requests FOR UPDATE TO authenticated
  USING (public.is_trip_organizer(trip_id, auth.uid())) WITH CHECK (public.is_trip_organizer(trip_id, auth.uid()));
CREATE POLICY "requests_delete_own" ON public.trip_join_requests FOR DELETE TO authenticated
  USING (auth.uid() = user_id OR public.is_trip_organizer(trip_id, auth.uid()));

-- Paradas do roteiro
CREATE TABLE IF NOT EXISTS public.trip_stops (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES public.trips(id) ON DELETE CASCADE,
  kind text NOT NULL DEFAULT 'parada',
  name text NOT NULL,
  description text,
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.trip_stops TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.trip_stops TO authenticated;
GRANT ALL ON public.trip_stops TO service_role;
ALTER TABLE public.trip_stops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "stops_select_all" ON public.trip_stops FOR SELECT USING (true);
CREATE POLICY "stops_insert_organizer" ON public.trip_stops FOR INSERT TO authenticated
  WITH CHECK (public.is_trip_organizer(trip_id, auth.uid()));
CREATE POLICY "stops_update_organizer" ON public.trip_stops FOR UPDATE TO authenticated
  USING (public.is_trip_organizer(trip_id, auth.uid())) WITH CHECK (public.is_trip_organizer(trip_id, auth.uid()));
CREATE POLICY "stops_delete_organizer" ON public.trip_stops FOR DELETE TO authenticated
  USING (public.is_trip_organizer(trip_id, auth.uid()));

-- Progresso de checklist
CREATE TABLE IF NOT EXISTS public.trip_checklist_progress (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_id text NOT NULL,
  checked boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, item_id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.trip_checklist_progress TO authenticated;
GRANT ALL ON public.trip_checklist_progress TO service_role;
ALTER TABLE public.trip_checklist_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "checklist_own" ON public.trip_checklist_progress FOR ALL TO authenticated
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Viagens de demonstração
INSERT INTO public.trips (slug, organizer_name, title, destination, region, origin_city, origin_state, start_date, end_date, riding_style, terrain, pace, distance_km, max_participants, bike_recommendation, experience_level, description, rules, regroup_points, fuel_plan, lodging, is_demo, seed_participants)
VALUES
('estrada-real', 'Equipe GPS Rotas', 'Estrada Real — Caminho Velho', 'Ouro Preto e Tiradentes', 'MG', 'São Paulo', 'SP', '2026-09-12', '2026-09-16', 'Misto', 'Asfalto e trechos de pedra', 'Moderado', 1450, 12, 'Big Trail ou trail leve', 'Intermediário', 'Cinco dias entre cidades históricas mineiras pelo Caminho Velho da Estrada Real, com trechos de calçamento e estradas de terra bem conservadas.', 'Farol aceso, distância de segurança e nenhuma ultrapassagem dentro do grupo.', 'Posto na entrada de cada cidade histórica e mirante antes de Ouro Preto.', 'Abastecer sempre acima de meio tanque; trechos de até 120 km sem posto.', 'Pousadas em Tiradentes e Ouro Preto, reserva antecipada.', true, 7),
('serra-da-canastra', 'Equipe GPS Rotas', 'Serra da Canastra Off-road', 'Parque Nacional da Serra da Canastra', 'MG', 'Belo Horizonte', 'MG', '2026-10-03', '2026-10-06', 'Off-road', 'Terra, cascalho e travessias de água', 'Tranquilo', 780, 8, 'Trail / Big Trail com pneus mistos', 'Avançado', 'Quatro dias de estradas de terra pelo alto da Canastra, cachoeiras e o berço do São Francisco.', 'Grupo anda junto, ninguém fica para trás. Uso obrigatório de bota e protetor de coluna.', 'Portaria de São Roque de Minas e mirante da Casca d''Anta.', 'Último posto confiável em São Roque de Minas.', 'Pousadas simples em São Roque e Vargem Bonita.', true, 5),
('capitolio', 'Equipe GPS Rotas', 'Capitólio e os Canyons', 'Capitólio', 'MG', 'Campinas', 'SP', '2026-08-29', '2026-08-31', 'On-road', 'Asfalto', 'Moderado', 620, 15, 'Qualquer moto acima de 300cc', 'Iniciante', 'Fim de semana clássico: serras de asfalto, passeio de lancha nos canyons e cachoeiras da região.', 'Saída pontual, paradas a cada 150 km e ninguém pilota após o pôr do sol.', 'Praça central de Capitólio e trevo de Piumhi.', 'Postos frequentes; abastecer em Passos.', 'Pousada com estacionamento coberto em Capitólio.', true, 11),
('corumbau', 'Equipe GPS Rotas', 'Corumbau — praias do extremo sul da Bahia', 'Ponta do Corumbau', 'BA', 'Belo Horizonte', 'MG', '2026-11-07', '2026-11-15', 'Misto', 'Asfalto e areia compactada', 'Contemplativo', 2600, 10, 'Big Trail', 'Intermediário', 'Nove dias descendo o litoral do extremo sul baiano até a Ponta do Corumbau, com trechos de estrada de areia.', 'Respeito às comunidades locais e velocidade reduzida nas vilas.', 'Balsa de Caraíva e entrada de Cumuruxatiba.', 'Abastecer em Itamaraju antes do trecho final.', 'Pousadas pé na areia em Caraíva e Corumbau.', true, 4),
('serra-do-rio-do-rastro', 'Equipe GPS Rotas', 'Serra do Rio do Rastro e Cânions', 'Serra do Rio do Rastro', 'SC', 'Curitiba', 'PR', '2026-09-26', '2026-09-29', 'Touring', 'Asfalto de montanha', 'Moderado', 1180, 14, 'Touring ou Big Trail', 'Intermediário', 'A curva mais fotografada do Brasil, mais os cânions de Cambará do Sul e a Serra do Corvo Branco.', 'Sem disputa de velocidade na serra. Neblina: farol baixo e comboio fechado.', 'Mirante do alto da serra e trevo de Bom Jardim da Serra.', 'Abastecer em Lauro Müller antes de subir.', 'Hotéis em Bom Jardim da Serra e Cambará do Sul.', true, 9),
('chapada-diamantina', 'Equipe GPS Rotas', 'Chapada Diamantina em duas rodas', 'Lençóis e Vale do Capão', 'BA', 'Brasília', 'DF', '2026-07-18', '2026-07-26', 'Viagem contemplativa', 'Asfalto com trechos de terra', 'Tranquilo', 2300, 10, 'Big Trail', 'Intermediário', 'Nove dias entre serras, grutas e cachoeiras da Chapada, com dias de folga para trilhas a pé.', 'Dia de descanso obrigatório no meio da viagem; hidratação e protetor solar.', 'Posto de Seabra e praça de Lençóis.', 'Trechos de até 160 km sem posto entre Seabra e o Vale do Capão.', 'Pousadas em Lençóis e no Vale do Capão.', true, 6)
ON CONFLICT (slug) DO NOTHING;