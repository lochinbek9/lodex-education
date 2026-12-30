// merge, rebase va stash. Yordamchi amallar git.js da, natija haqiqiy Git bilan solishtirilgan (npm run test:git).
import { Fail } from './shell.js';
import { put, writeTree } from './objects.js';
import { merge3 } from './diff.js';
import { topo } from './graph.js';
import {
  blob, branchOf, cfg, changesOf, clean, commitish, compare, data, date, die, dropFile, filesAt, headOid, history, log, modes, moveHead, opts, patch, plural, rev, setFile, short,
  sortIndex, stat, status, subject, toTree, treeStatus, upstream, who, workFiles,
} from './git.js';

// Eng yaqin umumiy ajdod
export function mergeBase(r, a, b) { const A = new Set(history(r, a)); return history(r, b).find(o => A.has(o)) ?? null; }
export const contains = (r, tip, oid) => history(r, tip).includes(oid);

// Uch surat birlashtiriladi: { files: Map(yo'l → oid), text: Map(konfliktli matnlar), conflicts, notes }
export function mergeTrees(r, base, ours, theirs, names) {
  const B = new Map(base), O = new Map(ours), T = new Map(theirs), out = { files: new Map(), text: new Map(), conflicts: new Map(), notes: [] };
  for (const [S, X, list] of [[O, T, compare(r, base, ours)], [T, O, compare(r, base, theirs)]]) for (const x of list) {
    if (x.kind !== 'R' || S.has(x.from) || !B.has(x.from)) continue;   // bir tomonda nomi o'zgargan fayl
    if (X.has(x.from) && !X.has(x.path)) { X.set(x.path, X.get(x.from)); X.delete(x.from); } else if (!X.has(x.path)) continue;
    B.set(x.path, B.get(x.from)); B.delete(x.from);
  }
  for (const p of [...new Set([...B.keys(), ...O.keys(), ...T.keys()])].sort()) {
    const b = B.get(p), o = O.get(p), t = T.get(p), pick = o === t || t === b ? o : o === b ? t : null;
    if (pick !== null) { if (pick) out.files.set(p, pick); continue; }
    const c = { base: b, ours: o, theirs: t };
    if (!o || !t) {
      out.notes.push(!o ? `CONFLICT (modify/delete): ${p} deleted in ${names[0]} and modified in ${names[1]}.  Version ${names[1]} of ${p} left in tree.` : `CONFLICT (modify/delete): ${p} deleted in ${names[1]} and modified in ${names[0]}.  Version ${names[0]} of ${p} left in tree.`);
      out.conflicts.set(p, c); out.text.set(p, data(r, o ?? t)); continue;
    }
    const m = merge3(data(r, b), data(r, o), data(r, t), names);
    out.notes.push(`Auto-merging ${p}`);
    if (m.conflict) { out.notes.push(`CONFLICT (${b ? 'content' : 'add/add'}): Merge conflict in ${p}`); out.conflicts.set(p, c); out.text.set(p, m.text); } else out.files.set(p, blob(r, m.text));
  }
  return out;
}
export const tell = m => m.notes.map(x => `${x}\n`).join('');
const list = l => l.map(p => `\t${p}\n`).join('');

