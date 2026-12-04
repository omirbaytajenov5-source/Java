import React, { useEffect, useState } from 'react';
import TextbookLogin from './TextbookLogin';
import { LessonSubmission, SubmissionReview } from './TextbookSubmissions';
import TeacherPanel from './TeacherPanel';
import { LessonReference, LessonSupplement, LessonTheory, RichText } from './LessonReading';
import { LESSONS_META } from '../data/lessonsMeta';
import { textbookConfigured, logoutUser, restoreSession } from '../lib/textbookAuth';

const submissionsEnabled = import.meta.env.VITE_TEXTBOOK_SUBMISSIONS === 'true';

const modules = import.meta.glob([
  '../data/lessons/lesson[0-9]*.js',
  '!../data/lessons/lesson9.js',
  '!../data/lessons/lesson20.js',
]);
const topics = LESSONS_META.filter(({ id }) => modules[`../data/lessons/lesson${id}.js`]);

export default function TextbookApp() {
  const [session, setSession] = useState({ loading: true, user: null });
  const [adminSection,setAdminSection]=useState('works');
  const [id, setId] = useState(topics[0].id);
  const [content, setContent] = useState(null);
  const [failedId, setFailedId] = useState(null);
  const [signOutError, setSignOutError] = useState(false);

  useEffect(() => {
    if (!textbookConfigured) return;
    let active = true;
    const finish = (user) => { if (active) setSession({ loading: false, user }); };
    restoreSession().then(finish, () => finish(null));
    return () => { active = false; };
  }, []);

  const isStudent = session.user?.role === 'student';
  useEffect(() => {
    if (!isStudent) return;
    let active = true;
    modules[`../data/lessons/lesson${id}.js`]().then(
      ({ default: lesson }) => { if (active) setContent(lesson); },
      () => { if (active) setFailedId(id); },
    );
    return () => { active = false; };
  }, [id, isStudent]);

  if (!textbookConfigured) {
    return <p role="alert" className="mx-auto max-w-xl p-6">Kirish xizmati sozlanmagan.</p>;
  }
  if (session.loading) return <p role="status" className="p-6">Sessiya tekshirilmoqda…</p>;
  if (!session.user) {
    return <TextbookLogin onLoginSuccess={(user) => setSession({ loading: false, user })} textbook />;
  }

  async function signOut() {
    try {
      await logoutUser();
      setSignOutError(false);
      setSession({ loading: false, user: null });
    } catch {
      setSignOutError(true);
    }
  }

  const lesson = content?.id === id ? content : null;
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <span className="font-bold">8-sinf Informatika · O‘qish rejimi</span>
          <button onClick={signOut} className="rounded-lg border px-3 py-1.5">Chiqish</button>
        </div>
      </header>
      {signOutError && <p role="alert" className="mx-auto max-w-7xl p-4">Sessiyani yopib bo‘lmadi. Qayta urinib ko‘ring.</p>}
      {session.user.role === 'admin' ? (submissionsEnabled ? <>
        <nav aria-label="O‘qituvchi bo‘limlari" className="mx-auto flex max-w-5xl gap-4 p-4">
          <button aria-pressed={adminSection==='works'} onClick={()=>setAdminSection('works')}>Yuborilgan ishlar</button>
          <button aria-pressed={adminSection==='accounts'} onClick={()=>setAdminSection('accounts')}>Hisoblarni boshqarish</button>
        </nav>
        {adminSection==='works' ? <SubmissionReview /> : <TeacherPanel />}
      </> : <TeacherPanel />) : !isStudent ? (
        <p className="mx-auto max-w-7xl p-4">Darslikni ochish uchun o‘quvchi hisobi bilan kiring.</p>
      ) : (
        <main className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 p-4 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <nav aria-label="Dars mavzulari" className="self-start rounded-2xl border bg-white p-3">
            {topics.map((topic) => (
              <button key={topic.id} onClick={() => { setId(topic.id); setFailedId(null); }}
                aria-current={id === topic.id ? 'true' : undefined}
                className="mb-1 block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-indigo-50 aria-[current=true]:bg-indigo-100 aria-[current=true]:font-bold">
                {topic.id}. {topic.title}
              </button>
            ))}
          </nav>
          <article className="min-w-0 space-y-5">
            {lesson ? (
              <>
                <div className="space-y-3 rounded-2xl bg-indigo-700 p-6 text-white">
                  <h1 className="text-2xl font-bold">{lesson.title}</h1>
                  <ul className="list-disc space-y-1 pl-5">{lesson.goals?.map((goal) => <li key={goal}>{goal}</li>)}</ul>
                </div>
                {lesson.intro && (
                  <section className="space-y-2 rounded-2xl border bg-white p-5">
                    <h2 className="text-lg font-bold">{lesson.intro.hookTitle}</h2>
                    <p><RichText text={lesson.intro.story} /></p>
                    <p><RichText text={lesson.intro.whyNeeded} /></p>
                  </section>
                )}
                {lesson.supplement && <LessonSupplement material={lesson.supplement} />}
                <LessonTheory lesson={lesson} />
                <LessonReference lesson={lesson} />
                {submissionsEnabled && <LessonSubmission key={session.user.id + ':' + id} lesson={lesson} userId={session.user.id} />}
              </>
            ) : failedId === id ? <p role="alert">Mavzu yuklanmadi. Sahifani yangilab ko‘ring.</p>
              : <p role="status">Mavzu yuklanmoqda…</p>}
          </article>
        </main>
      )}
    </div>
  );
}
