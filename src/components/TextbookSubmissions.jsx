import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

async function invoke(body) {
  const {data,error}=await supabase.functions.invoke('textbook-submissions',{body});
  if(error){
    const details=await error.context?.json?.().catch(()=>null);
    const failure = Error(details?.error || 'Tarmoq bilan aloqa uzildi. Saqlangan javoblaringiz bilan qayta urining.');
    failure.status=error.context?.status;
    throw failure;
  }
  return data;
}

export function LessonSubmission({lesson,userId}){
  const key='informatika8:submission:'+userId+':'+lesson.id;
  const [draft,setDraft]=useState(()=>{
    try {return JSON.parse(localStorage.getItem(key))||{quiz:{},tasks:{},pending:null}}
    catch{return {quiz:{},tasks:{},pending:null}}
  });
  const [data,setData]=useState(null);
  const [notice,setNotice]=useState('');
  const [busy,setBusy]=useState(false);
  const [attempt,setAttempt]=useState(0);
  function save(next){
    setDraft(next);
    try{localStorage.setItem(key,JSON.stringify(next));return true}
    catch{setNotice('Brauzer javob nusxasini saqlay olmadi. Ushbu varaqni yopmang va javoblaringizdan nusxa oling.');return false}
  }
  useEffect(()=>{
    let active=true;
    invoke({action:'load',lessonId:lesson.id}).then(
      result=>{if(active)setData(result)},
      error=>{if(active)setNotice(error.message)},
    );
    return()=>{active=false};
  },[lesson.id,attempt]);
  async function submit(event){
    event.preventDefault();
    if(busy||!data)return;
    const payload=draft.pending||{
      action:'submit',lessonId:lesson.id,requestId:crypto.randomUUID(),
      version:draft.version??data.version,quiz:data.questions.map((_,i)=>draft.quiz[i]),tasks:draft.tasks,
    };
    if(!draft.pending && lesson.tasks.some(task=>!draft.tasks[task.id]?.trim())){
      setNotice('Har bir amaliy topshiriqqa javob kiriting.');
      return;
    }
    if(!draft.pending&&!save({...draft,pending:payload}))return;
    setBusy(true);
    try {
      const result=await invoke(payload);
      setData({...data,submission:result.submission});
      setNotice('');
      try{localStorage.removeItem(key)}catch{/* The server receipt remains authoritative. */}
    }catch(error){
      if([400,413].includes(error.status))save({...draft,pending:null});
      if(error.status===412){
        save({...draft,previousQuiz:draft.quiz,quiz:{},version:null,pending:null});
        setAttempt(value=>value+1);
      }
      if(error.status===409)setAttempt(value=>value+1);
      setNotice(error.status===412 ? 'Savollar yangilandi. Java javoblari saqlandi. Test variantlarini qayta belgilang.' : error.message);
    }finally{setBusy(false)}
  }
  if(data?.submission)return <section className="space-y-2 rounded-xl border bg-white p-5">
    <h2 className="font-bold">Ish yuborildi</h2>
    <p>Test bali {data.submission.test_score}/35.</p>
    {data.submission.status==='graded' ? <p>Amaliy ish bali: {data.submission.teacher_score}. {data.submission.teacher_feedback}</p>
      : <p>Amaliy ish o‘qituvchi tekshiruvini kutmoqda.</p>}
    <details><summary>Yuborilgan javoblar</summary>
      <ol className="list-decimal pl-6">{data.submission.quiz.map((answer,i)=><li key={i}>{data.submission.question_snapshot?.[i]?.options[answer] ?? 'Tanlangan variant: '+(answer+1)}</li>)}</ol>
      {(data.submission.task_snapshot??lesson.tasks).map(task=><section key={task.id}><h3>{task.title}</h3><pre className="overflow-auto whitespace-pre-wrap">{data.submission.tasks[task.id]}</pre></section>)}
    </details>
  </section>;
  return <section className="space-y-4 rounded-xl border bg-white p-5">
    <h2 className="text-lg font-bold">Test va amaliy topshiriqni yuborish</h2>
    {notice&&<p role="alert">{notice}</p>}
    {!data&&<button type="button" onClick={()=>setAttempt(attempt+1)}>Savollarni qayta yuklash</button>}
    <form className="space-y-5" onSubmit={submit}>
      {data?.questions.map(({question,options},i)=><fieldset key={i} disabled={busy||Boolean(draft.pending)}>
        <legend className="font-semibold">{i+1}. {question}</legend>
        {options.map((option,j)=><label className="block" key={j}>
          <input type="radio" name={'question-'+i} checked={(draft.pending || draft.version===data.version) && draft.quiz[i]===j} required
            onChange={()=>save({...draft,version:data.version,quiz:{...(draft.version===data.version?draft.quiz:{}),[i]:j}})} /> {option}
        </label>)}
      </fieldset>)}
      {lesson.tasks.map(task=><label key={task.id} className="block">
        <span className="font-semibold">{task.title}</span>
        <textarea className="block w-full rounded border p-2 font-mono" rows={5} required maxLength={12000}
          readOnly={busy||Boolean(draft.pending)} value={draft.tasks[task.id]||''}
          onChange={event=>save({...draft,tasks:{...draft.tasks,[task.id]:event.target.value}})} />
      </label>)}
      {draft.pending&&<p>Yuborilganlik tasdig‘i olinmaguncha ayni javoblar bilan qayta urinishingiz mumkin.</p>}
      <button disabled={busy||!data} className="rounded bg-indigo-700 px-4 py-2 text-white disabled:opacity-50">
        {busy?'Yuborilmoqda…':draft.pending?'Qayta yuborish':'Yuborish'}
      </button>
    </form>
  </section>;
}

