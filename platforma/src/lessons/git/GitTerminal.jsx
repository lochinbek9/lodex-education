import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { useI18n } from '../../i18n/index.jsx';
import { children, exec, HOME, repoAt, resolve, saveEdit } from './shell.js';
import { branchOf, headOid, labels, short, subject, treeStatus } from './git.js';
import { serverOf } from './remote.js';
import { graph, start, typed } from './book.js';
import { highlightGit, paintOutput } from './highlight.js';

const where = vm => (vm.cwd === HOME ? '~' : vm.cwd.startsWith(`${HOME}/`) ? `~${vm.cwd.slice(HOME.length)}` : vm.cwd);
// Telefon klaviaturasi qo'yadigan "chiroyli" belgilar terminalga to'g'ri kelmaydi
const plain = s => s.replace(/[“”«»]/g, '"').replace(/[‘’ʻʼ]/g, "'").replace(/(^|\s)[—–](?=\w)/g, '$1--');

// Bitta terminal: xotiradagi kompyuter (vm), ekrandagi yozuvlar va amallar
export function useTerminal({ setup, clean, log, onLog }) {
  const { t } = useI18n();
  const make = saved => {
    const s = { vm: start(setup, { clean }), lines: [] };
    for (const x of saved ?? []) step(s, x);
    return s;
  };
  const step = (s, x) => {
    const at = where(s.vm), edit = s.vm.edit;
    const r = typeof x === 'string' ? exec(s.vm, x) : saveEdit(s.vm, x);
    if (s.vm.cleared) s.lines = [];
    else s.lines = [...s.lines, { at: typeof x === 'string' ? at : null, cmd: typeof x === 'string' ? x : edit?.commit ? 'git commit' : edit?.go ? 'git rebase' : null, out: r.out, note: r.note, saved: typeof x !== 'string' && !edit?.commit && !edit?.go ? (x.path ?? '').split('/').at(-1) : null }];
  };
  const [s, setS] = useState(() => make(log));
  const done = () => { setS({ ...s }); onLog?.(typed(s.vm)); };
  return {
    ...s,
    run: text => { step(s, plain(text)); done(); },
    save: text => { step(s, s.vm.edit.go ? { go: true, text } : { path: s.vm.edit.path, text }); done(); },
    // rebase -i: ro'yxat bekor qilinsa rebase boshlanmaydi, xabar bekor qilinsa asl matni qoladi
    cancel: () => { if (s.vm.edit.go) { step(s, { go: true, text: s.vm.edit.keep }); done(); return; } if (s.vm.edit.commit) s.lines = [...s.lines, { out: [{ text: `${t('gitdocs.aborted')}\n`, err: true }] }]; s.vm.edit = null; done(); },
    reset: () => { const n = make(); setS(n); onLog?.([]); },
  };
}

// Tab: yozilayotgan fayl nomini to'ldiradi
function complete(vm, text) {
  const word = text.match(/\S*$/)[0], at = word.lastIndexOf('/') + 1, dir = word.slice(0, at);
  if (!word || !/\s/.test(text.trim())) return null;
  const hit = children(vm, resolve(vm, dir || '.')).filter(x => x.startsWith(word.slice(at)));
  if (hit.length !== 1) return null;
  return text.slice(0, text.length - word.length) + dir + hit[0] + (vm.dirs.has(resolve(vm, dir + hit[0])) ? '/' : ' ');
}

