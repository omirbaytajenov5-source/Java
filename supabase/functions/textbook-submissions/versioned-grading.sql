BEGIN;

ALTER TABLE public.textbook_submissions
  ADD COLUMN quiz_version text CHECK (quiz_version ~ '^[a-f0-9]{64}$'),
  ADD COLUMN question_snapshot jsonb CHECK (jsonb_typeof(question_snapshot) = 'array'),
  ADD COLUMN task_snapshot jsonb CHECK (jsonb_typeof(task_snapshot) = 'array'),
  ADD COLUMN teacher_score integer CHECK (teacher_score >= 0),
  ADD COLUMN teacher_feedback text CHECK (char_length(teacher_feedback) <= 4000),
  ADD COLUMN graded_by uuid,
  ADD COLUMN graded_at timestamptz,
  DROP CONSTRAINT textbook_submissions_status_check,
  ADD CONSTRAINT textbook_submission_snapshot_complete CHECK (
    (quiz_version IS NULL AND question_snapshot IS NULL AND task_snapshot IS NULL)
    OR (quiz_version IS NOT NULL AND question_snapshot IS NOT NULL AND task_snapshot IS NOT NULL)
  ),
  ADD CONSTRAINT textbook_submission_grade_complete CHECK (
    (status = 'needs_review' AND teacher_score IS NULL AND teacher_feedback IS NULL AND graded_by IS NULL AND graded_at IS NULL)
    OR (status = 'graded' AND teacher_score IS NOT NULL AND teacher_feedback IS NOT NULL AND graded_by IS NOT NULL AND graded_at IS NOT NULL)
  );
GRANT UPDATE (teacher_score, teacher_feedback, graded_at, graded_by, status)
  ON public.textbook_submissions TO service_role;

COMMIT;
