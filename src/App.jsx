import React, { useState, useEffect } from 'react';
import { Sun, Moon, LogOut, GraduationCap } from 'lucide-react';
import { getSavedSession, saveSession, fetchClasses, updateLastActive, getLastActive } from './lib/storage';
import LoginModal from './components/LoginModal';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';

const INACTIVITY_LIMIT_MS = 45 * 60 * 1000; // 45 daqiqa

export default function App() {
  const [user, setUser] = useState(() => getSavedSession());
  const [classes, setClasses] = useState([]);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    if (user) {
      fetchClasses().then(setClasses).catch(() => {});
    }
  }, [user?.id]);

  // 45-minute inactivity auto-logout for student panel
  useEffect(() => {
    if (!user || user.role !== 'student') return;

    const bump = () => updateLastActive();
    window.addEventListener('mousemove', bump);
    window.addEventListener('keydown', bump);
    window.addEventListener('click', bump);

    const interval = setInterval(() => {
      if (Date.now() - getLastActive() > INACTIVITY_LIMIT_MS) {
        saveSession(null);
        setUser(null);
        alert('45 daqiqa harakatsizlik sababli xavfsizlik uchun tizimdan chiqdingiz.');
      }
    }, 30000);

    return () => {
      window.removeEventListener('mousemove', bump);
      window.removeEventListener('keydown', bump);
      window.removeEventListener('click', bump);
      clearInterval(interval);
    };
  }, [user?.id, user?.role]);

  const handleLogin = (loggedInUser) => {
    saveSession(loggedInUser);
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    saveSession(null);
    setUser(null);
  };

  const studentClass = classes.find((c) => c.id === user?.class_id) || null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-xl bg-indigo-600 text-white">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm leading-none">8-sinf Informatika</div>
              <div className="text-[11px] text-slate-500">II-chorak · II bob (1–21-mavzular)</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((d) => !d)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              title="Mavzuni o‘zgartirish"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
            {user && (
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 text-xs font-bold flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Chiqish
              </button>
            )}
          </div>
        </div>
      </header>

      {!user ? (
        <LoginModal onLoginSuccess={handleLogin} />
      ) : user.role === 'admin' ? (
        <AdminDashboard user={user} />
      ) : (
        <StudentDashboard user={user} studentClass={studentClass} />
      )}
    </div>
  );
}
