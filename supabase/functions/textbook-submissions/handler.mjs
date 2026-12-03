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

      if(body.action==='teacher_list'||body.action==='teacher_roster'){
        if(user.role!=='admin'||user.authId!==adminId)return error('Ruxsat yo‘q.',403);
        if(body.action==='teacher_roster')return json(await store.roster(user));
        if(!uuid.test(body.classId)||!uuid.test(body.studentId))return error('Sinf va o‘quvchini tanlang.',400);
        const rows=await store.teacherList(body.classId,body.studentId);
        return json({rows:rows.map(row=>{
          const material=catalog[row.lesson_id];
          return {
            lesson_id:row.lesson_id,title:material.title,test_score:row.test_score,status:row.status,
            quizAnswers:material.questions.map(({question,options},i)=>({question,answer:options[row.quiz[i]]})),
            taskAnswers:material.tasks.map(({id,title})=>({title,code:row.tasks[id]})),
          };
        })});
      }
      if(user.role!=='student')return error('Ruxsat yo‘q.',403);
      const lesson=Number.isInteger(body.lessonId)?catalog[body.lessonId]:null;
      if(!lesson)return error('Mavzu mavjud emas.',404);
      if(body.action==='load'){
        const questions=lesson.questions.map(({question,options})=>({question,options}));
        return json({questions,submission:await store.find(user.id,body.lessonId)});
      }
      if(body.action!=='submit'||!uuid.test(body.requestId)||!Array.isArray(body.quiz)||!record(body.tasks)){
        return error('Javob shakli yaroqsiz.',400);
      }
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
        status:'needs_review',
      };
      const saved=await store.insertOnce(row);
      if(saved.request_id!==row.request_id)return error('Bu mavzu allaqachon yuborilgan. Saqlangan ishni oching.',409);
      if(JSON.stringify(saved.quiz)!==JSON.stringify(row.quiz)||taskIds.some(id=>saved.tasks[id]!==row.tasks[id])){
        return error('Takroriy so‘rovdagi javoblar saqlangan ishga mos kelmadi.',409);
      }
      return json({submission:saved},201);
    }catch{return unavailable()}
  };
}
