-- ============================================================================
-- 8-SINF INFORMATIKA (II-CHORAK, II BOB: 1–21-MAVZULAR)
-- SUPABASE POSTGRESQL MIGRATION + RLS + REALTIME
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. CLASSES TABLE (8-A, 8-B va boshqa sinflar)
CREATE TABLE IF NOT EXISTS public.classes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text DEFAULT '',
  unlocked_until_lesson int NOT NULL DEFAULT 21,
  announcement text DEFAULT '',
  paste_restricted boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. USERS TABLE (Admin va O'quvchilar)
CREATE TABLE IF NOT EXISTS public.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  class_id uuid REFERENCES public.classes(id) ON DELETE SET NULL,
  username text UNIQUE NOT NULL,
  password text NOT NULL,
  role text NOT NULL CHECK (role IN ('admin', 'student')),
  bsb_retake_lessons int[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. LESSONS TABLE (1..21 mavzular)
CREATE TABLE IF NOT EXISTS public.lessons (
  id int PRIMARY KEY CHECK (id >= 1 AND id <= 21),
  module_index int NOT NULL,
  module_title text NOT NULL,
  title text NOT NULL,
  content_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 4. SUBMISSIONS TABLE (O'quvchi javoblari, test ballari, baholar)
CREATE TABLE IF NOT EXISTS public.submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  class_id uuid REFERENCES public.classes(id) ON DELETE SET NULL,
  lesson_id int NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  answers_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  test_score int NOT NULL DEFAULT 0,
  teacher_score int NULL,
  max_score int NOT NULL DEFAULT 100,
  teacher_feedback text DEFAULT '',
  graded_by text NULL CHECK (graded_by IN ('teacher', 'antigravity_import')),
  status text NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'graded')),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  graded_at timestamptz NULL,
  UNIQUE (student_id, lesson_id)
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_users_class_id ON public.users(class_id);
CREATE INDEX IF NOT EXISTS idx_submissions_class_id ON public.submissions(class_id);
CREATE INDEX IF NOT EXISTS idx_submissions_lesson_id ON public.submissions(lesson_id);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON public.submissions(status);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;

-- Policies for classes
DROP POLICY IF EXISTS "classes_select_all" ON public.classes;
CREATE POLICY "classes_select_all" ON public.classes FOR SELECT USING (true);
DROP POLICY IF EXISTS "classes_insert_all" ON public.classes;
CREATE POLICY "classes_insert_all" ON public.classes FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "classes_update_all" ON public.classes;
CREATE POLICY "classes_update_all" ON public.classes FOR UPDATE USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "classes_delete_all" ON public.classes;
CREATE POLICY "classes_delete_all" ON public.classes FOR DELETE USING (true);

-- Policies for users
DROP POLICY IF EXISTS "users_select_all" ON public.users;
CREATE POLICY "users_select_all" ON public.users FOR SELECT USING (true);
DROP POLICY IF EXISTS "users_insert_all" ON public.users;
CREATE POLICY "users_insert_all" ON public.users FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "users_update_all" ON public.users;
CREATE POLICY "users_update_all" ON public.users FOR UPDATE USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "users_delete_all" ON public.users;
CREATE POLICY "users_delete_all" ON public.users FOR DELETE USING (true);

-- Policies for lessons
DROP POLICY IF EXISTS "lessons_select_all" ON public.lessons;
CREATE POLICY "lessons_select_all" ON public.lessons FOR SELECT USING (true);
DROP POLICY IF EXISTS "lessons_insert_all" ON public.lessons;
CREATE POLICY "lessons_insert_all" ON public.lessons FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "lessons_update_all" ON public.lessons;
CREATE POLICY "lessons_update_all" ON public.lessons FOR UPDATE USING (true) WITH CHECK (true);

-- Policies for submissions
DROP POLICY IF EXISTS "submissions_select_all" ON public.submissions;
CREATE POLICY "submissions_select_all" ON public.submissions FOR SELECT USING (true);
DROP POLICY IF EXISTS "submissions_insert_all" ON public.submissions;
CREATE POLICY "submissions_insert_all" ON public.submissions FOR INSERT WITH CHECK (true);
DROP POLICY IF EXISTS "submissions_update_all" ON public.submissions;
CREATE POLICY "submissions_update_all" ON public.submissions FOR UPDATE USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "submissions_delete_all" ON public.submissions;
CREATE POLICY "submissions_delete_all" ON public.submissions FOR DELETE USING (true);

-- REALTIME ENABLE FOR SUBMISSIONS
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'submissions'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.submissions;
  END IF;
END $$;

-- ============================================================================
-- SEED DATA (Boshlang'ich sinflar, Admin, Demo o'quvchilar va 21 ta dars)
-- ============================================================================
INSERT INTO public.classes (name, description, unlocked_until_lesson, announcement)
VALUES
  ('8-A', '8-A sinf — Informatika II-chorak guruhi', 21, 'Assalomu alaykum, 8-A! Har bir mavzuni ketma-ket o‘qib, 5 ta amaliy masalani Java kompilyatorida sinab ko‘ring.'),
  ('8-B', '8-B sinf — Informatika II-chorak guruhi', 21, 'Assalomu alaykum, 8-B! BSB-3 (9-mavzu) va BSB-4 (20-mavzu) nazorat ishlariga puxta tayyorlaning.')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.users (full_name, class_id, username, password, role)
VALUES
  ('Bosh Administrator (O‘qituvchi)', NULL, 'admin', 'admin123', 'admin')
ON CONFLICT (username) DO NOTHING;

INSERT INTO public.users (full_name, class_id, username, password, role)
SELECT 'Aliyev Azizbek', id, 'aziz_8a', '12345', 'student' FROM public.classes WHERE name = '8-A'
ON CONFLICT (username) DO NOTHING;

INSERT INTO public.users (full_name, class_id, username, password, role)
SELECT 'Karimova Madina', id, 'madina_8a', '12345', 'student' FROM public.classes WHERE name = '8-A'
ON CONFLICT (username) DO NOTHING;

INSERT INTO public.users (full_name, class_id, username, password, role)
SELECT 'Toshmatov Sardor', id, 'sardor_8b', '12345', 'student' FROM public.classes WHERE name = '8-B'
ON CONFLICT (username) DO NOTHING;

INSERT INTO public.users (full_name, class_id, username, password, role)
SELECT 'Xolmatova Nilufar', id, 'nilufar_8b', '12345', 'student' FROM public.classes WHERE name = '8-B'
ON CONFLICT (username) DO NOTHING;

INSERT INTO public.lessons (id, module_index, module_title, title) VALUES
  (1, 1, '1-modul: Belgilar va Satrlar', 'Belgili o‘zgaruvchilar. Belgili massivlar'),
  (2, 1, '1-modul: Belgilar va Satrlar', 'Amaliy mashg‘ulot: char, char[]'),
  (3, 1, '1-modul: Belgilar va Satrlar', 'Satrlar bilan ishlash (String, length, charAt, toCharArray)'),
  (4, 1, '1-modul: Belgilar va Satrlar', 'Amaliy mashg‘ulot: satrlar bilan ishlash'),
  (5, 2, '2-modul: Funksiyalar va Rekursiya', 'Funksiyalar. Bir nechta funksiyalardan foydalanish'),
  (6, 2, '2-modul: Funksiyalar va Rekursiya', 'Amaliy mashg‘ulot: funksiyalar'),
  (7, 2, '2-modul: Funksiyalar va Rekursiya', 'Rekursiya'),
  (8, 2, '2-modul: Funksiyalar va Rekursiya', 'Amaliy mashg‘ulot: rekursiya'),
  (9, 3, '3-modul: BSB-3 va Xatolar Tahlili', 'BSB-3 — II-chorak birinchi summativ baholash'),
  (10, 3, '3-modul: BSB-3 va Xatolar Tahlili', 'Xatolar ustida ishlash'),
  (11, 4, '4-modul: Ma’lumotlar Tuzilmalari', 'Ma’lumotlar tuzilmasi tushunchasi. Stack, Queue'),
  (12, 4, '4-modul: Ma’lumotlar Tuzilmalari', 'Amaliy mashg‘ulot: Stack, Queue tuzilmalari'),
  (13, 4, '4-modul: Ma’lumotlar Tuzilmalari', 'Bog‘langan ro‘yxat (LinkedList) metodlari'),
  (14, 4, '4-modul: Ma’lumotlar Tuzilmalari', 'Amaliy mashg‘ulot: LinkedList'),
  (15, 5, '5-modul: Qidirish, Saralash va Big O', 'Qidirish algoritmlari (chiziqli, ikkilik)'),
  (16, 5, '5-modul: Qidirish, Saralash va Big O', 'Saralash algoritmlari (Insertion Sort)'),
  (17, 5, '5-modul: Qidirish, Saralash va Big O', 'Amaliy mashg‘ulot: qidirish va saralash algoritmlari'),
  (18, 5, '5-modul: Qidirish, Saralash va Big O', 'Aralash ma’lumotlar tuzilmasi. Algoritm samaradorligi (Big O)'),
  (19, 5, '5-modul: Qidirish, Saralash va Big O', 'Amaliy mashg‘ulot: aralash tuzilma va algoritm samaradorligini tahlil qilish'),
  (20, 6, '6-modul: BSB-4 va Yakuniy Tahlil', 'BSB-4 — II-chorak yakuniy summativ baholash'),
  (21, 6, '6-modul: BSB-4 va Yakuniy Tahlil', 'Xatolar ustida ishlash (II bob yakuni)')
ON CONFLICT (id) DO NOTHING;
