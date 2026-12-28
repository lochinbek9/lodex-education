import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';
import { Extension } from '@tiptap/core';
import { useEditor } from '@tiptap/react';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import Icon from '../components/Icon.jsx';
import { GUEST } from '../api/guest.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useI18n } from '../i18n/index.jsx';
import { wrapTables } from './python/markdown.js';
import { cellsBetween, findText, place, placed, pocket, take } from './word/commands.js';
import { NAMES } from './word/ribbon.js';
import { extensions, INPUT_RULES } from './word/schema.js';
import WordEditor from './word/WordEditor.jsx';
import { askAi } from '../api/ai.js';
import AskTutor, { agreed, Consent, useProvider } from './word/AskTutor.jsx';
import { saveFile } from './word/fayl.js';
import { play } from './word/player.js';
import { hush, speak, voiced, VOICES } from './word/ovoz.js';
import { BigHow, TouchGuide, useDevice } from './word/Touchpad.jsx';
import { aims, attempt, describe, diff, goalLeft, left, plan } from './word/tasks.js';
import SelfCheck from './word/SelfCheck.jsx';
import Exam from './word/Exam.jsx';
import { Spinner } from '../components/ui.jsx';

const LANG_KEY = 'lodex:word:til';   // o'quvchining Word'i qaysi tilda
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const write = (key, v) => { try { v == null ? localStorage.removeItem(key) : localStorage.setItem(key, JSON.stringify(v)); } catch { /* xotira yo'q */ } };
const NO_ACTS = { saved: false, printed: null, pdf: null, merged: null };   // hujjatni o'zgartirmaydigan amallar
const plain = s => s.replace(/[*`]/g, '');
const named = (text, w) => text.replace(/\{(\w+)\}/g, (_, id) => NAMES[id]?.[w] ?? id);

// Belgilanishi yoki bosilishi kerak bo'lgan matnni varaqda yoritadi
const joyKey = new PluginKey('joy');
const Joy = Extension.create({
  name: 'joy',
  addProseMirrorPlugins: () => [new Plugin({
    key: joyKey,
    state: { init: () => null, apply: (tr, old) => { const m = tr.getMeta(joyKey); return m === undefined ? old : m.step; } },
    props: {
      decorations(state) {
        const step = joyKey.getState(state);
        if (!step || placed(state, step)) return null;
        const p = place(state.doc, step);
        if (!p) return null;
        const cells = [];
        if (step.cells) cellsBetween(state.doc, p).forEach(([pos, n]) => cells.push(Decoration.node(pos, pos + n.nodeSize, { class: 'w-joy' })));
        return DecorationSet.create(state.doc, step.cells ? cells : [Decoration.inline(p.from, p.to, { class: 'w-joy' })]);
      },
    },
  })],
});

const VOICE = 'lodex:word:ovoz';   // ustoz kimning ovozida gapiradi; false — ovozsiz
const AUTO = 'lodex:word:ustoz';   // har qadamni avval ustoz ko'rsatsinmi
// Qolgan farqni odam tilida aytadi: «E'LON»: o'lchami — hozir 12, kerak 16. Bir matnga tegishli farqlar bitta qatorda
const BUTTON = { left: 'sLeft', center: 'sCenter', right: 'sRight', justify: 'sJustify', bulletList: 'bullets', orderedList: 'numbers' };
const LEADERS = { none: 'ld_none', dot: 'ld_dot', dash: 'ld_dash', line: 'ld_line' };
function tell(list, t, w) {
  const val = (v, what) => {
    if (what === 'tabs') return v.length ? v.map(x => `${String(x.pos).replace('.', ',')} sm, «${NAMES[BUTTON[x.align]][w]}», «${NAMES[LEADERS[x.leader]][w]}»`).join(' + ') : t('word.diff.off');
    if (what === 'style') return `«${NAMES[`s_${v}`][w]}»`;
    if (what === 'pageNum' && v) return `«${NAMES[`pn_${v}`][w]}»`;
    if (what === 'fmt') return NAMES[`fm_${v || 'arabic'}`][w];
    if (what === 'math') return v || t('word.diff.off');
    if (what === 'toc' || what.startsWith('tof.')) return t(`word.diff.tocState.${v}`);
    if (typeof v === 'string' && (what === 'header' || what === 'footer') && v) return `«${v}»`;
    if (what === 'mailType' && v) return `«${NAMES[`ms_${v}`][w]}»`;
    if (what === 'mailList' && v) return NAMES[`li_${v}`][w];
    if (what === 'lang') return NAMES[`lg_${v}`][w];
    if (what === 'view') return `«${NAMES[`vw_${v}`][w]}»`;
    if (what === 'protect' && v) return `«${NAMES[`pr_${v}`][w]}»`;
    if (v === true) return t('word.diff.on');
    if (v === false || v == null || v === '') return t('word.diff.off');
    if (BUTTON[v]) return `«${NAMES[BUTTON[v]][w]}»`;
    return String(v).startsWith('#') ? t('word.diff.colored') : String(v).replace(/^(\d+)\.(\d+)$/, '$1,$2');
  };
  const by = new Map();
  for (const d of list) by.set(d.text, [...(by.get(d.text) || []), ['newPage', 'merge'].includes(d.what) ? t(`word.diff.${d.what}${d.want ? '' : 'Off'}`) : ['spaces', 'order', 'mfield'].includes(d.what) ? t(`word.diff.${d.what}`) : `${t(`word.diff.${d.what.replace('sheet.', '')}`)} — ${t('word.diff.is', { have: val(d.have, d.what), want: val(d.want, d.what) })}`]);
  return [...by].map(([text, parts]) => `${text.startsWith('section:') ? `${NAMES.section[w]} ${text.slice(8)}: ` : text.startsWith('style:') ? `${t('word.diff.sheet', { a: NAMES[`s_${text.slice(6)}`][w] })}: ` : text ? `«${text.length > 45 ? `${text.slice(0, 42)}...` : text}»: ` : ''}${parts.join('; ')}`);
}

// Amaldan oldin nima qilish kerak: belgilash turi bo'yicha eslatma
// Ikki bosqichli qadam (kesib-qo'yish, format nusxasi): birinchi yarmi bajarilgach, ko'rsatma ikkinchi yarmiga o'tadi
const half = (editor, s) => {
  if (!s?.then) return false;
  const { clip, painter } = pocket(editor);
  if (s.target === 'painter') return !!painter;
  return clip?.text.trim() === s.select && (s.target === 'copy' || !findText(editor.state.doc, s.select));
};
const phase = (s, second) => { if (!s?.then || !second) return s; const { select, at, gap, change, field, ...rest } = s; return { ...rest, ...s.then }; };
const firstOf = s => (s.edge === 'after' ? 'after' : s.tail ? 'tail' : s.gap ? 'gap' : s.change ? 'change' : s.pic != null ? 'pic' : s.cells ? 'cells' : s.select === '*' ? 'all' : s.select || Array.isArray(s.at) ? 'select' : 'cursor');

function Practice({ device, onDevice, lesson, part, w, draft, onDraft, onReset, onPartDone, done, onSkip }) {
  const { t, lang } = useI18n();
  const data = lesson[part];
  const steps = data.steps;
  const provider = useProvider();
  const [step, setStep] = useState(draft?.step ?? 0);
  const [items, setItems] = useState([]);       // mustaqil qism: har band bajarilganmi
  const [remind, setRemind] = useState(null);   // mustaqil qismda ustoz ko'rsatgan band
  const [ready, setReady] = useState(true);     // kerakli matn belgilanganmi
  const [second, setSecond] = useState(false);  // ikki bosqichli qadamning ikkinchi yarmi
  const [passed, setPassed] = useState(false);  // joriy qadam to'g'ri bajarildi, «Keyingi» kutilyapti
  const [auto, setAuto] = useState(() => read(AUTO) !== false);
  const [demo, setDemo] = useState(null);       // { said: [], own } — ustoz hozir bajaryapti
  const [shown, setShown] = useState(false);    // shu qadam ko'rsatib bo'lindi
  const [verdict, setVerdict] = useState(null); // tekshiruv xulosasi: { ok, lines, ai, end }
  const [trial, setTrial] = useState(null);     // AI ko'rsatganini takrorlash: { start, want }
  const [log, setLog] = useState([]);
  const [consent, setConsent] = useState(false);
  const acts = useRef({ ...NO_ACTS });   // fayl saqlandi, chop etish yuborildi
  const box = useRef(null);
  const stop = useRef(null);
  const net = useRef(null);
  const home = useRef(null);                    // sinov paytida dars hujjatining holati
  const known = useRef(new Set());              // katta rasmda ko'rsatib bo'lingan qo'l harakatlari
  const [how, setHow] = useState(null);         // o'quvchi o'zi ochgan katta rasm
  const live = useRef({});
  const turn = useRef(0);                       // nechanchi gap aytilyapti
  live.current = { step, onDraft, onPartDone, passed, off: !!demo || !!trial };
  const busy = useRef(false);
  const [voice, setVoice] = useState(() => { const v = read(VOICE); return v === false ? false : VOICES.includes(v) ? v : VOICES[0]; });
  const loud = (steps || [data]).every(x => voiced(plain(named(x.say, w))));
  live.current.tell = text => { turn.current += 1; return speak(plain(named(text, w)), loud && voice); };
  const quiet = () => { turn.current += 1; hush(); };
  // Avval gap, keyin (kerakli joy hali belgilanmagan bo'lsa) qanday belgilash; orada boshqa gap boshlansa, davomi aytilmaydi
  const tellWithHow = async (text, s) => {
    const told = live.current.tell(text), mine = turn.current;
    await told;
    if (mine === turn.current && s && !busy.current && !live.current.passed && !editor.isDestroyed && !placed(editor.state, s)) live.current.tell(t(`word.${firstOf(s)}First`));
  };
  const choose = v => { quiet(); setVoice(v); write(VOICE, v); };
  const finished = useRef(false);

  const ed = useRef(null);
  const editor = useEditor({
    extensions: [...extensions(), Joy],
    content: draft?.doc ?? data.doc,
    enableInputRules: INPUT_RULES,
    enablePasteRules: false,
    editorProps: {
      // Klaviaturadan nusxalansa ham «Вставить» tugmasi shu matnni qo'yadi
      handleDOMEvents: Object.fromEntries(['copy', 'cut'].map(k => [k, () => { take(ed.current); return false; }])),
      attributes: { 'aria-label': t('word.page'), spellcheck: 'false', lang: 'uz' },
    },
  }, []);
  ed.current = editor;

  const look = useCallback(() => {
    if (!editor || editor.isDestroyed || busy.current) return;
    const ctx = { doc: editor.getJSON(), ...acts.current };
    if (steps) {
      const i = live.current.step, s = steps[i];
      if (!s || live.current.passed) return;
      const h = half(editor, s);
      setSecond(h); setReady(placed(editor.state, phase(s, h)));
      if (s.check(ctx)) {
        acts.current = { ...NO_ACTS };
        live.current.passed = true;
        setPassed(true); setVerdict(null);
        live.current.tell(s.why);
        live.current.onDraft({ doc: ctx.doc, step: i + 1 });
        if (i + 1 === steps.length && !finished.current) { finished.current = true; live.current.onPartDone(); }
      }
    } else {
      const res = data.items.map(it => it.check(ctx));
      setItems(res);
      if (res.every(Boolean) && !finished.current) { finished.current = true; live.current.onPartDone(); }
    }
  }, [editor]);

  // Har o'zgarishda tekshiriladi, qoralama esa yozish to'xtaganda saqlanadi
  useEffect(() => {
    if (!editor) return undefined;
    let timer;
    const onChange = ({ transaction }) => {
      if (busy.current) return;
      look();
      if (!transaction.docChanged) return;
      acts.current = { ...NO_ACTS };
      setVerdict(null);
      clearTimeout(timer);
      timer = setTimeout(() => { if (!busy.current && !editor.isDestroyed) live.current.onDraft({ doc: editor.getJSON(), step: live.current.step + (live.current.passed ? 1 : 0) }); }, 500);
    };
    editor.on('transaction', onChange);
    look();
    return () => { editor.off('transaction', onChange); clearTimeout(timer); };
  }, [editor, look]);
  useEffect(() => () => { turn.current = -1; hush(); stop.current?.abort(new Error('yopildi')); net.current?.abort(); }, []);

  const over = steps && step >= steps.length;
  const now = useMemo(() => phase(steps ? steps[step] : remind != null ? data.items[remind] : null, second), [steps, step, remind, second, data]);
  const joy = steps && !over && !passed && !demo && !trial ? now : null;
  useEffect(() => { if (editor && !editor.isDestroyed) { editor.view.dispatch(editor.state.tr.setMeta(joyKey, { step: joy })); look(); } }, [editor, joy]);

  // Ustoz namunani bajaradi, keyin hujjat (bekor qilish tarixi bilan birga) avvalgi holiga qaytadi
  const show = async (doc, list, own) => {
    if (busy.current) return false;
    busy.current = true;
    const keep = editor.state, bag = { ...pocket(editor) };
    editor.storage.qol = {};
    const ctl = new AbortController();
    stop.current = ctl;
    const esc = e => { if (e.key === 'Escape' && e.isTrusted) ctl.abort(new Error('to\'xtatildi')); };
    window.addEventListener('keydown', esc, true);
    setVerdict(null); setDemo({ said: [], own });
    editor.setEditable(false);
    let full = false;
    try {
      if (!own) {
        // Sahifa, uslub va tekshirish sozlamalari ham namuna hujjatnikidek bo'lsin
        editor.commands.setContent(doc);
        editor.commands.command(({ tr }) => { for (const [k, a] of Object.entries(editor.schema.nodes.doc.spec.attrs)) tr.setDocAttribute(k, doc.attrs?.[k] ?? a.default); tr.setMeta('himoya', true); tr.setMeta('preventUpdate', false); return true; });
      }
      await play({ root: box.current.querySelector('[data-word]'), editor, w, list, signal: ctl.signal, tr: (k, v) => t(`word.do.${k}`, v), onSay: x => { setDemo(d => d && { ...d, said: [...d.said, x] }); return live.current.tell(x); }, onBig: big => setDemo(d => d && { ...d, big }), known: known.current });
      full = true;
    } catch (e) {
      if (!ctl.signal.aborted) console.error('ustoz:', e);
    }
    window.removeEventListener('keydown', esc, true);
    quiet();
    if (editor.isDestroyed) return false;
    editor.view.updateState(keep);
    editor.storage.qol = bag;
    editor.setEditable(true);
    busy.current = false;
    setDemo(null);
    editor.view.dispatch(editor.state.tr.setMeta('addToHistory', false));
    editor.commands.focus(null, { scrollIntoView: false });
    return full;
  };
  const showTask = async i => {
    const p = plan(editor.getJSON(), data, i);
    if (!p) return;
    // Qayta so'ralsa, qo'l harakati ham boshidan ko'rsatiladi
    if (steps ? shown : remind === i) known.current.clear();
    setHow(null);
    if (await show(p.doc, p.list, p.own)) { setShown(true); if (!steps) setRemind(i); tellWithHow(t('word.yourTurn'), steps?.[i]); }
  };
  const next = () => {
    const i = step + 1;
    setPassed(false); live.current.passed = false; live.current.step = i;
    setStep(i); setShown(false); setVerdict(null);
    quiet();
    // Bir amal bilan keyingi qadam ham bajarilgan bo'lsa, uni ko'rsatish ortiqcha
    if (auto && steps[i] && !steps[i].check({ doc: editor.getJSON(), saved: false })) setTimeout(() => editor.isDestroyed || showTask(i), 250);
    else if (steps[i]) tellWithHow(steps[i].say, steps[i]);
  };

  const askServer = (q, onAnswer) => {
    net.current?.abort();
    const ctl = new AbortController();
    net.current = ctl;
    const { from, to } = editor.state.selection;
    return askAi({ kind: 'word', lesson: lesson.id, part, step: steps ? (over ? null : step) : remind, w, lang, page: describe(editor.getJSON(), editor.state.doc.textBetween(from, to, ' ')), ...q, signal: ctl.signal, onAnswer })
      .then(end => (ctl.signal.aborted ? null : end));
  };
  const explain = async lines => {
    setVerdict(v => v && { ...v, end: null, wait: true });
    const end = await askServer({ mode: 'review', left: lines.map(x => x.slice(0, 400)) }, a => setVerdict(v => v && { ...v, ai: a.say }));
    if (end) setVerdict(v => v && { ...v, wait: false, end });
  };
  const verify = () => {
    const doc = editor.getJSON();
    let lines;
    if (trial) lines = tell(goalLeft(trial.start, trial.want, doc), t, w);
    else {
      const open = steps ? [now] : data.items.filter((_, i) => !items[i]);
      lines = open.slice(0, 4).flatMap(x => { const l = tell(left(doc, x), t, w).slice(0, 4); return l.length ? l : [plain(named(x.say, w))]; });
      lines = [...new Set(lines)].slice(0, 8);
    }
    setVerdict({ ok: !lines.length, lines });
    if (lines.length && provider && !trial) { if (agreed(provider)) explain(lines); else setConsent(true); }
  };

  const teach = async list => {
    const start = editor.getJSON(), r = list.length && attempt(start, list);
    if (!r) return;
    if (await show(start, list, true) && diff(start, r.doc).length) { home.current = editor.state; busy.current = true; setTrial({ start, want: r.doc }); setVerdict(null); }
  };
  const back = () => { editor.view.updateState(home.current); home.current = null; busy.current = false; setTrial(null); setVerdict(null); editor.view.dispatch(editor.state.tr.setMeta('addToHistory', false)); };
  const ask = async question => {
    const history = log.filter(m => m.a).slice(-3).map(m => ({ q: m.q, a: m.a.say }));
    const at = log.length;
    const set = patch => setLog(l => l.map((m, i) => (i === at ? { ...m, ...patch } : m)));
    setLog(l => [...l, { q: question }]);
    let got = null;
    const end = await askServer({ mode: 'ask', question, history }, a => { got = a; });
    if (!end) { set({ end: 'down' }); return; }
    // Reja avval ko'rinmas nusxada sinaladi: hujjatda yo'q matn yoki yaramas amal ko'rsatilmaydi
    let list = got?.beats || [];
    while (list.length && !attempt(editor.getJSON(), list)) list = list.slice(0, -1);
    set({ a: got, end, list });
    if (list.length && !busy.current) await teach(list);
  };

  const onSave = async (raw, kind) => {
    await saveFile(editor.getJSON(), raw, kind);
    if (busy.current) return;
    acts.current.saved = kind === 'dotx' ? kind : true;
    look();
  };
  const onMerge = v => { if (busy.current) return; acts.current.merged = v; look(); };
  const onPdf = v => { if (busy.current) return; acts.current.pdf = v; look(); };
  const onPrint = v => { if (busy.current) return; acts.current.printed = v; look(); };
  if (!editor) return null;
  const say = s => ({ __html: marked.parseInline(named(s, w)) });
  const doneCount = items.filter(Boolean).length;
  const all = !steps && doneCount === data.items.length;
  // Uslub yoki sahifa raqami kabi ro'yxatda aynan qaysi biri kerakligi
  const pick = now?.solve?.map(x => (Array.isArray(x) ? x : x.run)).find(x => x?.[0] === now.target)?.[1];
  const aim = pick?.id ?? pick;
  const first = now && firstOf(now);
  const hint = demo || trial || passed ? null : now && (!steps || ready) && !(remind != null && items[remind]) ? now.target : null;

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-[19rem_minmax(0,1fr)]" ref={box}>
      <div className="card self-start p-4 lg:sticky lg:top-24">
        {loud && voice !== undefined && (
          <div className="mb-3 flex items-center gap-2 text-xs">
            <button className="btn-ghost shrink-0 whitespace-nowrap px-1.5 py-1 text-xs" aria-pressed={!!voice} onClick={() => choose(voice ? false : VOICES[0])}><Icon name={voice ? 'sound' : 'mute'} className="h-4 w-4 shrink-0" />{t(voice ? 'word.voiceOn' : 'word.voiceOff')}</button>
            {voice && VOICES.length > 1 && <select className="w-select" aria-label={t('word.voice')} value={voice} onChange={e => choose(e.target.value)}>{VOICES.map(v => <option key={v} value={v}>{v[0].toUpperCase() + v.slice(1)}</option>)}</select>}
            {voice && !demo && !trial && !over && <button className="btn-ghost shrink-0 whitespace-nowrap px-1.5 py-1 text-xs" onClick={() => tellWithHow(!steps ? data.say : passed ? now.why : now.say, steps && !passed ? now : null)}><Icon name="play" className="h-4 w-4" />{t('word.listen')}</button>}
          </div>
        )}
        {demo ? (
          <div className="mt-3" aria-live="polite">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-brand-700"><Icon name="play" className="h-4 w-4" />{t('word.showing')}</div>
            {!demo.own && <p className="mt-1 text-xs text-ink-mute">{t('word.sample')}</p>}
<p className="sr-only">{demo.said.at(-1)}</p>
            <button className="btn-secondary mt-4 w-full py-2" onClick={() => stop.current?.abort(new Error('to\'xtatildi'))}>{t('word.stop')}</button>
          </div>
        ) : trial ? (
          <div aria-live="polite">
            <div className="text-sm font-semibold text-brand-700">{t('word.trial')}</div>
            <p className="mt-2 text-sm leading-6">{t('word.trialText')}</p>
            <button className="btn-primary mt-3 w-full py-2" onClick={verify}>{t('word.check')}</button>
            <button className="btn-secondary mt-2 w-full py-2" onClick={back}>{t('word.back')}</button>
          </div>
        ) : steps ? (
          <>
            <div className="text-xs font-semibold text-ink-mute">{over ? t('word.guidedDone') : t('word.step', { i: step + 1, n: steps.length })}</div>
            <div className="mt-2 flex gap-1" aria-hidden="true">{steps.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i < step || (i === step && passed) ? 'bg-emerald-500' : i === step ? 'bg-amber-500' : 'bg-slate-200'}`} />)}</div>
            <div aria-live="polite">
              {over ? <p className="mt-3 text-[15px] leading-7">{t('word.guidedDoneText')}</p> : <p className="mt-3 text-[15px] leading-7 text-ink" dangerouslySetInnerHTML={say(now.say)} />}
              {passed && !over && <div className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm leading-6 text-emerald-900"><b>{t('word.right')}</b> <span dangerouslySetInnerHTML={say(now.why)} /></div>}
              {!over && !passed && shown && <p className="mt-2 text-sm font-semibold text-brand-700">{t('word.yourTurn')}</p>}
              {!over && !passed && !ready && (
                <div className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900">
                  <span>{t(`word.${first}First`)}</span>
                  <button className="link mt-1 block font-semibold" onClick={() => setHow(first === 'all' ? 'all' : first === 'pic' || first === 'cursor' ? 'tap' : 'drag')}>{t('word.howTo')}</button>
                </div>
              )}
            </div>
            {passed && !over && <button className="btn-primary mt-3 w-full py-2" onClick={next}>{t(step + 1 < steps.length ? 'word.next' : 'word.finish')}<Icon name="arrowRight" className="h-4 w-4" /></button>}
            {!passed && !over && (
              <div className="mt-3 space-y-2">
                <button className={`${shown ? 'btn-secondary' : 'btn-primary'} w-full py-2`} onClick={() => showTask(step)}><Icon name="play" className="h-4 w-4" />{t(shown ? 'word.again' : 'word.show')}</button>
                <button className={`${shown ? 'btn-primary' : 'btn-secondary'} w-full py-2`} onClick={verify}>{t('word.check')}</button>
              </div>
            )}
            {!over && <label className="mt-3 flex items-start gap-2 text-xs leading-5 text-ink-mute"><input type="checkbox" className="mt-0.5" checked={auto} onChange={e => { setAuto(e.target.checked); write(AUTO, e.target.checked); }} />{t('word.auto')}</label>}
            {(over || done) && <button className={`${over ? 'btn-primary' : 'btn-secondary'} mt-3 w-full py-2`} onClick={onSkip}>{t('word.toSolo')}<Icon name="arrowRight" className="h-4 w-4" /></button>}
          </>
        ) : (
          <>
            <p className="text-[15px] leading-7 text-ink" dangerouslySetInnerHTML={say(data.say)} />
            <p className="mt-3 rounded-lg bg-brand-50 px-3 py-2 text-xs leading-5 text-ink-soft">{t('word.soloHint')}</p>
            <div className="mt-3 text-xs font-semibold text-ink-mute" aria-live="polite">{t('word.items', { i: doneCount, n: data.items.length })}</div>
            <ul className="mt-2 space-y-2">
              {data.items.map((it, i) => (
                <li key={it.say} className="flex gap-2 text-sm leading-6">
                  <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${items[i] ? 'bg-emerald-500 text-white' : 'border border-slate-300'}`}>{items[i] && <Icon name="check" className="h-3 w-3" strokeWidth={3} />}<span className="sr-only">{t(items[i] ? 'word.yes' : 'word.no')}</span></span>
                  <span className={items[i] ? 'text-ink-mute' : ''}><span dangerouslySetInnerHTML={say(it.say)} />
                    {!items[i] && !it.find && aims(it).length > 0 && <span className="block text-xs leading-5 text-ink-mute">{aims(it).slice(0, 3).map(([k, v]) => t(`word.aim.${k}`, v)).join('; ')}</span>}
                    {!items[i] && <button className="link ml-1.5 text-xs" onClick={() => showTask(i)}>{t(remind === i ? 'word.again' : 'word.show')}</button>}
                  </span>
                </li>
              ))}
            </ul>
            {!all && <button className="btn-primary mt-3 w-full py-2" onClick={verify}>{t('word.check')}</button>}
          </>
        )}

        {verdict && !demo && (
          <div className={`mt-3 rounded-lg px-3 py-2 text-sm leading-6 ${verdict.ok ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'}`} role="status">
            {verdict.ok ? t('word.trialOk') : <><b>{t('word.left')}</b><ul className="mt-1 list-disc pl-4">{verdict.lines.map(x => <li key={x}>{x}</li>)}</ul></>}
            {verdict.wait && !verdict.ai && <p className="mt-2 flex items-center gap-2"><Spinner className="h-4 w-4" />{t('ai.wait')}</p>}
            {verdict.ai && <p className="mt-2 border-t border-amber-200 pt-2 text-ink"><Icon name="sparkle" className="mr-1 inline h-4 w-4 text-brand-600" />{verdict.ai}</p>}
            {verdict.end && verdict.end !== 'ok' && <p className="mt-2 text-xs">{t(verdict.end === 'refused' ? 'word.ai.refused' : `ai.end.${verdict.end}`)}</p>}
          </div>
        )}
        {verdict && consent && provider && <Consent provider={provider} t={t} onYes={() => { setConsent(false); explain(verdict.lines); }} onNo={() => setConsent(false)} />}

        {!demo && <AskTutor provider={provider} t={t} log={log} disabled={!!demo || !!trial} onAsk={ask} onReplay={i => teach(log[i].list)} />}
        {!demo && !trial && <button className="btn-ghost mt-3 w-full py-1.5" onClick={onReset}><Icon name="refresh" className="h-4 w-4" />{t('word.reset')}</button>}
      </div>
      <div className="relative min-w-0">
      <WordEditor editor={editor} w={w} t={t} busy={!!demo} onStop={() => stop.current?.abort(new Error('to\'xtatildi'))} hint={hint} field={hint ? now?.field : null} fileName={part === 'solo' ? t('word.fileSolo') : t('word.file')} onSave={onSave} onPrint={onPrint} onPdf={onPdf} onMerge={onMerge} aim={aim} />
      {demo?.big ? <BigHow g={demo.big.g} phase={demo.big.phase} device={device} onDevice={onDevice} onClose={demo.big.skip} t={t} /> : how && !demo && <BigHow g={how} device={device} onDevice={onDevice} onClose={() => setHow(null)} t={t} />}
      </div>
    </div>
  );
}

export default function WordLesson({ lesson, done, onComplete }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const key = `lodex:word:${user?.id || GUEST}:${lesson.id}`;
  const [device, onDevice] = useDevice();
  const draft = useRef(read(key) || {});
  const [part, setPart] = useState(draft.current.part === 'solo' ? 'solo' : 'guided');
  const [round, setRound] = useState(0);
  const [w, setW] = useState(() => (read(LANG_KEY) === 'en' ? 'en' : 'ru'));
  const box = useRef(null);
  const html = useMemo(() => wrapTables(marked.parse(named(lesson.body, w))), [lesson.body, w]);
  const store = patch => { draft.current = { ...draft.current, ...patch }; write(key, draft.current); };
  const go = p => { store({ part: p }); setPart(p); box.current?.scrollIntoView({ block: 'start' }); };
  const reset = () => { if (draft.current[part] && !window.confirm(t('word.resetAsk'))) return; store({ [part]: undefined }); setRound(r => r + 1); };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-brand-200 bg-brand-50/60 px-4 py-3 text-sm">
        <span id="word-til">{t('word.lang')}</span>
        <div className="flex gap-1" role="group" aria-labelledby="word-til">
          {[['ru', 'Русский'], ['en', 'English']].map(([k, label]) => <button key={k} aria-pressed={w === k} className={`rounded-lg px-3 py-1.5 font-semibold ${w === k ? 'bg-brand-600 text-white' : 'bg-white text-ink-soft hover:bg-slate-100'}`} onClick={() => { setW(k); write(LANG_KEY, k); }}>{label}</button>)}
        </div>
        <span className="text-ink-mute">{t('word.langNote')}</span>
      </div>
      <article className="prose-lx mt-6 max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />

      <section ref={box} className="mt-10 scroll-mt-20" aria-labelledby="word-mashq">
        <h2 id="word-mashq" className="text-xl font-bold">{t(lesson.exam ? 'word.exam.title' : 'word.practice')}</h2>
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 lg:hidden">{t('word.needWide')}</p>
        <div className="hidden lg:block">
          {lesson.exam ? <Exam exam={lesson.exam} w={w} saved={draft.current.exam} onStore={exam => store({ exam })} onComplete={onComplete} done={done} /> : <>
          <div className="mt-4 flex gap-2" role="group" aria-label={t('word.practice')}>
            {['guided', 'solo'].map(p => {
              const locked = p === 'solo' && part !== 'solo' && !done && !((draft.current.guided?.step ?? 0) >= lesson.guided.steps.length);
              return <button key={p} aria-pressed={part === p} disabled={locked} className={`rounded-xl px-4 py-2 text-sm font-semibold disabled:text-slate-400 ${part === p ? 'bg-brand-600 text-white' : 'border border-slate-200 hover:bg-slate-50'}`} onClick={() => go(p)}>{t(`word.${p}`)}</button>;
            })}
          </div>
          <TouchGuide device={device} onDevice={onDevice} t={t} open={!done && lesson.id === 'w1-1'} />
          <Practice key={`${part}-${round}`} device={device} onDevice={onDevice} lesson={lesson} part={part} w={w} done={done} draft={draft.current[part]} onDraft={d => store({ [part]: d })} onReset={reset} onSkip={() => go('solo')} onPartDone={() => part === 'solo' && onComplete({ score: 100 })} />
          </>}
          {lesson.quiz && <SelfCheck questions={lesson.quiz} />}
          <p className="mt-4 text-xs text-ink-mute">{t('word.disclaimer')}{VOICES.length > 0 && !lesson.exam && ` ${t('word.voiceNote')}`}</p>
        </div>
      </section>
    </div>
  );
}
