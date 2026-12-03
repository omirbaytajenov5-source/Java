import assert from 'node:assert/strict';
import test from 'node:test';
import {createTeacherHandler} from '../supabase/functions/textbook-teacher/handler.mjs';
import {deletionAllowed,teacherAccess} from '../supabase/functions/textbook-teacher/policy.mjs';
import {LESSON_REVIEW} from '../src/data/lessonReview.js';

const teacher = '6c0d4324-95a0-4cc8-8f42-2314727c6ef8';
const student = '46b8d1ce-31b6-4f2a-8518-1c9738f2bd71';
const classId = '8a9f7647-f3de-421b-afa4-2700ee51136b';
const env = {SUPABASE_URL:'https://pkkjjxrxboainjxejaxa.supabase.co',SUPABASE_ANON_KEY:'fixture',SUPABASE_SERVICE_ROLE_KEY:'mock-server',TEXTBOOK_TEACHER_AUTH_ID:teacher};
const req = (action,payload={},auth=true) => new Request('https://example.invalid',{method:'POST',headers:auth?{Authorization:'Bearer mock'}:{},body:JSON.stringify({action,...payload})});

test('all 19 topics have exactly three step explanations and two questions', async () => {
  const ids=[1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,21];
  assert.deepEqual(Object.keys(LESSON_REVIEW).map(Number),ids);
  for(const id of ids){
    const lesson=(await import('../src/data/lessons/lesson'+id+'.js')).default;
    const review=LESSON_REVIEW[id];
    assert.equal(review.steps.length,lesson.codeExamples.length);
    assert.ok(review.steps.every(step=>step.includes('→')));
    assert.equal(review.questions.length,2);
    assert.ok(review.questions.every(question=>question.endsWith('?')));
  }
});

test('requests without a session and unpinned students cannot reach the service client', async () => {
  let called=0;
  const handler=createTeacherHandler({getConfig:k=>env[k],createClient:()=>{
    called++;
    return {auth:{getUser:async()=>({data:{user:{id:student}},error:null})}};
  }});
  assert.equal((await handler(req('list',{},false))).status,401);
  for(const action of ['list','create','rename','password','delete_preview','delete']){
    assert.equal((await handler(req(action))).status,403);
  }
  assert.equal(called,6);
  assert.equal(teacherAccess(teacher,teacher,'student'),403);
});
test('server refuses the wrong destination or missing teacher scope before using any client', async () => {
  for(const broken of [{SUPABASE_URL:'https://wrong.invalid'},{TEXTBOOK_TEACHER_AUTH_ID:''}]){
    const handler=createTeacherHandler({getConfig:k=>({...env,...broken})[k],createClient:()=>assert.fail('No client expected')});
    assert.equal((await handler(req('create'))).status,503);
  }
});

test('deletion requires student role, exact typed login and empty related tables', () => {
  const target={role:'student',username:'test-fixture'};
  const empty=[{count:0},{count:0},{count:0}];
  assert.ok(deletionAllowed(target,'test-fixture',empty));
  assert.ok(!deletionAllowed(target,'TEST',empty));
  assert.ok(!deletionAllowed({...target,role:'admin'},'test-fixture',empty));
  assert.ok(!deletionAllowed(target,'test-fixture',[{count:1},...empty.slice(1)]));
});

