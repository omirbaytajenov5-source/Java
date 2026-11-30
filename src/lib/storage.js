import { supabase, isSupabaseConfigured } from './supabaseClient';
import { LESSONS_META } from '../data/lessonsMeta';

const LS_KEYS = {
  CLASSES: 'inf8_classes_v1',
  USERS: 'inf8_users_v1',
  SUBMISSIONS: 'inf8_submissions_v1',
  SESSION: 'inf8_session_v1',
  LAST_ACTIVE: 'inf8_last_active_v1',
};

const uuid = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
};

function seedDemoData() {
  if (!localStorage.getItem(LS_KEYS.CLASSES)) {
    const c8a = {
      id: '11111111-1111-4111-8111-111111111101',
      name: '8-A',
      description: '8-A sinf — Informatika II-chorak guruhi',
      unlocked_until_lesson: 21,
      announcement:
        "Assalomu alaykum, 8-A! Har bir mavzuni ketma-ket o‘qib, 5 ta amaliy masalani Java kompilyatorida sinab ko‘ring.",
      paste_restricted: false,
      created_at: new Date().toISOString(),
    };
    const c8b = {
      id: '11111111-1111-4111-8111-111111111102',
      name: '8-B',
      description: '8-B sinf — Informatika II-chorak guruhi',
      unlocked_until_lesson: 21,
      announcement:
        "Assalomu alaykum, 8-B! BSB-3 (9-mavzu) va BSB-4 (20-mavzu) nazorat ishlariga puxta tayyorlaning.",
      paste_restricted: false,
      created_at: new Date().toISOString(),
    };
    localStorage.setItem(LS_KEYS.CLASSES, JSON.stringify([c8a, c8b]));

    const users = [
      {
        id: '22222222-2222-4222-8222-222222222200',
        full_name: 'Bosh Administrator (O‘qituvchi)',
        class_id: null,
        username: 'admin',
        password: 'admin123',
        role: 'admin',
        bsb_retake_lessons: [],
        created_at: new Date().toISOString(),
      },
      {
        id: '22222222-2222-4222-8222-222222222201',
        full_name: 'Aliyev Azizbek',
        class_id: c8a.id,
        username: 'aziz_8a',
        password: '12345',
        role: 'student',
        bsb_retake_lessons: [],
        created_at: new Date().toISOString(),
      },
      {
        id: '22222222-2222-4222-8222-222222222202',
        full_name: 'Karimova Madina',
        class_id: c8a.id,
        username: 'madina_8a',
        password: '12345',
        role: 'student',
        bsb_retake_lessons: [],
        created_at: new Date().toISOString(),
      },
      {
        id: '22222222-2222-4222-8222-222222222203',
        full_name: 'Toshmatov Sardor',
        class_id: c8b.id,
        username: 'sardor_8b',
        password: '12345',
        role: 'student',
        bsb_retake_lessons: [],
        created_at: new Date().toISOString(),
      },
      {
        id: '22222222-2222-4222-8222-222222222204',
        full_name: 'Xolmatova Nilufar',
        class_id: c8b.id,
        username: 'nilufar_8b',
        password: '12345',
        role: 'student',
        bsb_retake_lessons: [],
        created_at: new Date().toISOString(),
      },
    ];
    localStorage.setItem(LS_KEYS.USERS, JSON.stringify(users));
  }
  if (!localStorage.getItem(LS_KEYS.SUBMISSIONS)) {
    localStorage.setItem(LS_KEYS.SUBMISSIONS, JSON.stringify([]));
  }
}

seedDemoData();

const readLS = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};
const writeLS = (key, val) => localStorage.setItem(key, JSON.stringify(val));

// ----------------------------------------------------------------------------
// SESSION MANAGEMENT
// ----------------------------------------------------------------------------
export function getSavedSession() {
  try {
    const raw = localStorage.getItem(LS_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(user) {
  if (user) {
    localStorage.setItem(LS_KEYS.SESSION, JSON.stringify(user));
    localStorage.setItem(LS_KEYS.LAST_ACTIVE, String(Date.now()));
  } else {
    localStorage.removeItem(LS_KEYS.SESSION);
    localStorage.removeItem(LS_KEYS.LAST_ACTIVE);
  }
}

export function updateLastActive() {
  localStorage.setItem(LS_KEYS.LAST_ACTIVE, String(Date.now()));
}

export function getLastActive() {
  return Number(localStorage.getItem(LS_KEYS.LAST_ACTIVE) || Date.now());
}

// ----------------------------------------------------------------------------
// AUTH
// ----------------------------------------------------------------------------
export async function loginUser(rawUsername, rawPassword) {
  const username = (rawUsername || '').trim();
  const password = (rawPassword || '').trim();
  if (!username || !password) {
    throw new Error('Login va parolni kiriting.');
  }

  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .eq('password', password)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) throw new Error('Login yoki parol noto‘g‘ri.');
    return data;
  }

  const users = readLS(LS_KEYS.USERS);
  const found = users.find((u) => u.username === username && u.password === password);
  if (!found) throw new Error('Login yoki parol noto‘g‘ri.');
  return found;
}

// ----------------------------------------------------------------------------
// CLASSES
// ----------------------------------------------------------------------------
export async function fetchClasses() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('classes').select('*').order('name');
    if (error) throw new Error(error.message);
    return data || [];
  }
  return readLS(LS_KEYS.CLASSES).sort((a, b) => a.name.localeCompare(b.name));
}