// Natijani papka va index'ga yozadi. Saqlanmagan ish ustidan yozilmaydi: xato matnlari ro'yxati qaytadi
export function blocked(vm, r, m, ours, verb = 'merge') {
  const work = workFiles(vm, r), touch = [...new Set([...ours.keys(), ...m.files.keys(), ...m.text.keys()])].filter(p => m.text.has(p) || ours.get(p) !== m.files.get(p)).sort();
  const dirty = touch.filter(p => ours.has(p) && (work.has(p) ? blob(r, work.get(p)) !== ours.get(p) : r.index.has(p) && false)), loose = touch.filter(p => !ours.has(p) && work.has(p) && blob(r, work.get(p)) !== m.files.get(p));
  return `${dirty.length ? `error: Your local changes to the following files would be overwritten by ${verb}:\n${list(dirty)}Please commit your changes or stash them before you ${verb}.\n` : ''}${loose.length ? `error: The following untracked working tree files would be overwritten by ${verb}:\n${list(loose)}Please move or remove them before you ${verb}.\n` : ''}${dirty.length || loose.length ? 'Aborting\n' : ''}`;
}
export function applyMerge(vm, r, m, ours) {
  for (const p of new Set([...ours.keys(), ...m.files.keys(), ...m.text.keys()])) {
    if (m.text.has(p)) { r.index.delete(p); setFile(vm, r, p, m.text.get(p)); continue; }
    if (ours.get(p) === m.files.get(p)) continue;
    if (m.files.has(p)) { r.index.set(p, m.files.get(p)); setFile(vm, r, p, data(r, m.files.get(p))); } else { r.index.delete(p); dropFile(vm, r, p); }
  }
  for (const [p, c] of m.conflicts) r.conflicts.set(p, c);
  sortIndex(r);
}
const commitAs = (vm, r, message, parents, author) => { const me = who(vm, r); return put(r.objects, { type: 'commit', tree: writeTree(r.objects, r.index), parents, author: author ?? me, committer: me, message }); };
// Tugallanmagan amaldan qaytish: faqat shu amal tekkan fayllar tiklanadi
export function undo(vm, r, target) {
  const head = filesAt(r, target);
  for (const p of new Set([...r.conflicts.keys(), ...[...head.keys(), ...r.index.keys()].filter(x => head.get(x) !== r.index.get(x))])) { if (head.has(p)) { r.index.set(p, head.get(p)); setFile(vm, r, p, data(r, head.get(p))); } else { r.index.delete(p); dropFile(vm, r, p); } }
  r.conflicts.clear(); r.state = null; sortIndex(r);
}

