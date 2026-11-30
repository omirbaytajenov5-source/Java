import React, { useState, useEffect } from 'react';
import { Lock, CheckCircle2, Clock, Megaphone, BookOpen, Trophy, Loader2 } from 'lucide-react';
import { LESSONS_META } from '../data/lessonsMeta';
import { loadLesson } from '../data/lessons';
import { fetchSubmissions, upsertSubmission, subscribeSubmissions } from '../lib/storage';
import LessonViewer from './LessonViewer';

export default function StudentDashboard({ user, studentClass }) {
  const [selectedId, setSelectedId] = useState(1);
  const [lessonData, setLessonData] = useState(null);
  const [loadingLesson, setLoadingLesson] = useState(true);
  const [submissions, setSubmissions] = useState([]);
  const [viewMode, setViewMode] = useState('lesson'); // 'lesson' | 'grades'

  const unlockedUntil = studentClass?.unlocked_until_lesson ?? 21;

  const refreshSubmissions = async () => {
    const list = await fetchSubmissions({ student_id: user.id });
    setSubmissions(list);
  };

  useEffect(() => {
    refreshSubmissions();
    const unsub = subscribeSubmissions(refreshSubmissions);
    return unsub;
  }, [user.id]);

  useEffect(() => {
    let active = true;
    setLoadingLesson(true);
    loadLesson(selectedId)
      .then((data) => {
        if (active) setLessonData(data);
      })
      .finally(() => {
        if (active) setLoadingLesson(false);
      });
    return () => {
      active = false;
    };
  }, [selectedId]);

  const handleSubmitWork = async (payload) => {
    await upsertSubmission({
      ...payload,
      student_id: user.id,
      class_id: user.class_id,
    });
    await refreshSubmissions();
  };

  const subByLesson = Object.fromEntries(submissions.map((s) => [Number(s.lesson_id), s]));
  const completedCount = submissions.length;
  const totalScore = submissions.reduce(
    (acc, s) => acc + (s.test_score || 0) + (s.teacher_score || 0),
    0
  );

  const modules = Array.from(new Set(LESSONS_META.map((m) => m.module_index))).map((mIdx) => ({
    index: mIdx,
    title: LESSONS_META.find((m) => m.module_index === mIdx)?.module_title,
    items: LESSONS_META.filter((m) => m.module_index === mIdx),
  }));

  const currentSub = subByLesson[selectedId];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar */}
      <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
        {/* Progress card */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-slate-500">{studentClass?.name || 'Sinf'} o‘quvchisi</div>
              <div className="font-bold text-sm">{user.full_name}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500">Jami ball</div>
              <div className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{totalScore}</div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Bajarilgan mavzular</span>
              <span className="font-mono font-semibold">{completedCount} / 21</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all"
                style={{ width: `${Math.round((completedCount / 21) * 100)}%` }}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => setViewMode('lesson')}
              className={`py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 ${viewMode === 'lesson' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Darslar
            </button>
            <button
              onClick={() => setViewMode('grades')}
              className={`py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 ${viewMode === 'grades' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}
            >
              <Trophy className="w-3.5 h-3.5" /> Baholarim
            </button>
          </div>
        </div>

        {/* Lessons list */}
        <div className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-h-[70vh] overflow-y-auto custom-scrollbar space-y-4">
          {modules.map((mod) => (
            <div key={mod.index} className="space-y-1">
              <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {mod.title}
              </div>
              {mod.items.map((item) => {
                const locked = item.id > unlockedUntil;
                const sub = subByLesson[item.id];
                const active = selectedId === item.id && viewMode === 'lesson';
                return (
                  <button
                    key={item.id}
                    disabled={locked}
                    onClick={() => {
                      setSelectedId(item.id);
                      setViewMode('lesson');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs transition flex items-start gap-2.5 ${
                      active
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : locked
                        ? 'opacity-45 cursor-not-allowed text-slate-400'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span className={`font-mono font-bold shrink-0 mt-0.5 ${active ? 'text-indigo-200' : 'text-indigo-600 dark:text-indigo-400'}`}>
                      {String(item.id).padStart(2, '0')}
                    </span>
                    <span className="flex-1 line-clamp-2 font-medium">{item.title}</span>
                    {locked ? (
                      <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    ) : sub?.status === 'graded' ? (
                      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${active ? 'text-emerald-300' : 'text-emerald-500'}`} />
                    ) : sub ? (
                      <Clock className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${active ? 'text-amber-200' : 'text-amber-500'}`} />
                    ) : null}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:col-span-8 xl:col-span-9 space-y-5">
        {studentClass?.announcement && (
          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 flex items-start gap-3">
            <Megaphone className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-sm text-indigo-950 dark:text-indigo-100">
              <strong className="font-bold">{studentClass.name} e’loni: </strong>
              {studentClass.announcement}
            </div>
          </div>
        )}

        {viewMode === 'grades' ? (
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-xl font-bold">Mening baholarim jurnali</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-100 dark:bg-slate-800 text-xs uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Mavzu</th>
                    <th className="px-4 py-2.5">Holat</th>
                    <th className="px-4 py-2.5">Test</th>
                    <th className="px-4 py-2.5">Amaliy</th>
                    <th className="px-4 py-2.5">Jami</th>
                    <th className="px-4 py-2.5">Izoh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {LESSONS_META.map((m) => {
                    const s = subByLesson[m.id];
                    const total = s ? (s.test_score || 0) + (s.teacher_score || 0) : 0;
                    return (
                      <tr key={m.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="px-4 py-2.5 font-medium">{m.id}. {m.title}</td>
                        <td className="px-4 py-2.5 text-xs">
                          {!s ? (
                            <span className="text-slate-400">Topshirilmagan</span>
                          ) : s.status === 'graded' ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-semibold">Baholangan</span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 font-semibold">Kutilmoqda</span>
                          )}
                        </td>
                        <td className="px-4 py-2.5 font-mono">{s ? `${s.test_score}/35` : '—'}</td>
                        <td className="px-4 py-2.5 font-mono">{s?.teacher_score != null ? s.teacher_score : '—'}</td>
                        <td className="px-4 py-2.5 font-mono font-bold text-indigo-600 dark:text-indigo-400">{s ? `${total}/${s.max_score}` : '—'}</td>
                        <td className="px-4 py-2.5 text-xs text-slate-500">{s?.teacher_feedback || '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : loadingLesson ? (
          <div className="p-16 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-3 text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            <span className="text-sm font-medium">{selectedId}-mavzu yuklanmoqda...</span>
          </div>
        ) : (
          <LessonViewer
            lesson={lessonData}
            user={user}
            existingSubmission={currentSub}
            pasteRestricted={Boolean(studentClass?.paste_restricted)}
            onSubmitWork={handleSubmitWork}
          />
        )}
      </main>
    </div>
  );
}