export function Screen({ term, tall }) {
  const { t } = useI18n();
  const { vm, lines } = term;
  const [text, setText] = useState('');
  const [back, setBack] = useState(0);
  const box = useRef(null), input = useRef(null);
  useEffect(() => { if (box.current && lines.length) box.current.scrollTop = box.current.scrollHeight; }, [lines]);
  const past = vm.log.slice(vm.base).filter(x => typeof x === 'string');
  const submit = e => { e.preventDefault(); if (!text.trim()) return; term.run(text); setText(''); setBack(0); };
  const move = d => { const n = Math.max(0, Math.min(past.length, back + d)); setBack(n); setText(n ? past[past.length - n] : ''); };
  const onKeyDown = e => {
    if (e.key === 'ArrowUp') { e.preventDefault(); move(1); } else if (e.key === 'ArrowDown') { e.preventDefault(); move(-1); }
    else if (e.key === 'Tab' && !e.shiftKey) { const full = complete(vm, text); if (full) { e.preventDefault(); setText(full); } }
  };
  return (
    <div className="bg-slate-900 font-mono text-[13px] leading-6 text-slate-100">
      <div ref={box} className={`overflow-auto px-4 pt-3 ${tall ? 'h-72' : 'max-h-96'}`} role="log" aria-label={t('gitdocs.screen')} tabIndex={0} onClick={() => !window.getSelection()?.toString() && input.current?.focus({ preventScroll: true })}>
        {!lines.length && tall && <p className="text-slate-400">{t('gitdocs.empty')}</p>}
        {lines.map((l, i) => (
          <div key={i} className="pb-1">
            {l.at && <div className="whitespace-pre-wrap break-words"><span className="text-emerald-300">{l.at} $ </span><span dangerouslySetInnerHTML={{ __html: highlightGit(l.cmd) }} /></div>}
            {l.saved && <div className="text-slate-400">{t('gitdocs.saved', { f: l.saved })}</div>}
            {l.out?.map((o, k) => <pre key={k} className="whitespace-pre-wrap break-words text-slate-200" dangerouslySetInnerHTML={{ __html: paintOutput(o.err ? '' : l.cmd ?? '', o.text.replace(/\n$/, '')) || ' ' }} />)}
            {l.note && <p className="my-1 rounded-lg border-l-2 border-amber-300 bg-slate-800 px-3 py-1.5 font-sans text-[13.5px] text-amber-100">{l.note}</p>}
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 px-4 pb-3 pt-1 focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-500">
        <span className="max-w-[45%] shrink-0 truncate text-emerald-300">{where(vm)} $</span>
        <input ref={input} value={text} onChange={e => setText(e.target.value)} onKeyDown={onKeyDown} disabled={!!vm.edit} aria-label={t('gitdocs.input')} placeholder={t('gitdocs.placeholder')}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" enterKeyHint="go"
          className="min-w-0 flex-1 bg-transparent py-1 text-[16px] text-slate-100 caret-white outline-none placeholder:text-slate-500 focus-visible:ring-0 focus-visible:ring-offset-0 sm:text-[13px]" />
      </form>
      {vm.edit && <Editor key={`${vm.edit.name}${vm.log.length}`} edit={vm.edit} onSave={term.save} onCancel={term.cancel} />}
    </div>
  );
}

// nano yoki commit xabari: haqiqiy terminaldagi klavishlar o'rniga tugmalar
function Editor({ edit, onSave, onCancel }) {
  const { t } = useI18n();
  const [text, setText] = useState(edit.text);
  const area = useRef(null);
  useEffect(() => { area.current?.focus({ preventScroll: true }); }, []);
  return (
    <div className="border-t border-slate-700 bg-slate-800 p-3">
      <div className="mb-2 text-slate-300">{edit.commit || edit.message ? t('gitdocs.message') : edit.todo ? t('gitdocs.todo') : edit.name}</div>
      <textarea ref={area} value={text} onChange={e => setText(e.target.value)} rows={Math.min(14, Math.max(5, text.split('\n').length + 1))} spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-label={edit.commit || edit.message ? t('gitdocs.message') : edit.todo ? t('gitdocs.todo') : edit.name}
        className="block w-full resize-y overflow-auto whitespace-pre rounded-lg bg-slate-900 p-3 text-[16px] leading-6 text-slate-100 caret-white outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:text-[13px]" wrap="off" />
      <div className="mt-2 flex gap-2 font-sans">
        <button className="btn-primary !py-1.5" onClick={() => onSave(text)}>{t('gitdocs.save')}</button>
        <button className="rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-200 hover:bg-slate-700" onClick={onCancel}>{t('gitdocs.cancel')}</button>
      </div>
    </div>
  );
}

const KIND = { A: 'text-emerald-700', M: 'text-amber-700', D: 'text-red-700', R: 'text-sky-700', U: 'text-red-700' };
function Files({ title, hint, list, none }) {
  const { t } = useI18n();
  return (
    <div className="min-w-0">
      <div className="text-sm font-semibold text-ink">{title}</div>
      <div className="text-xs text-ink-mute">{hint}</div>
      {list.length ? <ul className="mt-2 space-y-1">{list.map(([k, p]) => <li key={k + p} className="flex items-baseline gap-2 text-[13px]"><span className="min-w-0 break-all font-mono text-ink">{p}</span><span className={`shrink-0 text-xs font-semibold ${KIND[k]}`}>{t(`gitdocs.kind.${k}`)}</span></li>)}</ul>
        : <p className="mt-2 text-[13px] text-ink-mute">{none}</p>}
    </div>
  );
}

const ROW = 40, COL = 18;
const COLORS = ['#2563eb', '#db2777', '#059669', '#d97706', '#7c3aed'];
function Graph({ r }) {
  const { t } = useI18n();
  const all = useMemo(() => graph(r), [r, [...r.refs].join(), headOid(r), r.logs.get('HEAD')?.length]);
  const rows = all.slice(0, 12), at = new Map(all.map((x, i) => [x.oid, i])), w = (Math.max(0, ...rows.map(x => x.lane)) + 1) * COL + 8;
  const X = l => l * COL + 11, Y = i => i * ROW + ROW / 2, color = x => (x.lost ? '#94a3b8' : COLORS[x.lane % COLORS.length]);
  if (!rows.length) return <p className="mt-2 text-[13px] text-ink-mute">{t('gitdocs.noCommits')}</p>;
  return (
    <div className="relative mt-2" style={{ minHeight: rows.length * ROW }}>
      <svg className="absolute left-0 top-0" width={w} height={rows.length * ROW} aria-hidden="true">
        {rows.flatMap((x, i) => x.parents.map(p => {
          const j = at.get(p), y = rows[all.indexOf(all[j])];
          if (j == null) return null;
          const x1 = X(x.lane), y1 = Y(i), x2 = X(all[j].lane), y2 = Y(Math.min(j, rows.length));
          // Birlashtirilgan ota darrov o'z yo'liga o'tadi, aks holda chiziq oradagi commit'lar ustidan o'tardi
          return <path key={x.oid + p} d={x1 === x2 ? `M${x1} ${y1}V${y2}` : p !== x.parents[0] ? `M${x1} ${y1}Q${x2} ${y1} ${x2} ${y1 + ROW / 2}V${y2}` : `M${x1} ${y1}V${y2 - ROW / 2}Q${x1} ${y2} ${x2} ${y2}`} fill="none" stroke={color((x.lane > all[j].lane && p === x.parents[0]) || x.lost ? x : y ?? x)} strokeWidth="2" strokeDasharray={x.lost ? '3 3' : undefined} />;
        }))}
        {rows.map((x, i) => <circle key={x.oid} cx={X(x.lane)} cy={Y(i)} r="5.5" fill={headOid(r) === x.oid ? color(x) : 'white'} stroke={color(x)} strokeWidth="2.5" />)}
      </svg>
      <ol style={{ paddingLeft: w }}>
        {rows.map(x => (
          <li key={x.oid} className={`flex flex-col justify-center overflow-hidden ${x.lost ? 'opacity-60' : ''}`} style={{ height: ROW }}>
            <div className="flex items-center gap-1.5 overflow-hidden text-xs leading-4">
              <code className="shrink-0 font-mono text-ink-mute">{short(x.oid)}</code>
              {labels(r, x.oid).flatMap(l => l.split(' -> ')).filter(l => !/\/HEAD$/.test(l)).map(l => <span key={l} className={`shrink-0 rounded px-1.5 font-semibold ${l === 'HEAD' ? 'bg-slate-800 text-white' : r.refs.has(`refs/remotes/${l}`) ? 'bg-violet-100 text-violet-800' : /^tag: /.test(l) ? 'bg-amber-100 text-amber-900' : 'bg-brand-50 text-brand-800'}`}>{l.replace('tag: ', '')}</span>)}
              {r.bisect && (r.bisect.bad === x.oid ? <span className="shrink-0 font-semibold text-red-700">{t('gitdocs.bad')}</span> : r.bisect.good.includes(x.oid) && <span className="shrink-0 font-semibold text-emerald-700">{t('gitdocs.good')}</span>)}
              {x.lost && <span className="shrink-0 text-ink-mute">{t('gitdocs.lost')}</span>}
            </div>
            <div className="truncate text-[13px] leading-5 text-ink">{subject(r.objects.get(x.oid))}</div>
          </li>
        ))}
      </ol>
      {all.length > rows.length && <p className="text-xs text-ink-mute">{t('gitdocs.more', { n: all.length - rows.length })}</p>}
    </div>
  );
}

// Serverdagi (sahifa ichidagi "GitHub") branch'lar: sizdagi bilan teng yoki yo'qligi ko'rinadi
function Server({ vm, r }) {
  const { t } = useI18n();
  const s = serverOf(vm, r), url = r.config.get('remote.origin.url'), list = s ? [...s.refs].filter(([k]) => k.startsWith('refs/heads/')).map(([k, o]) => [k.slice(11), o]) : [];
  if (!s) return null;
  const tags = [...s.refs.keys()].filter(k => k.startsWith('refs/tags/')).map(k => k.slice(10));
  return (
    <div className="min-w-0 sm:col-span-3">
      <div className="text-sm font-semibold text-ink">{t('gitdocs.server')}</div>
      <div className="break-all text-xs text-ink-mute">{url}</div>
      {list.length ? <ul className="mt-2 space-y-1">{list.map(([b, o]) => (
        <li key={b} className="flex flex-wrap items-baseline gap-x-2 text-[13px]">
          <span className="rounded bg-violet-100 px-1.5 text-xs font-semibold text-violet-800">{b}</span><code className="font-mono text-xs text-ink-mute">{short(o)}</code>
          <span className="min-w-0 break-words text-ink">{subject(s.objects.get(o))}</span>
          {r.refs.get(`refs/remotes/origin/${b}`) !== o && <span className="text-xs font-semibold text-amber-700">{t('gitdocs.unseen')}</span>}
        </li>))}</ul> : <p className="mt-2 text-[13px] text-ink-mute">{t('gitdocs.serverNone')}</p>}
      {tags.length > 0 && <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-ink-mute">{t('gitdocs.tags')}{tags.map(x => <span key={x} className="rounded bg-amber-100 px-1.5 font-semibold text-amber-900">{x}</span>)}</p>}
    </div>
  );
}

// Repozitoriyning uch joyi: papka, index va tarix. Har buyruqdan keyin qayta chiziladi
export function State({ vm }) {
  const { t } = useI18n();
  const r = repoAt(vm);
  if (!r) return <p className="border-t border-slate-200 px-4 py-3 text-sm text-ink-mute">{t('gitdocs.noRepo')}</p>;
  const s = treeStatus(vm, r), b = branchOf(r);
  return (
    <div className="grid gap-5 border-t border-slate-200 bg-white p-4 sm:grid-cols-[1fr_1fr_1.5fr]" role="group" aria-label={t('gitdocs.state')}>
      <Files title={t('gitdocs.work')} hint={t('gitdocs.workHint')} none={t('gitdocs.workNone')} list={[...s.unmerged.map(p => ['U', p]), ...s.changed.map(x => [x.kind, x.path]), ...s.untracked.map(p => ['A', p])]} />
      <Files title={t('gitdocs.index')} hint={t('gitdocs.indexHint')} none={t('gitdocs.indexNone')} list={s.staged.map(x => [x.kind, x.path])} />
      <div className="min-w-0">
        <div className="text-sm font-semibold text-ink">{t('gitdocs.history')}</div>
        <div className="text-xs text-ink-mute">{b ? t('gitdocs.onBranch', { b }) : r.state?.type === 'rebase' ? t('gitdocs.rebasing', { b: r.state.branch }) : t('gitdocs.detached')}</div>
        {r.state?.type === 'merge' && <div className="text-xs font-semibold text-amber-700">{t('gitdocs.merging')}</div>}
        {r.state?.type === 'cherry' && <div className="text-xs font-semibold text-amber-700">{t('gitdocs.picking')}</div>}
        {r.bisect && <div className="text-xs font-semibold text-amber-700">{t('gitdocs.bisecting')}</div>}
        {r.stash?.length > 0 && <div className="text-xs text-ink-mute">{t('gitdocs.stash', { n: r.stash.length })}</div>}
        <Graph r={r} />
      </div>
      <Server vm={vm} r={r} />
    </div>
  );
}

// Darsdagi misol: buyruqlar ro'yxati, ularni birma-bir bajarish tugmasi, terminal va holat
export function GitExample({ setup, steps, clean }) {
  const { t } = useI18n();
  const term = useTerminal({ setup, clean });
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(false);
  const one = (i, s = steps[i]) => { if (term.vm.edit) term.cancel(); term.run(s.cmd); for (const x of s.texts ?? []) if (term.vm.edit) term.save(x); };
  const next = () => { setOpen(true); one(n); setN(n + 1); };
  const all = () => { setOpen(true); for (let i = n; i < steps.length; i++) one(i); setN(steps.length); };
  const reset = () => { term.reset(); setN(0); };
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-slate-200">
      <ol className="overflow-x-auto bg-slate-900 py-3 font-mono text-[13.5px] leading-6 text-slate-100" aria-label={t('gitdocs.steps')}>
        {steps.map((s, i) => (
          <li key={i} className={`flex gap-2 px-4 ${i < n ? 'opacity-60' : ''}`}>
            <span className={`w-4 shrink-0 select-none ${i < n ? 'text-emerald-300' : i === n && open ? 'text-amber-300' : 'text-slate-500'}`} aria-hidden="true">{i < n ? '✓' : i === n && open ? '▸' : '$'}</span>
            <div className="whitespace-pre"><span dangerouslySetInnerHTML={{ __html: highlightGit(s.cmd) }} />{s.texts?.map((x, k) => <div key={k} className="my-1 border-l-2 border-slate-600 pl-3 text-slate-300">{x.replace(/\n$/, '')}</div>)}</div>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-1 border-t border-slate-200 bg-slate-50 p-2">
        {n < steps.length && <button className="btn-secondary !py-1.5" onClick={next}><Icon name="play" className="h-4 w-4" />{t(n ? 'gitdocs.next' : 'gitdocs.first')}</button>}
        {n < steps.length && steps.length > 1 && <button className="btn-ghost !py-1.5" onClick={all}>{t('gitdocs.all')}</button>}
        {(n > 0 || term.lines.length > 0) && <button className="btn-ghost !py-1.5" onClick={reset}><Icon name="refresh" className="h-4 w-4" />{t('code.reset')}</button>}
        <button className="btn-ghost !py-1.5 sm:ml-auto" onClick={() => setOpen(o => !o)} aria-expanded={open}>{t(open ? 'gitdocs.hide' : 'gitdocs.show')}</button>
      </div>
      {open && <><div className="border-t border-slate-200"><Screen term={term} /></div><State vm={term.vm} /></>}
    </div>
  );
}
