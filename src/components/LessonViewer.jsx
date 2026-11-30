import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, Clock, Target, Lightbulb, AlertTriangle, Code2, CheckCircle2,
  XCircle, HelpCircle, Send, Lock, Eye, EyeOff, Timer, Award
} from 'lucide-react';
import InteractiveLabs from './labs/InteractiveLabs';
import JavaEditor from './JavaEditor';

function RichText({ text }) {
  if (!text) return null;
  // Simple inline formatter for `code` and <b>bold</b>
  const parts = String(text).split(/(`[^`]+`|<b>[^<]+<\/b>|<i>[^<]+<\/i>)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code key={idx} className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 font-mono text-[0.88em]">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('<b>') && part.endsWith('</b>')) {
          return <strong key={idx} className="font-semibold text-slate-900 dark:text-white">{part.slice(3, -4)}</strong>;
        }
        if (part.startsWith('<i>') && part.endsWith('</i>')) {
          return <em key={idx}>{part.slice(3, -4)}</em>;
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}

function seededShuffle(arr, seedStr) {
  const copy = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function LessonViewer({
  lesson,
  user,
  existingSubmission,
  pasteRestricted = false,
  onSubmitWork,
}) {
  const isAdmin = user?.role === 'admin';
  const isBsb = Boolean(lesson?.isBsb);
  const canRetakeBsb = (user?.bsb_retake_lessons || []).includes(lesson?.id);
  const bsbLocked = isBsb && !isAdmin && Boolean(existingSubmission) && !canRetakeBsb;

  const [taskCodes, setTaskCodes] = useState({});
  const [hintsOpen, setHintsOpen] = useState({});
  const [solutionsOpen, setSolutionsOpen] = useState({});
  const [quizAnswers, setQuizAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');

  // BSB 35-min timer
  const [bsbStarted, setBsbStarted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState((lesson?.bsbTimerMinutes || 35) * 60);

  useEffect(() => {
    const initialCodes = {};
    const savedCodes = existingSubmission?.answers_json?.tasks || {};
    (lesson?.tasks || []).forEach((t) => {
      initialCodes[t.id] = savedCodes[t.id] ?? t.starterCode ?? '';
    });
    setTaskCodes(initialCodes);
    setQuizAnswers(existingSubmission?.answers_json?.quiz || {});
    setHintsOpen({});
    setSolutionsOpen({});
    setSubmitMsg('');
    setBsbStarted(!isBsb || isAdmin || Boolean(existingSubmission));
    setSecondsLeft((lesson?.bsbTimerMinutes || 35) * 60);
  }, [lesson?.id, existingSubmission?.id]);

  // Shuffle BSB quiz questions & options deterministically per student
  const preparedQuiz = useMemo(() => {
    const raw = (lesson?.quiz || []).map((q, origIdx) => {
      const opts = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
      const finalOpts = isBsb ? seededShuffle(opts, `${user?.id || 'u'}-${lesson.id}-${origIdx}`) : opts;
      return { ...q, origIdx, shuffledOptions: finalOpts };
    });
    return isBsb ? seededShuffle(raw, `${user?.id || 'u'}-${lesson.id}-qs`) : raw;
  }, [lesson?.id, user?.id, isBsb]);

  useEffect(() => {
    if (!isBsb || !bsbStarted || bsbLocked || isAdmin) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isBsb, bsbStarted, bsbLocked, isAdmin]);

  const testScore = useMemo(() => {
    let correct = 0;
    preparedQuiz.forEach((q) => {
      const chosen = quizAnswers[q.origIdx];
      if (chosen !== undefined && q.shuffledOptions[chosen]?.isCorrect) {
        correct++;
      }
    });
    return preparedQuiz.length ? Math.round((correct / preparedQuiz.length) * 35) : 0;
  }, [preparedQuiz, quizAnswers]);

  const maxTaskScore = useMemo(
    () => (lesson?.tasks || []).reduce((acc, t) => acc + (t.maxScore || 20), 0),
    [lesson?.tasks]
  );

  const handleSubmit = async (auto = false) => {
    if (bsbLocked || submitting) return;
    setSubmitting(true);
    setSubmitMsg('');
    try {
      await onSubmitWork({
        lesson_id: lesson.id,
        answers_json: {
          tasks: taskCodes,
          quiz: quizAnswers,
          auto_submitted: auto,
        },
        test_score: testScore,
        max_score: 35 + maxTaskScore,
      });
      setSubmitMsg(auto ? '⏱️ Vaqt tugadi! Javoblaringiz avtomatik yuborildi.' : '✅ Javoblaringiz muvaffaqiyatli yuborildi!');
    } catch (err) {
      setSubmitMsg('❌ Xatolik: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!lesson) return null;

  const canViewSolutions = isAdmin || existingSubmission?.status === 'graded';
  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (isBsb && !bsbStarted && !isAdmin) {
    return (
      <div className="max-w-2xl mx-auto my-8 p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg text-center space-y-5">
        <div className="inline-flex p-4 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
          <Timer className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold">{lesson.title}</h2>
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
          Ushbu nazorat ishida <strong>15 ta test savoli</strong> va <strong>3 ta amaliy dasturlash masalasi</strong> mavjud.
          Taymerni boshlaganingizdan so‘ng sizda <strong>35 daqiqa</strong> vaqt bo‘ladi va ishni faqat <strong>1 marta</strong> topshirish mumkin.
        </p>
        <button
          onClick={() => setBsbStarted(true)}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md transition"
        >
          Nazorat ishini boshlash (35 daqiqa)
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white p-6 md:p-8 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-mono font-semibold uppercase tracking-wider">
            {lesson.module_title} · {lesson.id}-mavzu
          </span>
          <div className="flex items-center gap-3 text-xs font-medium">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {lesson.duration}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/15">{lesson.type}</span>
          </div>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold mt-4 leading-tight">{lesson.title}</h1>
        {isBsb && !isAdmin && !bsbLocked && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-mono font-bold text-sm">
            <Timer className="w-4 h-4" /> Qolgan vaqt: {formatTime(secondsLeft)}
          </div>
        )}
        {bsbLocked && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-400/20 border border-emerald-300/40 text-emerald-100 text-sm font-semibold">
            <Lock className="w-4 h-4" /> Siz ushbu nazorat ishini topshirgansiz (qayta topshirish uchun o‘qituvchi ruxsati kerak).
          </div>
        )}
      </div>

      {/* Submission feedback banner if graded */}
      {existingSubmission && (
        <div className={`p-4 rounded-2xl border ${existingSubmission.status === 'graded' ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800' : 'bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-800'}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Award className="w-5 h-5 text-emerald-600" />
              {existingSubmission.status === 'graded'
                ? `Baholandi! Test: ${existingSubmission.test_score}/35 · Amaliy: ${existingSubmission.teacher_score}/${maxTaskScore}`
                : `Topshirilgan (Tekshirilmoqda). Test bali: ${existingSubmission.test_score}/35`}
            </div>
            <span className="text-xs text-slate-500">
              {new Date(existingSubmission.submitted_at).toLocaleString('uz-UZ')}
            </span>
          </div>
          {existingSubmission.teacher_feedback && (
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              <strong>O‘qituvchi izohi:</strong> {existingSubmission.teacher_feedback}
            </p>
          )}
        </div>
      )}

      {/* Goals & Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-indigo-500" /> Dars maqsadi
          </h3>
          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
            {lesson.goals?.map((g, i) => <li key={i}>{g}</li>)}
          </ul>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-indigo-500" /> 45 daqiqa taqsimoti
          </h3>
          <div className="space-y-1.5 text-sm">
            {lesson.timeDistribution?.map((t, i) => (
              <div key={i} className="flex justify-between py-1 border-b border-dashed border-slate-200 dark:border-slate-800 last:border-0">
                <span className="text-slate-700 dark:text-slate-300">{t.label}</span>
                <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">{t.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 1. Hayotiy kirish */}
      <section className="p-6 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          1. Hayotiy kirish va «Nima uchun bu bizga kerak?»
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{lesson.intro?.hookTitle}</h2>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed"><RichText text={lesson.intro?.story} /></p>
        <div className="p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/70 dark:border-amber-800/50 text-sm text-slate-700 dark:text-slate-300">
          <strong className="text-amber-800 dark:text-amber-300">Nima uchun kerak? </strong>
          <RichText text={lesson.intro?.whyNeeded} />
        </div>
      </section>

      {/* 2. Nazariya (Step-by-step) */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <BookOpen className="w-5 h-5 text-indigo-600" /> 2. To‘liq, maydalab tushuntirilgan nazariya
        </div>
        {lesson.theory?.map((sec, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white font-mono text-xs">{sec.sn}</span>
              {sec.title}
            </h3>
            {sec.blocks?.map((b, bIdx) => {
              if (b.type === 'p') {
                return <p key={bIdx} className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line"><RichText text={b.text} /></p>;
              }
              if (b.type === 'code') {
                return (
                  <pre key={bIdx} className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-sm overflow-x-auto">
                    <code>{b.code}</code>
                  </pre>
                );
              }
              if (b.type === 'box') {
                const styles = {
                  def: 'bg-blue-50 dark:bg-blue-950/30 border-blue-500 text-blue-950 dark:text-blue-100',
                  tip: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-950 dark:text-emerald-100',
                  warn: 'bg-orange-50 dark:bg-orange-950/30 border-orange-500 text-orange-950 dark:text-orange-100',
                  ex: 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-500 text-indigo-950 dark:text-indigo-100',
                };
                return (
                  <div key={bIdx} className={`p-4 rounded-xl border-l-4 ${styles[b.variant] || styles.def}`}>
                    <div className="font-bold text-xs uppercase tracking-wider mb-1">{b.title}</div>
                    <div className="text-sm leading-relaxed whitespace-pre-line"><RichText text={b.text} /></div>
                  </div>
                );
              }
              if (b.type === 'table') {
                return (
                  <div key={bIdx} className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-100 dark:bg-slate-800 text-xs uppercase">
                        <tr>
                          {b.headers.map((h, hi) => <th key={hi} className="px-4 py-2.5 font-semibold">{h}</th>)}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {b.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => <td key={ci} className="px-4 py-2.5"><RichText text={cell} /></td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              if (b.type === 'svg') {
                return (
                  <figure key={bIdx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/50">
                    <div dangerouslySetInnerHTML={{ __html: b.svg }} />
                    {b.caption && <figcaption className="mt-2 text-xs text-center text-slate-500">{b.caption}</figcaption>}
                  </figure>
                );
              }
              return null;
            })}
          </div>
        ))}
      </section>

      {/* 3. Code Examples + Line-by-line */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-bold">
          <Code2 className="w-5 h-5 text-indigo-600" /> 3. To‘liq Java kodlar va Qatorma-qator tahlil
        </div>
        {lesson.codeExamples?.map((ex, idx) => (
          <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-base">{ex.title}</h3>
            <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs md:text-sm overflow-x-auto">
              <code>{ex.code}</code>
            </pre>
            {ex.output && (
              <div className="p-3 rounded-xl bg-emerald-950/90 text-emerald-300 font-mono text-xs">
                <div className="text-[10px] uppercase text-emerald-500 font-bold mb-1">Konsol natijasi:</div>
                <pre className="whitespace-pre-wrap">{ex.output}</pre>
              </div>
            )}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <div className="font-bold text-xs uppercase text-indigo-600 dark:text-indigo-400">
                🔍 Kod qanday ishlaydi? (Qatorma-qator tahlil)
              </div>
              <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                {ex.lineByLine?.map((l, li) => <li key={li}><RichText text={l} /></li>)}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* 4. Common Mistakes */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-lg font-bold text-orange-600 dark:text-orange-400">
          <AlertTriangle className="w-5 h-5" /> 4. Ko‘p uchraydigan xatolar va Ogohlantirishlar
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lesson.commonMistakes?.map((m, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-orange-200 dark:border-orange-900/50 space-y-2.5">
              <h4 className="font-bold text-sm text-orange-700 dark:text-orange-400">{m.title}</h4>
              <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 font-mono text-xs text-rose-800 dark:text-rose-200 overflow-x-auto">
                <div className="text-[10px] font-bold uppercase mb-1">❌ Xato kod:</div>
                <pre>{m.wrongCode}</pre>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 font-mono text-xs text-emerald-800 dark:text-emerald-200 overflow-x-auto">
                <div className="text-[10px] font-bold uppercase mb-1">✅ To‘g‘ri kod:</div>
                <pre>{m.rightCode}</pre>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400"><RichText text={m.explanation} /></p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Interactive Lab */}
      {lesson.labId && <InteractiveLabs labId={lesson.labId} labTitle={lesson.labTitle} />}

      {/* 6. 5-Tier Practical Tasks + Piston Java Compiler */}
      <section className="space-y-5">
        <div className="text-lg font-bold">
          6. {isBsb ? 'Amaliy dasturlash masalalari' : '5 pog‘onali amaliy dasturlash masalalari'}
        </div>
        {lesson.tasks?.map((task) => (
          <div key={task.id} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                  {task.id}-masala · {task.level}
                </span>
                <h3 className="font-bold text-base">{task.title}</h3>
              </div>
              <span className="text-xs font-mono font-semibold text-slate-500">Maks: {task.maxScore} ball</span>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              <RichText text={task.description} />
            </p>

            {/* Input/Output Table */}
            {task.samples?.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-xs font-mono">
                  <thead className="bg-slate-100 dark:bg-slate-800">
                    <tr>
                      <th className="px-3 py-2 text-left">Kiruvchi ma’lumot (Input)</th>
                      <th className="px-3 py-2 text-left">Kutilayotgan natija (Output)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {task.samples.map((s, si) => (
                      <tr key={si}>
                        <td className="px-3 py-2 whitespace-pre-wrap">{s.input || '(bo‘sh)'}</td>
                        <td className="px-3 py-2 whitespace-pre-wrap text-emerald-700 dark:text-emerald-400 font-semibold">{s.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Hint & Solution buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setHintsOpen((p) => ({ ...p, [task.id]: !p[task.id] }))}
                className="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/60 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 text-xs font-semibold flex items-center gap-1.5"
              >
                <Lightbulb className="w-3.5 h-3.5" /> Bosqichma-bosqich maslahat (Hint)
              </button>

              {canViewSolutions ? (
                <button
                  type="button"
                  onClick={() => setSolutionsOpen((p) => ({ ...p, [task.id]: !p[task.id] }))}
                  className="px-3 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-1.5"
                >
                  {solutionsOpen[task.id] ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  To‘liq yechim va izoh
                </button>
              ) : (
                <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" /> Yechim ish baholangandan so‘ng ochiladi
                </span>
              )}
            </div>

            {hintsOpen[task.id] && (
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                💡 <RichText text={task.hint} />
              </div>
            )}

            {canViewSolutions && solutionsOpen[task.id] && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
                <pre className="p-3 rounded-lg bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto">{task.solutionCode}</pre>
                <p className="text-xs text-emerald-900 dark:text-emerald-200"><RichText text={task.solutionExplanation} /></p>
              </div>
            )}

            <JavaEditor
              draftKey={`draft_${user?.id}_${lesson.id}_${task.id}`}
              starterCode={task.starterCode || ''}
              defaultStdin={task.samples?.[0]?.input || ''}
              value={taskCodes[task.id] ?? task.starterCode ?? ''}
              onChange={(val) => setTaskCodes((prev) => ({ ...prev, [task.id]: val }))}
              pasteRestricted={pasteRestricted && !isAdmin}
              readOnly={bsbLocked}
            />
          </div>
        ))}
      </section>

      {/* 7. Quiz */}
      <section className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            7. {isBsb ? 'Nazorat test savollari (15 ta)' : 'O‘z-o‘zini tekshirish uchun 5 ta tezkor mini-test'}
          </h2>
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
            Test bali: {testScore} / 35
          </span>
        </div>

        <div className="space-y-4">
          {preparedQuiz.map((q, idx) => {
            const chosen = quizAnswers[q.origIdx];
            const showFeedback = !isBsb && chosen !== undefined;
            return (
              <div key={q.origIdx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2.5">
                <div className="font-semibold text-sm">
                  {idx + 1}. <RichText text={q.question} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.shuffledOptions.map((opt, oIdx) => {
                    const isSelected = chosen === oIdx;
                    let cls = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-400';
                    if (isSelected) {
                      if (showFeedback) {
                        cls = opt.isCorrect
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : 'bg-rose-50 border-rose-500 text-rose-800 dark:bg-rose-950/50 dark:text-rose-200';
                      } else {
                        cls = 'bg-indigo-50 border-indigo-500 text-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200';
                      }
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={bsbLocked}
                        onClick={() => setQuizAnswers((p) => ({ ...p, [q.origIdx]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition flex items-center gap-2 ${cls}`}
                      >
                        <span className="font-mono font-bold">{String.fromCharCode(65 + oIdx)})</span>
                        <span>{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
                {showFeedback && (
                  <div className={`text-xs flex items-center gap-1.5 pt-1 ${q.shuffledOptions[chosen]?.isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {q.shuffledOptions[chosen]?.isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Original Terms, Review Questions, Homework */}
      {lesson.originalExtras && (
        <section className="p-6 rounded-2xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4 text-sm">
          {lesson.originalExtras.terms?.length > 0 && (
            <div>
              <h4 className="font-bold uppercase text-xs text-slate-500 mb-2">Muhim atamalar</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {lesson.originalExtras.terms.map((t, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-800">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{t.term}: </span>
                    <span className="text-slate-700 dark:text-slate-300">{t.def}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {lesson.originalExtras.reviewQuestions?.length > 0 && (
            <div>
              <h4 className="font-bold uppercase text-xs text-slate-500 mb-1.5">Nazorat savollari</h4>
              <ol className="list-decimal pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                {lesson.originalExtras.reviewQuestions.map((q, i) => <li key={i}>{q}</li>)}
              </ol>
            </div>
          )}
          {lesson.originalExtras.homework?.length > 0 && (
            <div>
              <h4 className="font-bold uppercase text-xs text-slate-500 mb-1.5">📝 Uyga vazifa</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                {lesson.originalExtras.homework.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Submit bar */}
      {!isAdmin && !bsbLocked && (
        <div className="sticky bottom-4 z-20 p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border border-indigo-200 dark:border-indigo-800 shadow-xl flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm">
            <span className="font-bold">Test bali: {testScore}/35</span>
            {submitMsg && <span className="ml-3 text-xs font-semibold text-indigo-600 dark:text-indigo-400">{submitMsg}</span>}
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={() => handleSubmit(false)}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold text-sm flex items-center gap-2 shadow-md transition"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Yuborilmoqda...' : existingSubmission ? 'Javoblarni yangilash' : 'Javoblarni yuborish'}
          </button>
        </div>
      )}
    </div>
  );
}
