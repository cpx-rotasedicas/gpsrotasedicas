ALTER TABLE public.routes
  ADD COLUMN IF NOT EXISTS vehicle text NOT NULL DEFAULT 'moto'
  CHECK (vehicle IN ('moto', 'bike', 'carro'));

UPDATE public.routes SET vehicle = 'moto' WHERE vehicle IS NULL OR vehicle NOT IN ('moto','bike','carro');