function fixture({ related=0, authId=student, fixtureAccount=true, managed=false, duplicate=false, lostAuth=false, lostProfile=false, profileRejected=false, guarded=false, cleanupFails=false, fixtureWrites=false, deletionDisabled=false }={}) {
  let currentEmail='preview-old@informatika8.local';
  const state = { target:{id:student,auth_id:authId,role:'student',username:'preview-old',full_name:'Fixture'}, calls:[] };
  const result = data => ({data,error:null});
  const call = (action, args) => state.calls.push([action,args]);
  const caller={
    auth:{getUser:async()=>result({user:{id:teacher}})},
    from(table){
      let mode='select', fields='', patch=null;
      const chain={
        select(cols,opt){fields=cols;if(opt?.head)return {eq:async()=>({count:related,error:null})};return chain;},
        eq(){return chain;},is(){return chain;},
        insert(p){mode='insert';patch=p;return chain;},
        update(p){mode='update';patch=p;return chain;},
        delete(){mode='delete';return chain;},
        order(){return Promise.resolve(result(table==='classes'?[{id:classId}]:[state.target]));},
        async single(){if(mode==='insert'){call('profile-insert',patch);return result(patch);} return result(null);},
        async maybeSingle(){
          if(mode==='update'){call('profile-update',patch);if(profileRejected)return {error:{code:'23505'}};state.target.username=patch.username;if(lostProfile)throw Error('lost profile reply');return result({id:student});}
          if(mode==='delete'){call('profile-delete',null);return result({id:student});}
          if(table==='classes')return result({id:classId});
          if(state.staged && fields.includes('auth_id'))return result(null);
          if(fields==='role')return result({role:'admin'});
          if(fields==='id')return result(duplicate?{id:classId}:null);
          return result(state.target);
        },
      };
      return chain;
    },
  };
  const admin={
    from(){const entry={select(){return entry;},eq(){return entry;},is(){return entry;},not(){return entry;},async maybeSingle(){return result({profile_id:student,auth_id:student,confirmation_login:'preview-old'});}};return entry;},
    async rpc(){call('stage-delete',student);state.staged=true;return result(student);},
    auth:{admin:{
    async createUser(value){call('auth-create',value.email);return result({user:{id:student}});},
    async getUserById(){return result({user:{email:currentEmail,app_metadata:{textbook_teacher_fixture:fixtureAccount}}});},
    async updateUserById(id,patch){call(patch.password?'auth-password':'auth-rename',id);if(patch.email){currentEmail=patch.email;if(lostAuth)throw Error('lost Auth reply');}return result({});},
    async deleteUser(id){call('auth-delete',id);if(cleanupFails && state.calls.filter(([action])=>action==='auth-delete').length===1)return {error:{code:'temporary'}};return result({});},
  }}};
  return {state,handler:createTeacherHandler({getConfig:k=>managed ? ({...env,TEXTBOOK_TEACHER_MODE:'managed',TEXTBOOK_MANAGED_TEACHER_AUTH_ID:teacher,TEXTBOOK_GUARDED_DELETION:guarded?'enabled':'',TEXTBOOK_MANAGED_FIXTURE_WRITES:fixtureWrites?'true':'',TEXTBOOK_DISABLE_DELETION:deletionDisabled?'true':''})[k] : env[k],createClient:(_, key)=>key==='fixture'?caller:admin})};
}
test('teacher can view, create, rename and reset mocked student accounts', async () => {
  const {state,handler}=fixture();
  assert.equal((await handler(req('list'))).status,200);
  assert.equal((await handler(req('create',{full_name:'Fixture',username:'preview-new',class_id:classId,password:'fixture-example'}))).status,201);
  assert.equal((await handler(req('rename',{studentId:student,username:'preview-new'}))).status,200);
  assert.equal((await handler(req('password',{studentId:student,password:'fixture-example'}))).status,200);
  assert.deepEqual(state.calls.map(x=>x[0]),['auth-create','profile-insert','auth-rename','profile-update','auth-password']);
});
test('delete preview is read-only; actual deletion requires confirmation and no saved work', async () => {
  const {state,handler}=fixture();
  assert.equal((await handler(req('delete_preview',{studentId:student}))).status,200);
  assert.equal((await handler(req('delete',{studentId:student,confirmLogin:'wrong'}))).status,409);
  assert.deepEqual(state.calls,[]);
  assert.equal((await handler(req('delete',{studentId:student,confirmLogin:'preview-old'}))).status,200);
  assert.deepEqual(state.calls.map(x=>x[0]),['auth-delete','profile-delete']);
  const blocked=fixture({related:1});
  assert.equal((await blocked.handler(req('delete',{studentId:student,confirmLogin:'preview-old'}))).status,409);
  assert.deepEqual(blocked.state.calls,[]);
});


