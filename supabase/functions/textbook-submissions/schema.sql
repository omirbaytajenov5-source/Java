BEGIN;
CREATE TABLE public.textbook_submissions (
  student_id uuid NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  class_id uuid REFERENCES public.classes(id) ON DELETE SET NULL,
  lesson_id integer NOT NULL CHECK (lesson_id BETWEEN 1 AND 21 AND lesson_id NOT IN (9,20)),
  request_id uuid NOT NULL,
  quiz jsonb NOT NULL,
  tasks jsonb NOT NULL,
  test_score integer NOT NULL CHECK (test_score BETWEEN 0 AND 35),
  status text NOT NULL DEFAULT 'needs_review' CHECK (status = 'needs_review'),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (student_id,lesson_id)
);
CREATE INDEX textbook_submissions_class_idx ON public.textbook_submissions(class_id,student_id);
ALTER TABLE public.textbook_submissions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.textbook_submissions FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT ON public.textbook_submissions TO service_role;
COMMIT;
