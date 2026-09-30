CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;
REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;
CREATE POLICY user_roles_read_own ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE TABLE public.course_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(name) BETWEEN 2 AND 100),
  phone text NOT NULL UNIQUE CHECK (phone ~ '^55[0-9]{10,11}$'),
  email text NOT NULL CHECK (length(email) <= 255),
  campaign text NOT NULL DEFAULT 'curso-off-road' CHECK (length(campaign) <= 80),
  consent_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.course_interests TO authenticated;
GRANT ALL ON public.course_interests TO service_role;
ALTER TABLE public.course_interests ENABLE ROW LEVEL SECURITY;
CREATE POLICY course_interests_admin_read ON public.course_interests FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE OR REPLACE FUNCTION public.register_course_interest(_name text, _phone text, _email text, _campaign text, _consent boolean)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF _consent IS DISTINCT FROM true OR length(trim(_name)) NOT BETWEEN 2 AND 100
    OR _phone !~ '^55[0-9]{10,11}$' OR length(trim(_email)) > 255
    OR trim(_email) !~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    OR length(_campaign) > 80 OR _campaign !~ '^[a-zA-Z0-9_-]+$' THEN
    RAISE EXCEPTION 'Invalid interest submission';
  END IF;
  INSERT INTO public.course_interests (name, phone, email, campaign)
  VALUES (trim(_name), _phone, lower(trim(_email)), _campaign)
  ON CONFLICT (phone) DO NOTHING;
END;
$$;
REVOKE ALL ON FUNCTION public.register_course_interest(text, text, text, text, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.register_course_interest(text, text, text, text, boolean) TO anon, authenticated;