const BUSY = "error: Merging is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add/rm <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.";
// title — commit xabaridagi nom, label — konflikt belgisidagi nom, how — reflog yozuvi
export function mergeInto(vm, r, oid, { title, label, how, f = {} }) {
  const head = headOid(r), base = head && mergeBase(r, head, oid);
  if (r.conflicts.size) die(BUSY);
  if (r.state?.type === 'merge') die('fatal: You have not concluded your merge (MERGE_HEAD exists).\nPlease, commit your changes before you merge.');
  if (head && contains(r, head, oid)) return { text: 'Already up to date.\n' };
  if (!head) { toTree(vm, r, filesAt(r, oid)); moveHead(vm, r, oid, `${how}: Fast-forward`); return { text: '' }; }
  const ours = filesAt(r, head), theirs = filesAt(r, oid);
  if (base === head && !f['no-ff']) {
    const pre = `Updating ${short(head)}..${short(oid)}\n`, m = { files: theirs, text: new Map(), conflicts: new Map() }, err = blocked(vm, r, m, ours);
    if (err) return { text: pre, err, code: 1 };
    const diff = compare(r, ours, theirs);
    if (f.squash) { applyMerge(vm, r, m, ours); return { text: `${pre}Fast-forward\nSquash commit -- not updating HEAD\n${stat(r, diff)}${modes(diff)}` }; }
    applyMerge(vm, r, m, ours); r.orig = head; moveHead(vm, r, oid, `${how}: Fast-forward`);
    return { text: `${pre}Fast-forward\n${stat(r, diff)}${modes(diff)}` };
  }
  if (f['ff-only']) die("hint: Diverging branches can't be fast-forwarded, you need to either:\nhint:\nhint: \tgit merge --no-ff\nhint:\nhint: or:\nhint:\nhint: \tgit rebase\nhint:\nhint: Disable this message with \"git config set advice.diverging false\"\nfatal: Not possible to fast-forward, aborting.");
  if (!base && !f['allow-unrelated-histories']) die('fatal: refusing to merge unrelated histories');
  const staged = treeStatus(vm, r).staged;
  if (staged.length) die(`error: Your local changes to the following files would be overwritten by merge:\n${staged.map(x => `  ${x.path}\n`).join('')}Merge with strategy ort failed.`, 2);
  who(vm, r);
  const m = mergeTrees(r, base ? filesAt(r, base) : new Map(), ours, theirs, ['HEAD', label]), err = blocked(vm, r, m, ours);
  if (err) die(`${err}Merge with strategy ort failed.`, 2);
  applyMerge(vm, r, m, ours); r.orig = head;
  const b = branchOf(r), message = `${f.m ? f.m.join('\n\n') : `Merge ${title}${b === 'main' || b === 'master' ? '' : ` into ${b ?? 'HEAD'}`}`}\n`;
  if (f.squash) {
    r.squash = `Squashed commit of the following:\n`;
    if (m.conflicts.size) return { text: `${tell(m)}Squash commit -- not updating HEAD\nAutomatic merge failed; fix conflicts and then commit the result.\n`, code: 1 };
    return { text: `${tell(m)}Squash commit -- not updating HEAD\n`, err: 'Automatic merge went well; stopped before committing as requested\n' };
  }
  if (m.conflicts.size || f['no-commit']) {
    r.state = { type: 'merge', heads: [oid], message, label, full: m.conflicts.size ? `${message}\n# Conflicts:\n${[...m.conflicts.keys()].map(p => `#\t${p}\n`).join('')}` : message };
    return m.conflicts.size ? { text: `${tell(m)}Automatic merge failed; fix conflicts and then commit the result.\n`, code: 1 } : { text: tell(m), err: 'Automatic merge went well; stopped before committing as requested\n' };
  }
  const done = commitAs(vm, r, message, [head, oid]), diff = compare(r, ours, r.index);
  moveHead(vm, r, done, `${how}: Merge made by the 'ort' strategy.`);
  if (!f.m && !f['no-edit']) vm.silent = 'merge';
  return { text: `${tell(m)}Merge made by the 'ort' strategy.\n${stat(r, diff)}${modes(diff)}` };
}
const titleOf = (r, x) => (r.refs.has(`refs/heads/${x}`) ? `branch '${x}'` : r.refs.has(`refs/remotes/${x}`) ? `remote-tracking branch '${x}'` : r.refs.has(`refs/tags/${x}`) ? `tag '${x}'` : `commit '${x}'`);

// --- rebase ----------------------------------------------------------------------
const patchId = (r, oid) => patch(r, changesOf(r, r.objects.get(oid))).replace(/^(index .*|@@ .*)$/gm, '');
const PICKHINT = 'hint: Resolve all conflicts manually, mark them as resolved with\nhint: "git add/rm <conflicted_files>", then run "git rebase --continue".\nhint: You can instead skip this commit: run "git rebase --skip".\nhint: To abort and get back to the state before "git rebase", run "git rebase --abort".\nhint: Disable this message with "git config set advice.mergeConflict false"\n';
// Yangi commit haqidagi qatorlar: muharrir ochilgan qadamdan keyin chiqadi
function told(r, oid, dated) {
  const n = r.objects.get(oid), d = changesOf(r, n);
  return `[detached HEAD ${short(oid)}] ${subject(n)}\n${n.author.email !== n.committer.email ? ` Author: ${n.author.name} <${n.author.email}>\n` : ''}${dated ? ` Date: ${date(n.author.time)}\n` : ''}${stat(r, d).split('\n').slice(-2).join('\n')}${modes(d)}`;
}
// squash va fixup'da yig'ilgan xabarlar muharrirda shu ko'rinishda chiqadi
const nth = n => `${n}${['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] ?? 'th'}`;
const joined = list => `# This is a combination of ${list.length} commits.\n${list.map((x, i) => (x.skip ? `# The commit message #${i + 1} will be skipped:\n\n${x.text.trimEnd().split('\n').map(l => `# ${l}`.trimEnd()).join('\n')}\n` : `# ${i ? `This is the commit message #${i + 1}` : `This is the ${nth(1)} commit message`}:\n\n${x.text.trimEnd()}\n`)).join('\n')}`;
const HELP = '\n# Please enter the commit message for your changes. Lines starting\n# with \'#\' will be ignored, and an empty message aborts the commit.\n';
// Xabar muharriri: saqlanganda go(matn) ishlaydi, rebase shu joydan davom etadi
const ask = (vm, text, go) => { vm.edit = { name: 'COMMIT_EDITMSG', message: true, text: `${text}${HELP}`, keep: text, go }; };
const MELD = /^(squash|fixup)$/;

// Tanlangan o'zgarish index'da turibdi: uni ro'yxatdagi amalga qarab commit qiladi. Muharrir ochilsa — true
function settle(vm, r, it, done, note = it.a) {
  const s = r.state, c = r.objects.get(it.oid), head = headOid(r);
  const save = (message, parents, author) => { const oid = commitAs(vm, r, message, parents, author); moveHead(vm, r, oid, `${s.how} (${note}): ${message.split('\n')[0]}`); return oid; };
  const edited = (text, parents, author) => ask(vm, text, t => { const message = clean(t.split('\n').filter(l => l[0] !== '#').join('\n')); if (!message) die('Aborting commit due to empty commit message.', 1); s.cur = null; s.chain = null; return done(told(r, save(message, parents, author), !(note === 'continue' && it.a === 'reword'))); });
  if (it.a === 'reword') { if (!it.ff && note !== 'continue') save(c.message, [head], c.author); edited(c.message, it.ff ? c.parents : [head], c.author); return true; }
  if (!MELD.test(it.a)) { save(c.message, [head], c.author); return false; }
  const old = r.objects.get(head), more = MELD.test(s.todo.find(x => x.a !== 'drop')?.a);
  s.chain ??= [{ text: old.message }]; s.chain.push({ text: c.message.replace(/^(squash|fixup)! /, (m) => (it.a === 'squash' ? '' : m)), skip: it.a === 'fixup' });
  if (more) { save(joined(s.chain), old.parents, old.author); return false; }
  if (s.chain.slice(1).every(x => x.skip)) { save(s.chain[0].text, old.parents, old.author); s.chain = null; return false; }
  edited(joined(s.chain), old.parents, old.author);
  return true;
}
function step(vm, r, pre = '', text = '') {
  const s = r.state;
  let err = pre;
  while (s.todo.length) {
    const it = s.todo.shift(), { oid } = it, c = r.objects.get(oid), head = headOid(r), ours = filesAt(r, head), label = `${short(oid)} (${subject(c)})`, more = t => step(vm, r, '', t);
    s.done.push(it); s.cur = null; s.amend = null;
    if (it.a === 'drop') continue;
    it.ff = c.parents[0] === head && !MELD.test(it.a);
    if (it.ff) {
      applyMerge(vm, r, { files: filesAt(r, oid), text: new Map(), conflicts: new Map() }, ours); r.head = oid; log(vm, r, 'HEAD', oid, `${s.how}: fast-forward`);
    } else {
      const m = mergeTrees(r, filesAt(r, c.parents[0]), ours, filesAt(r, oid), ['HEAD', label]);
      applyMerge(vm, r, m, ours);
      if (m.conflicts.size) { s.cur = it; s.message = c.message; s.full = `${c.message}\n# Conflicts:\n${[...m.conflicts.keys()].map(p => `#\t${p}\n`).join('')}`; return { text: text + tell(m), err: `${err}error: could not apply ${short(oid)}... ${subject(c)}\n${PICKHINT}Could not apply ${short(oid)}... ${it.tail ?? `# ${subject(c)}`}\n`, code: 1 }; }
      if (writeTree(r.objects, r.index) === r.objects.get(head).tree) { err += `dropping ${oid} ${subject(c)} -- patch contents already upstream\n`; continue; }
    }
    if (it.a === 'reword' || (!it.ff && it.a !== 'edit')) { if (settle(vm, r, it, more)) return { text, err }; } else if (!it.ff) settle(vm, r, { ...it, a: 'pick' }, more, 'edit');
    if (it.a === 'edit') { s.amend = headOid(r); return { text, err: `${err}Stopped at ${short(oid)}...  ${it.tail ?? `# ${subject(c)}`}\nYou can amend the commit now, with\n\n  git commit --amend \n\nOnce you are satisfied with your changes, run\n\n  git rebase --continue\n` }; }
  }
  const tip = headOid(r), ref = s.branch && `refs/heads/${s.branch}`;
  if (ref) { if (r.refs.get(ref) !== tip) log(vm, r, ref, tip, `${s.how} (finish): ${ref} onto ${s.onto}`); r.refs.set(ref, tip); r.head = ref; r.from = null; log(vm, r, 'HEAD', tip, `${s.how} (finish): returning to ${ref}`); }
  r.state = null; r.orig = s.orig;
  return { text, err: `${err}Successfully rebased and updated ${ref ?? 'detached HEAD'}.\n` };
}

// --- rebase -i: ro'yxat muharrirda ochiladi ---------------------------------------
const WORDS = { p: 'pick', r: 'reword', e: 'edit', s: 'squash', f: 'fixup', d: 'drop' }, FIX = "You can fix this with 'git rebase --edit-todo' and then run 'git rebase --continue'.\nOr you can abort the rebase with 'git rebase --abort'.\n";
const sheet = (r, items, onto, tip) => `${items.map(x => x.raw ?? `${x.a} ${short(x.oid)} ${x.tail ?? `# ${subject(r.objects.get(x.oid))}`}`).join('\n') || 'noop'}\n
# Rebase ${short(onto)}..${short(tip)} onto ${short(onto)} (${plural(items.length || 1, 'command')})
#
# Commands:
# p, pick <commit> = use commit
# r, reword <commit> = use commit, but edit the commit message
# e, edit <commit> = use commit, but stop for amending
# s, squash <commit> = use commit, but meld into previous commit
# f, fixup <commit> = like "squash" but keep only the previous
#                    commit's log message
# d, drop <commit> = remove commit
#
# These lines can be re-ordered; they are executed from top to bottom.
#
# If you remove a line here THAT COMMIT WILL BE LOST.
#
# However, if you remove everything, the rebase will be aborted.
#
`;
function readTodo(r, text) {
  const rows = text.split('\n').map(l => l.trim()).filter(l => l && l[0] !== '#'), items = [];
  let err = '';
  for (const [i, raw] of rows.entries()) {
    if (raw === 'noop') continue;
    const [w, id, ...tail] = raw.split(/\s+/), a = WORDS[w] ?? w;
    if (/^(exec|x|break|b|label|l|reset|t|merge|m|update-ref|u)$/.test(w)) die(`UNKNOWN git rebase -i: ${w} bu terminalda yo'q. Bori: pick, reword, edit, squash, fixup, drop`, 129);
    const oid = Object.values(WORDS).includes(a) ? id && rev(r, id, true) : null;
    if (!Object.values(WORDS).includes(a)) err += `error: invalid command '${w}'\nerror: invalid line ${i + 1}: ${raw}\n`;
    else if (!oid) err += `${id ? `error: could not parse '${id}'\n` : `error: missing arguments for ${a}\n`}error: invalid line ${i + 1}: ${raw}\n`;
    const known = id && rev(r, id, true);
    items.push(oid ? { a, oid, tail: tail.join(' ') } : { raw: known ? [w, short(known), ...tail].join(' ') : raw });
  }
  const first = items.find(x => x.a !== 'drop');
  if (!err && MELD.test(first?.a)) err = `error: cannot '${first.a}' without a previous commit\n`;
  return { items, err, empty: !rows.length, noop: rows[0] === 'noop' };
}
// fixup! va squash! xabarli commit'lar o'z commit'i ostiga ko'chadi (--autosquash)
function gather(r, items) {
  const out = [], line = x => subject(r.objects.get(x.oid));
  for (const x of items) {
    const m = line(x).match(/^(fixup|squash)! ((?:(?:fixup|squash)! )*)(.*)$/), at = m ? out.findIndex(y => !MELD.test(y.a) && (line(y) === m[3] || (/^[0-9a-f]{4,}$/.test(m[3]) && y.oid.startsWith(m[3])) || line(y).startsWith(m[3]))) : -1;
    if (at < 0) { out.push(x); continue; }
    let k = at + 1; while (MELD.test(out[k]?.a)) k++;
    out.splice(k, 0, { ...x, a: m[1] });
  }
  return out;
}

export function rebaseOnto(vm, r, up, name, onto = up) {
  const st = treeStatus(vm, r), head = headOid(r), b = branchOf(r);
  if (st.changed.length || st.staged.length) die(`error: cannot ${name.pull ? 'pull with rebase' : 'rebase'}: ${st.changed.length ? 'You have unstaged changes' : 'Your index contains uncommitted changes'}.\n${st.changed.length && st.staged.length ? 'error: additionally, your index contains uncommitted changes.\n' : ''}error: ${name.pull ? 'Please commit or stash them.' : 'Please commit or stash them.'}`, name.pull ? 128 : 1);
  who(vm, r);
  const skip = new Set(history(r, up)), mine = history(r, head).filter(o => !skip.has(o)), linear = mine.every(o => r.objects.get(o).parents.length < 2);
  if (!name.list && !name.auto && onto === up && skip.has(up) && contains(r, head, up) && linear) return { text: `Current branch ${b ?? 'HEAD'} is up to date.\n` };
  const fork = mergeBase(r, head, up), theirs = new Set(history(r, up).filter(o => !history(r, fork).includes(o) && r.objects.get(o).parents.length < 2).map(o => patchId(r, o)));
  const todo = topo(r.objects, [head], mine).filter(o => r.objects.get(o).parents.length < 2).reverse(), dup = todo.filter(o => theirs.has(patchId(r, o)));
  let list = todo.filter(o => !dup.includes(o)).map(oid => ({ a: 'pick', oid }));
  const pre = dup.length ? `${dup.map(o => `warning: skipped previously applied commit ${short(o)}\n`).join('')}hint: use --reapply-cherry-picks to include skipped commits\nhint: Disable this message with "git config set advice.skippedCherryPicks false"\n` : '';
  if (name.auto) list = gather(r, list);
  const begin = (picks, broken) => {
    const done = []; let at = onto;
    if (!broken) while (picks[0]?.a === 'drop' || (picks[0]?.a === 'pick' && r.objects.get(picks[0].oid).parents[0] === at)) { if (picks[0].a === 'pick') at = picks[0].oid; done.push(picks.shift()); }   // joyida turgan commit qayta yozilmaydi
    toTree(vm, r, filesAt(r, at), true);
    r.head = at; r.from = onto; log(vm, r, 'HEAD', at, `${name.pull ?? 'rebase'} (start): checkout ${name.at}`);
    r.state = { type: 'rebase', how: name.pull ?? 'rebase', todo: picks, done, onto, branch: b, orig: head, broken };
    return broken ? { err: `${pre}${broken}${FIX}`, code: 1 } : step(vm, r, pre);
  };
  if (!name.list) return begin(list);
  vm.edit = { name: 'git-rebase-todo', todo: true, text: sheet(r, list, onto, head), keep: '', go: text => { const x = readTodo(r, text); return x.empty ? { err: `${pre}error: nothing to do\n`, code: 1 } : begin(x.items, x.err); } };
  return {};
}

// --- stash -------------------------------------------------------------------------
const stashAt = (r, given) => { const x = given ?? 'stash@{0}', n = Number(x.match(/^(?:stash@\{)?(\d+)\}?$/)?.[1] ?? NaN), e = r.stash?.[n]; if (!given && !r.stash?.length) die('No stash entries found.', 1); return e ? [e, n] : die(Number.isNaN(n) ? `error: ${x} is not a valid reference` : `error: stash@{${n}} is not a valid reference`, 1); };
const setStash = r => { if (r.stash?.length) r.refs.set('refs/stash', r.stash[0].oid); else r.refs.delete('refs/stash'); };
const drop = (r, n) => { const [e] = r.stash.splice(n, 1); setStash(r); return e.oid; };
function useStash(vm, r, x, { index } = {}) {
  const [e] = stashAt(r, x), c = r.objects.get(e.oid), head = headOid(r), ours = new Map(r.index), extra = c.parents[2] ? filesAt(r, c.parents[2]) : new Map();
  if (r.conflicts.size) die(BUSY.replace('Merging', 'Applying').split('\n')[0], 1);
  const m = mergeTrees(r, filesAt(r, c.parents[0]), ours, filesAt(r, e.oid), ['Updated upstream', 'Stashed changes']), err = blocked(vm, r, m, ours);
  if (err) return { text: status(vm, r), err, code: 1 };
  const work = workFiles(vm, r), there = [...extra.keys()].filter(p => work.has(p));
  applyMerge(vm, r, m, ours);
  if (there.length) return { text: '', err: `${there.map(p => `${p} already exists, no checkout\n`).join('')}error: could not restore untracked files from stash\n`, code: 1 };
  for (const [p, o] of extra) setFile(vm, r, p, data(r, o));
  if (!m.conflicts.size) {
    if (index) { const idx = filesAt(r, c.parents[1]), was = filesAt(r, c.parents[0]); for (const p of [...ours.keys(), ...idx.keys()]) if (idx.get(p) !== was.get(p)) { if (idx.has(p)) ours.set(p, idx.get(p)); else ours.delete(p); } }
    const now = r.index; r.index = ours;
    if (!index) for (const [p, o] of now) if (!ours.has(p)) r.index.set(p, o);     // yangi fayl tanlangan holda qaytadi
    sortIndex(r);
  }
  return { text: tell(m) + status(vm, r), code: m.conflicts.size ? 1 : 0, head };
}

export const MERGE = {
  merge(vm, r, args) {
    const [f, rest] = opts('merge', args, 'no-ff ff ff-only abort continue m: no-edit edit squash no-commit allow-unrelated-histories q');
    if (f.abort) { if (r.state?.type !== 'merge') die('fatal: There is no merge to abort (MERGE_HEAD missing).'); undo(vm, r, headOid(r)); log(vm, r, 'HEAD', headOid(r), 'reset: moving to HEAD'); return {}; }
    if (f.continue) { if (r.state?.type !== 'merge') die('fatal: There is no merge in progress (MERGE_HEAD missing).'); return { commit: [] }; }
    if (!rest.length) { const u = upstream(r, branchOf(r)); if (!u) die('fatal: No remote for the current branch.'); rest.push(u.short); }
    if (rest.length > 1) die('UNKNOWN git merge: bitta branch yozing', 129);
    const [x] = rest, oid = rev(r, x, true);
    if (!oid) { const near = [...r.refs.keys()].filter(k => k.startsWith('refs/remotes/') && k.endsWith(`/${x}`)).map(k => `\t${k.slice(13)}\n`); die(`merge: ${x} - not something we can merge${near.length ? `\n\nDid you mean ${near.length > 1 ? 'one of these' : 'this'}?\n${near.join('')}` : ''}`, 1); }
    return mergeInto(vm, r, oid, { title: titleOf(r, x), label: x, how: `merge ${x}`, f });
  },
  rebase(vm, r, args) {
    const [f, rest] = opts('rebase', args, 'abort continue skip i interactive onto: no-edit autosquash no-autosquash edit-todo root'), s = r.state;
    if (f.root) die('UNKNOWN git rebase --root', 129);
    if (f.abort || f.continue || f.skip || f['edit-todo']) {
      if (s?.type !== 'rebase') die('fatal: no rebase in progress');
      if (f.abort) { undo(vm, r, headOid(r)); toTree(vm, r, filesAt(r, s.orig)); if (s.branch) r.head = `refs/heads/${s.branch}`; else r.head = s.orig; r.from = null; log(vm, r, 'HEAD', s.orig, `rebase (abort): returning to ${s.branch ? `refs/heads/${s.branch}` : s.orig}`); return {}; }
      s.how = 'rebase';
      const reread = text => { const x = readTodo(r, text); s.todo = x.items; s.broken = x.err; return x.err ? { err: `${x.err}${FIX}`, code: 1 } : {}; };
      if (f['edit-todo']) { const text = sheet(r, s.todo, s.onto, s.orig); vm.edit = { name: 'git-rebase-todo', todo: true, text, keep: text, go: t => { const pre = s.broken; return { pre, ...reread(t) }; } }; return {}; }
      if (s.broken) return { err: `${s.broken}error: please fix this using 'git rebase --edit-todo'.\n`, code: 1 };
      if (f.skip) { undo(vm, r, headOid(r)); r.state = s; return step(vm, r); }
      if (r.conflicts.size) return { text: `${[...r.conflicts.keys()].map(p => `${p}: needs merge\n`).join('')}You must edit all merge conflicts and then\nmark them as resolved using git add\n`, code: 1 };
      const st = treeStatus(vm, r);
      if (st.changed.length) return { text: 'You must edit all merge conflicts and then\nmark them as resolved using git add\n', code: 1 };
      let text = '';
      if (st.staged.length && s.amend) {
        if (headOid(r) !== s.amend) die('error: \nYou have uncommitted changes in your working tree. Please, commit them\nfirst and then run \'git rebase --continue\' again.', 1);
        const c = r.objects.get(s.amend), oid = commitAs(vm, r, c.message, c.parents, c.author);
        moveHead(vm, r, oid, `rebase (continue): ${subject(c)}`); text = told(r, oid, true); vm.silent = 'rebase';
      } else if (st.staged.length && s.cur && s.cur.a !== 'pick' && s.cur.a !== 'edit') {
        if (settle(vm, r, s.cur, t => step(vm, r, '', t), 'continue')) return {};
      } else if (st.staged.length && s.cur) {
        const c = r.objects.get(s.cur.oid), oid = commitAs(vm, r, c.message, [headOid(r)], c.author);
        moveHead(vm, r, oid, `rebase (continue): ${subject(c)}`); text = told(r, oid);
        vm.silent = 'rebase';
      }
      s.cur = null;
      const x = step(vm, r); return { ...x, text: text + x.text };
    }
    if (s && !(s.type === 'merge' && treeStatus(vm, r).staged.length)) die(s.type === 'rebase' ? "fatal: It seems that there is already a rebase-merge directory, and\nI wonder if you are in the middle of another rebase.  If that is the\ncase, please try\n\tgit rebase (--continue | --abort | --skip)\nIf that is not the case, please\n\trm -fr \".git/rebase-merge\"\nand run me again.  I am stopping in case you still have something\nvaluable there.\n" : 'fatal: You have not concluded your merge (MERGE_HEAD exists).');
    let [x, own] = rest;
    if (!x) { const u = upstream(r, branchOf(r)); if (!u) die(`There is no tracking information for the current branch.\nPlease specify which branch you want to rebase against.\nSee git-rebase(1) for details.\n\n    git rebase '<branch>'\n\nIf you wish to set tracking information for this branch you can do so with:\n\n    git branch --set-upstream-to=<remote>/<branch> ${branchOf(r)}\n`, 1); x = u.short; }
    if (own) die('UNKNOWN git rebase <branch> <branch>: avval git switch bilan branch\'ga o\'ting', 129);
    const up = rev(r, x, true) ?? die(`fatal: invalid upstream '${x}'`), onto = f.onto ? commitish(r, f.onto) : up;
    return rebaseOnto(vm, r, up, { at: f.onto ?? x, list: f.i || f.interactive, auto: f.autosquash || (cfg(vm, r, 'rebase.autosquash') === 'true' && !f['no-autosquash']) }, onto);
  },
  stash(vm, r, args) {
    const [sub = 'push', ...more] = args[0]?.startsWith('-') ? ['push', ...args] : args;
    if (sub === 'list') return { text: (r.stash ?? []).map((e, i) => `stash@{${i}}: ${e.msg}\n`).join('') };
    if (sub === 'clear') { r.stash = []; setStash(r); return {}; }
    if (sub === 'drop') { const [, n] = stashAt(r, more.filter(x => x !== '-q')[0]); const o = drop(r, n); return { text: `Dropped ${more.length ? '' : 'refs/'}stash@{${n}} (${o})\n` }; }
    if (sub === 'show') { const [f, rest] = opts('stash show', more, 'p patch stat'), [e] = stashAt(r, rest[0]), c = r.objects.get(e.oid), d = compare(r, filesAt(r, c.parents[0]), filesAt(r, e.oid)); return { text: f.p || f.patch ? patch(r, d) : stat(r, d) }; }
    if (sub === 'apply' || sub === 'pop') {
      const [f, rest] = opts(`stash ${sub}`, more, 'index q'), x = useStash(vm, r, rest[0], f), kept = 'The stash entry is kept in case you need it again.\n';
      if (sub === 'apply') return x;
      if (x.code) return { ...x, text: x.text + kept };
      const n = stashAt(r, rest[0])[1], o = drop(r, n); return { ...x, text: `${x.text}Dropped ${rest[0] ? '' : 'refs/'}stash@{${n}} (${o})\n` };
    }
    if (sub !== 'push' && sub !== 'save') die(`UNKNOWN git stash: ${sub} degan amal yo'q. Bori: push, list, show, pop, apply, drop`, 129);
    const [f, rest, paths] = opts('stash', more, 'm: u include-untracked k keep-index q'), head = headOid(r);
    if (rest.length || paths?.length) die("UNKNOWN git stash push: bu terminal alohida fayllarni emas, hammasini birga olib qo'yadi", 129);
    if (!head) die('You do not have the initial commit yet', 1);
    if (r.conflicts.size) die(`${[...r.conflicts.keys()].map(p => `${p}: needs merge\n`).join('')}`, 1);
    const s = treeStatus(vm, r), all = f.u || f['include-untracked'], me = who(vm, r), loose = all ? s.loose : [];
    if (!s.staged.length && !s.changed.length && !loose.length) return { text: 'No local changes to save\n' };
    const work = workFiles(vm, r), where = `${branchOf(r) ?? '(no branch)'}: ${short(head)} ${subject(r.objects.get(head))}`, mk = (files, parents, message) => put(r.objects, { type: 'commit', tree: writeTree(r.objects, files), parents, author: me, committer: me, message });
    const idx = mk(r.index, [head], `index on ${where}\n`), un = loose.length ? mk(new Map(loose.map(p => [p, blob(r, work.get(p))])), [], `untracked files on ${where}\n`) : null;
    const now = new Map([...new Set([...r.index.keys(), ...filesAt(r, head).keys()])].filter(p => work.has(p)).sort().map(p => [p, blob(r, work.get(p))])), msg = f.m ? `On ${branchOf(r) ?? '(no branch)'}: ${f.m.join('\n\n')}` : `WIP on ${where}`;
    const oid = mk(now, [head, idx, ...(un ? [un] : [])], msg);
    (r.stash ??= []).unshift({ oid, msg }); setStash(r);
    const keep = new Map(r.index);
    toTree(vm, r, filesAt(r, head)); if (r.state?.type === 'merge') r.state = null;
    for (const p of loose) dropFile(vm, r, p);
    if (f.k || f['keep-index']) { for (const [p, o] of keep) setFile(vm, r, p, data(r, o)); r.index = keep; }
    return { text: `Saved working directory and index state ${msg}\n` };
  },
};
