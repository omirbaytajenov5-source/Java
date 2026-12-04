import { teacherAccess, loginPattern, uuidPattern, emailFor, deletionAllowed } from './policy.mjs';

const TEST_URL = 'https://pkkjjxrxboainjxejaxa.supabase.co';
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, x-client-info, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json',
};
const json = (body, status = 200) => new Response(JSON.stringify(body), { headers, status });
const fail = (error, status) => json({ error }, status);
const idOf = (value) => String(value ?? '').trim();
const fixturePrefix = 'preview-';
const rowFields = 'id, full_name, username, class_id, role';
const tables = ['submissions', 'bsb_attempts', 'submission_history'];
async function finishManagedDeletion(admin, profileId, authId) {
  const removed = await admin.auth.admin.deleteUser(authId).catch(() => null);
  if (!removed || removed.error) {
    const observed = await admin.auth.admin.getUserById(authId).catch(() => null);
    if (observed?.error?.code !== 'user_not_found') {
      return fail('Profil o‘chirildi. Auth tozalashi navbatda, qayta tekshirish mumkin.', 502);
    }
  }
  return json({ ok:true, profileId });
}

const validPassword = (password) => typeof password === 'string' && password.length >= 8 && password.length <= 72;

export function createTeacherHandler({ createClient, getConfig }) {
  return async (request) => {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return fail('Noto‘g‘ri HTTP usuli.', 405);
    const authorization = request.headers.get('Authorization') ?? '';
    const targetUrl = getConfig('TEXTBOOK_ACCOUNT_STAGING') === 'true' ? 'https://fntkaoqdbegddeezkodj.supabase.co' : TEST_URL;
    const reviewOnly = getConfig('TEXTBOOK_REVIEW_ONLY') === 'true';
    const fixtureLoginPrefix = reviewOnly ? 'preview-review-' : fixturePrefix;
    const managedAccounts = getConfig('TEXTBOOK_TEACHER_MODE') === 'managed';
    const fixtureWrites = managedAccounts && getConfig('TEXTBOOK_MANAGED_FIXTURE_WRITES') === 'true';
    const restrictWrites = !managedAccounts || fixtureWrites;
    const deletionDisabled = getConfig('TEXTBOOK_DISABLE_DELETION') === 'true';
    const guardedDeletion = managedAccounts && !deletionDisabled && getConfig('TEXTBOOK_GUARDED_DELETION') === 'enabled';
    const expectedId = getConfig(managedAccounts ? 'TEXTBOOK_MANAGED_TEACHER_AUTH_ID' : 'TEXTBOOK_TEACHER_AUTH_ID') ?? '';
    const anon = getConfig('SUPABASE_ANON_KEY') ?? '';
    const serviceKey = getConfig('SUPABASE_SERVICE_ROLE_KEY') ?? '';
    if (getConfig('SUPABASE_URL')?.replace(/\/$/, '') !== targetUrl || !uuidPattern.test(expectedId) || !anon || !serviceKey) {
      return fail('O‘qituvchi xizmati sozlanmagan.', 503);
    }
    if (!authorization.startsWith('Bearer ')) return fail('Kirish talab qilinadi.', 401);
    const caller = createClient(targetUrl, anon, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    try {
      const { data: session, error: sessionError } = await caller.auth.getUser(authorization.slice(7));
      if (sessionError || !session.user) return fail('Sessiya yaroqsiz.', 401);
      if (session.user.id !== expectedId) return fail('Ruxsat yo‘q.', 403);
      const { data: profile, error: profileError } = await caller.from('users')
        .select('role').eq('auth_id',session.user.id).maybeSingle();
      if (profileError || teacherAccess(session.user.id, expectedId, profile?.role) !== 200) {
        return fail('Ruxsat yo‘q.', 403);
      }
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') return fail('So‘rov yaroqsiz.', 400);
      const action = body.action;
      if (action === 'list') {
        const [classes, students] = await Promise.all([
          caller.from('classes').select('id,name').order('name'),
          caller.from('users').select(rowFields).eq('role','student').order('full_name'),
        ]);
        if (classes.error || students.error) return fail('Ro‘yxatni yuklab bo‘lmadi.', 502);
        return json({ classes: classes.data, students: reviewOnly ? students.data.filter(student => student.username.startsWith(fixtureLoginPrefix)) : students.data, managedAccounts, deletionDisabled, reviewOnly, fixtureWrites });
      }
      if (!['create','rename','password','delete_preview','delete'].includes(action)) {
        return fail('Noma’lum amal.', 400);
      }
      const deletion = action === 'delete' || action === 'delete_preview';
      if (deletion && (deletionDisabled || (managedAccounts && !guardedDeletion))) return fail('Ushbu rejimda hisobni o‘chirish bloklangan.', 403);
      const admin = createClient(targetUrl, serviceKey, { auth: { persistSession:false, autoRefreshToken:false } });
      if (action === 'create') {
        const name = idOf(body.full_name);
        const login = idOf(body.username).toLowerCase();
        const classId = idOf(body.class_id);
        if (!name || name.length > 160 || (!loginPattern.test(login) || (restrictWrites && !login.startsWith(fixtureLoginPrefix))) || !uuidPattern.test(classId) || !validPassword(body.password)) {
          return fail('Ism, sinf, preview- bilan boshlanadigan login va 8–72 belgili parol kiriting.', 400);
        }
        const { data: klass, error: classError } = await caller.from('classes').select('id').eq('id',classId).maybeSingle();
        if (classError || !klass) return fail('Sinf topilmadi.', 400);
        const { data: existing, error: lookupError } = await caller.from('users').select('id').eq('username',login).maybeSingle();
        if (lookupError) return fail('Loginni tekshirib bo‘lmadi.', 502);
        if (existing) return fail('Bu login band.', 409);
        const { data: auth, error: authError } = await admin.auth.admin.createUser({
          email: emailFor(login), password: body.password, email_confirm: true, app_metadata: {role:'student', textbook_teacher_fixture:true},
        });
        if (authError || !auth.user) return fail(authError?.status === 422 ? 'Auth login band yoki parol talabga mos emas.' : 'Auth hisobi yaratilmadi.', 409);
        const saved = await caller.from('users').insert({
          id: crypto.randomUUID(), auth_id: auth.user.id, full_name: name, username:login, role:'student', class_id:classId,
        }).select(rowFields).single();
        if (saved.error) {
          // The newly created Auth ID is retained for operator reconciliation if the profile write is uncertain.
          return fail('Auth yaratildi, profil tasdiqlanmadi. Qayta yaratishdan oldin administrator tekshiruvi kerak.', 502);
        }
        if (guardedDeletion) {
          const registered = await admin.from('textbook_managed_students').insert({
            profile_id:saved.data.id, auth_id:auth.user.id,
          });
          if (registered.error) {
            return fail('Hisob yaratildi. O‘chirish huquqi qayd qilinmadi va bloklangan.', 502);
          }
        }
        return json({ student:saved.data },201);
      }
      const studentId = idOf(body.studentId);
      if (!uuidPattern.test(studentId)) return fail('O‘quvchi identifikatori yaroqsiz.', 400);
      const { data: target, error: targetError } = await caller.from('users')
        .select('id,auth_id,role,username,full_name').eq('id', studentId).eq('role','student').maybeSingle();
      if (targetError) return fail('Profilni tekshirib bo‘lmadi.', 502);
      if (!target && guardedDeletion && action === 'delete') {
        const pending = await admin.from('textbook_managed_students')
          .select('auth_id,confirmation_login').eq('profile_id',studentId)
          .not('deletion_requested_at','is',null).maybeSingle();
        if (pending.error) return fail('Auth tozalash holatini tekshirib bo‘lmadi.', 502);
        if (pending.data && pending.data.confirmation_login === body.confirmLogin) {
          return finishManagedDeletion(admin, studentId, pending.data.auth_id);
        }
      }
      if (!target) return fail('O‘quvchi profili topilmadi.', 404);

      if (!target.auth_id || (restrictWrites && !target.username.startsWith(fixtureLoginPrefix))) return fail('Preview faqat sinov hisoblarini o‘zgartiradi.',403);
      const { data: prior, error: priorError } = await admin.auth.admin.getUserById(target.auth_id);
      if (priorError || prior.user?.email?.toLowerCase() !== emailFor(target.username).toLowerCase() ||
          (restrictWrites && prior.user.app_metadata?.textbook_teacher_fixture !== true)) {
        return fail('Preview faqat panel yaratgan sinov hisoblarini o‘zgartiradi.',403);
      }

      if (action === 'password') {
        if (!target.auth_id || !validPassword(body.password)) return fail('Auth hisobi va 8–72 belgili parol kerak.', 400);
        const { error } = await admin.auth.admin.updateUserById(target.auth_id,{ password:body.password });
        return error ? fail('Parol yangilanmadi.', 409) : json({ ok:true });
      }
      if (action === 'rename') {
        const login = idOf(body.username).toLowerCase();
        if (!loginPattern.test(login) || (restrictWrites && !login.startsWith(fixtureLoginPrefix))) return fail('Yangi login yaroqsiz.', 400);
        if (login === target.username) return json({ok:true});
        const { data: duplicate, error: duplicateError } = await caller.from('users').select('id').eq('username',login).maybeSingle();
        if (duplicateError) return fail('Loginni tekshirib bo‘lmadi.', 502);
        if (duplicate) return fail('Bu login band.',409);
        // Authenticate via the new email only after the App and Auth logins agree.
        const newEmail = emailFor(login);
        const changed = await admin.auth.admin.updateUserById(target.auth_id,{ email:newEmail, email_confirm:true }).catch(() => null);
        if (!changed || changed.error) {
          const observed = await admin.auth.admin.getUserById(target.auth_id).catch(() => null);
          if (!observed || observed.error) return fail('Auth login holatini tekshirib bo‘lmadi.',502);
          const observedEmail = observed.data?.user?.email;
          if (observedEmail === prior.user.email) return fail('Auth logini o‘zgarmadi.',409);
          if (observedEmail !== newEmail) return fail('Auth login holatini administrator tekshirishi kerak.',502);
        }
        const saved = await Promise.resolve(caller.from('users').update({username:login})
          .eq('id',target.id).eq('auth_id',target.auth_id).eq('username',target.username).eq('role','student').select('id').maybeSingle()).catch(() => null);
        if (saved && !saved.error && saved.data) return json({ok:true});
        const actual = await caller.from('users').select('username').eq('id',target.id).eq('auth_id',target.auth_id).eq('role','student').maybeSingle();
        if (!actual.error && actual.data?.username === login) return json({ok:true});
        if (!actual.error && actual.data?.username === target.username) {
          const restored = await admin.auth.admin.updateUserById(target.auth_id,{email:prior.user.email,email_confirm:true});
          if (!restored.error) return fail('Profil yangilanmadi. Avvalgi Auth login tiklandi.',409);
        }
        return fail('Login holatini administrator tekshirishi kerak.',502);
      }
      if (guardedDeletion) {
        const eligible = await admin.from('textbook_managed_students')
          .select('profile_id').eq('profile_id',studentId).eq('auth_id',target.auth_id)
          .is('deletion_requested_at',null).maybeSingle();
        if (eligible.error) return fail('O‘chirish huquqini tekshirib bo‘lmadi.', 502);
        if (!eligible.data) return fail('Mavjud o‘quvchi hisobini o‘chirish bloklangan.', 403);
      }

      // Preview fixtures may be removed after checking related work.
      const results = await Promise.all(tables.map(async (table) => {
        const result = await caller.from(table).select('id',{ count:'exact', head:true }).eq('student_id',target.id);
        return { table, count: result.count, error:result.error };
      }));
      if (results.some(({count,error}) => error || count === null)) return fail('Bog‘liq yozuvlar soni tasdiqlanmadi.',502);
      const impact = results.map(({table,count}) => ({table,count}));
      if (action === 'delete_preview') return json({ username:target.username, full_name:target.full_name, hasAuth:Boolean(target.auth_id), impact });
      if (!deletionAllowed(target,body.confirmLogin,impact)) return fail('Tasdiq mos emas yoki o‘quvchining saqlangan ishlari bor.',409);
      if (guardedDeletion) {
        const staged = await Promise.resolve(admin.rpc('textbook_stage_student_deletion', {
          profile:studentId, expected_login:body.confirmLogin,
        })).catch(() => null);
        if (staged?.error?.code === '23503') return fail('O‘quvchining saqlangan ishlari bor.', 409);
        if (staged?.error || staged?.data !== target.auth_id) {
          return fail('Profil o‘chirilganini tasdiqlab bo‘lmadi. Holatni qayta tekshiring.', 502);
        }
        return finishManagedDeletion(admin, studentId, staged.data);
      }

      // Keep the profile for recovery unless the Auth deletion succeeds.
      if (target.auth_id) {
        const { error } = await admin.auth.admin.deleteUser(target.auth_id);
        if (error) return fail('Auth hisobi o‘chirilmadi. Profil saqlandi.',409);
      }
      const deleted = await caller.from('users').delete().eq('id',target.id).eq('role','student').is('auth_id',null).select('id').maybeSingle();
      return !deleted.error && deleted.data ? json({ok:true}) : fail('Auth o‘chirildi. Qolgan profilni administrator tekshirishi kerak.',502);
    } catch {
      return fail('Amalni yakunlab bo‘lmadi.',500);
    }
  };
}
