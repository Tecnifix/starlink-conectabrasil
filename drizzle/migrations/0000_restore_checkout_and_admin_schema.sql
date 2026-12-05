CREATE TYPE public.app_role AS ENUM ('admin', 'moderator', 'user');

CREATE TABLE public.checkout_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  first_name text,
  last_name text,
  email text,
  phone text,
  zip text,
  address_line1 text,
  address_line2 text,
  city text,
  state text,
  country text,
  plan_id text NOT NULL,
  plan_name text NOT NULL,
  plan_speed text,
  plan_price numeric NOT NULL,
  plan_original_price numeric,
  status text NOT NULL DEFAULT 'novo',
  notes text,
  cpf text,
  activation_code text,
  payment_method text,
  card_name text
);
GRANT INSERT ON public.checkout_submissions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.checkout_submissions TO authenticated;
GRANT ALL ON public.checkout_submissions TO service_role;
ALTER TABLE public.checkout_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit checkout" ON public.checkout_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

CREATE POLICY "Admins can read submissions" ON public.checkout_submissions FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update submissions" ON public.checkout_submissions FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete submissions" ON public.checkout_submissions FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.claim_first_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RETURN false;
  END IF;
  LOCK TABLE public.user_roles IN EXCLUSIVE MODE;
  IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin') THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (auth.uid(), 'admin') ON CONFLICT DO NOTHING;
  END IF;
  RETURN public.has_role(auth.uid(), 'admin');
END;
$$;
GRANT EXECUTE ON FUNCTION public.claim_first_admin() TO authenticated;

CREATE OR REPLACE FUNCTION public.lookup_activation(p_code text, p_email text)
RETURNS TABLE (
  first_name text,
  last_name text,
  email text,
  cpf text,
  plan_name text,
  plan_price numeric
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT c.first_name, c.last_name, c.email, c.cpf, c.plan_name, c.plan_price
  FROM public.checkout_submissions c
  WHERE lower(c.email) = lower(trim(p_email))
    AND c.activation_code = trim(p_code)
  ORDER BY c.created_at DESC
  LIMIT 1;
$$;
GRANT EXECUTE ON FUNCTION public.lookup_activation(text, text) TO anon, authenticated;

CREATE INDEX checkout_submissions_created_at_idx ON public.checkout_submissions (created_at DESC);
CREATE INDEX checkout_submissions_activation_idx ON public.checkout_submissions (activation_code, lower(email));
CREATE INDEX user_roles_user_id_idx ON public.user_roles (user_id);
ALTER PUBLICATION supabase_realtime ADD TABLE public.checkout_submissions;