test('an existing unmarked account cannot be changed', async () => {
  const {handler,state}=fixture({fixtureAccount:false});
  assert.equal((await handler(req('password',{studentId:student,password:'fixture-example'}))).status,403);
  assert.deepEqual(state.calls,[]);
});

test('managed teacher may update a legacy fixture but may not delete it', async () => {
  const {state,handler}=fixture({managed:true,fixtureAccount:false});
  assert.equal((await handler(req('rename',{studentId:student,username:'legacy-renamed'}))).status,200);
  assert.equal((await handler(req('password',{studentId:student,password:'fixture-example'}))).status,200);
  assert.equal((await handler(req('delete_preview',{studentId:student}))).status,403);
  assert.equal((await handler(req('delete',{studentId:student,confirmLogin:'preview-old'}))).status,403);
  assert.deepEqual(state.calls.map(([action])=>action),['auth-rename','profile-update','auth-password']);
});

test('managed mode also blocks deletion of newly marked fixtures', async () => {
  const {state,handler}=fixture({managed:true});
  assert.equal((await handler(req('delete',{studentId:student,confirmLogin:'preview-old'}))).status,403);
  assert.deepEqual(state.calls,[]);
});

test('conflicting login is rejected before any write', async () => {
  const {state,handler}=fixture({managed:true,duplicate:true});
  assert.equal((await handler(req('rename',{studentId:student,username:'taken-login'}))).status,409);
  assert.deepEqual(state.calls,[]);
});

test('lost Auth and profile responses are recovered by reading stored state', async () => {
  const {state,handler}=fixture({managed:true,lostAuth:true,lostProfile:true});
  assert.equal((await handler(req('rename',{studentId:student,username:'recovered-login'}))).status,200);
  assert.equal(state.target.username,'recovered-login');
  assert.deepEqual(state.calls.map(([action])=>action),['auth-rename','profile-update']);
});

test('profile write rejection restores the prior Auth email', async () => {
  const {state,handler}=fixture({managed:true,profileRejected:true});
  assert.equal((await handler(req('rename',{studentId:student,username:'rejected-login'}))).status,409);
  assert.equal(state.target.username,'preview-old');
  assert.deepEqual(state.calls.map(([action])=>action),['auth-rename','profile-update','auth-rename']);
  assert.equal((await handler(req('password',{studentId:student,password:'fixture-example'}))).status,200);
});

test('staged deletion retries Auth cleanup without deleting the profile twice', async () => {
  const {state,handler}=fixture({managed:true,guarded:true,cleanupFails:true});
  const remove=confirmLogin=>handler(req('delete',{studentId:student,confirmLogin}));
  assert.equal((await remove('preview-old')).status,502);
  assert.equal((await remove('wrong-login')).status,404);
  assert.equal((await remove('preview-old')).status,200);
  assert.deepEqual(state.calls.map(([action])=>action),['stage-delete','auth-delete','auth-delete']);
});

test('managed verification permits fixture changes and rejects legacy writes and all deletion', async () => {
  const legacy=fixture({managed:true,fixtureWrites:true,fixtureAccount:false,deletionDisabled:true,guarded:true});
  assert.equal((await legacy.handler(req('password',{studentId:student,password:'fixture-example'}))).status,403);
  assert.equal((await legacy.handler(req('delete',{studentId:student,confirmLogin:'preview-old'}))).status,403);
  assert.deepEqual(legacy.state.calls,[]);
  const review=fixture({managed:true,fixtureWrites:true,deletionDisabled:true,guarded:true});
  assert.equal((await review.handler(req('password',{studentId:student,password:'fixture-example'}))).status,200);
  assert.equal((await review.handler(req('delete',{studentId:student,confirmLogin:'preview-old'}))).status,403);
  assert.deepEqual(review.state.calls.map(([action])=>action),['auth-password']);
});