export async function createClass({ name, description = '', unlocked_until_lesson = 21, announcement = '' }) {
  const cleanName = name.trim();
  if (!cleanName) throw new Error('Sinf nomi bo‘sh bo‘lmasligi kerak.');
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('classes')
      .insert([{ name: cleanName, description, unlocked_until_lesson, announcement }])
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }
  const classes = readLS(LS_KEYS.CLASSES);
  if (classes.some((c) => c.name.toLowerCase() === cleanName.toLowerCase())) {
    throw new Error('Bunday nomli sinf allaqachon mavjud.');
  }
  const newClass = {
    id: uuid(),
    name: cleanName,
    description,
    unlocked_until_lesson,
    announcement,
    paste_restricted: false,
    created_at: new Date().toISOString(),
  };
  classes.push(newClass);
  writeLS(LS_KEYS.CLASSES, classes);
  return newClass;
}

export async function updateClass(classId, patch) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('classes').update(patch).eq('id', classId).select().single();
    if (error) throw new Error(error.message);
    return data;
  }
  const classes = readLS(LS_KEYS.CLASSES);
  const idx = classes.findIndex((c) => c.id === classId);
  if (idx === -1) throw new Error('Sinf topilmadi.');
  classes[idx] = { ...classes[idx], ...patch };
  writeLS(LS_KEYS.CLASSES, classes);
  return classes[idx];
}

// ----------------------------------------------------------------------------
// USERS
// ----------------------------------------------------------------------------
export async function fetchUsers() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('users').select('*').order('full_name');
    if (error) throw new Error(error.message);
    return data || [];
  }
  return readLS(LS_KEYS.USERS).sort((a, b) => a.full_name.localeCompare(b.full_name));
}

export async function createUser({ full_name, class_id, username, password, role = 'student' }) {
  const cleanUsername = username.trim();
  const cleanName = full_name.trim();
  if (!cleanName || !cleanUsername || !password.trim()) {
    throw new Error('Barcha maydonlarni to‘ldiring.');
  }
  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('users')
      .insert([{ full_name: cleanName, class_id: class_id || null, username: cleanUsername, password: password.trim(), role }])
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }
  const users = readLS(LS_KEYS.USERS);
  if (users.some((u) => u.username === cleanUsername)) {
    throw new Error('Bu login band.');
  }
  const newUser = {
    id: uuid(),
    full_name: cleanName,
    class_id: class_id || null,
    username: cleanUsername,
    password: password.trim(),
    role,
    bsb_retake_lessons: [],
    created_at: new Date().toISOString(),
  };
  users.push(newUser);
  writeLS(LS_KEYS.USERS, users);
  return newUser;
}

export async function updateUser(userId, patch) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('users').update(patch).eq('id', userId).select().single();
    if (error) throw new Error(error.message);
    return data;
  }
  const users = readLS(LS_KEYS.USERS);
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) throw new Error('Foydalanuvchi topilmadi.');
  users[idx] = { ...users[idx], ...patch };
  writeLS(LS_KEYS.USERS, users);
  return users[idx];
}

export async function deleteUser(userId) {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('users').delete().eq('id', userId);
    if (error) throw new Error(error.message);
    return;
  }
  const users = readLS(LS_KEYS.USERS).filter((u) => u.id !== userId);
  writeLS(LS_KEYS.USERS, users);
  const subs = readLS(LS_KEYS.SUBMISSIONS).filter((s) => s.student_id !== userId);
  writeLS(LS_KEYS.SUBMISSIONS, subs);
}

// ----------------------------------------------------------------------------
// SUBMISSIONS
// ----------------------------------------------------------------------------
export async function fetchSubmissions(filter = {}) {
  if (isSupabaseConfigured) {
    let query = supabase.from('submissions').select('*').order('submitted_at', { ascending: false });
    if (filter.student_id) query = query.eq('student_id', filter.student_id);
    if (filter.class_id && filter.class_id !== 'ALL') query = query.eq('class_id', filter.class_id);
    if (filter.lesson_id) query = query.eq('lesson_id', filter.lesson_id);
    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data || [];
  }
  let subs = readLS(LS_KEYS.SUBMISSIONS);
  if (filter.student_id) subs = subs.filter((s) => s.student_id === filter.student_id);
  if (filter.class_id && filter.class_id !== 'ALL') subs = subs.filter((s) => s.class_id === filter.class_id);
  if (filter.lesson_id) subs = subs.filter((s) => s.lesson_id === Number(filter.lesson_id));
  return subs.sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at));
}

