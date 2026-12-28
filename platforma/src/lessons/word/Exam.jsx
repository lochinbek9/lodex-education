import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { marked } from 'marked';
import { useEditor } from '@tiptap/react';
import Icon from '../../components/Icon.jsx';
import { courseLessons } from '../../data/courses.js';
import { useI18n } from '../../i18n/index.jsx';
import { saveFile } from './fayl.js';
import { take } from './commands.js';
import { extensions, INPUT_RULES } from './schema.js';
import WordEditor from './WordEditor.jsx';

const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const inline = s => ({ __html: marked.parseInline(s) });

function Sheet({ file, start, w, onDoc }) {
  const { t } = useI18n();
  const ed = useRef(null);
  const editor = useEditor({
    extensions: extensions(), content: start, enableInputRules: INPUT_RULES, enablePasteRules: false,
    editorProps: {
      handleDOMEvents: Object.fromEntries(['copy', 'cut'].map(k => [k, () => { take(ed.current); return false; }])),
      attributes: { 'aria-label': t('word.page'), spellcheck: 'false', lang: 'uz' },
    },
    onUpdate: ({ editor: e }) => onDoc(e.getJSON()),
  }, []);
  ed.current = editor;
  if (!editor) return null;
  return <WordEditor editor={editor} w={w} t={t} busy={false} hint={null} fileName={file} onSave={(raw, kind) => saveFile(editor.getJSON(), raw, kind)} onPrint={() => {}} onPdf={() => {}} onMerge={() => {}} />;
}

// Imtihon: vaqt soat bo'yicha o'tadi (sahifa yopilsa ham), ustoz yo'q, natija faqat topshirilgandan keyin
export default function Exam({ exam, w, saved, onStore, onComplete, done }) {
  const { t, findCourse } = useI18n();
  const { slug } = useParams();
  const [run, setRun] = useState(saved);          // { start, docs } — ketyapti, { result } — topshirilgan
  const [at, setAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const docs = useRef(saved?.docs);
  const timer = useRef(null);
  const total = exam.docs.reduce((n, d) => n + d.items.length, 0), limit = exam.minutes * 60;
  const on = !!run?.start, rest = on ? Math.max(0, limit - Math.floor((now - run.start) / 1000)) : 0;

  const begin = () => { docs.current = exam.docs.map(d => d.doc); const x = { start: Date.now(), docs: docs.current }; setAt(0); setNow(Date.now()); setRun(x); onStore(x); };
  const finish = late => {
    clearTimeout(timer.current);
    const marks = exam.docs.map((d, i) => d.items.map(it => { try { return !!it.check({ doc: docs.current[i] }); } catch { return false; } }));
    const got = marks.flat().filter(Boolean).length, percent = Math.round((got / total) * 100);
    const x = { result: { marks, got, percent, late, seconds: Math.min(limit, Math.floor((Date.now() - run.start) / 1000)) } };
    setRun(x); onStore(x);
    if (percent >= exam.pass) onComplete({ score: percent });
  };
  useEffect(() => {
    if (!on) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [on]);
  useEffect(() => { if (on && rest === 0) finish(true); }, [on, rest]);
  // Sahifadan chiqilganda oxirgi yozilganlar ham saqlanadi
  const latest = useRef(null);
  latest.current = on ? () => onStore({ start: run.start, docs: docs.current }) : null;
  useEffect(() => { const keep = () => latest.current?.(); window.addEventListener('pagehide', keep); return () => { window.removeEventListener('pagehide', keep); clearTimeout(timer.current); keep(); }; }, []);
  const onDoc = json => { docs.current = docs.current.map((d, i) => (i === at ? json : d)); clearTimeout(timer.current); timer.current = setTimeout(() => latest.current?.(), 500); };

  if (!on) {
    const r = run?.result, passed = r && r.percent >= exam.pass, titles = Object.fromEntries(courseLessons(findCourse(slug)).map(l => [l.id, l.title]));
    return (
      <div className="mt-4 max-w-3xl">
        {r && (
          <section className="card p-5" aria-live="polite">
            <h3 className="text-lg font-bold">{t('word.exam.score', { got: r.got, total, percent: r.percent })}</h3>
            <p className={`mt-1 font-semibold ${passed ? 'text-emerald-800' : 'text-amber-800'}`}>{t(passed ? 'word.exam.passed' : 'word.exam.failed', { pass: exam.pass })}</p>
            <p className="mt-1 text-sm text-ink-soft">{t(r.late ? 'word.exam.late' : 'word.exam.time', { a: clock(r.seconds) })}</p>
            {exam.docs.map((d, i) => (
              <div key={d.name} className="mt-5">
                <h4 className="font-semibold">{d.name}: {r.marks[i].filter(Boolean).length}/{d.items.length}</h4>
                <ul className="mt-2 space-y-2 text-sm leading-6">
                  {d.items.map((it, j) => (
                    <li key={it.say} className="flex gap-2">
                      <Icon name={r.marks[i][j] ? 'check' : 'close'} className={`mt-1 h-4 w-4 shrink-0 ${r.marks[i][j] ? 'text-emerald-600' : 'text-amber-700'}`} strokeWidth={3} />
                      <span><span className="sr-only">{t(r.marks[i][j] ? 'word.yes' : 'word.no')}: </span><span dangerouslySetInnerHTML={inline(it.say)} />{!r.marks[i][j] && <span className="block text-xs">{t('word.exam.repeat')} <Link className="link" to={`/kurslar/${slug}/dars/${it.look}`}>{titles[it.look]}</Link></span>}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}
        <section className={`card p-5 ${r ? 'mt-4' : ''}`}>
          <h3 className="font-bold">{t(r ? 'word.exam.againTitle' : 'word.exam.rules')}</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{t('word.exam.list', { minutes: exam.minutes, docs: exam.docs.length, total, pass: exam.pass }).map(x => <li key={x}>{x}</li>)}</ul>
          <button className="btn-primary mt-4 px-6 py-2" onClick={begin}>{t(r || done ? 'word.exam.again' : 'word.exam.start')}</button>
        </section>
      </div>
    );
  }
  const d = exam.docs[at];
  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <div className="card self-start p-4 lg:sticky lg:top-24">
        <div className={`flex items-center justify-between text-sm font-semibold ${rest < 300 ? 'text-amber-800' : ''}`}><span>{t('word.exam.left')}</span><span className="text-lg tabular-nums" role="timer">{clock(rest)}</span></div>
        {rest < 300 && <p className="sr-only" role="status">{t('word.exam.soon')}</p>}
        <div className="mt-3 space-y-1" role="group" aria-label={t('word.exam.docs')}>
          {exam.docs.map((x, i) => <button key={x.name} aria-pressed={i === at} className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${i === at ? 'bg-brand-600 text-white' : 'border border-slate-200 hover:bg-slate-50'}`} onClick={() => { latest.current(); setAt(i); }}>{i + 1}. {x.name}</button>)}
        </div>
        <p className="mt-4 text-sm leading-6" dangerouslySetInnerHTML={inline(d.say)} />
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-6">{d.items.map(it => <li key={it.say} dangerouslySetInnerHTML={inline(it.say)} />)}</ol>
        <button className="btn-primary mt-4 w-full py-2" onClick={() => window.confirm(t('word.exam.sure')) && finish(false)}>{t('word.exam.finish')}</button>
      </div>
      <div className="min-w-0"><Sheet key={`${run.start}-${at}`} file={d.name} start={docs.current[at]} w={w} onDoc={onDoc} /></div>
    </div>
  );
}