function ReviewGradeForm({row,onSave}){
  const [score,setScore]=useState(row.teacher_score??'');
  const [feedback,setFeedback]=useState(row.teacher_feedback??'');
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState('');
  async function submit(event){
    event.preventDefault();
    setBusy(true);setNotice('');
    try{await onSave(row.lesson_id,Number(score),feedback);setNotice('Baho saqlandi.')}
    catch(error){setNotice(error.message)}
    finally{setBusy(false);}
  }
  return <form className="mt-3 space-y-2" onSubmit={submit}>
    <label className="block">Amaliy ish bali (0–{row.maxJava}) <input type="number" required min={0} max={row.maxJava} step={1} value={score} onChange={e=>setScore(e.target.value)} /></label>
    <label className="block">O‘qituvchi izohi <textarea rows={3} maxLength={4000} value={feedback} onChange={e=>setFeedback(e.target.value)} /></label>
    <button className="rounded bg-indigo-700 px-3 py-2 text-white" disabled={busy}>Bahoni saqlash</button>
    {notice&&<p role="status">{notice}</p>}
  </form>;
}

export function SubmissionReview(){
  const [roster,setRoster]=useState(null);
  const [classId,setClass]=useState('');
  const [studentId,setStudent]=useState('');
  const [rows,setRows]=useState(null);
  const [error,setError]=useState('');
  useEffect(()=>{
    let active=true;
    invoke({action:'teacher_roster'}).then(
      value=>{if(active)setRoster(value)},
      failure=>{if(active)setError(failure.message)},
    );
    return()=>{active=false};
  },[]);
  async function load(event){
    event.preventDefault();
    setRows(null);setError('');
    try{setRows((await invoke({action:'teacher_list',classId,studentId})).rows)}
    catch(failure){setError(failure.message)}
  }
  async function saveGrade(lessonId,score,feedback){
    await invoke({action:'teacher_grade',classId,studentId,lessonId,score,feedback});
    setRows((await invoke({action:'teacher_list',classId,studentId})).rows);
  }
  return <section className="mx-auto max-w-5xl space-y-4 bg-white p-5">
    <h1 className="text-xl font-bold">Yuborilgan ishlar</h1>
    {error&&<p role="alert">{error}</p>}
    {roster&&<form className="flex flex-wrap gap-4" onSubmit={load}>
      <label>Sinf <select required value={classId} onChange={e=>{setClass(e.target.value);setStudent('');setRows(null)}}>
        <option value="">Tanlang</option>{roster.classes.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
      <label>O‘quvchi <select required value={studentId} onChange={e=>{setStudent(e.target.value);setRows(null)}}>
        <option value="">Tanlang</option>{roster.students.filter(s=>s.class_id===classId).map(s=><option key={s.id} value={s.id}>{s.full_name}</option>)}</select></label>
      <button className="rounded bg-indigo-700 px-3 py-2 text-white">Ishlarni ko‘rish</button>
    </form>}
    {rows?.length===0&&<p>Bu o‘quvchi hali ish yubormagan.</p>}
    {rows?.map(row=><details className="rounded border p-3" key={row.lesson_id}>
      <summary>{row.title} · Test {row.test_score}/35 · {row.status==='graded' ? 'Amaliy ish: '+row.teacher_score+'/'+row.maxJava : 'Amaliy ish tekshirilmagan'}</summary>
      {!row.quiz_version&&<p>Bu ishda test savollarining saqlangan nusxasi yo‘q.</p>}
      <ol className="list-decimal pl-6">{row.quizAnswers.map(({question,answer},i)=><li key={i}><strong>{question}</strong><p>{answer}</p></li>)}</ol>
      {row.taskAnswers.map(({title,code},i)=><section key={i}><h2>{title}</h2><pre className="overflow-auto whitespace-pre-wrap">{code}</pre></section>)}
      <ReviewGradeForm row={row} onSave={saveGrade} />
    </details>)}
  </section>;
}
