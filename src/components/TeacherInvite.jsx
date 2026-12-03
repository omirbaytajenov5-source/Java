import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const invitation = new URLSearchParams(window.location.hash.slice(1)).get('token_hash');
window.history.replaceState(null, '', window.location.pathname);

export default function TeacherInvite() {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);
  const [message, setMessage] = useState('');

  async function accept(event) {
    event.preventDefault();
    if (busy || !invitation) return;
    if (password !== confirmation) {
      setMessage('Parollar bir xil bo‘lishi kerak.');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      const client = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      });
      // Keep a verified session in memory so a temporary update error can be retried.
      const active = sessionClient ?? client;
      if (!sessionClient) {
        const { data, error } = await active.auth.verifyOtp({ type: 'invite', token_hash: invitation });
        if (error || !data.user || data.user.app_metadata?.textbook_teacher_invite !== true) {
          await active.auth.signOut({ scope: 'local' });
          setMessage('Taklif yaroqsiz yoki muddati tugagan. Yangi taklif so‘rang.');
          return;
        }
        sessionClient = active;
      }
      const saved = await active.auth.updateUser({ password });
      if (saved.error) {
        setMessage('Parol saqlanmadi. Talablarni tekshirib, shu sahifada qayta urinib ko‘ring.');
        return;
      }
      await active.auth.signOut({ scope: 'local' });
      sessionClient = null;
      setPassword('');
      setConfirmation('');
      setComplete(true);
    } catch {
      setMessage('Xizmatga ulanishda xato yuz berdi. Qayta urinib ko‘ring.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto mt-12 max-w-lg space-y-5 rounded-2xl border bg-white p-6">
      <h1 className="text-xl font-bold">O‘qituvchi taklifini qabul qilish</h1>
      {complete ? <><p>Parol saqlandi. Profil faollashtirilgach, email orqali kiring.</p><a className="underline" href="/">Kirish sahifasi</a></>
        : invitation ? (
          <form className="space-y-4" onSubmit={accept}>
            <label className="block">Yangi parol<input className="block w-full rounded border p-2" type="password" minLength={12} maxLength={72} required autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} /></label>
            <label className="block">Parolni takrorlang<input className="block w-full rounded border p-2" type="password" minLength={12} maxLength={72} required autoComplete="new-password" value={confirmation} onChange={event => setConfirmation(event.target.value)} /></label>
            <button className="rounded bg-indigo-700 px-4 py-2 text-white" disabled={busy}>Parolni saqlash</button>
          </form>
        ) : <p>Parol o‘rnatish uchun emaildagi shaxsiy taklif havolasini oching.</p>}
      {message && <p role="alert">{message}</p>}
    </main>
  );
}

let sessionClient = null;
