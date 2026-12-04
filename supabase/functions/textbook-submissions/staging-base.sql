BEGIN;

CREATE TABLE public.classes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE
);

CREATE TABLE public.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE RESTRICT,
  class_id uuid REFERENCES public.classes(id) ON DELETE SET NULL,
  username text NOT NULL UNIQUE,
  full_name text NOT NULL,
  role text NOT NULL CHECK (role IN ('admin','student')),
  CHECK (role <> 'student' OR class_id IS NOT NULL)
);

CREATE SCHEMA textbook_private;
REVOKE ALL ON SCHEMA textbook_private FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA textbook_private TO authenticated;
CREATE FUNCTION textbook_private.is_teacher()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE auth_id = (SELECT auth.uid()) AND role = 'admin'
  );
$$;
REVOKE ALL ON FUNCTION textbook_private.is_teacher() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION textbook_private.is_teacher() TO authenticated;

ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.classes, public.users FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON public.classes, public.users TO authenticated;
CREATE POLICY own_profile_or_teacher ON public.users FOR SELECT TO authenticated
  USING (auth_id = (SELECT auth.uid()) OR (SELECT textbook_private.is_teacher()));
CREATE POLICY teacher_classes ON public.classes FOR SELECT TO authenticated
  USING ((SELECT textbook_private.is_teacher()));

COMMIT;