export async function upsertSubmission(payload) {
  const record = {
    student_id: payload.student_id,
    class_id: payload.class_id || null,
    lesson_id: Number(payload.lesson_id),
    answers_json: payload.answers_json || {},
    test_score: Number(payload.test_score || 0),
    teacher_score: payload.teacher_score ?? null,
    max_score: Number(payload.max_score || 100),
    teacher_feedback: payload.teacher_feedback || '',
    graded_by: payload.graded_by || null,
    status: payload.status || 'submitted',
    submitted_at: new Date().toISOString(),
    graded_at: payload.graded_at || null,
  };

  if (isSupabaseConfigured) {
    // Ensure lesson exists in lessons table to satisfy FK
    const meta = LESSONS_META.find((m) => m.id === record.lesson_id);
    if (meta) {
      await supabase.from('lessons').upsert(
        {
          id: meta.id,
          module_index: meta.module_index,
          module_title: meta.module_title,
          title: meta.title,
        },
        { onConflict: 'id' }
      );
    }
    const { data, error } = await supabase
      .from('submissions')
      .upsert(record, { onConflict: 'student_id,lesson_id' })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  const subs = readLS(LS_KEYS.SUBMISSIONS);
  const idx = subs.findIndex(
    (s) => s.student_id === record.student_id && Number(s.lesson_id) === record.lesson_id
  );
  if (idx >= 0) {
    subs[idx] = { ...subs[idx], ...record };
    writeLS(LS_KEYS.SUBMISSIONS, subs);
    return subs[idx];
  }
  const created = { id: uuid(), ...record };
  subs.push(created);
  writeLS(LS_KEYS.SUBMISSIONS, subs);
  return created;
}

export async function gradeSubmission(submissionId, { teacher_score, teacher_feedback, graded_by = 'teacher' }) {
  const patch = {
    teacher_score: Number(teacher_score),
    teacher_feedback: teacher_feedback || '',
    graded_by,
    status: 'graded',
    graded_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured) {
    const { data, error } = await supabase
      .from('submissions')
      .update(patch)
      .eq('id', submissionId)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  const subs = readLS(LS_KEYS.SUBMISSIONS);
  const idx = subs.findIndex((s) => s.id === submissionId);
  if (idx === -1) throw new Error('Topshiriq topilmadi.');
  subs[idx] = { ...subs[idx], ...patch };
  writeLS(LS_KEYS.SUBMISSIONS, subs);
  return subs[idx];
}

export async function allowBsbRetake(studentId, lessonId) {
  if (isSupabaseConfigured) {
    const { data: user, error: uErr } = await supabase.from('users').select('*').eq('id', studentId).single();
    if (uErr) throw new Error(uErr.message);
    const list = Array.from(new Set([...(user.bsb_retake_lessons || []), Number(lessonId)]));
    await supabase.from('users').update({ bsb_retake_lessons: list }).eq('id', studentId);
    await supabase.from('submissions').delete().eq('student_id', studentId).eq('lesson_id', Number(lessonId));
    return;
  }
  const users = readLS(LS_KEYS.USERS);
  const uIdx = users.findIndex((u) => u.id === studentId);
  if (uIdx >= 0) {
    users[uIdx].bsb_retake_lessons = Array.from(
      new Set([...(users[uIdx].bsb_retake_lessons || []), Number(lessonId)])
    );
    writeLS(LS_KEYS.USERS, users);
  }
  const subs = readLS(LS_KEYS.SUBMISSIONS).filter(
    (s) => !(s.student_id === studentId && Number(s.lesson_id) === Number(lessonId))
  );
  writeLS(LS_KEYS.SUBMISSIONS, subs);
}

export function subscribeSubmissions(onChange) {
  if (!isSupabaseConfigured) return () => {};
  const channel = supabase
    .channel('submissions-realtime')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'submissions' }, () => {
      onChange();
    })
    .subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}

export async function exportFullBackup() {
  const [classes, users, submissions] = await Promise.all([
    fetchClasses(),
    fetchUsers(),
    fetchSubmissions(),
  ]);
  return {
    exported_at: new Date().toISOString(),
    mode: isSupabaseConfigured ? 'supabase' : 'demo_localstorage',
    classes,
    users,
    submissions,
  };
}
