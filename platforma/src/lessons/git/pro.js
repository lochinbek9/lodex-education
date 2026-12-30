// cherry-pick, tag, describe, bisect, blame va Git'ning ichki buyruqlari. Natija haqiqiy Git bilan solishtirilgan (npm run test:git).
import { Fail, resolve, runArgs } from './shell.js';
import { cmp, put, stamp, writeTree } from './objects.js';
import { changes, lines } from './diff.js';
import { applyMerge, blocked, mergeBase, mergeTrees, tell, undo } from './merge.js';
import {
  blob, branchOf, changesOf, clean, commitish, compare, cut, data, die, filesAt, goto, headOid, history, inRepo, log, modes, moveHead, objectOf, opts, peel, plural, rev,
  short, stat, status, subject, summary, treeStatus, who, date,
} from './git.js';

// --- cherry-pick -----------------------------------------------------------------
const PICK = 'hint: After resolving the conflicts, mark them with\nhint: "git add/rm <pathspec>", then run\nhint: "git cherry-pick --continue".\nhint: You can instead skip this commit with "git cherry-pick --skip".\nhint: To abort and get back to the state before "git cherry-pick",\nhint: run "git cherry-pick --abort".\nhint: Disable this message with "git config set advice.mergeConflict false"\n';
export const EMPTY = "The previous cherry-pick is now empty, possibly due to conflict resolution.\nIf you wish to commit it anyway, use:\n\n    git commit --allow-empty\n\nOtherwise, please use 'git cherry-pick --skip'\n";
const same = (r, a) => writeTree(r.objects, r.index) === r.objects.get(a).tree;
function land(vm, r, message, author, what) {
  const me = who(vm, r), c = { type: 'commit', tree: writeTree(r.objects, r.index), parents: [headOid(r)], author, committer: me, message }, oid = put(r.objects, c);
  moveHead(vm, r, oid, `${what}: ${subject(c)}`);
  return summary(vm, r, oid, c, changesOf(r, c), `${author.email !== me.email ? ` Author: ${author.name} <${author.email}>\n` : ''} Date: ${date(author.time)}\n`);
}
function pickAll(vm, r, todo, orig, f, text = '') {
  while (todo.length) {
    const oid = todo.shift(), c = r.objects.get(oid), head = headOid(r), ours = f.n ? new Map(r.index) : filesAt(r, head), message = f.x ? `${c.message.trimEnd()}\n${/\n\n[\w-]+: .*$|cherry picked/.test(c.message) ? '' : '\n'}(cherry picked from commit ${oid})\n` : c.message;
    if (c.parents.length > 1) die(`error: commit ${oid} is a merge but no -m option was given.\nfatal: cherry-pick failed`);
    const m = mergeTrees(r, filesAt(r, c.parents[0]), ours, filesAt(r, oid), ['HEAD', `${short(oid)} (${subject(c)})`]), err = blocked(vm, r, m, ours);
    if (err) die(`${err}fatal: cherry-pick failed`);
    applyMerge(vm, r, m, ours); text += tell(m);
    const state = { type: 'cherry', oid, message, author: c.author, todo, orig, f, safe: head };
    if (m.conflicts.size) { r.state = { ...state, full: `${message}\n# Conflicts:\n${[...m.conflicts.keys()].map(p => `#\t${p}\n`).join('')}` }; return { text, err: `error: could not apply ${short(oid)}... ${subject(c)}\n${PICK}`, code: 1 }; }
    if (f.n) continue;
    if (same(r, head)) { r.state = state; return { pre: EMPTY, text: text + status(vm, r), code: 1 }; }
    text += land(vm, r, message, c.author, 'cherry-pick');
    if (f.e) vm.silent = 'cherry-pick';
  }
  r.state = null;
  return { text };
}

// --- tag ---------------------------------------------------------------------------
const tags = r => [...r.refs].filter(([k]) => k.startsWith('refs/tags/')).map(([k, v]) => [k.slice(10), v]).sort((a, b) => cmp(a[0], b[0]));
const version = (a, b) => { const p = s => s.split(/(\d+)/), x = p(a), y = p(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { if (x[i] === y[i]) continue; if (x[i] == null || y[i] == null) return x[i] == null ? -1 : 1; return i % 2 ? Number(x[i]) - Number(y[i]) : cmp(x[i], y[i]); } return 0; };
export const tagText = t => `object ${t.object}\ntype commit\ntag ${t.tag}\ntagger ${stamp(t.tagger)}\n\n${t.message}`;
const like = g => new RegExp(`^${g.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.')}$`);

// --- bisect ------------------------------------------------------------------------
const START = 'You need to start by "git bisect start"\n\n';
// Git o'zi tanlaydigan o'rtadagi commit (bisect.c: do_find_bisection)
function middle(r, bad, good) {
  const no = new Set(history(r, good)), list = history(r, bad).filter(o => !no.has(o)).reverse(), nr = list.length, W = new Map(), inside = new Set(list);
  const kids = o => r.objects.get(o).parents.filter(p => inside.has(p)), half = w => Math.abs(2 * w - nr) <= 1;
  for (const o of list) if (!kids(o).length) W.set(o, 1);
  for (const o of list) if (kids(o).length > 1) { const w = history(r, o).filter(x => inside.has(x)).length; W.set(o, w); if (half(w)) return { oid: o, w, nr }; }
  while (W.size < nr) for (const o of list) {
    if (W.has(o)) continue;
    const q = kids(o).find(p => W.has(p));
    if (!q) continue;
    W.set(o, W.get(q) + 1); if (half(W.get(o))) return { oid: o, w: W.get(o), nr };
  }
  let best = null;
  for (const o of list) { const d = Math.min(W.get(o), nr - W.get(o)); if (!best || d > best.d) best = { oid: o, w: W.get(o), nr, d }; }
  return best;
}
const steps = all => { if (all < 3) return 0; const n = Math.floor(Math.log2(all)), e = 2 ** n; return e < 3 * (all - e) ? n : n - 1; };
const mark = (r, name, oid) => r.refs.set(`refs/bisect/${name}${name === 'good' ? `-${oid}` : ''}`, oid);
const unmark = r => { for (const k of [...r.refs.keys()]) if (k.startsWith('refs/bisect/')) r.refs.delete(k); };
const line = (r, o) => `[${o}] ${subject(r.objects.get(o))}`;
function next(vm, r) {
  const b = r.bisect;
  if (!b.bad || !b.good.length) { const m = `status: waiting for ${b.bad ? 'good commit(s), bad commit known' : b.good.length ? `bad commit, ${plural(b.good.length, 'good commit')} known` : 'both good and bad commits'}\n`; b.log += `# ${m}`; return { text: m }; }
  const far = b.good.find(g => !history(r, b.bad).includes(g));
  if (far) {
    const base = mergeBase(r, b.bad, far);
    if (base === b.bad) return { err: 'Some good revs are not ancestors of the bad rev.\ngit bisect cannot work properly in this case.\nMaybe you mistook good and bad revs?\n', code: 1 };
    if (!b.good.some(g => history(r, g).includes(base) && history(r, b.bad).includes(g))) { goto(vm, r, base, { detach: true }); return { text: `Bisecting: a merge base must be tested\n${line(r, base)}\n` }; }
  }
  const m = middle(r, b.bad, b.good);
  if (!m) return { text: `${b.bad} was both good and bad\n`, code: 1 };
  if (m.oid === b.bad) {
    const c = r.objects.get(b.bad), d = changesOf(r, c);
    b.found = b.bad; b.log += `# first bad commit: ${line(r, b.bad)}\n`;
    return { text: `${b.bad} is the first bad commit\n${cut(r, b.bad)}\n${stat(r, d)}${modes(d)}` };
  }
  if (headOid(r) !== m.oid) goto(vm, r, m.oid, { detach: true });
  const left = m.nr - m.w - 1;
  return { text: `Bisecting: ${plural(left, 'revision')} left to test after this (roughly ${plural(steps(m.nr), 'step')})\n${line(r, m.oid)}\n` };
}
function judge(vm, r, word, oids) {
  const b = r.bisect;
  for (const o of oids) {
    if (word === 'bad') b.bad = o; else if (!b.good.includes(o)) b.good.push(o);
    mark(r, word, o); b.log += `# ${word}: ${line(r, o)}\ngit bisect ${word} ${o}\n`;
  }
  return next(vm, r);
}
function back(vm, r, to) { const b = r.bisect; r.bisect = null; unmark(r); return goto(vm, r, to ?? b.start, { detach: to ? true : !r.refs.has(`refs/heads/${b.start}`), brief: true }); }

// --- blame -------------------------------------------------------------------------
// Har satr qaysi commit'da paydo bo'lgani: o'zgarmagan satrlar ota commit'ga qarab uzatiladi
function origins(r, files, path, text, parents) {
  const out = [], start = lines(text).map((s, i) => ({ at: i, n: i }));
  const pass = (oid, p, body, items, ps) => {
    for (const q of ps) {
      if (!items.length) return;
      const past = filesAt(r, q), now = oid ? filesAt(r, oid) : files, from = past.has(p) ? p : compare(r, past, now).find(x => x.path === p && x.kind === 'R')?.from;
      if (!from) continue;
      const old = data(r, past.get(from)), H = changes(lines(old), lines(body)), go = [], stay = [];
      for (const it of items) {
        let shift = 0, own = false;
        for (const h of H) { if (it.n >= h.b1) shift += (h.a1 - h.a0) - (h.b1 - h.b0); else { own = it.n >= h.b0; break; } }
        if (own) stay.push(it); else go.push({ at: it.at, n: it.n + shift });
      }
      items = stay;
      if (go.length) pass(q, from, old, go, r.objects.get(q).parents);
    }
    for (const it of items) out[it.at] = { oid, path: p };
  };
  pass(null, path, text, start, parents);
  return out;
}

export const PRO = {
  'cherry-pick'(vm, r, args) {
    const [f, rest] = opts('cherry-pick', args, 'x n no-commit e edit no-edit abort continue skip quit ff m:'), s = r.state?.type === 'cherry' ? r.state : null;
    f.n ||= f['no-commit']; f.e ||= f.edit;
    if (f.abort || f.continue || f.skip || f.quit) {
      if (!s) die(`error: no cherry-pick ${f.skip ? '' : 'or revert '}in progress\nfatal: cherry-pick failed`);
      if (f.quit) { r.state = null; return {}; }
      if (f.abort && headOid(r) !== s.safe) { r.state = null; return { err: 'warning: You seem to have moved HEAD. Not rewinding, check your HEAD!\n' }; }
      if (f.abort) { undo(vm, r, headOid(r)); if (headOid(r) !== s.orig) { r.orig = headOid(r); } const o = s.orig; if (headOid(r) !== o) { const m = { files: filesAt(r, o), text: new Map(), conflicts: new Map() }; applyMerge(vm, r, m, filesAt(r, headOid(r))); } moveHead(vm, r, o, `reset: moving to ${o}`); return {}; }
      if (f.skip) { undo(vm, r, headOid(r)); log(vm, r, 'HEAD', headOid(r), `reset: moving to ${headOid(r)}`); return pickAll(vm, r, s.todo, s.orig, s.f); }
      if (r.conflicts.size) throw Object.assign(new Fail("error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add/rm <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.", 128), { out: [...r.conflicts.keys()].map(p => `U\t${p}\n`).join('') });
      let text = '';
      if (s.oid) { if (same(r, headOid(r))) return { pre: EMPTY, text: status(vm, r), code: 1 }; text = land(vm, r, s.message, s.author, 'commit (cherry-pick)'); vm.silent = 'cherry-pick'; }
      return pickAll(vm, r, s.todo, s.orig, s.f, text);
    }
    if (!rest.length) die("UNKNOWN git cherry-pick: qaysi commit? Hash'ini yozing, masalan git cherry-pick 3f2a1bc", 129);
    if (f.m) die('UNKNOWN git cherry-pick -m', 129);
    if (r.conflicts.size) die("error: Cherry-picking is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add/rm <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: cherry-pick failed");
    if (s) die('error: a cherry-pick or revert is already in progress\nhint: try "git cherry-pick (--continue | --skip | --abort | --quit)"\nfatal: cherry-pick failed');
    const todo = rest.flatMap(x => { const two = x.match(/^(.*?)\.\.(.*)$/), get = y => { const o = rev(r, y, true); return o && r.objects.get(o).type === 'commit' ? o : die(`fatal: bad revision '${x}'`); }; if (!two) return [get(x)]; const no = new Set(history(r, get(two[1] || 'HEAD'))); return history(r, get(two[2] || 'HEAD')).filter(o => !no.has(o)).reverse(); });
    if (!todo.length) die('error: empty commit set passed\nfatal: cherry-pick failed');
    if (treeStatus(vm, r).staged.length && !f.n) die('error: your local changes would be overwritten by cherry-pick.\nhint: commit your changes or stash them to proceed.\nfatal: cherry-pick failed');
    who(vm, r);
    return pickAll(vm, r, todo, headOid(r), f);
  },
  tag(vm, r, args) {
    const [f, rest] = opts('tag', args, 'a annotate m: d delete l list n f force contains sort: s v'), all = tags(r);
    if (f.s || f.v) die(`UNKNOWN git tag -${f.s ? 's' : 'v'}`, 129);
    if (f.d || f.delete) {
      let text = '', err = '';
      for (const x of rest) { const k = `refs/tags/${x}`, o = r.refs.get(k); if (!o) { err += `error: tag '${x}' not found.\n`; continue; } r.refs.delete(k); text += `Deleted tag '${x}' (was ${short(o)})\n`; }
      return { text, err, code: err ? 1 : 0 };
    }
    if (!rest.length || f.l || f.list || f.contains || (f.n && !f.m && !f.a)) {
      const at = f.contains ? commitish(r, rest[0] ?? 'HEAD') : null, pat = f.contains ? [] : rest.map(like), key = (f.sort ?? '').replace(/^-/, ''), when = o => { const x = r.objects.get(o); return (x.tagger ?? x.committer).time; };
      const list = all.filter(([n, o]) => (!pat.length || pat.some(p => p.test(n))) && (!at || history(r, peel(r, o)).includes(at)));
      if (key) { if (/^(v|version):refname$/.test(key)) list.sort((a, b) => version(a[0], b[0])); else if (key === 'creatordate' || key === 'taggerdate') list.sort((a, b) => when(a[1]) - when(b[1]) || cmp(a[0], b[0])); else if (key !== 'refname') die(`UNKNOWN git tag --sort=${key}: bu terminalda v:refname va creatordate bor`, 129); if (f.sort[0] === '-') { if (/date$/.test(key)) list.sort((a, b) => when(b[1]) - when(a[1]) || cmp(a[0], b[0])); else list.reverse(); } }
      return { text: list.map(([n, o]) => (f.n ? `${n.padEnd(15)} ${subject(r.objects.get(o))}\n` : `${n}\n`)).join('') };
    }
    const [name, x = 'HEAD'] = rest, k = `refs/tags/${name}`, old = r.refs.get(k), note = f.a || f.annotate || f.m;
    if (rest.length > 2) die('fatal: too many arguments');
    if (/^-|\s|\.\.|[~^:?*[\\]|\/$|\.lock$|^$/.test(name)) die(`fatal: '${name}' is not a valid tag name.`);
    if (old && !f.f && !f.force) die(`fatal: tag '${name}' already exists`);
    const oid = objectOf(r, x, true) ?? die(`fatal: Failed to resolve '${x}' as a valid ref.`);
    let to = oid;
    if (note) {
      const tagger = who(vm, r);
      if (!f.m) { vm.edit = { commit: args, cmd: 'tag', name: 'TAG_EDITMSG', text: old && r.objects.get(old).tag ? r.objects.get(old).message : '' }; return {}; }
      const message = clean(f.m.join('\n\n'));
      if (!message && !f.m.length) die('fatal: no tag message?');
      to = put(r.objects, { type: 'tag', object: oid, tag: name, tagger, message });
    }
    r.refs.set(k, to);
    return { text: old && old !== to ? `Updated tag '${name}' (was ${short(old)})\n` : '' };
  },
  describe(vm, r, args) {
    const [f, [x = 'HEAD']] = opts('describe', args, 'tags always abbrev: long'), oid = commitish(r, x), all = tags(r), own = all.filter(([, o]) => f.tags || r.objects.get(o).type === 'tag').map(([n, o]) => ({ n, o: peel(r, o), a: r.objects.get(o).type === 'tag', t: r.objects.get(o).tagger?.time ?? 0 }));
    const mine = history(r, oid), best = mine.map(o => own.filter(t => t.o === o).sort((a, b) => b.a - a.a || b.t - a.t || cmp(a.n, b.n))[0]).filter(Boolean).map(t => ({ ...t, d: mine.length - history(r, t.o).filter(o => mine.includes(o)).length })).sort((a, b) => a.d - b.d)[0];
    if (!best) { if (f.always) return { text: `${short(oid)}\n` }; die(!all.length ? 'fatal: No names found, cannot describe anything.' : f.tags || !all.some(([, o]) => r.objects.get(o).type !== 'tag' && mine.includes(o)) ? `fatal: No tags can describe '${oid}'.\nTry --always, or create some tags.` : `fatal: No annotated tags can describe '${oid}'.\nHowever, there were unannotated tags: try --tags.`); }
    return { text: `${best.n}${(best.d || f.long) && f.abbrev !== '0' ? `-${best.d}-g${short(oid)}` : ''}\n` };
  },
  bisect(vm, r, args) {
    const [sub, ...rest] = args, b = r.bisect;
    if (!sub) die('UNKNOWN git bisect: amalni yozing. Bori: start, good, bad, run, log, reset', 129);
    if (sub === 'start') {
      if (rest.some(x => x.startsWith('-'))) die(`UNKNOWN git bisect ${rest.find(x => x.startsWith('-'))}`, 129);
      const [bad, ...good] = rest.map(x => { const o = rev(r, x, true); return o && r.objects.get(o).type === 'commit' ? o : die(`UNKNOWN git bisect start: «${x}» degan commit yoki branch topilmadi`, 129); });
      let err = '';
      if (b) err = back(vm, r).err;
      if (!headOid(r)) die('fatal: bad HEAD - I need a HEAD');
      r.bisect = { start: branchOf(r) ?? headOid(r), bad: null, good: [], log: '' };
      if (!bad) { r.bisect.log = 'git bisect start\n'; return { ...next(vm, r), pre: err }; }
      r.bisect.bad = bad; mark(r, 'bad', bad); for (const g of good) { r.bisect.good.push(g); mark(r, 'good', g); }
      r.bisect.log = `${`# bad: ${line(r, bad)}\n`}${good.map(g => `# good: ${line(r, g)}\n`).join('')}git bisect start ${rest.map(x => `'${x}'`).join(' ')}\n`;
      const res = next(vm, r);
      if (res.code) { r.bisect = null; unmark(r); }
      return { ...res, pre: err };
    }
    if (sub === 'reset') { if (!b) return {}; const to = rest[0] && commitish(r, rest[0]); return back(vm, r, to); }
    if (!['good', 'bad', 'old', 'new', 'log', 'run', 'visualize', 'view'].includes(sub)) die(`UNKNOWN git bisect: ${sub} bu terminalda yo'q. Bori: start, good, bad, run, log, reset`, 129);
    if (!b) return { err: sub === 'log' ? 'error: We are not bisecting.\n' : START, code: 1 };
    if (sub === 'log') return { text: b.log };
    if (sub === 'visualize' || sub === 'view') die('UNKNOWN git bisect visualize: o\'rniga git log --oneline yozing', 129);
    if (sub !== 'run') {
      const word = { old: 'good', new: 'bad' }[sub] ?? sub;
      return judge(vm, r, word, (rest.length ? rest : ['HEAD']).map(x => { const o = rev(r, x, true); return o && r.objects.get(o).type === 'commit' ? o : die(`error: Bad rev input: ${x}`, 1); }));
    }
    if (!rest.length) die('UNKNOWN git bisect run: tekshiradigan buyruqni yozing, masalan git bisect run grep -q Telefon index.html', 129);
    if (!b.bad || !b.good.length) return { err: "error: bisect run failed: 'git bisect--helper --bisect-next-check' failed\n".slice(0, 0) + 'You need to give me at least one good and one bad revision.\nYou can use "git bisect bad" and "git bisect good" for that.\n', code: 1 };
    let text = '';
    for (let i = 0; i < 50 && !b.found; i++) {
      const x = runArgs(vm, rest);
      text += `running ${rest.map(a => `'${a.replace(/'/g, "'\\''")}'`).join(' ')}\n${x.text}`;
      if (x.code >= 126) return { text, err: `${x.err}error: bisect run failed: exit code ${x.code} from ${rest.map(a => `'${a}'`).join(' ')} is < 0 or >= 128\n`, code: 1 };
      text += judge(vm, r, x.code ? 'bad' : 'good', [headOid(r)]).text ?? '';
    }
    return { text: `${text}bisect found first bad commit\n` };
  },
  blame(vm, r, args) {
    const [f, rest, more] = opts('blame', args, 'L: s e show-email w'), path = more?.[0] ?? rest.pop(), at = rest[0];
    if (!path) die('UNKNOWN git blame: fayl nomini yozing, masalan git blame menyu.txt', 129);
    const from = at ? commitish(r, at) : headOid(r), files = filesAt(r, from), p = inRepo(vm, r, path);
    if (!files.has(p) && (at || !r.index.has(p))) die(`fatal: no such path '${p}' in ${at ?? 'HEAD'}`);
    const text = at ? data(r, files.get(p)) : vm.files.get(resolve(vm, path)) ?? die(`fatal: Cannot lstat '${p}': No such file or directory`), all = lines(text), now = new Map(files); now.set(p, blob(r, text));
    let from1 = 1, to = all.length;
    if (f.L) { const m = f.L.match(/^(\d+)?,?(\+?\d+)?$/); if (!m) die('UNKNOWN git blame -L: masalan -L 2,5', 129); from1 = Number(m[1] ?? 1); if (from1 > all.length) die(`fatal: file ${p} has only ${plural(all.length, 'line')}`); to = !f.L.includes(',') || !m[2] ? all.length : m[2][0] === '+' ? from1 + Number(m[2]) - 1 : Number(m[2]); }
    const own = at ? (() => { const c = r.objects.get(from); return origins(r, files, p, text, [from]).map(x => x ?? { oid: from, path: p, c }); })() : origins(r, now, p, text, [from]);
    const rows = all.map((s, i) => ({ ...own[i], s: s.replace(/\n$/, ''), n: i + 1 })).slice(from1 - 1, to).map(x => { const c = x.oid && r.objects.get(x.oid); return { ...x, id: !x.oid ? '00000000' : c.parents.length ? x.oid.slice(0, 8) : `^${short(x.oid)}`, name: f.e || f['show-email'] ? `<${c ? c.author.email : 'not.committed.yet'}>` : c ? c.author.name : 'Not Committed Yet', time: c ? c.author.time : vm.time }; });
    const w = Math.max(...rows.map(x => x.name.length)), num = String(to).length, moved = rows.some(x => x.path !== p) || new Set(rows.map(x => x.path)).size > 1, pw = Math.max(...rows.map(x => x.path.length)), day = t => new Date((t + 5 * 3600) * 1000).toISOString().slice(0, 19).replace('T', ' ');
    return { text: rows.map(x => `${x.id}${moved ? ` ${x.path.padEnd(pw)}` : ''} ${f.s ? '' : `(${x.name.padEnd(w)} ${day(x.time)} +0500 `}${String(x.n).padStart(num)}) ${x.s}\n`).join('') };
  },
  shortlog(vm, r, args) {
    const [f, [x = 'HEAD']] = opts('shortlog', args, 's n e'), by = new Map();
    for (const o of history(r, commitish(r, x)).reverse()) { const c = r.objects.get(o), k = `${c.author.name}${f.e ? ` <${c.author.email}>` : ''}`; by.set(k, [...(by.get(k) ?? []), subject(c)]); }
    const rows = [...by].sort((a, b) => (f.n && b[1].length - a[1].length) || cmp(a[0], b[0]));
    return { text: rows.map(([k, l]) => (f.s ? `${String(l.length).padStart(6)}\t${k}\n` : `${k} (${l.length}):\n${l.map(s => `      ${s}\n`).join('')}\n`)).join('') };
  },
  'ls-tree'(vm, r, args) {
    const [f, [x, ...paths]] = opts('ls-tree', args, 'r name-only');
    if (!x) die('UNKNOWN git ls-tree: commit yozing, masalan git ls-tree HEAD', 129);
    const o = r.objects.get(rev(r, x.replace(/\^\{tree\}$/, ''), true) ?? die(`fatal: Not a valid object name ${x}`)), tree = o.type === 'commit' ? o.tree : o.type === 'tree' ? rev(r, x) : die('fatal: not a tree object');
    const walk = (t, pre) => r.objects.get(t).entries.flatMap(e => ((f.r || paths.some(p => p.startsWith(`${pre}${e.name}/`))) && e.mode === '40000' ? walk(e.oid, `${pre}${e.name}/`) : [{ ...e, path: pre + e.name }]));
    return { text: walk(tree, '').filter(e => !paths.length || paths.some(p => e.path === p.replace(/\/$/, '') || e.path.startsWith(`${p.replace(/\/$/, '')}/`))).map(e => (f['name-only'] ? `${e.path}\n` : `${e.mode.padStart(6, '0')} ${r.objects.get(e.oid).type} ${e.oid}\t${e.path}\n`)).join('') };
  },
  'hash-object'(vm, r, args) {
    const [f, rest] = opts('hash-object', args, 'w stdin'), all = [...(f.stdin ? [vm.input ?? ''] : []), ...rest.map(p => vm.files.get(resolve(vm, p)) ?? die(`fatal: could not open '${p}' for reading: No such file or directory`))];
    if (!all.length) die('UNKNOWN git hash-object: fayl nomini yozing', 129);
    return { text: all.map(s => `${put(f.w ? r.objects : new Map(), { type: 'blob', data: s })}\n`).join('') };
  },
};
