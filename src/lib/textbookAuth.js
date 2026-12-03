import { supabase, isSupabaseConfigured } from './supabaseClient';

export const textbookConfigured = isSupabaseConfigured;

async function getStudentProfile(authId) {
  const { data, error } = await supabase.from('users').select('id, role')
    .eq('auth_id', authId).maybeSingle();
  if (error || !['student', 'admin'].includes(data?.role)) throw new Error('Profil topilmadi.');
  return data;
}

export async function restoreSession() {
  const { data, error } = await supabase.auth.getUser();
  return !error && data?.user ? getStudentProfile(data.user.id) : null;
}

export async function loginUser(username, password) {
  const name = username.trim().toLowerCase();
  if (!name || !password) throw new Error('Login va parolni kiriting.');
  const email = name.includes('@') ? name : name + '@informatika8.local';
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data?.user) throw new Error('Login yoki parolni tekshiring.');
  try {
    return await getStudentProfile(data.user.id);
  } catch (profileError) {
    await supabase.auth.signOut({ scope: 'local' });
    throw profileError;
  }
}

export async function logoutUser() {
  const { error } = await supabase.auth.signOut({ scope: 'local' });
  if (error) throw error;
}
