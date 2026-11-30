import React, { useState } from 'react';
import { Play, RotateCcw, Plus, Trash2, ArrowRight, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

// 1. ASCII & char Konvertor
function AsciiCharLab() {
  const [charInput, setCharInput] = useState('A');
  const [codeInput, setCodeInput] = useState(65);
  const [caesarText, setCaesarText] = useState('salom');
  const [shift, setShift] = useState(3);

  const ch = charInput ? charInput[0] : 'A';
  const ascii = ch.charCodeAt(0);
  const fromCode = String.fromCharCode(Math.max(32, Math.min(65535, Number(codeInput) || 65)));

  const encrypted = caesarText
    .toLowerCase()
    .split('')
    .map((c) => {
      if (c >= 'a' && c <= 'z') {
        return String.fromCharCode(97 + ((c.charCodeAt(0) - 97 + Number(shift) + 26) % 26));
      }
      return c;
    })
    .join('');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <label className="text-xs font-semibold uppercase text-slate-500">Belgi → ASCII / Unicode</label>
          <div className="flex items-center gap-3 mt-2">
            <input
              type="text"
              maxLength={1}
              value={charInput}
              onChange={(e) => setCharInput(e.target.value)}
              className="w-16 text-center text-2xl font-mono font-bold px-3 py-2 rounded-lg border border-indigo-300 dark:border-indigo-700 bg-indigo-50/50 dark:bg-slate-800"
            />
            <ArrowRight className="w-5 h-5 text-indigo-500" />
            <div className="font-mono text-sm">
              <div>(int) '{ch}' = <span className="text-indigo-600 dark:text-indigo-400 font-bold text-lg">{ascii}</span></div>
              <div className="text-xs text-slate-500">Ikkilik: {ascii.toString(2).padStart(8, '0')}</div>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <label className="text-xs font-semibold uppercase text-slate-500">Son → (char) Konvertatsiya</label>
          <div className="flex items-center gap-3 mt-2">
            <input
              type="number"
              min={32}
              max={126}
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              className="w-24 text-center text-lg font-mono font-bold px-3 py-2 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-slate-800"
            />
            <ArrowRight className="w-5 h-5 text-emerald-500" />
            <div className="font-mono text-sm">
              <div>(char) {codeInput} = <span className="text-emerald-600 dark:text-emerald-400 font-bold text-2xl">'{fromCode}'</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase text-slate-500">Sezar Shifri Simulyatori</span>
          <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">Siljish (k) = {shift}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={caesarText}
            onChange={(e) => setCaesarText(e.target.value)}
            placeholder="So'z kiriting..."
            className="flex-1 min-w-[140px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-sm"
          />
          <input
            type="range"
            min={1}
            max={25}
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            className="w-32"
          />
          <div className="px-3 py-2 rounded-lg bg-indigo-600 text-white font-mono text-sm font-semibold">
            {encrypted || '—'}
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. String Metodlari Sinovxonasi
function StringLab() {
  const [text, setText] = useState('  Informatika Java  ');
  const [subA, setSubA] = useState(0);
  const [subB, setSubB] = useState(4);
  const [search, setSearch] = useState('Java');
  const trimmed = text.trim();
  const safeA = Math.max(0, Math.min(Number(subA) || 0, trimmed.length));
  const safeB = Math.max(safeA, Math.min(Number(subB) || 0, trimmed.length));

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-500">Asl satr (String s):</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500">Qidirilayotgan qism (indexOf / contains):</label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-3 items-center text-xs font-mono">
        <span>substring(</span>
        <input type="number" value={subA} onChange={(e) => setSubA(e.target.value)} className="w-14 px-2 py-1 rounded border dark:bg-slate-900" />
        <span>,</span>
        <input type="number" value={subB} onChange={(e) => setSubB(e.target.value)} className="w-14 px-2 py-1 rounded border dark:bg-slate-900" />
        <span>)</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
          <div className="text-slate-500">s.trim().length()</div>
          <div className="font-bold text-indigo-600 dark:text-indigo-400 text-sm">{trimmed.length}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
          <div className="text-slate-500">substring({safeA}, {safeB})</div>
          <div className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">"{trimmed.slice(safeA, safeB)}"</div>
        </div>
        <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
          <div className="text-slate-500">indexOf("{search}")</div>
          <div className="font-bold text-amber-600 text-sm">{trimmed.indexOf(search)}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
          <div className="text-slate-500">contains("{search}")</div>
          <div className="font-bold text-sm">{String(trimmed.includes(search))}</div>
        </div>
        <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
          <div className="text-slate-500">toUpperCase()</div>
          <div className="font-bold text-sm truncate">"{trimmed.toUpperCase()}"</div>
        </div>
        <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
          <div className="text-slate-500">StringBuilder.reverse()</div>
          <div className="font-bold text-purple-600 dark:text-purple-400 text-sm truncate">"{trimmed.split('').reverse().join('')}"</div>
        </div>
      </div>
    </div>
  );
}

// 3. Call Stack & Scope Simulyatori
function CallStackScopeLab() {
  const [n, setN] = useState(4);
  const [step, setStep] = useState(0);

  const steps = [
    { stack: [`main(): x = ${n}`], msg: `main() boshlandi: x = ${n} (Pass-by-value bilan kublasi(${n}) chaqirilmoqda).` },
    { stack: [`main(): x = ${n}`, `kublasi(son=${n})`], msg: `kublasi(${n}) stekka qo‘yildi. Endi u kvadrat(${n}) ni chaqiradi.` },
    { stack: [`main(): x = ${n}`, `kublasi(son=${n})`, `kvadrat(son=${n})`], msg: `kvadrat(${n}) stek tepasida! Natija: ${n} * ${n} = ${n * n}.` },
    { stack: [`main(): x = ${n}`, `kublasi(son=${n}) -> ${n * n} * ${n}`], msg: `kvadrat() tugadi va stekdan tushdi! kublasi() ${n * n * n} qaytaradi.` },
    { stack: [`main(): natija = ${n * n * n}, x = ${n}`], msg: `Barcha chaqiruvlar tugadi! Asl x = ${n} o‘zgarmadi (Scope va Pass-by-value).` },
  ];

  const cur = steps[step];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          <span>Argument x =</span>
          <input type="number" min={1} max={12} value={n} onChange={(e) => { setN(Number(e.target.value) || 1); setStep(0); }} className="w-16 px-2 py-1 rounded border font-mono dark:bg-slate-900" />
        </div>
        <div className="flex gap-2">
          <button onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold flex items-center gap-1">
            <Play className="w-3.5 h-3.5" /> Keyingi qadam ({step + 1}/{steps.length})
          </button>
          <button onClick={() => setStep(0)} className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-semibold">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
        <div className="text-xs font-semibold text-slate-500 mb-2">Call Stack (Pastdan tepaga):</div>
        <div className="flex flex-col-reverse gap-1.5">
          {cur.stack.map((frame, i) => (
            <div key={i} className={`px-3 py-2 rounded-lg font-mono text-xs border ${i === cur.stack.length - 1 ? 'bg-indigo-50 border-indigo-400 text-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200 font-bold' : 'bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700'}`}>
              {frame}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">{cur.msg}</p>
      </div>
    </div>
  );
}

// 4. Rekursiya Call-Stack Vizualizatori
function RecursionVizLab() {
  const [n, setN] = useState(4);
  const safeN = Math.max(0, Math.min(6, Number(n) || 0));
  const frames = [];
  for (let i = safeN; i >= 0; i--) {
    let val = 1;
    for (let k = 2; k <= i; k++) val *= k;
    frames.push({ arg: i, val, isBase: i === 0 });
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-sm">
        <span>faktorial(n), n =</span>
        <input type="range" min={0} max={6} value={safeN} onChange={(e) => setN(Number(e.target.value))} />
        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{safeN}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
          <div className="text-xs font-semibold text-slate-500 mb-2">1. Pastga tushish (Chaqiruvlar):</div>
          <div className="space-y-1 font-mono text-xs">
            {frames.map((f) => (
              <div key={f.arg} className={`px-2.5 py-1.5 rounded border ${f.isBase ? 'bg-emerald-50 border-emerald-400 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-bold' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}>
                faktorial({f.arg}) {f.isBase ? '→ 1 (Bazaviy holat!)' : `= ${f.arg} × faktorial(${f.arg - 1})`}
              </div>
            ))}
          </div>
        </div>
        <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700">
          <div className="text-xs font-semibold text-slate-500 mb-2">2. Yuqoriga qaytish (Natija yig‘ilishi):</div>
          <div className="space-y-1 font-mono text-xs">
            {[...frames].reverse().map((f) => (
              <div key={f.arg} className="px-2.5 py-1.5 rounded bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
                faktorial({f.arg}) qaytdi: <span className="font-bold text-indigo-600 dark:text-indigo-400">{f.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. Stack (LIFO), Queue (FIFO) va Qavslar Tekshirgich
function StackQueueLab() {
  const [items, setItems] = useState(['10', '20', '30']);
  const [val, setVal] = useState('40');
  const [brackets, setBrackets] = useState('[(a+b)*{c-d}]');

  const checkBrackets = (str) => {
    const st = [];
    for (const c of str) {
      if ('([{'.includes(c)) st.push(c);
      else if (')]}'.includes(c)) {
        if (!st.length) return false;
        const top = st.pop();
        if (!((top === '(' && c === ')') || (top === '[' && c === ']') || (top === '{' && c === '}'))) return false;
      }
    }
    return st.length === 0;
  };
  const bracketsOk = checkBrackets(brackets);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <input value={val} onChange={(e) => setVal(e.target.value)} className="w-24 px-2.5 py-1.5 rounded-lg border font-mono text-sm dark:bg-slate-900" />
        <button onClick={() => { if (val.trim()) setItems([...items, val.trim()]); }} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold flex items-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Push / Offer
        </button>
        <button onClick={() => setItems(items.slice(0, -1))} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold">
          Stack: pop() [Oxiridan]
        </button>
        <button onClick={() => setItems(items.slice(1))} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold">
          Queue: poll() [Boshidan]
        </button>
      </div>
      <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-white dark:bg-slate-900 border dark:border-slate-700 min-h-[54px] items-center">
        {items.length === 0 ? <span className="text-xs text-slate-400">Bo‘sh</span> : items.map((it, idx) => (
          <span key={idx} className="px-3 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-200 font-mono text-sm font-bold border border-indigo-300 dark:border-indigo-700">
            {it}
          </span>
        ))}
      </div>
      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border dark:border-slate-700">
        <label className="text-xs font-semibold text-slate-500">Qavslar Tekshirgich (Stack):</label>
        <div className="flex items-center gap-3 mt-1.5">
          <input value={brackets} onChange={(e) => setBrackets(e.target.value)} className="flex-1 px-3 py-1.5 rounded-lg border font-mono text-sm dark:bg-slate-900" />
          <span className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg ${bracketsOk ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'}`}>
            {bracketsOk ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
            {bracketsOk ? 'To‘g‘ri' : 'Noto‘g‘ri'}
          </span>
        </div>
      </div>
    </div>
  );
}

// 6. LinkedList Tugunlar (Node) Konstruktori
function LinkedListNodeLab() {
  const [nodes, setNodes] = useState(['Ali', 'Vali', 'Salim']);
  const [input, setInput] = useState('Bek');

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} className="w-28 px-2.5 py-1.5 rounded-lg border font-mono text-sm dark:bg-slate-900" />
        <button onClick={() => input.trim() && setNodes([input.trim(), ...nodes])} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold">addFirst</button>
        <button onClick={() => input.trim() && setNodes([...nodes, input.trim()])} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold">addLast</button>
        <button onClick={() => setNodes(nodes.slice(1))} className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold">removeFirst</button>
        <button onClick={() => setNodes(nodes.slice(0, -1))} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold">removeLast</button>
      </div>
      <div className="flex flex-wrap items-center gap-2 p-4 rounded-xl bg-white dark:bg-slate-900 border dark:border-slate-700 overflow-x-auto">
        {nodes.map((node, i) => (
          <React.Fragment key={i}>
            <div className="flex border-2 border-indigo-500 rounded-lg overflow-hidden font-mono text-xs">
              <span className="px-2 py-2 bg-slate-100 dark:bg-slate-800 text-slate-400">prev</span>
              <span className="px-3 py-2 font-bold text-indigo-700 dark:text-indigo-300">{node}</span>
              <span className="px-2 py-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-500">next</span>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
          </React.Fragment>
        ))}
        <span className="font-mono text-xs font-bold text-rose-500">null</span>
      </div>
    </div>
  );
}

// 7. Binary Search & Insertion Sort Vizualizatori
function SearchSortLab() {
  const [arr, setArr] = useState([2, 5, 8, 12, 16, 23, 38, 45, 56, 72]);
  const [target, setTarget] = useState(23);
  const [sortInput, setSortInput] = useState('5, 2, 4, 6, 1, 3');

  // Binary search trace
  const trace = [];
  let l = 0, r = arr.length - 1;
  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    trace.push({ l, r, mid, val: arr[mid] });
    if (arr[mid] === Number(target)) break;
    else if (arr[mid] < Number(target)) l = mid + 1;
    else r = mid - 1;
  }

  const parsedSort = sortInput.split(',').map((s) => parseInt(s.trim(), 10)).filter((x) => !Number.isNaN(x));
  const sortSteps = [];
  const copy = [...parsedSort];
  for (let i = 1; i < copy.length; i++) {
    const key = copy[i];
    let j = i - 1;
    while (j >= 0 && copy[j] > key) {
      copy[j + 1] = copy[j];
      j--;
    }
    copy[j + 1] = key;
    sortSteps.push(`Qadam ${i} (kalit=${key}): [${copy.join(', ')}]`);
  }

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border dark:border-slate-700">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase text-slate-500">Binary Search Qadamlari</span>
          <div className="flex items-center gap-2 text-xs">
            <span>Qidirish:</span>
            <input type="number" value={target} onChange={(e) => setTarget(e.target.value)} className="w-16 px-2 py-1 rounded border font-mono dark:bg-slate-800" />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-2 font-mono text-xs">
          {arr.map((v, idx) => (
            <span key={idx} className={`px-2 py-1 rounded border ${v === Number(target) ? 'bg-emerald-500 text-white border-emerald-600 font-bold' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'}`}>
              [{idx}]:{v}
            </span>
          ))}
        </div>
        <div className="space-y-1 font-mono text-xs">
          {trace.map((t, i) => (
            <div key={i} className="text-slate-600 dark:text-slate-300">
              {i + 1}-qadam: chap={t.l}, o‘ng={t.r}, o‘rta={t.mid} (qiymat={t.val}) → {t.val === Number(target) ? '✅ TOPILDI!' : t.val < Number(target) ? 'o‘ngga' : 'chapga'}
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border dark:border-slate-700">
        <label className="text-xs font-semibold uppercase text-slate-500">Insertion Sort Qadamlari (vergul bilan sonlar):</label>
        <input value={sortInput} onChange={(e) => setSortInput(e.target.value)} className="w-full mt-1 mb-2 px-3 py-1.5 rounded-lg border font-mono text-xs dark:bg-slate-800" />
        <div className="space-y-1 font-mono text-xs text-indigo-700 dark:text-indigo-300">
          {sortSteps.map((s, i) => <div key={i}>{s}</div>)}
        </div>
      </div>
    </div>
  );
}

// 8. Big O Samaradorlik Kalkulyatori
function BigOCalcLab() {
  const [n, setN] = useState(1000);
  const safeN = Math.max(1, Math.min(1000000, Number(n) || 1));

  const rows = [
    { name: 'O(1) — Doimiy', ops: 1, color: 'bg-emerald-500' },
    { name: 'O(log n) — Logarifmik', ops: Math.max(1, Math.round(Math.log2(safeN))), color: 'bg-cyan-500' },
    { name: 'O(n) — Chiziqli', ops: safeN, color: 'bg-indigo-500' },
    { name: 'O(n log n) — Arrays.sort()', ops: Math.round(safeN * Math.max(1, Math.log2(safeN))), color: 'bg-amber-500' },
    { name: 'O(n²) — Kvadratik', ops: safeN * safeN, color: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span>Ma’lumot hajmi n =</span>
        <input type="range" min={10} max={10000} step={10} value={Math.min(10000, safeN)} onChange={(e) => setN(Number(e.target.value))} />
        <input type="number" min={1} max={1000000} value={n} onChange={(e) => setN(e.target.value)} className="w-24 px-2 py-1 rounded border font-mono dark:bg-slate-900" />
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.name} className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-700 flex items-center justify-between text-xs font-mono">
            <span className="font-semibold">{r.name}</span>
            <span className={`px-2.5 py-0.5 rounded-full text-white font-bold ${r.color}`}>
              {r.ops.toLocaleString('uz-UZ')} amal
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function InteractiveLabs({ labId, labTitle }) {
  if (!labId) return null;

  return (
    <div className="my-6 rounded-2xl border-2 border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-950/20 p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="p-2 rounded-xl bg-indigo-600 text-white">
          <Sparkles className="w-4 h-4" />
        </span>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Jonli Interaktiv Laboratoriya
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">{labTitle}</h3>
        </div>
      </div>

      {labId === 'ascii-char' && <AsciiCharLab />}
      {labId === 'string-lab' && <StringLab />}
      {labId === 'call-stack-scope' && <CallStackScopeLab />}
      {labId === 'recursion-viz' && <RecursionVizLab />}
      {labId === 'stack-queue' && <StackQueueLab />}
      {labId === 'linkedlist-node' && <LinkedListNodeLab />}
      {labId === 'search-sort' && <SearchSortLab />}
      {labId === 'big-o-calc' && <BigOCalcLab />}
    </div>
  );
}
