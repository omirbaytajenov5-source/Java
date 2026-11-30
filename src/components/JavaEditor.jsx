import React, { useState, useRef, useEffect } from 'react';
import { Play, Loader2, Terminal, AlertTriangle, CheckCircle2, RotateCcw, Lock } from 'lucide-react';
import { runJavaCode } from '../lib/pistonApi';

const QUICK_SYMBOLS = [
  { label: '{ }', insert: '{\n    \n}' },
  { label: '( )', insert: '()' },
  { label: '[ ]', insert: '[]' },
  { label: ';', insert: ';' },
  { label: '" "', insert: '""' },
  { label: 'println', insert: 'System.out.println();' },
];

export default function JavaEditor({
  draftKey,
  starterCode = '',
  defaultStdin = '',
  value,
  onChange,
  pasteRestricted = false,
  readOnly = false,
}) {
  const [stdin, setStdin] = useState(defaultStdin);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null);
  const [pasteNotice, setPasteNotice] = useState(false);
  const textareaRef = useRef(null);

  // Auto-save draft to localStorage
  useEffect(() => {
    if (!draftKey || readOnly) return;
    const saved = localStorage.getItem(draftKey);
    if (saved && !value) {
      onChange(saved);
    }
  }, [draftKey]);

  const handleCodeChange = (nextVal) => {
    onChange(nextVal);
    if (draftKey && !readOnly) {
      localStorage.setItem(draftKey, nextVal);
    }
  };

  const handleRun = async () => {
    setRunning(true);
    setResult(null);
    const res = await runJavaCode(value, stdin);
    setResult(res);
    setRunning(false);
  };

  const handleKeyDown = (e) => {
    if (readOnly) return;
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = textareaRef.current;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const updated = value.substring(0, start) + '    ' + value.substring(end);
      handleCodeChange(updated);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    }
  };

  const handlePaste = (e) => {
    if (pasteRestricted && !readOnly) {
      e.preventDefault();
      setPasteNotice(true);
      setTimeout(() => setPasteNotice(false), 3000);
    }
  };

  const insertSymbol = (text) => {
    if (readOnly) return;
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const updated = value.substring(0, start) + text + value.substring(end);
    handleCodeChange(updated);
    el.focus();
  };

  return (
    <div className="space-y-3">
      {/* Quick symbol bar for mobile/tablet */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_SYMBOLS.map((sym) => (
            <button
              key={sym.label}
              type="button"
              disabled={readOnly}
              onClick={() => insertSymbol(sym.insert)}
              className="px-2.5 py-1 rounded-md bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 font-mono text-xs font-semibold disabled:opacity-50"
            >
              {sym.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {pasteRestricted && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
              <Lock className="w-3 h-3" /> Paste cheklangan
            </span>
          )}
          {!readOnly && (
            <button
              type="button"
              onClick={() => handleCodeChange(starterCode)}
              className="text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 flex items-center gap-1"
              title="Boshlang‘ich kodga qaytarish"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Tiklash
            </button>
          )}
        </div>
      </div>

      {pasteNotice && (
        <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-xs text-amber-800 dark:text-amber-300">
          O‘qituvchi ushbu sinf uchun nusxalab qo‘yishni (Ctrl+V) cheklagan. Iltimos, kodni o‘zingiz yozing!
        </div>
      )}

      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => handleCodeChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        readOnly={readOnly}
        rows={10}
        spellCheck={false}
        className="code-editor w-full p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-sm leading-relaxed border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        placeholder="Java kodingizni shu yerga yozing..."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-500 mb-1">
            Kiruvchi ma’lumotlar (Stdin — Scanner uchun):
          </label>
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            rows={2}
            placeholder="Masalan: 5"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs"
          />
        </div>
        <div className="md:pt-5">
          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition"
          >
            {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            Kodni sinab ko‘rish (Ctrl+Enter)
          </button>
        </div>
      </div>

      {result && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-950 text-slate-100 p-4 font-mono text-xs space-y-2">
          <div className="flex items-center gap-2 text-slate-400 text-[11px] uppercase font-bold">
            <Terminal className="w-3.5 h-3.5" /> Konsol natijasi
            {result.ok && <span className="text-emerald-400 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Muvaffaqiyatli</span>}
          </div>

          {result.warning && (
            <div className="p-2.5 rounded-lg bg-amber-950/70 border border-amber-700 text-amber-200 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{result.warning}</span>
            </div>
          )}

          {result.stdout && (
            <pre className="whitespace-pre-wrap text-emerald-300">{result.stdout}</pre>
          )}

          {result.stderr && (
            <pre className="whitespace-pre-wrap text-rose-400">{result.stderr}</pre>
          )}

          {result.uzExplanation && (
            <div className="p-2.5 rounded-lg bg-indigo-950/80 border border-indigo-700 text-indigo-200 font-sans text-xs">
              💡 {result.uzExplanation}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
