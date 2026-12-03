import React from 'react';
import { BookOpen } from 'lucide-react';
import { LESSON_REVIEW } from '../data/lessonReview';

export function RichText({ text }) {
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

function StudySample({ input, output, outputLabel = 'Kutiladigan natija' }) {
  return (
    <dl className="grid min-w-0 gap-3 sm:grid-cols-2">
      <div className="min-w-0">
        <dt className="text-sm font-bold">Kirish</dt>
        <dd>{input === undefined
          ? <p className="mt-1 text-sm">Kirish talab qilinmaydi.</p>
          : <pre className="mt-1 overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-800">{input}</pre>}</dd>
      </div>
      <div className="min-w-0">
        <dt className="text-sm font-bold">{outputLabel}</dt>
        <dd><pre className="mt-1 overflow-x-auto rounded-lg bg-slate-100 p-3 text-sm dark:bg-slate-800">{output}</pre></dd>
      </div>
    </dl>
  );
}

export function LessonSupplement({ material }) {
  const examples = material.examples ?? [
    { title: 'Qiymatlarni kuzatish', code: material.code, output: material.output, explanation: material.explanation },
    material.workedExample,
  ];
  return (
    <section className="min-w-0 space-y-6 rounded-2xl border border-indigo-200 bg-white p-6 text-slate-700 dark:border-indigo-900 dark:bg-slate-900 dark:text-slate-300">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">Qo‘shimcha tushuntirish</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400">Platformada mustaqil o‘rganish uchun tayyorlangan material.</p>
      <div className="space-y-2">
        <h3 className="font-bold">Dars maqsadi</h3>
        <p>{material.goal}</p>
        <h4 className="font-semibold">Dars oxirida nimalarni bajara olasiz?</h4>
        <ul className="list-disc space-y-1 pl-5">
          {material.outcomes.map((outcome) => <li key={outcome}><RichText text={outcome} /></li>)}
        </ul>
      </div>
      {material.sections ? (
        <div className="space-y-5">
          {material.sections.map(({ title, paragraphs }, index) => (
            <section key={title} className="space-y-2">
              <h3 className="font-bold">{index + 1}. {title}</h3>
              {paragraphs.map((paragraph) => <p key={paragraph}><RichText text={paragraph} /></p>)}
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <h3 className="font-bold">{material.title}</h3>
          <p><RichText text={material.theory} /></p>
          <p><strong>Hayotiy misol.</strong> {material.everyday}</p>
          <h4 className="font-semibold">Asosiy tushunchalar</h4>
          <ul className="list-disc space-y-1 pl-5">
            {material.terms.map((term) => <li key={term}><RichText text={term} /></li>)}
          </ul>
          <h4 className="font-semibold">Sintaksis va qadamlar</h4>
          <p><RichText text={material.syntax} /></p>
          <p><RichText text={material.step} /></p>
          <div className="rounded-lg bg-amber-50 p-3 dark:bg-amber-950/40">
            <h4 className="font-semibold">Ko‘p uchraydigan xato</h4>
            <p><RichText text={material.mistake} /></p>
          </div>
        </div>
      )}
      <div className="min-w-0 space-y-4">
        <h3 className="font-bold">Java misollari</h3>
        <p className="text-sm">Har bir dasturni alohida Main.java faylida yoki Java muharririda ishga tushiring.</p>
        {examples.map((example, index) => (
          <article key={example.title} className="min-w-0 space-y-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <h4 className="font-bold">{index + 1}-misol. {example.title}</h4>
            <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-100"><code>{example.code}</code></pre>
            <StudySample input={example.input} output={example.output} />
            {example.steps ? (
              <div className="space-y-1">
                <h5 className="font-semibold">Bajarilish qadamlari</h5>
                <ol className="list-decimal space-y-1 pl-5">
                  {example.steps.map((step) => <li key={step}><RichText text={step} /></li>)}
                </ol>
              </div>
            ) : <p><RichText text={example.explanation} /></p>}
          </article>
        ))}
      </div>
      <div className="space-y-3">
        <h3 className="font-bold">Mustaqil mashqlar</h3>
        <ol className="space-y-3">
          {material.practice.map(({ level, title, text, constraints, samples, input, output }) => (
            <li key={level} className="min-w-0 space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
              <h4 className="font-semibold">{level}{title && (' — ' + title)}</h4>
              <p><RichText text={text} /></p>
              {constraints && <p><strong>Cheklovlar.</strong> <RichText text={constraints} /></p>}
              {samples ? samples.map((sample, index) => (
                <div key={sample.input} className="space-y-1 border-t border-slate-200 pt-2 dark:border-slate-700">
                  <h5 className="text-sm font-semibold">{index + 1}-namuna</h5>
                  <StudySample input={sample.input} output={sample.output} outputLabel="Chiqish namunasi" />
                </div>
              )) : <StudySample input={input} output={output} outputLabel="Chiqish namunasi" />}
            </li>
          ))}
        </ol>
      </div>
      <div className="space-y-2">
        <h3 className="font-bold">Qisqa takrorlash</h3>
        <p><RichText text={material.recap} /></p>
        <h4 className="font-semibold">Mustahkamlash savollari</h4>
        <ol className="list-decimal space-y-1 pl-5">
          {material.questions.map((question) => <li key={question}><RichText text={question} /></li>)}
        </ol>
      </div>
      <div className="rounded-lg bg-indigo-50 p-3 dark:bg-indigo-950/40">
        <h3 className="font-bold">BSBga tayyorgarlik</h3>
        <p><RichText text={material.readiness} /></p>
      </div>
    </section>
  );
}

export function LessonTheory({ lesson }) {
  return (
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
                <figure key={bIdx} className="space-y-1">
                  <figcaption className="text-sm text-slate-600 dark:text-slate-400">{b.title || 'Java kodi parchasi'}</figcaption>
                  <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 font-mono text-sm overflow-x-auto"><code>{b.code}</code></pre>
                </figure>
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
  );
}

const codeStyle = 'min-w-0 overflow-x-auto rounded-xl bg-slate-950 p-3 text-sm text-slate-100';
const cardStyle = 'min-w-0 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5';

export function LessonReference({ lesson }) {
  const review = LESSON_REVIEW[lesson.id];
  return (
    <>
      <section aria-labelledby="reference-examples" className="space-y-3">
        <h2 id="reference-examples" className="text-xl font-bold">To‘liq Java kodlari va qatorma-qator tahlil</h2>
        <p className="text-sm"><RichText text={review.summary} /></p>
        {lesson.codeExamples.map(({ title, code, output, lineByLine }, index) => (
          <div key={title} className={cardStyle}>
            <h3 className="font-bold">{title}</h3>
            <pre className={codeStyle}><code>{code}</code></pre>
            {output !== undefined && (
              <div>
                <h4 className="text-sm font-bold">Konsol natijasi</h4>
                <pre className="mt-1 whitespace-pre-wrap break-words rounded-lg bg-slate-100 p-3 text-sm">
                  {output === '' ? '(bo‘sh qator)' : output}
                </pre>
              </div>
            )}
            {lineByLine?.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-bold">Kod qanday ishlaydi?</h4>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {lineByLine.map((line, index) => <li key={index}><RichText text={line} /></li>)}
                </ul>
              </div>
            )}
          </div>
        ))}
      </section>

      <section aria-labelledby="reference-mistakes" className="space-y-3">
        <h2 id="reference-mistakes" className="text-xl font-bold">Ko‘p uchraydigan xatolar</h2>
        {lesson.commonMistakes.map(({ title, wrongCode, rightCode, explanation }) => (
          <div key={title} className={cardStyle}>
            <h3 className="font-bold">{title}</h3>
            <div className="grid min-w-0 gap-3 md:grid-cols-2">
              <div className="min-w-0">
                <h4 className="mb-1 text-sm font-bold text-rose-800">Xato kod</h4>
                <pre className={codeStyle}><code>{wrongCode}</code></pre>
              </div>
              <div className="min-w-0">
                <h4 className="mb-1 text-sm font-bold text-emerald-800">To‘g‘ri kod</h4>
                <pre className={codeStyle}><code>{rightCode}</code></pre>
              </div>
            </div>
            <p className="text-sm"><RichText text={explanation} /></p>
          </div>
        ))}
      </section>

      <section aria-labelledby="reference-tasks" className="space-y-3">
        <h2 id="reference-tasks" className="text-xl font-bold">5 pog‘onali amaliy dasturlash masalalari</h2>
        {lesson.tasks.map((task) => (
          <div key={task.id} className={cardStyle}>
            <p className="text-sm font-semibold text-indigo-700">{task.id}-masala · {task.level} · Maksimal {task.maxScore} ball</p>
            <h3 className="font-bold">{task.title}</h3>
            <p className="whitespace-pre-line break-words text-sm"><RichText text={task.description} /></p>
            {task.debugNote && (
              <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">
                <strong>Ataylab xato berilgan mashq.</strong> {task.debugNote}
              </p>
            )}
            {task.samples?.map(({ input, output }, index) => (
              <div key={index}>
                <h4 className="mb-1 text-sm font-semibold">{index + 1}-namuna</h4>
                <StudySample input={input?.trim() ? input : input ? '(faqat bo‘sh joy)' : '(bo‘sh)'}
                  output={output === '' ? '(bo‘sh qator)' : output} outputLabel="Chiqish namunasi" />
              </div>
            ))}
            {task.starterCode && (
              <div>
                <h4 className="mb-1 text-sm font-bold">Boshlang‘ich Java kodi</h4>
                <pre className={codeStyle}><code>{task.starterCode}</code></pre>
              </div>
            )}
            {task.hint && (
              <details className="rounded-lg bg-indigo-50 p-3 text-sm">
                <summary className="cursor-pointer font-semibold">Maslahat</summary>
                <p className="mt-2"><RichText text={task.hint} /></p>
              </details>
            )}
          </div>
        ))}
      </section>
      <section aria-labelledby="lesson-self-check" className={cardStyle}>
        <h2 id="lesson-self-check" className="text-xl font-bold">O‘zingizni tekshiring</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm">
          {review.questions.map((question) => <li key={question}><RichText text={question} /></li>)}
        </ol>
      </section>
    </>
  );
}
