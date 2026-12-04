import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createSubmissionsHandler} from '../supabase/functions/textbook-submissions/handler.mjs';

const catalog=JSON.parse(await readFile(new URL('../supabase/functions/textbook-submissions/catalog.json',import.meta.url)));
const id1='10000000-0000-4000-8000-000000000001';
const id2='10000000-0000-4000-8000-000000000002';
const klass='10000000-0000-4000-8000-000000000003';
const requestId='10000000-0000-4000-8000-000000000004';
const users={
  first:{id:id1,role:'student',classId:klass},
  second:{id:id2,role:'student',classId:klass},
  admin:{role:'admin',authId:'expected'},
  other:{role:'admin',authId:'other'},
};
function fixture(){
  const rows=new Map();
  const find=async(id,lesson)=>rows.get(id+':'+lesson)??null;
  const handler=createSubmissionsHandler({catalog,adminId:'expected',identity:async token=>users[token],store:{
    find,
    async insertOnce(row){const key=row.student_id+':'+row.lesson_id;if(!rows.has(key))rows.set(key,row);return find(row.student_id,row.lesson_id)},
    async grade(row,patch){const next={...row,...patch};rows.set(row.student_id+':'+row.lesson_id,next);return next},
    async teacherList(c,s){return [...rows.values()].filter(row=>row.class_id===c&&row.student_id===s)},
  }});
  return async (token,body)=>handler(new Request('https://local.invalid',{method:'POST',headers:{Authorization:token},body:JSON.stringify(body)}));
}
const lessonId=1;
const version=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(catalog[lessonId].questions)))),b=>b.toString(16).padStart(2,'0')).join('');
const answer={action:'submit',lessonId,requestId,version,studentId:id2,test_score:100,
  quiz:catalog[lessonId].questions.map(q=>q.correctIndex),
  tasks:Object.fromEntries(catalog[lessonId].tasks.map(t=>[t.id,'class Main {}'])),
};

test('all 19 server catalogs preserve the original questions and Java tasks',async()=>{
  const ids=[1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,21];
  assert.deepEqual(Object.keys(catalog).map(Number),ids);
  for(const id of ids){
    const {default:lesson}=await import('../src/data/lessons/lesson'+id+'.js');
    assert.deepEqual(catalog[id].questions,lesson.quiz.map(({question,options,correctIndex})=>({question,options,correctIndex})));
    assert.deepEqual(catalog[id].tasks,lesson.tasks.map(({id,title,maxScore})=>({id,title,maxScore})));
  }
});
test('server grades tests, discards supplied ownership, and leaves Java pending',async()=>{
  const call=fixture();
  const sent=await call('first',answer);
  assert.equal(sent.status,201);
  const {submission}=await sent.json();
  assert.equal(submission.student_id,id1);
  assert.equal(submission.test_score,35);
  assert.equal(submission.status,'needs_review');
  assert.equal(submission.teacher_score,undefined);
  const again=await (await call('first',{action:'load',lessonId})).json();
  assert.deepEqual(again.submission,submission);
  assert.equal(again.questions[0].correctIndex,undefined);
  const firstWrong=[(answer.quiz[0]+1)%catalog[lessonId].questions[0].options.length,...answer.quiz.slice(1)];
  const wrong=await (await call('second',{...answer,quiz:firstWrong})).json();
  assert.ok(wrong.submission.test_score<35);
});
test('invalid, BSB, and conflicting submissions fail and exact replay is safe',async()=>{
  const call=fixture();
  assert.equal((await call('first',{...answer,quiz:[999]})).status,400);
  assert.equal((await call('first',{...answer,tasks:{}})).status,400);
  for(const id of [9,20])assert.equal((await call('first',{...answer,lessonId:id})).status,404);
  assert.equal((await call('first',answer)).status,201);
  assert.equal((await call('first',answer)).status,201);
  assert.equal((await call('first',{...answer,requestId:id2})).status,409);
  assert.equal((await call('first',{...answer,tasks:Object.fromEntries(Object.keys(answer.tasks).map(key=>[key,'changed']))})).status,409);
});
test('only the pinned teacher sees answers and one student cannot read another',async()=>{
  const call=fixture();
  await call('first',answer);
  assert.equal((await call('invalid',answer)).status,401);
  const read=await (await call('second',{action:'load',lessonId,studentId:id1})).json();
  assert.equal(read.submission,null);
  const query={action:'teacher_list',classId:klass,studentId:id1};
  assert.equal((await call('second',query)).status,403);
  assert.equal((await call('other',query)).status,403);
  const {rows}=await (await call('admin',query)).json();
  assert.equal(rows.length,1);
  assert.equal(rows[0].taskAnswers.length,catalog[lessonId].tasks.length);
  assert.equal(rows[0].quizAnswers.length,catalog[lessonId].questions.length);
  assert.equal(rows[0].quizAnswers[0].correctIndex,undefined);
});

test('version mismatch is rejected, and historical snapshots include no correct index',async()=>{
  const call=fixture();
  const before=await (await call('first',{action:'load',lessonId})).json();
  assert.equal(before.version,version);
  assert.equal((await call('first',{...answer,version:'old'})).status,412);
  const {submission}=await (await call('first',answer)).json();
  assert.equal(submission.quiz_version,version);
  assert.deepEqual(submission.question_snapshot,before.questions);
  assert.ok(submission.question_snapshot.every(q=>!Object.hasOwn(q,'correctIndex')));
  assert.equal(submission.task_snapshot.length,catalog[lessonId].tasks.length);
});

test('manual grade requires the pinned admin and leaves the automatic test score intact',async()=>{
  const call=fixture();
  await call('first',answer);
  const grade={action:'teacher_grade',classId:klass,studentId:id1,lessonId,score:42,feedback:'Yaxshi'};
  assert.equal((await call('first',grade)).status,403);
  assert.equal((await call('other',grade)).status,403);
  assert.equal((await call('admin',{...grade,score:1000})).status,400);
  assert.equal((await call('admin',grade)).status,200);
  const {submission}=await (await call('first',{action:'load',lessonId})).json();
  assert.equal(submission.teacher_score,42);
  assert.equal(submission.teacher_feedback,'Yaxshi');
  assert.equal(submission.test_score,35);
  assert.equal(submission.status,'graded');
  assert.equal((await call('first',answer)).status,201);
});
