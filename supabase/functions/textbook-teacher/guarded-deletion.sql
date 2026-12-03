BEGIN;

ALTER TABLE public.submissions DROP CONSTRAINT submissions_student_id_fkey,
  ADD CONSTRAINT submissions_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.users(id) ON DELETE RESTRICT;
ALTER TABLE public.bsb_attempts DROP CONSTRAINT bsb_attempts_student_id_fkey,
  ADD CONSTRAINT bsb_attempts_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.users(id) ON DELETE RESTRICT;
ALTER TABLE public.submission_history DROP CONSTRAINT submission_history_student_id_fkey,
  ADD CONSTRAINT submission_history_student_id_fkey FOREIGN KEY (student_id) REFERENCES public.users(id) ON DELETE RESTRICT;

-- Only the server may register accounts it created after enabling this feature.
CREATE TABLE public.textbook_managed_students (
  profile_id uuid PRIMARY KEY,
  auth_id uuid NOT NULL UNIQUE,
  deletion_requested_at timestamptz,
  confirmation_login text
);
ALTER TABLE public.textbook_managed_students ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.textbook_managed_students FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.textbook_managed_students TO service_role;

-- The profile removal and durable Auth cleanup record commit together.
-- An existing child row, including a concurrent committed insertion, aborts both.
CREATE FUNCTION public.textbook_stage_student_deletion(profile uuid, expected_login text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  linked_auth uuid;
BEGIN
  DELETE FROM public.users AS u
    USING public.textbook_managed_students AS m
    WHERE u.id = profile AND u.role = 'student' AND u.username = expected_login
      AND m.profile_id = u.id AND m.auth_id = u.auth_id
      AND m.deletion_requested_at IS NULL
    RETURNING u.auth_id INTO linked_auth;
  IF linked_auth IS NULL THEN
    RAISE EXCEPTION 'Student is not eligible for deletion';
  END IF;
  UPDATE public.textbook_managed_students
    SET deletion_requested_at = clock_timestamp(), confirmation_login = expected_login
    WHERE profile_id = profile AND auth_id = linked_auth;
  RETURN linked_auth;
END;
$$;
REVOKE ALL ON FUNCTION public.textbook_stage_student_deletion(uuid,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.textbook_stage_student_deletion(uuid,text) TO service_role;

COMMIT;
