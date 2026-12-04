const json = (data, status=200) => Response.json(data, {status,headers:{
  'Access-Control-Allow-Origin':'*',
  'Access-Control-Allow-Headers':'authorization, apikey, x-client-info, content-type',
  'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Cache-Control':'no-store',
}});
const error = (message,status) => json({error:message},status);
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const record = value => value && typeof value==='object' && !Array.isArray(value);
const unavailable = () => error('Xizmat vaqtincha ishlamayapti. Javoblaringizni saqlab, qayta urining.',503);

function receipt(saved,body){
  if(!saved||saved.request_id!==body.requestId)return error('Bu mavzu allaqachon yuborilgan. Saqlangan ishni oching.',409);
  if(JSON.stringify(saved.quiz)!==JSON.stringify(body.quiz)||
    Object.keys(saved.tasks).length!==Object.keys(body.tasks).length||
    Object.keys(saved.tasks).some(id=>saved.tasks[id]!==body.tasks[id])){
    return error('Takroriy so‘rovdagi javoblar saqlangan ishga mos kelmadi.',409);
  }
  return json({submission:saved},201);
}

export function createSubmissionsHandler({catalog, identity, store, adminId}) {
  return async request => {
    if(request.method==='OPTIONS')return json(null);
    if(request.method!=='POST')return error('So‘rov usuli yaroqsiz.',405);
    try {
      const user=await identity(request.headers.get('Authorization'));
      if(!user)return error('Qayta kiring.',401);
      const text=await request.text();
      if(text.length>100000)return error('Javob juda katta.',413);
      let body;
      try{body=JSON.parse(text)}catch{return error('So‘rov yaroqsiz.',400)}
      if(!record(body))return error('So‘rov yaroqsiz.',400);

      if(['teacher_list','teacher_roster','teacher_grade'].includes(body.action)){
        if(user.role!=='admin'||user.authId!==adminId)return error('Ruxsat yo‘q.',403);
        if(body.action==='teacher_roster')return json(await store.roster(user));
        if(!uuid.test(body.classId)||!uuid.test(body.studentId))return error('Sinf va o‘quvchini tanlang.',400);
        if(body.action==='teacher_grade'){
          const material=Number.isInteger(body.lessonId)?catalog[body.lessonId]:null;
          if(!material)return error('Mavzu mavjud emas.',404);
          const row=await store.find(body.studentId,body.lessonId);
          if(!row||row.class_id!==body.classId)return error('Ish topilmadi.',404);
          const max=(row.task_snapshot??material.tasks).reduce((total,task)=>total+task.maxScore,0);
          if(!Number.isInteger(body.score)||body.score<0||body.score>max||
            typeof body.feedback!=='string'||body.feedback.length>4000)return error('Ball yoki izoh yaroqsiz.',400);
          const saved=await store.grade(row,{teacher_score:body.score,teacher_feedback:body.feedback.trim(),graded_at:new Date().toISOString(),graded_by:user.id,status:'graded'});
          return saved?json({ok:true}):error('Ish o‘zgargan. Ro‘yxatni yangilang.',409);
        }
        const rows=await store.teacherList(body.classId,body.studentId);
        return json({rows:rows.map(row=>{
          const material=catalog[row.lesson_id];
          const snapshot=row.question_snapshot;
          return {
            lesson_id:row.lesson_id,title:material.title,test_score:row.test_score,status:row.status,
            teacher_score:row.teacher_score,teacher_feedback:row.teacher_feedback,graded_at:row.graded_at,
            quiz_version:row.quiz_version,
            maxJava:(row.task_snapshot??material.tasks).reduce((sum,t)=>sum+t.maxScore,0),
            quizAnswers:row.quiz.map((index,i)=>snapshot
              ? {question:snapshot[i]?.question,answer:snapshot[i]?.options[index]}
              : {question:'Savol '+(i+1),answer:'Tanlangan variant raqami: '+(index+1)}),
            taskAnswers:(row.task_snapshot??material.tasks).map(({id,title})=>({title,code:row.tasks[id]})),
          };
        })});
      }
      if(user.role!=='student')return error('Ruxsat yo‘q.',403);
      const lesson=Number.isInteger(body.lessonId)?catalog[body.lessonId]:null;
      if(!lesson)return error('Mavzu mavjud emas.',404);
      const questions=lesson.questions.map(({question,options})=>({question,options}));
      const version=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',
        new TextEncoder().encode(JSON.stringify(lesson.questions)))),b=>b.toString(16).padStart(2,'0')).join('');
      if(body.action==='load')return json({questions,version,submission:await store.find(user.id,body.lessonId)});
      if(body.action!=='submit'||!uuid.test(body.requestId)||!Array.isArray(body.quiz)||!record(body.tasks)){
        return error('Javob shakli yaroqsiz.',400);
      }
      const existing=await store.find(user.id,body.lessonId);
      if(existing)return receipt(existing,body);
      if(body.version!==version)return error('Test savollari yangilangan. Savollarni qayta yuklang.',412);
      if(body.quiz.length!==lesson.questions.length||!body.quiz.every((a,i)=>
        Number.isInteger(a)&&a>=0&&a<lesson.questions[i].options.length)){
        return error('Har bir test savoliga javob belgilang.',400);
      }
      const taskIds=lesson.tasks.map(t=>String(t.id));
      if(Object.keys(body.tasks).length!==taskIds.length||!taskIds.every(id=>
        typeof body.tasks[id]==='string'&&body.tasks[id].trim()&&body.tasks[id].length<=12000)){
        return error('Har bir amaliy topshiriq uchun 1–12 000 belgili Java javobi kiriting.',400);
      }
      const row={
        student_id:user.id,class_id:user.classId,lesson_id:body.lessonId,request_id:body.requestId,
        quiz:body.quiz,tasks:Object.fromEntries(taskIds.map(id=>[id,body.tasks[id]])),
        test_score:Math.round(35*body.quiz.filter((a,i)=>a===lesson.questions[i].correctIndex).length/lesson.questions.length),
        quiz_version:version,question_snapshot:questions,task_snapshot:lesson.tasks,
        status:'needs_review',
      };
      const saved=await store.insertOnce(row);
      return receipt(saved,body);
    }catch{return unavailable()}
  };
}
