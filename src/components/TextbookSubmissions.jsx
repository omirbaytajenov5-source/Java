import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

async function invoke(body) {
  const {data,error}=await supabase.functions.invoke('textbook-submissions',{body});
  if(error){
    const details=await error.context?.json?.().catch(()=>null);
    throw Error(details?.error || 'Tarmoq bilan aloqa uzildi. Saqlangan javoblaringiz bilan qayta urining.');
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
      result=>{if(active){setData(result);setNotice('')}},
      error=>{if(active)setNotice(error.message)},
    );
    return()=>{active=false};
  },[lesson.id,attempt]);
  async function submit(event){
    event.preventDefault();
    if(busy||!data)return;
    const payload=draft.pending||{
      action:'submit',lessonId:lesson.id,requestId:crypto.randomUUID(),
      quiz:data.questions.map((_,i)=>draft.quiz[i]),tasks:draft.tasks,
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
      setNotice(error.message);
    }finally{setBusy(false)}
  }
  if(data?.submission)return <section className="space-y-2 rounded-xl border bg-white p-5">
    <h2 className="font-bold">Ish yuborildi</h2>
    <p>Test bali {data.submission.test_score}/35. Amaliy ish o‘qituvchi tekshiruvini kutmoqda.</p>
    <details><summary>Yuborilgan javoblar</summary>
      <ol className="list-decimal pl-6">{data.submission.quiz.map((answer,i)=><li key={i}>{data.questions[i]?.options[answer]}</li>)}</ol>
      {lesson.tasks.map(task=><section key={task.id}><h3>{task.title}</h3><pre className="overflow-auto whitespace-pre-wrap">{data.submission.tasks[task.id]}</pre></section>)}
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
          <input type="radio" name={'question-'+i} checked={draft.quiz[i]===j} required
            onChange={()=>save({...draft,quiz:{...draft.quiz,[i]:j}})} /> {option}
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
  return <main className="mx-auto max-w-5xl space-y-4 bg-white p-5">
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
      <summary>{row.title} · Test {row.test_score}/35 · Amaliy ish tekshirilmagan</summary>
      <ol className="list-decimal pl-6">{row.quizAnswers.map(({question,answer},i)=><li key={i}><strong>{question}</strong><p>{answer}</p></li>)}</ol>
      {row.taskAnswers.map(({title,code},i)=><section key={i}><h2>{title}</h2><pre className="overflow-auto whitespace-pre-wrap">{code}</pre></section>)}
    </details>)}
  </main>;
}
