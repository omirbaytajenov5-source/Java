BEGIN;
GRANT INSERT (id,auth_id,full_name,username,role,class_id), UPDATE (username)
  ON public.users TO authenticated;
CREATE POLICY staging_teacher_insert_student ON public.users FOR INSERT TO authenticated
  WITH CHECK (role='student' AND (SELECT textbook_private.is_teacher()));
CREATE POLICY staging_teacher_rename_student ON public.users FOR UPDATE TO authenticated
  USING (role='student' AND (SELECT textbook_private.is_teacher()))
  WITH CHECK (role='student' AND (SELECT textbook_private.is_teacher()));
COMMIT;
