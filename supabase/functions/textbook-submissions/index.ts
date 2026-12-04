import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { createSubmissionsHandler } from './handler.mjs';
import catalog from './catalog.json' with { type: 'json' };

const ref = Deno.env.get('TEXTBOOK_SUBMISSIONS_PROJECT_REF') ?? '';
const url = Deno.env.get('SUPABASE_URL')?.replace(/\/$/, '');
const anon = Deno.env.get('SUPABASE_ANON_KEY');
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const adminId = Deno.env.get('TEXTBOOK_SUBMISSIONS_ADMIN_AUTH_ID');
if (!/^[a-z0-9]{20}$/.test(ref) || ['pkkjjxrxboainjxejaxa','zuzmxebcbpvxzkvtnewy'].includes(ref)
    || url !== 'https://' + ref + '.supabase.co' || !anon || !serviceKey || !adminId) {
  throw new Error('An isolated submissions project and its configured admin are required.');
}

const auth = { persistSession:false, autoRefreshToken:false };
const server = createClient(url,serviceKey,{auth});
const publicClient = createClient(url,anon,{auth});
function checked({data,error}: {data: any,error: any}) {
  if(error)throw error;
  return data;
}
const table=()=>server.from('textbook_submissions');
const find=async(id:string,lesson:number)=>checked(await table().select('*').eq('student_id',id).eq('lesson_id',lesson).maybeSingle());

Deno.serve(createSubmissionsHandler({
  catalog,adminId,
  async identity(authorization:string|null){
    if(!authorization?.startsWith('Bearer '))return null;
    const session=await publicClient.auth.getUser(authorization.slice(7));
    if(session.error||!session.data.user)return null;
    const id=session.data.user.id;
    const caller=createClient(url,anon,{auth,global:{headers:{Authorization:authorization}}});
    const profile=checked(await caller.from('users').select('id,role,class_id').eq('auth_id',id).maybeSingle());
    return profile?{id:profile.id,role:profile.role,classId:profile.class_id,authId:id,caller}:null;
  },
  store:{
    find,
    async roster({caller}:any){
      const [classes,students]=await Promise.all([caller.from('classes').select('id,name').order('name'),caller.from('users').select('id,full_name,class_id').eq('role','student').order('full_name')]);
      return {classes:checked(classes),students:checked(students)};
    },
    async insertOnce(row:any){
      const result=await table().insert(row).select('*').single();
      if(result.error?.code==='23505')return await find(row.student_id,row.lesson_id);
      return checked(result);
    },
    async grade(row:any,patch:any){
      let update=table().update(patch).eq('student_id',row.student_id).eq('lesson_id',row.lesson_id).eq('class_id',row.class_id);
      update=row.graded_at?update.eq('graded_at',row.graded_at):update.is('graded_at',null);
      return checked(await update.select('student_id').maybeSingle());
    },
    async teacherList(classId:string,studentId:string){
      return checked(await table().select('*').eq('class_id',classId).eq('student_id',studentId).order('submitted_at',{ascending:false}));
    },
  },
}));
