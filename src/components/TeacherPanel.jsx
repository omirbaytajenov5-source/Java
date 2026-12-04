import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

const blank = { full_name:'', username:'', password:'', class_id:'' };
const impactLabels = {
  submissions:'Topshirilgan ishlar',
  bsb_attempts:'BSB urinishlari',
  submission_history:'Topshiriqlar tarixi',
};

export default function TeacherPanel() {
  const [data, setData] = useState(null);
  const [form, setForm] = useState(blank);
  const [selectedId, setSelectedId] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [impact, setImpact] = useState(null);
  const [confirmLogin, setConfirmLogin] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const selected = data?.students.find(row => row.id === selectedId);

  async function invoke(action, payload = {}) {
    const { data: result, error } = await supabase.functions.invoke(import.meta.env.VITE_TEXTBOOK_SUBMISSIONS === 'true' ? 'textbook-teacher-submissions-staging' : import.meta.env.VITE_TEXTBOOK_MANAGED_PANEL === 'true' ? 'textbook-teacher-managed' : 'textbook-teacher-review', { body:{action,...payload} });
    if (error) {
      const details = await error.context?.json?.().catch(() => null);
      throw new Error(details?.error || 'O‘qituvchi xizmatidan javob olinmadi.');
    }
    return result;
  }

  useEffect(() => {
    let active = true;
    invoke('list').then((result) => { if (active) setData(result); },
      (error) => { if (active) setMessage(error.message); });
    return () => { active = false; };
  }, []);

  async function run(action, payload, onSuccess, reload = true) {
    setBusy(true);
    setMessage('');
    try {
      const result = await invoke(action, payload);
      onSuccess(result);
      if (reload) setData(await invoke('list'));
      if (action !== 'delete_preview') setMessage('Amal bajarildi.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  const field = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2';
  const button = 'rounded-lg bg-indigo-700 px-4 py-2 text-white disabled:opacity-50';
  const card = 'space-y-4 rounded-xl border border-slate-200 bg-white p-4';
  return (
    <main className="mx-auto max-w-5xl space-y-4 p-4">
      <h1 className="text-2xl font-bold">O‘qituvchi paneli</h1>
      {!data?.managedAccounts && <p className="text-sm text-slate-700">Preview’da yozish amallari faqat panel yaratgan <code>preview-</code> hisoblarida ishlaydi.</p>}
      {data?.fixtureWrites && <p role="status">Sinov rejimi. Faqat maxsus sinov hisoblarida o‘zgartirish mumkin.</p>}
      {message && <p role="status" className="rounded-lg bg-indigo-50 p-3">{message}</p>}
      {!data ? (!message && <p role="status">Ro‘yxat yuklanmoqda…</p>) : (
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          <section className={card}>
            <h2 className="text-lg font-bold">Sinflar va o‘quvchilar</h2>
            {data.classes.map((c) => (
              <details key={c.id}>
                <summary className="cursor-pointer font-semibold">{c.name} · {data.students.filter(s=>s.class_id===c.id).length}</summary>
                <ul className="mt-2 space-y-1">
                  {data.students.filter(s=>s.class_id===c.id).map(s=>(
                    <li key={s.id}><button type="button" disabled={busy || ((!data.managedAccounts || data.fixtureWrites) && !s.username.startsWith('preview-'))} className="w-full rounded p-2 text-left hover:bg-indigo-50 disabled:text-slate-600"
                      onClick={()=>{setSelectedId(s.id);setLogin(s.username);setPassword('');setImpact(null);setConfirmLogin('');}}>
                      {s.full_name} <span className="text-slate-500">· {s.username}</span>
                    </button></li>
                  ))}
                </ul>
              </details>
            ))}
          </section>
          <section className={card}>
            <h2 className="text-lg font-bold">O‘quvchi qo‘shish</h2>
            <form className="space-y-3" onSubmit={e=>{e.preventDefault();run('create',form,()=>setForm(blank));}}>
              <label className="block">Ism va familiya<input required maxLength={160} className={field} value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})}/></label>
              <label className="block">Login<input required placeholder={data.reviewOnly ? 'preview-review-namuna' : 'preview-namuna'} pattern="[a-z0-9][a-z0-9_\\-]{2,39}" className={field} value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/></label>
              <label className="block">Dastlabki parol<input required type="password" autoComplete="new-password" minLength={8} maxLength={72} className={field} value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>
              <label className="block">Sinf<select required className={field} value={form.class_id} onChange={e=>setForm({...form,class_id:e.target.value})}>
                <option value="">Sinfni tanlang</option>{data.classes.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
              </select></label>
              <button disabled={busy} className={button}>O‘quvchi qo‘shish</button>
            </form>
          </section>
          {selected && <section className={card}>
            <h2 className="text-lg font-bold">{selected.full_name}</h2>
            <form onSubmit={e=>{e.preventDefault();run('rename',{studentId:selected.id,username:login},()=>setImpact(null));}}>
              <label className="block">Yangi login<input required className={field} value={login} onChange={e=>setLogin(e.target.value)} /></label>
              <button disabled={busy} className={button}>Loginni yangilash</button>
            </form>
            <form onSubmit={e=>{e.preventDefault();run('password',{studentId:selected.id,password},()=>setPassword(''),false);}}>
              <label className="block">Yangi parol<input required type="password" minLength={8} maxLength={72} autoComplete="new-password" className={field} value={password} onChange={e=>setPassword(e.target.value)} /></label>
              <button disabled={busy} className={button}>Parolni yangilash</button>
            </form>
            {!data.managedAccounts && !data.deletionDisabled && <button type="button" disabled={busy} className="rounded-lg border border-rose-400 px-3 py-2 text-rose-800"
              onClick={()=>run('delete_preview',{studentId:selected.id},setImpact,false)}>O‘chirish tafsilotlari</button>}
            {impact && <form className="space-y-2 rounded-lg border border-rose-300 p-3" onSubmit={e=>{e.preventDefault();run('delete',{studentId:selected.id,confirmLogin},()=>{setSelectedId('');setImpact(null);setConfirmLogin('');});}}>
              <h3 className="font-bold">O‘chiriladigan ma’lumotlar</h3>
              <p>{impact.hasAuth ? 'Auth hisobi va o‘quvchi profili' : 'O‘quvchi profili'}</p>
              <ul className="list-disc pl-5">{impact.impact.map(row=><li key={row.table}>{impactLabels[row.table]} · {row.count}</li>)}</ul>
              {impact.impact.some(row=>row.count>0) ? <p>Saqlangan ishlari bor hisobni bu paneldan o‘chirib bo‘lmaydi.</p> :
                <><label className="block">Tasdiqlash uchun {impact.username} loginini yozing<input autoComplete="off" className={field} value={confirmLogin} onChange={e=>setConfirmLogin(e.target.value)} /></label>
                  <button disabled={busy||confirmLogin!==impact.username} className="rounded bg-rose-700 px-3 py-2 text-white disabled:opacity-50">O‘chirishni tasdiqlash</button></>}
            </form>}
          </section>}
        </div>
      )}
    </main>
  );
}
