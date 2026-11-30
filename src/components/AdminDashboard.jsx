import React, { useState, useEffect, useMemo } from 'react';
import {
  Users, FileCheck2, BarChart3, Table2, Settings, Download, Upload, Plus, Trash2,
  CheckCircle2, Lock, Unlock, BookOpen, RefreshCw, Database
} from 'lucide-react';
import { LESSONS_META } from '../data/lessonsMeta';
import { loadLesson } from '../data/lessons';
import {
  fetchClasses, createClass, updateClass, fetchUsers, createUser, deleteUser,
  fetchSubmissions, gradeSubmission, allowBsbRetake, subscribeSubmissions, exportFullBackup
} from '../lib/storage';
import LessonViewer from './LessonViewer';

function downloadJson(filename, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminDashboard({ user }) {
  const [classes, setClasses] = useState([]);
  const [users, setUsers] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState('ALL');
  const [activeTab, setActiveTab] = useState('submissions'); // 'stats' | 'submissions' | 'gradebook' | 'manage' | 'preview'

  // Filters & forms
  const [lessonFilter, setLessonFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [manualGrades, setManualGrades] = useState({});
  const [importPreview, setImportPreview] = useState(null);
  const [importing, setImporting] = useState(false);

  // New class / student modal states
  const [newClassName, setNewClassName] = useState('');
  const [newStudent, setNewStudent] = useState({ full_name: '', username: '', password: '', class_id: '' });
  const [previewLessonId, setPreviewLessonId] = useState(1);
  const [previewLessonData, setPreviewLessonData] = useState(null);

  const loadAll = async () => {
    const [cls, usrs, subs] = await Promise.all([
      fetchClasses(),
      fetchUsers(),
      fetchSubmissions(),
    ]);
    setClasses(cls);
    setUsers(usrs);
    setSubmissions(subs);
    if (!newStudent.class_id && cls.length > 0) {
      setNewStudent((p) => ({ ...p, class_id: cls[0].id }));
    }
  };

  useEffect(() => {
    loadAll();
    const unsub = subscribeSubmissions(loadAll);
    return unsub;
  }, []);

  useEffect(() => {
    if (activeTab === 'preview') {
      loadLesson(previewLessonId).then(setPreviewLessonData);
    }
  }, [activeTab, previewLessonId]);

  const students = useMemo(() => users.filter((u) => u.role === 'student'), [users]);
  const classMap = useMemo(() => Object.fromEntries(classes.map((c) => [c.id, c])), [classes]);
  const studentMap = useMemo(() => Object.fromEntries(students.map((s) => [s.id, s])), [students]);

  const filteredStudents = useMemo(
    () => (selectedClassId === 'ALL' ? students : students.filter((s) => s.class_id === selectedClassId)),
    [students, selectedClassId]
  );

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      if (selectedClassId !== 'ALL' && s.class_id !== selectedClassId) return false;
      if (lessonFilter !== 'ALL' && Number(s.lesson_id) !== Number(lessonFilter)) return false;
      if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
      return true;
    });
  }, [submissions, selectedClassId, lessonFilter, statusFilter]);

  // Class comparison & Top-10 Leaderboard
  const classStats = useMemo(() => {
    return classes.map((c) => {
      const cSubs = submissions.filter((s) => s.class_id === c.id);
      const avg = cSubs.length
        ? Math.round(
            cSubs.reduce((acc, s) => acc + (s.test_score || 0) + (s.teacher_score || 0), 0) / cSubs.length
          )
        : 0;
      const cStudents = students.filter((st) => st.class_id === c.id).length;
      return { ...c, avg, subCount: cSubs.length, studentCount: cStudents };
    });
  }, [classes, submissions, students]);

  const top10 = useMemo(() => {
    return filteredStudents
      .map((st) => {
        const mySubs = submissions.filter((s) => s.student_id === st.id);
        const total = mySubs.reduce((acc, s) => acc + (s.test_score || 0) + (s.teacher_score || 0), 0);
        return { ...st, total, completed: mySubs.length };
      })
      .sort((a, b) => b.total - a.total)
      .slice(0, 10);
  }, [filteredStudents, submissions]);

  // Antigravity Batch Export
  const handleBatchExport = async () => {
    const ungraded = filteredSubmissions.filter((s) => s.status === 'submitted');
    if (ungraded.length === 0) {
      alert('Tanlangan filtr bo‘yicha tekshirilmagan (submitted) javoblar topilmadi.');
      return;
    }

    const lessonIds = Array.from(new Set(ungraded.map((s) => Number(s.lesson_id))));
    const lessonsMap = {};
    for (const lid of lessonIds) {
      lessonsMap[lid] = await loadLesson(lid);
    }

    const exportObj = {
      exported_at: new Date().toISOString(),
      class_filter: selectedClassId === 'ALL' ? 'Barcha sinflar' : classMap[selectedClassId]?.name,
      grading_instructions:
        "Siz 8-sinf Informatika fani o'qituvchisi va Java ekspertisiz. Quyidagi har bir submission uchun o'quvchining Java kodlarini namunaviy yechim bilan solishtirib tekshiring. Mantiqiy to'g'rilik, sintaksis va chetki holatlarni hisobga olib, teacher_score (0 dan max_task_score gacha) va o'zbek tilida tushunarli, rag'batlantiruvchi teacher_feedback yozing. Javobni quyidagi JSON formatda qaytaring: { \"results\": [ { \"submission_id\": \"...\", \"teacher_score\": 80, \"teacher_feedback\": \"...\" } ] }",
      submissions: ungraded.map((s) => {
        const lesson = lessonsMap[Number(s.lesson_id)];
        const maxTaskScore = (lesson?.tasks || []).reduce((acc, t) => acc + (t.maxScore || 20), 0);
        return {
          submission_id: s.id,
          student_name: studentMap[s.student_id]?.full_name || 'Noma’lum',
          class_name: classMap[s.class_id]?.name || '—',
          lesson_id: s.lesson_id,
          lesson_title: lesson?.title,
          test_score: s.test_score,
          max_task_score: maxTaskScore,
          tasks: (lesson?.tasks || []).map((t) => ({
            task_id: t.id,
            title: t.title,
            description: t.description,
            max_score: t.maxScore,
            sample_solution: t.solutionCode,
            student_code: s.answers_json?.tasks?.[t.id] || '',
          })),
        };
      }),
    };

    downloadJson('ungraded_submissions.json', exportObj);
  };

  // Antigravity Batch Import
  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        const list = Array.isArray(parsed) ? parsed : parsed.results || [];
        if (!list.length) {
          alert('JSON faylda "results" ro‘yxati topilmadi.');
          return;
        }
        setImportPreview(list);
      } catch {
        alert('Noto‘g‘ri JSON fayl formati!');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const confirmImportGrades = async () => {
    if (!importPreview) return;
    setImporting(true);
    try {
      for (const item of importPreview) {
        if (!item.submission_id) continue;
        await gradeSubmission(item.submission_id, {
          teacher_score: Number(item.teacher_score || 0),
          teacher_feedback: item.teacher_feedback || '',
          graded_by: 'antigravity_import',
        });
      }
      setImportPreview(null);
      await loadAll();
    } catch (err) {
      alert('Import xatoligi: ' + err.message);
    } finally {
      setImporting(false);
    }
  };

  // CSV Gradebook Export
  const handleExportCsv = () => {
    const headers = ['O‘quvchi', 'Sinf', ...LESSONS_META.map((m) => `${m.id}-mavzu`), 'Jami'];
    const rows = filteredStudents.map((st) => {
      let total = 0;
      const cells = LESSONS_META.map((m) => {
        const s = submissions.find((sub) => sub.student_id === st.id && Number(sub.lesson_id) === m.id);
        if (!s) return '0';
        const val = (s.test_score || 0) + (s.teacher_score || 0);
        total += val;
        return String(val);
      });
      return [st.full_name, classMap[st.class_id]?.name || '—', ...cells, String(total)];
    });
    const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `baholar_jurnali_${selectedClassId === 'ALL' ? 'barcha' : classMap[selectedClassId]?.name}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddClass = async () => {
    if (!newClassName.trim()) return;
    try {
      await createClass({ name: newClassName.trim() });
      setNewClassName('');
      await loadAll();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    try {
      await createUser({ ...newStudent, role: 'student' });
      setNewStudent({ full_name: '', username: '', password: '', class_id: newStudent.class_id });
      await loadAll();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleFullBackup = async () => {
    const backup = await exportFullBackup();
    downloadJson(`informatika8_backup_${new Date().toISOString().slice(0, 10)}.json`, backup);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Class Switcher */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-slate-400 mr-1">Sinf tanlash:</span>
          <button
            onClick={() => setSelectedClassId('ALL')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${selectedClassId === 'ALL' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'}`}
          >
            Barcha sinflar
          </button>
          {classes.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedClassId(c.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${selectedClassId === c.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'}`}
            >
              {c.name}
            </button>
          ))}
          <div className="flex items-center gap-1 ml-2">
            <input
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              placeholder="Yangi sinf (8-V)"
              className="w-32 px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
            <button onClick={handleAddClass} className="px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Sinf
            </button>
          </div>
        </div>

        <button onClick={handleFullBackup} className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-semibold flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-indigo-600" /> Full Backup JSON
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'submissions', label: 'Javoblarni tekshirish', icon: FileCheck2 },
          { id: 'stats', label: 'Statistika & Reyting', icon: BarChart3 },
          { id: 'gradebook', label: 'Baholar jurnali', icon: Table2 },
          { id: 'manage', label: 'Sinflar & O‘quvchilar', icon: Users },
          { id: 'preview', label: 'Darslikni ko‘rish (1–21)', icon: BookOpen },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${activeTab === t.id ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'}`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: SUBMISSIONS + ANTIGRAVITY BATCH */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select value={lessonFilter} onChange={(e) => setLessonFilter(e.target.value)} className="px-3 py-1.5 rounded-xl border dark:bg-slate-800 text-xs">
                <option value="ALL">Barcha mavzular</option>
                {LESSONS_META.map((m) => <option key={m.id} value={m.id}>{m.id}. {m.title}</option>)}
              </select>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-1.5 rounded-xl border dark:bg-slate-800 text-xs">
                <option value="ALL">Barcha holatlar</option>
                <option value="submitted">Tekshirilmagan</option>
                <option value="graded">Baholangan</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2">
              <button onClick={handleBatchExport} className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5">
                <Download className="w-4 h-4" /> 🤖 Tekshirilmagan javoblarni yuklab olish (ungraded_submissions.json)
              </button>
              <label className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-4 h-4" /> 📥 Baholarni yuklash (graded_results.json)
                <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
              </label>
            </div>
          </div>

          {filteredSubmissions.length === 0 ? (
            <div className="p-10 text-center rounded-2xl bg-white dark:bg-slate-900 border dark:border-slate-800 text-sm text-slate-500">
              Hozircha topshiriqlar mavjud emas.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSubmissions.map((sub) => {
                const st = studentMap[sub.student_id];
                const cls = classMap[sub.class_id];
                const meta = LESSONS_META.find((m) => m.id === Number(sub.lesson_id));
                const draft = manualGrades[sub.id] || {
                  score: sub.teacher_score ?? '',
                  feedback: sub.teacher_feedback ?? '',
                };

                return (
                  <div key={sub.id} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold mr-2">
                          {cls?.name || '—'}
                        </span>
                        <span className="font-bold text-sm">{st?.full_name || 'Noma’lum'}</span>
                        <span className="text-xs text-slate-500 ml-2">· {meta?.id}-mavzu: {meta?.title}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold">Test: {sub.test_score}/35</span>
                        {sub.status === 'graded' ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-bold">
                            Baholangan ({sub.teacher_score}) · {sub.graded_by}
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 font-bold">
                            Tekshirilmagan
                          </span>
                        )}
                        {meta?.type === 'bsb' && (
                          <button
                            onClick={async () => {
                              await allowBsbRetake(sub.student_id, sub.lesson_id);
                              await loadAll();
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-xs font-semibold flex items-center gap-1"
                            title="BSB ni qayta topshirishga ruxsat berish"
                          >
                            <RefreshCw className="w-3 h-3" /> Qayta ruxsat
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {Object.entries(sub.answers_json?.tasks || {}).map(([tid, code]) => (
                        <div key={tid} className="p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto">
                          <div className="text-[10px] text-indigo-400 font-bold mb-1">{tid}-masala kodi:</div>
                          <pre className="whitespace-pre-wrap">{code || '(yozilmagan)'}</pre>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t dark:border-slate-800">
                      <input
                        type="number"
                        placeholder="Amaliy ball"
                        value={draft.score}
                        onChange={(e) => setManualGrades((p) => ({ ...p, [sub.id]: { ...draft, score: e.target.value } }))}
                        className="w-28 px-3 py-1.5 rounded-xl border dark:bg-slate-800 text-xs font-mono"
                      />
                      <input
                        type="text"
                        placeholder="O‘qituvchi izohi..."
                        value={draft.feedback}
                        onChange={(e) => setManualGrades((p) => ({ ...p, [sub.id]: { ...draft, feedback: e.target.value } }))}
                        className="flex-1 min-w-[200px] px-3 py-1.5 rounded-xl border dark:bg-slate-800 text-xs"
                      />
                      <button
                        onClick={async () => {
                          await gradeSubmission(sub.id, {
                            teacher_score: Number(draft.score || 0),
                            teacher_feedback: draft.feedback,
                            graded_by: 'teacher',
                          });
                          await loadAll();
                        }}
                        className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Saqlash
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: STATS & TOP-10 */}
      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base">Sinflar o‘rtacha ballari taqqoslamasi</h3>
            <div className="space-y-3">
              {classStats.map((cs) => (
                <div key={cs.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm">{cs.name}</div>
                    <div className="text-xs text-slate-500">{cs.studentCount} o‘quvchi · {cs.subCount} topshiriq</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500">O‘rtacha ball</div>
                    <div className="text-xl font-mono font-bold text-indigo-600 dark:text-indigo-400">{cs.avg}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base">Top-10 Reyting jadvali</h3>
            <div className="space-y-2">
              {top10.map((st, idx) => (
                <div key={st.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="font-semibold">{st.full_name}</div>
                      <div className="text-xs text-slate-500">{classMap[st.class_id]?.name || '—'} · {st.completed}/21 mavzu</div>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{st.total} ball</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GRADEBOOK */}
      {activeTab === 'gradebook' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border dark:border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-base">Baholar jurnali (Gradebook)</h3>
            <button onClick={handleExportCsv} className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5">
              <Download className="w-4 h-4" /> Excel / CSV yuklab olish
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="px-3 py-2 sticky left-0 bg-slate-100 dark:bg-slate-800">O‘quvchi</th>
                  <th className="px-2 py-2">Sinf</th>
                  {LESSONS_META.map((m) => <th key={m.id} className="px-2 py-2 text-center">{m.id}</th>)}
                  <th className="px-3 py-2 text-right">Jami</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                {filteredStudents.map((st) => {
                  let total = 0;
                  return (
                    <tr key={st.id}>
                      <td className="px-3 py-2 font-semibold sticky left-0 bg-white dark:bg-slate-900">{st.full_name}</td>
                      <td className="px-2 py-2">{classMap[st.class_id]?.name}</td>
                      {LESSONS_META.map((m) => {
                        const s = submissions.find((sub) => sub.student_id === st.id && Number(sub.lesson_id) === m.id);
                        const val = s ? (s.test_score || 0) + (s.teacher_score || 0) : null;
                        if (val !== null) total += val;
                        return <td key={m.id} className="px-2 py-2 text-center font-mono">{val !== null ? val : '—'}</td>;
                      })}
                      <td className="px-3 py-2 text-right font-mono font-bold text-indigo-600">{total}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: MANAGE CLASSES & STUDENTS */}
      {activeTab === 'manage' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2"><Settings className="w-4 h-4 text-indigo-600" /> Sinflar sozlamalari</h3>
            {classes.map((c) => (
              <div key={c.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border dark:border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold">{c.name}</span>
                  <button
                    onClick={async () => { await updateClass(c.id, { paste_restricted: !c.paste_restricted }); await loadAll(); }}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 ${c.paste_restricted ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 dark:bg-slate-700'}`}
                  >
                    {c.paste_restricted ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    {c.paste_restricted ? 'Ctrl+V Cheklangan' : 'Ctrl+V Ruxsat etilgan'}
                  </button>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span>Ochiq mavzular (1 dan N gacha):</span>
                  <input
                    type="number"
                    min={1}
                    max={21}
                    defaultValue={c.unlocked_until_lesson}
                    onBlur={async (e) => {
                      await updateClass(c.id, { unlocked_until_lesson: Math.max(1, Math.min(21, Number(e.target.value) || 21)) });
                      await loadAll();
                    }}
                    className="w-16 px-2 py-1 rounded border font-mono dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Sinf e’loni:</label>
                  <input
                    type="text"
                    defaultValue={c.announcement}
                    onBlur={async (e) => {
                      await updateClass(c.id, { announcement: e.target.value });
                      await loadAll();
                    }}
                    className="w-full mt-1 px-3 py-1.5 rounded-lg border text-xs dark:bg-slate-900"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base">O‘quvchi qo‘shish va Ro‘yxat</h3>
            <form onSubmit={handleAddStudent} className="grid grid-cols-2 gap-2">
              <input required placeholder="F.I.Sh." value={newStudent.full_name} onChange={(e) => setNewStudent({ ...newStudent, full_name: e.target.value })} className="col-span-2 px-3 py-2 rounded-xl border text-xs dark:bg-slate-800" />
              <input required placeholder="Login" value={newStudent.username} onChange={(e) => setNewStudent({ ...newStudent, username: e.target.value })} className="px-3 py-2 rounded-xl border text-xs dark:bg-slate-800" />
              <input required placeholder="Parol" value={newStudent.password} onChange={(e) => setNewStudent({ ...newStudent, password: e.target.value })} className="px-3 py-2 rounded-xl border text-xs dark:bg-slate-800" />
              <select value={newStudent.class_id} onChange={(e) => setNewStudent({ ...newStudent, class_id: e.target.value })} className="px-3 py-2 rounded-xl border text-xs dark:bg-slate-800">
                {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <button type="submit" className="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Qo‘shish</button>
            </form>

            <div className="space-y-1.5 max-h-80 overflow-y-auto custom-scrollbar">
              {filteredStudents.map((st) => (
                <div key={st.id} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                  <div>
                    <span className="font-bold">{st.full_name}</span>
                    <span className="text-slate-500 ml-2">({st.username} · {classMap[st.class_id]?.name})</span>
                  </div>
                  <button onClick={async () => { if (confirm('O‘chirilsinmi?')) { await deleteUser(st.id); await loadAll(); } }} className="text-rose-500 hover:text-rose-700 p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: LESSON PREVIEW */}
      {activeTab === 'preview' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border dark:border-slate-800 flex items-center gap-3">
            <span className="text-xs font-bold">Mavzuni tanlang:</span>
            <select value={previewLessonId} onChange={(e) => setPreviewLessonId(Number(e.target.value))} className="px-3 py-1.5 rounded-xl border text-sm dark:bg-slate-800">
              {LESSONS_META.map((m) => <option key={m.id} value={m.id}>{m.id}. {m.title}</option>)}
            </select>
          </div>
          {previewLessonData && <LessonViewer lesson={previewLessonData} user={user} />}
        </div>
      )}

      {/* IMPORT PREVIEW MODAL */}
      {importPreview && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border dark:border-slate-700 p-6 space-y-4 max-h-[85vh] flex flex-col">
            <h3 className="text-lg font-bold">Antigravity Baholarini Import Qilish ({importPreview.length} ta)</h3>
            <div className="overflow-y-auto flex-1 space-y-2 pr-1">
              {importPreview.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 text-xs space-y-1">
                  <div className="flex justify-between font-bold">
                    <span>ID: {item.submission_id}</span>
                    <span className="text-emerald-600">Ball: {item.teacher_score}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{item.teacher_feedback}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t dark:border-slate-800">
              <button onClick={() => setImportPreview(null)} className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold">Bekor qilish</button>
              <button onClick={confirmImportGrades} disabled={importing} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">
                {importing ? 'Saqlanmoqda...' : 'Tasdiqlash va Bazaga Yozish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
