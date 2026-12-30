// Git buyruqlari. Hash, matn va ogohlantirishlar haqiqiy Git bilan solishtirilgan: npm run test:git
import { Fail, mkdirs, move, repoAt, resolve, under, writeFile } from './shell.js';
import { cmp, commitText, put, readTree, writeTree } from './objects.js';
import { changes, combined, count, hunks, lines, merge3 } from './diff.js';
import { drawGraph, topo } from './graph.js';
import { MERGE } from './merge.js';
import { EMPTY, PRO, tagText } from './pro.js';
import { REMOTE, tracking } from './remote.js';

const ZERO = '0'.repeat(40);
export const die = (m, code = 128) => { throw new Fail(m, code); };
export const short = oid => oid.slice(0, 7);
export const subject = c => c.message.split('\n\n')[0].trim().replace(/\n/g, ' ');
export const date = t => { const d = new Date((t + 5 * 3600) * 1000).toUTCString().match(/^(\w+), 0?(\d+) (\w+) (\d+) (\S+)/); return `${d[1]} ${d[3]} ${d[2]} ${d[5]} ${d[4]} +0500`; };
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// --- Holat -----------------------------------------------------------------
export const branchOf = r => (r.head.startsWith('refs/heads/') ? r.head.slice(11) : null);
export const headOid = r => (r.head.startsWith('refs/') ? r.refs.get(r.head) : r.head) ?? null;
// Izohli teg o'zi ham obyekt: u ko'rsatgan commit kerak bo'ladi
export const peel = (r, oid) => { while (r.objects.get(oid)?.type === 'tag') oid = r.objects.get(oid).object; return oid; };
export const filesAt = (r, oid) => (oid ? readTree(r.objects, r.objects.get(oid).tree) : new Map());
export function workFiles(vm, r) {
  const out = new Map(), nested = [...vm.repos.keys()].filter(d => d !== r.root && under(r.root, d));
  for (const [p, s] of vm.files) if (under(r.root, p) && !nested.some(d => under(d, p))) out.set(p.slice(r.root.length + 1), s);
  return new Map([...out].sort((a, b) => cmp(a[0], b[0])));
}
export const blob = (r, data) => put(r.objects, { type: 'blob', data });
export const data = (r, oid) => (oid ? r.objects.get(oid).data : '');

// --- .gitignore ---------------------------------------------------------------
function rules(vm, r) {
  const out = [];
  for (const [p, s] of workFiles(vm, r)) if (/(^|\/)\.gitignore$/.test(p)) lines(s).forEach((l, i) => {
    const text = l.replace(/\n$/, '').replace(/(?<!\\)\s+$/, '');
    if (!text || text[0] === '#') return;
    const no = text[0] === '!', body = text.replace(/^!/, '').replace(/^\\(?=[#!])/, ''), dirOnly = body.endsWith('/'), core = body.replace(/\/$/, ''), rooted = core.includes('/');
    const re = core.replace(/^\//, '').replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*\*\/|\/\*\*|\*|\?/g, x => ({ '**/': '(?:.*/)?', '/**': '/.*', '*': '[^/]*', '?': '[^/]' })[x]);
    out.push({ file: p, line: i + 1, text, no, dirOnly, at: p.slice(0, -10), re: new RegExp(`^${rooted ? '' : '(?:.*/)?'}${re}$`) });
  });
  return out;
}
// Yo'lga ta'sir qilgan oxirgi qoida. Papka chetlab o'tilgan bo'lsa, ichidagini qaytarib bo'lmaydi
export function ignoredBy(vm, r, path, list = rules(vm, r)) {
  const parts = path.split('/');
  for (let k = 1; k <= parts.length; k++) {
    const p = parts.slice(0, k).join('/'), dir = k < parts.length || path.endsWith('/') || (!vm.files.has(`${r.root}/${path}`) && vm.dirs.has(`${r.root}/${p}`));
    const hit = list.filter(x => p.startsWith(x.at) && (!x.dirOnly || dir) && x.re.test(p.slice(x.at.length))).at(-1);
    if (hit && !hit.no) return hit;
    if (hit && k === parts.length) return hit;
  }
  return null;
}

// --- Farqlar --------------------------------------------------------------------
// a, b: Map(yo'l → oid). Ko'chirilgan fayl (kamida yarmi bir xil) bitta yozuv bo'ladi
export function compare(r, a, b, renames = true) {
  const out = [];
  for (const p of new Set([...a.keys(), ...b.keys()])) { const x = a.get(p), y = b.get(p); if (x !== y) out.push({ path: p, old: x, now: y, kind: !x ? 'A' : !y ? 'D' : 'M' }); }
  if (renames) {
    const gone = out.filter(x => x.kind === 'D'), pairs = [];
    for (const n of out.filter(x => x.kind === 'A')) for (const d of gone) { const s = similar(data(r, d.old), data(r, n.now)); if (d.old === n.now || s >= 50) pairs.push({ n, d, s: d.old === n.now ? 100 : s }); }
    pairs.sort((x, y) => y.s - x.s || (y.n.path.split('/').at(-1) === y.d.path.split('/').at(-1)) - (x.n.path.split('/').at(-1) === x.d.path.split('/').at(-1)));
    for (const { n, d, s } of pairs) if (n.kind === 'A' && d.kind === 'D') { Object.assign(n, { kind: 'R', from: d.path, old: d.old, score: s }); d.kind = 'x'; }
  }
  return out.filter(x => x.kind !== 'x').sort((x, y) => cmp(x.path, y.path));
}
function similar(a, b) {
  const size = s => new TextEncoder().encode(s).length, max = Math.max(size(a), size(b)), have = new Map();
  if (!max) return 0;
  for (const l of lines(a)) have.set(l, (have.get(l) || 0) + 1);
  let same = 0;
  for (const l of lines(b)) if (have.get(l)) { have.set(l, have.get(l) - 1); same += size(l); }
  return Math.floor((same * 60000) / max / 600);
}
export const patch = (r, list) => list.map(x => {
  const a = data(r, x.old), b = data(r, x.now), from = x.from ?? x.path;
  let s = `diff --git a/${from} b/${x.path}\n`;
  if (x.kind === 'A') s += 'new file mode 100644\n';
  if (x.kind === 'D') s += 'deleted file mode 100644\n';
  if (x.kind === 'R') s += `similarity index ${x.score}%\nrename from ${x.from}\nrename to ${x.path}\n`;
  if (x.old === x.now) return s;
  s += `index ${short(x.old ?? ZERO)}..${short(x.now ?? ZERO)}${x.old && x.now ? ' 100644' : ''}\n`;
  return a === b ? s : `${s}--- ${x.old ? `a/${from}` : '/dev/null'}\n+++ ${x.now ? `b/${x.path}` : '/dev/null'}\n${hunks(a, b)}`;
}).join('');
const nameOf = x => {
  if (x.kind !== 'R') return x.path;
  const a = x.from.split('/'), b = x.path.split('/');
  let i = 0, j = 0;
  while (i < a.length - 1 && i < b.length - 1 && a[i] === b[i]) i++;
  while (j < Math.min(a.length, b.length) - Math.max(i, 1) && a.at(-1 - j) === b.at(-1 - j)) j++;
  if (!i && !j) return `${x.from} => ${x.path}`;
  return `${a.slice(0, i).map(p => `${p}/`).join('')}{${a.slice(i, a.length - j).join('/')} => ${b.slice(i, b.length - j).join('/')}}${a.slice(a.length - j).map(p => `/${p}`).join('')}`;
};
function totals(r, list) {
  const n = list.map(x => count(data(r, x.old), data(r, x.now))), add = n.reduce((s, x) => s + x.add, 0), del = n.reduce((s, x) => s + x.del, 0);
  return ` ${list.length} file${list.length === 1 ? '' : 's'} changed${add || !del ? `, ${add} insertion${add === 1 ? '' : 's'}(+)` : ''}${del || !add ? `, ${del} deletion${del === 1 ? '' : 's'}(-)` : ''}\n`;
}
export function stat(r, list) {
  if (!list.length) return '';
  const names = list.map(nameOf), n = list.map(x => count(data(r, x.old), data(r, x.now))), w = Math.max(...names.map(x => x.length)), num = Math.max(...n.map(x => String(x.add + x.del).length)), max = Math.max(...n.map(x => x.add + x.del)), room = Math.max(6, 80 - w - num - 6);
  const scale = v => (max <= room ? v : v ? 1 + Math.floor((v * (room - 1)) / max) : 0);
  return list.map((x, i) => {
    let { add, del } = n[i];
    if (max > room) { const t = Math.max(scale(add + del), add && del ? 2 : 0); if (add < del) { add = scale(add); del = t - add; } else { del = scale(del); add = t - del; } }
    return ` ${names[i].padEnd(w)} | ${String(n[i].add + n[i].del).padStart(num)}${add + del ? ' ' : ''}${'+'.repeat(add)}${'-'.repeat(del)}\n`;
  }).join('') + totals(r, list);
}
// Birlashtirish farqi (diff --cc): natija ikkala tomondan ham farq qilgan joylar
const cc = (r, p, [a, b], text, oid) => `diff --cc ${p}\nindex ${short(a ?? ZERO)},${short(b ?? ZERO)}..${oid ? short(oid) : '0000000'}\n--- a/${p}\n+++ b/${p}\n${combined([data(r, a), data(r, b)], text)}`;
const showMerge = (r, c) => { const [a, b] = c.parents.map(o => filesAt(r, o)), t = readTree(r.objects, c.tree); return [...new Set([...a.keys(), ...b.keys(), ...t.keys()])].sort().filter(p => t.get(p) !== a.get(p) && t.get(p) !== b.get(p) && t.has(p)).map(p => { const s = cc(r, p, [a.get(p), b.get(p)], data(r, t.get(p)), t.get(p)); return s.includes('\n@@@') ? s : ''; }).join(''); };
export const modes = list => list.flatMap(x => (x.kind === 'A' ? [` create mode 100644 ${x.path}\n`] : x.kind === 'D' ? [` delete mode 100644 ${x.path}\n`] : x.kind === 'R' ? [` rename ${nameOf(x)} (${x.score}%)\n`] : [])).join('');
const show = (r, list, f) => (f['name-only'] ? list.map(x => `${x.path}\n`).join('') : f['name-status'] ? list.map(x => `${x.kind}${x.kind === 'R' ? String(x.score).padStart(3, '0') : ''}\t${x.from ? `${x.from}\t` : ''}${x.path}\n`).join('') : f.stat ? stat(r, list) : patch(r, list));

export function treeStatus(vm, r) {
  const work = workFiles(vm, r), head = filesAt(r, headOid(r)), list = rules(vm, r);
  const now = new Map([...r.index.keys()].filter(p => work.has(p)).map(p => [p, blob(r, work.get(p))]));
  const loose = [...work.keys()].filter(p => !r.index.has(p) && !r.conflicts.has(p) && (h => !h || h.no)(ignoredBy(vm, r, p, list)));
  const tracked = [...r.index.keys(), ...r.conflicts.keys()];
  const untracked = [...new Set(loose.map(p => { const parts = p.split('/'); for (let k = 1; k < parts.length; k++) { const d = `${parts.slice(0, k).join('/')}/`; if (!tracked.some(t => t.startsWith(d))) return d; } return p; }))];
  return { staged: compare(r, head, r.index).filter(x => !r.conflicts.has(x.path)), changed: compare(r, new Map([...r.index].filter(([p]) => !r.conflicts.has(p))), new Map([...now].filter(([p]) => !r.conflicts.has(p))), false), untracked, loose, unmerged: [...r.conflicts.keys()] };
}

// --- Commit topish -----------------------------------------------------------------
export const rev = (r, s, quiet) => peel(r, objectOf(r, s, quiet));
export function objectOf(r, s, quiet) {
  const inside = s.match(/^([^:]+):(.*)$/);                // HEAD:css — commit ichidagi fayl yoki papka
  if (inside) { let o = rev(r, inside[1], quiet), t = o && r.objects.get(o).tree; for (const p of inside[2].split('/').filter(Boolean)) t = r.objects.get(t)?.entries?.find(e => e.name === p)?.oid; return t ?? (quiet ? null : die(`fatal: path '${inside[2]}' does not exist in '${inside[1]}'`)); }
  const fail = () => (quiet ? null : die(`fatal: ambiguous argument '${s}': unknown revision or path not in the working tree.\nUse '--' to separate paths from revisions, like this:\n'git <command> [<revision>...] -- [<file>...]'`));
  s = s.replace(/^([^@~^]*)@\{(?:u|upstream)\}/, (_, b) => upstream(r, b || branchOf(r))?.short ?? '\0');
  const bare = s.endsWith('^{}') || s.endsWith('^{commit}');
  s = s.replace(/\^\{(commit)?\}$/, '');
  const m = s.match(/^([^~^]*?)(@\{(\d+)\})?((?:~\d*|\^\d*)*)$/);
  if (!m) return fail();
  const name = m[1] || (m[2] || s === '' ? (m[2] ? 'HEAD' : '') : '');
  let oid;
  if (m[2]) {
    const key = m[1] === 'HEAD' || !m[1] ? 'HEAD' : `refs/heads/${m[1]}`, log = m[1] === 'stash' ? r.stash : r.logs.get(key) ?? r.logs.get(`refs/remotes/${m[1]}`), e = log?.[Number(m[3])];
    if (!e) return quiet || !log ? fail() : die(`fatal: log for '${m[1] || 'HEAD'}' only has ${log.length} entries`);
    oid = e.oid;
  } else if (name === 'HEAD' || name === '@') oid = headOid(r);
  else if (name === 'ORIG_HEAD') oid = r.orig;
  else if (name === 'MERGE_HEAD') oid = r.state?.heads?.[0];
  else if (name === 'stash') oid = r.refs.get('refs/stash');
  else oid = r.refs.get(name) ?? r.refs.get(`refs/tags/${name}`) ?? r.refs.get(`refs/heads/${name}`) ?? r.refs.get(`refs/remotes/${name}`) ?? r.refs.get(`refs/remotes/${name}/HEAD`) ?? (/^[0-9a-f]{4,40}$/.test(name) ? [...r.objects].find(([k]) => k.startsWith(name))?.[0] : null);
  if (!oid) return fail();
  if (m[4] || bare) oid = peel(r, oid);
  for (const [, k, n] of m[4].matchAll(/([~^])(\d*)/g)) {
    const times = k === '~' ? Number(n || 1) : 1, pick = k === '^' ? Number(n || 1) - 1 : 0;
    for (let i = 0; i < times; i++) { oid = r.objects.get(oid)?.parents?.[pick]; if (!oid) return fail(); }
  }
  return oid;
}
export const commitish = (r, s) => { const o = rev(r, s); return r.objects.get(o).type === 'commit' ? o : die(`fatal: bad object ${s}`); };
export function history(r, from) {
  const seen = new Set(), queue = [].concat(from).filter(Boolean).map(o => peel(r, o)), out = [];
  while (queue.length) {
    let k = 0;
    for (let i = 1; i < queue.length; i++) if (r.objects.get(queue[i]).committer.time > r.objects.get(queue[k]).committer.time) k = i;
    const [o] = queue.splice(k, 1);
    if (seen.has(o)) continue;
    seen.add(o); out.push(o); queue.push(...r.objects.get(o).parents);
  }
  return out;
}
// Biror ref, reflog yoki index orqali yetib boriladigan obyektlar
export function kept(r) {
  const seen = new Set(), queue = [...r.refs.values(), headOid(r), ...[...r.logs.values()].flat().map(e => e.oid), ...(r.stash ?? []).map(e => e.oid), ...r.index.values()];
  while (queue.length) { const o = queue.pop(), x = o && r.objects.get(o); if (!x || seen.has(o)) continue; seen.add(o); if (x.type === 'commit') queue.push(x.tree, ...x.parents); else if (x.type === 'tree') queue.push(...x.entries.map(e => e.oid)); else if (x.type === 'tag') queue.push(x.object); }
  return [...seen];
}
export function labels(r, oid) {
  const at = p => [...r.refs].filter(([k, v]) => k.startsWith(p) && peel(r, v) === oid).map(([k]) => k.slice(p.length)).sort();
  const cur = branchOf(r), here = headOid(r) === oid;
  return [...(here ? [cur && r.refs.has(r.head) ? `HEAD -> ${cur}` : 'HEAD'] : []), ...at('refs/tags/').reverse().map(x => `tag: ${x}`), ...(r.refs.get('refs/stash') === oid ? ['refs/stash'] : []), ...at('refs/remotes/').reverse(), ...at('refs/heads/').filter(x => !(here && x === cur)).reverse()];
}
// Kuzatiladigan (upstream) branch: { remote, name, short, ref, oid }
export function upstream(r, b) {
  const remote = r.config.get(`branch.${b}.remote`), name = r.config.get(`branch.${b}.merge`)?.replace('refs/heads/', '');
  return remote && name ? { remote, name, short: `${remote}/${name}`, ref: `refs/remotes/${remote}/${name}`, oid: r.refs.get(`refs/remotes/${remote}/${name}`) ?? null } : null;
}
const deco = (r, oid) => { const l = labels(r, oid); return l.length ? ` (${l.join(', ')})` : ''; };

// --- Yozuvlar -----------------------------------------------------------------------
export const cfg = (vm, r, k) => r?.config.get(k) ?? vm.config.get(k);
export function who(vm, r) {
  const name = cfg(vm, r, 'user.name'), email = cfg(vm, r, 'user.email');
  if (!name || !email) die(`Author identity unknown\n\n*** Please tell me who you are.\n\nRun\n\n  git config --global user.email "you@example.com"\n  git config --global user.name "Your Name"\n\nto set your account's default identity.\nOmit --global to set the identity only in this repository.\n\nfatal: unable to auto-detect email address (got 'aziza@kompyuter.(none)')`);
  return { name, email, time: vm.time };
}
export function log(vm, r, ref, oid, msg) { if (!r.logs.has(ref)) r.logs.set(ref, []); r.logs.get(ref).unshift({ oid, msg, time: vm.time }); }
// HEAD (va u turgan branch) yangi commit'ga o'tadi
export function moveHead(vm, r, oid, msg) { if (r.head.startsWith('refs/')) { if (r.refs.get(r.head) !== oid) log(vm, r, r.head, oid, msg); r.refs.set(r.head, oid); } else r.head = oid; log(vm, r, 'HEAD', oid, msg); }
export function setFile(vm, r, path, text) { if (text == null) dropFile(vm, r, path); else writeFile(vm, `${r.root}/${path}`, text); }
export function dropFile(vm, r, path) {
  vm.files.delete(`${r.root}/${path}`);
  for (let d = `${r.root}/${path}`.replace(/\/[^/]+$/, ''); d !== r.root && ![...vm.files.keys(), ...vm.dirs].some(x => x !== d && under(d, x)); d = d.replace(/\/[^/]+$/, '')) if (vm.cwd !== d) vm.dirs.delete(d); else break;
}
// Papka va index berilgan suratga keltiriladi. keep — saqlanmagan o'zgarish yo'qolmasin (branch almashganda)
export function toTree(vm, r, target, keep) {
  const from = filesAt(r, headOid(r)), work = workFiles(vm, r), lost = [], loose = [];
  if (keep) {
    for (const p of new Set([...from.keys(), ...target.keys()])) {
      if (from.get(p) === target.get(p)) continue;
      const w = work.has(p) ? blob(r, work.get(p)) : undefined;
      if (!r.index.has(p) && !from.has(p)) { if (w && w !== target.get(p)) loose.push(p); }
      else if ((r.index.get(p) !== from.get(p) && r.index.get(p) !== target.get(p)) || (w !== r.index.get(p) && w !== target.get(p))) lost.push(p);
    }
    if (lost.length) die(`error: Your local changes to the following files would be overwritten by checkout:\n${lost.sort().map(p => `\t${p}\n`).join('')}Please commit your changes or stash them before you switch branches.\nAborting`, 1);
    if (loose.length) die(`error: The following untracked working tree files would be overwritten by checkout:\n${loose.sort().map(p => `\t${p}\n`).join('')}Please move or remove them before you switch branches.\nAborting`, 1);
  }
  for (const p of new Set([...r.index.keys(), ...r.conflicts.keys(), ...from.keys(), ...target.keys()])) {
    if (keep && from.get(p) === target.get(p)) continue;
    if (target.has(p)) { r.index.set(p, target.get(p)); setFile(vm, r, p, data(r, target.get(p))); } else { if (r.index.has(p) || from.has(p) || r.conflicts.has(p)) dropFile(vm, r, p); r.index.delete(p); }
  }
  sortIndex(r);
}
export const sortIndex = r => { r.index = new Map([...r.index].sort((a, b) => cmp(a[0], b[0]))); };

// --- Buyruq satri --------------------------------------------------------------------
// spec: 'm:' — qiymatli, 'a' — belgisi. Natija: [belgilar, qolganlari, "--" dan keyingi yo'llar]
export function opts(cmd, args, spec) {
  const know = new Map(spec.split(' ').filter(Boolean).map(x => [x.replace(':', ''), x.endsWith(':')])), alias = { message: 'm', all: 'all' }, f = {}, rest = [];
  let paths = null;
  const set = (k, v) => { if (k === 'm') (f.m ||= []).push(v); else f[k] = v; };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (paths) { paths.push(a); continue; }
    if (a === '--') { paths = []; continue; }
    let m;
    if ((m = a.match(/^--([\w-]+)(?:=([\s\S]*))?$/))) {
      const k = know.has(m[1]) ? m[1] : alias[m[1]] && know.has(alias[m[1]]) ? alias[m[1]] : null;
      if (!k) die(`UNKNOWN git ${cmd} --${m[1]}`, 129);
      if (know.get(k)) { const v = m[2] ?? args[++i]; if (v == null) die(`error: option \`${m[1]}' requires a value`, 129); set(k, v); } else set(k, m[2] ?? true);
    } else if (know.has('N') && (m = a.match(/^-(\d+)$/))) f.n = m[1];
    else if (/^-[a-zA-Z]/.test(a)) {
      for (let j = 1; j < a.length; j++) {
        const c = a[j];
        if (!know.has(c)) die(`UNKNOWN git ${cmd} -${c}`, 129);
        if (know.get(c)) { const v = a.slice(j + 1) || args[++i]; if (v == null) die(`error: switch \`${c}' requires a value`, 129); set(c, v); break; }
        set(c, true);
      }
    } else rest.push(a);
  }
  return [f, rest, paths];
}
const relTo = (vm, r, p) => { const a = r.root.split('/').concat(p.split('/')), b = vm.cwd.split('/'); let i = 0; while (i < b.length && i < a.length - 1 && a[i] === b[i]) i++; return '../'.repeat(b.length - i) + a.slice(i).join('/'); };
export const inRepo = (vm, r, p) => { const at = resolve(vm, p); if (at !== r.root && !under(r.root, at)) die(`fatal: ${p}: '${p}' is outside repository at '${r.root}'`); return at === r.root ? '' : at.slice(r.root.length + 1); };
const glob = p => new RegExp(`^${p.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.')}$`);
const picks = (p, x) => p === '' || x === p || x.startsWith(`${p}/`) || (/[*?]/.test(p) && glob(p).test(x));
function limit(vm, r, paths) { const ps = paths?.length ? paths.map(p => inRepo(vm, r, p)) : null; return ps ? x => ps.some(p => picks(p, x)) : () => true; }

const XY = c => (c.ours && c.theirs ? c.base ? ['UU', 'both modified:   '] : ['AA', 'both added:      '] : c.ours ? ['UD', 'deleted by them: '] : ['DU', 'deleted by us:   ']);
const detached = r => (r.from && r.from !== r.head ? `from ${short(r.from)}` : `at ${short(r.head)}`);
export function status(vm, r, f = {}) {
  const s = treeStatus(vm, r), P = p => relTo(vm, r, p), born = headOid(r), b = branchOf(r);
  if (f.s || f.short) {
    const rows = new Map();
    for (const x of s.staged) rows.set(x.path, [x.kind, ' ', x.from]);
    for (const x of s.changed) rows.set(x.path, [rows.get(x.path)?.[0] ?? ' ', x.kind, rows.get(x.path)?.[2]]);
    for (const p of s.unmerged) rows.set(p, [...XY(r.conflicts.get(p))[0]]);
    return `${f.b ? `## ${born ? b ? `${b}${tracking(r, b, 'short')}` : 'HEAD (no branch)' : `No commits yet on ${b}`}\n` : ''}${[...rows].sort((x, y) => cmp(x[0], y[0])).map(([p, [i, w, from]]) => `${i}${w} ${from ? `${P(from)} -> ` : ''}${P(p)}\n`).join('')}${s.untracked.map(p => `?? ${P(p)}\n`).join('')}`;
  }
  const rb = r.state?.type === 'rebase' ? r.state : null, one = x => `   ${(x.raw ?? `${x.a} ${short(x.oid)} ${x.tail ?? `# ${subject(r.objects.get(x.oid))}`}`).trimEnd()}\n`;
  let t = b ? `On branch ${b}\n${born ? tracking(r, b, 'long') : ''}` : rb ? `interactive rebase in progress; onto ${short(rb.onto)}\n` : `HEAD detached ${detached(r)}\n`;
  if (rb) t += `${rb.done.length ? `Last command${rb.done.length > 1 ? 's' : ''} done (${plural(rb.done.length, 'command')} done):\n` : 'No commands done.\n'}${rb.done.slice(-2).map(one).join('')}${rb.done.length > 2 ? '  (see more in file .git/rebase-merge/done)\n' : ''}${rb.todo.length ? `Next command${rb.todo.length > 1 ? 's' : ''} to do (${plural(rb.todo.length, 'remaining command')}):\n${rb.todo.slice(0, 2).map(one).join('')}  (use "git rebase --edit-todo" to view and edit)\n` : 'No commands remaining.\n'}You are currently ${rb.cur ? 'rebasing' : 'editing a commit while rebasing'}${rb.branch ? ` branch '${rb.branch}'` : ''} on '${short(rb.onto)}'.\n${!rb.cur ? '  (use "git commit --amend" to amend the current commit)\n  (use "git rebase --continue" once you are satisfied with your changes)\n' : s.unmerged.length ? '  (fix conflicts and then run "git rebase --continue")\n  (use "git rebase --skip" to skip this patch)\n  (use "git rebase --abort" to check out the original branch)\n' : '  (all conflicts fixed: run "git rebase --continue")\n'}\n`;
  if (r.state?.type === 'merge') t += s.unmerged.length ? 'You have unmerged paths.\n  (fix conflicts and run "git commit")\n  (use "git merge --abort" to abort the merge)\n\n' : 'All conflicts fixed but you are still merging.\n  (use "git commit" to conclude merge)\n\n';
  if (r.state?.type === 'revert') t += `You are currently reverting commit ${short(r.state.oid)}.\n${s.unmerged.length ? '  (fix conflicts and run "git revert --continue")\n' : '  (all conflicts fixed: run "git revert --continue")\n'}  (use "git revert --skip" to skip this patch)\n  (use "git revert --abort" to cancel the revert operation)\n\n`;
  if (r.state?.type === 'cherry') t += r.state.oid ? `You are currently cherry-picking commit ${short(r.state.oid)}.\n${s.unmerged.length ? '  (fix conflicts and run "git cherry-pick --continue")\n' : '  (all conflicts fixed: run "git cherry-pick --continue")\n'}  (use "git cherry-pick --skip" to skip this patch)\n  (use "git cherry-pick --abort" to cancel the cherry-pick operation)\n\n` : 'Cherry-pick currently in progress.\n  (run "git cherry-pick --continue" to continue)\n  (use "git cherry-pick --skip" to skip this patch)\n  (use "git cherry-pick --abort" to cancel the cherry-pick operation)\n\n';
  if (r.bisect) t += `You are currently bisecting, started from branch '${r.bisect.start}'.\n  (use "git bisect reset" to get back to the original branch)\n\n`;
  if (!born) t += '\nNo commits yet\n\n';
  const word = { A: 'new file:   ', M: 'modified:   ', D: 'deleted:    ', R: 'renamed:    ' }, unstage = born ? '  (use "git restore --staged <file>..." to unstage)\n' : '  (use "git rm --cached <file>..." to unstage)\n';
  if (s.staged.length) t += `Changes to be committed:\n${/^(merge|cherry)$/.test(r.state?.type) ? '' : unstage}${s.staged.map(x => `\t${word[x.kind]}${x.from ? `${P(x.from)} -> ` : ''}${P(x.path)}\n`).join('')}\n`;
  if (s.unmerged.length) { const k = s.unmerged.map(p => XY(r.conflicts.get(p))), del = k.some(x => /D/.test(x[0])); t += `Unmerged paths:\n${/^(merge|cherry)$/.test(r.state?.type) ? '' : unstage}  (use "git add${del ? '/rm' : ''} <file>..."${del ? ' as appropriate' : ''} to mark resolution)\n${s.unmerged.map((p, i) => `\t${k[i][1]}${P(p)}\n`).join('')}\n`; }
  if (s.changed.length) t += `Changes not staged for commit:\n  (use "git add${s.changed.some(x => x.kind === 'D') ? '/rm' : ''} <file>..." to update what will be committed)\n  (use "git restore <file>..." to discard changes in working directory)\n${s.changed.map(x => `\t${word[x.kind]}${P(x.path)}\n`).join('')}\n`;
  if (s.untracked.length) t += `Untracked files:\n  (use "git add <file>..." to include in what will be committed)\n${s.untracked.map(p => `\t${P(p)}\n`).join('')}\n`;
  if (s.staged.length) return t;
  if (s.changed.length || s.unmerged.length) return `${t}no changes added to commit (use "git add" and/or "git commit -a")\n`;
  if (s.untracked.length) return `${t}nothing added to commit but untracked files present (use "git add" to track)\n`;
  return `${t}${born ? 'nothing to commit, working tree clean' : 'nothing to commit (create/copy files and use "git add" to track)'}\n`;
}

export const summary = (vm, r, oid, c, list, extra = '', amend) => `[${branchOf(r) ?? 'detached HEAD'}${c.parents.length || amend ? '' : ' (root-commit)'} ${short(oid)}] ${subject(c)}\n${extra}${list.length ? totals(r, list) + modes(list) : ''}`;
const parentFiles = (r, c) => filesAt(r, c.parents[0]);
export const changesOf = (r, c) => compare(r, parentFiles(r, c), readTree(r.objects, c.tree));
export const clean = m => { const t = m.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim(); return t ? `${t}\n` : ''; };

function commitHead(r, oid, f) {
  const c = r.objects.get(oid);
  if (f.format || f.pretty) return (f.format ?? f.pretty.replace(/^t?format:/, '')).replace(/%(H|h|s|an|ae|ad|d|n|b)/g, (_, k) => ({ H: oid, h: short(oid), s: subject(c), an: c.author.name, ae: c.author.email, ad: date(c.author.time), d: deco(r, oid), n: '\n', b: c.message.split('\n\n').slice(1).join('\n\n') })[k]) + '\n';
  if (f.oneline) return `${f.full ? oid : short(oid)}${deco(r, oid)} ${subject(c)}\n`;
  return `commit ${oid}${deco(r, oid)}\n${c.parents.length > 1 ? `Merge: ${c.parents.map(short).join(' ')}\n` : ''}Author: ${c.author.name} <${c.author.email}>\nDate:   ${date(c.author.time)}\n\n${c.message.trimEnd().split('\n').map(l => `    ${l.replace(/[^\t]*\t/g, x => x.slice(0, -1).padEnd((Math.floor((x.length - 1) / 8) + 1) * 8))}`).join('\n')}\n`.replace(/^ {4}$/gm, '    ');
}

// commit sarlavhasi (bezaksiz): bisect natijasida
export const cut = (r, oid) => { const c = r.objects.get(oid); return `commit ${oid}${deco(r, oid)}\n${c.parents.length > 1 ? `Merge: ${c.parents.map(short).join(' ')}\n` : ''}Author: ${c.author.name} <${c.author.email}>\nDate:   ${date(c.author.time)}\n\n${c.message.trimEnd().split('\n').map(l => `    ${l.replace(/[^\t]*\t/g, x => x.slice(0, -1).padEnd((Math.floor((x.length - 1) / 8) + 1) * 8))}`).join('\n')}\n`; };

const NAMES = ['add', 'bisect', 'blame', 'branch', 'cat-file', 'check-ignore', 'checkout', 'cherry-pick', 'clean', 'clone', 'commit', 'config', 'describe', 'diff', 'fetch', 'hash-object', 'init', 'log', 'ls-files', 'ls-remote', 'ls-tree', 'merge', 'mv', 'pull', 'push', 'rebase', 'reflog', 'remote', 'reset', 'restore', 'rev-parse', 'revert', 'rm', 'shortlog', 'show', 'stash', 'status', 'switch', 'tag'];
const LATER = ['worktree', 'help', 'gc', 'fsck', 'archive', 'submodule', 'notes'];

const MASTER = ["Using 'master' as the name for the initial branch. This default branch name", 'will change to "main" in Git 3.0. To configure the initial branch name', 'to use in all of your new repositories, which will suppress this warning,', 'call:', '', '\tgit config --global init.defaultBranch <name>', '', "Names commonly chosen instead of 'master' are 'main', 'trunk' and", "'development'. The just-created branch can be renamed via this command:", '', '\tgit branch -m <name>', '', 'Disable this message with "git config set advice.defaultBranchName false"'].map(l => `hint:${l ? ` ${l}` : ''}\n`).join('');

const COMMANDS = {
  ...MERGE,
  ...REMOTE,
  ...PRO,
  init(vm, _r, args) {
    const [f, [dir = '.']] = opts('init', args, 'b: initial-branch: q');
    const root = resolve(vm, dir), old = vm.repos.has(root), b = f.b ?? f['initial-branch'] ?? vm.config.get('init.defaultbranch') ?? 'master';
    mkdirs(vm, root);
    if (!old) vm.repos.set(root, { root, objects: new Map(), refs: new Map(), head: `refs/heads/${b}`, index: new Map(), conflicts: new Map(), logs: new Map(), config: new Map(), state: null });
    return { text: f.q ? '' : `${old ? 'Reinitialized existing' : 'Initialized empty'} Git repository in ${root}/.git/\n`, err: old || f.b || f['initial-branch'] || vm.config.has('init.defaultbranch') ? '' : MASTER };
  },
  config(vm, r, args) {
    const [f, rest] = opts('config', args, 'global local list l unset get show-origin'), box = f.global ? vm.config : r?.config;
    let [k, v] = rest;
    if (['list', 'get', 'set', 'unset'].includes(k) && !(k === 'list' && v)) { f[k] = true; [k, v] = rest.slice(1); }
    if (f.list || f.l) return { text: [...(f.local ? [] : vm.config), ...(f.global ? [] : r?.config ?? [])].map(([a, b]) => `${a}=${b}\n`).join('') };
    if (!k) die('UNKNOWN git config: kalitni yozing, masalan git config user.name', 129);
    if (!k.includes('.')) die(`error: key does not contain a section: ${k}`, f.set || v != null ? 2 : 1);
    k = k.toLowerCase();
    if (f.unset) { if (!box?.delete(k)) throw new Fail('', 5); return {}; }
    if (v == null) { const x = f.global ? vm.config.get(k) : cfg(vm, r, k); if (x == null) throw new Fail('', 1); return { text: `${x}\n` }; }
    if (!box) die('fatal: not in a git directory');
    box.set(k, v); return {};
  },
  status(vm, r, args) { const [f] = opts('status', args, 's short b'); return { text: status(vm, r, f) }; },
  add(vm, r, args) {
    const [f, rest, more] = opts('add', args, 'A all u update f force v n p patch'), paths = [...rest, ...(more ?? [])], all = f.A || f.all, upd = f.u || f.update;
    if (f.p || f.patch) die('UNKNOWN git add -p', 129);
    if (!paths.length && !all && !upd) return { text: '', err: "Nothing specified, nothing added.\nhint: Maybe you wanted to say 'git add .'?\nhint: Disable this message with \"git config set advice.addEmptyPathspec false\"\n" };
    const work = workFiles(vm, r), list = rules(vm, r), skip = p => { const h = ignoredBy(vm, r, p, list); return h && !h.no && !(f.f || f.force); }, bad = [];
    const todo = new Set();
    for (const p of paths.length ? paths : [r.root]) {
      const at = inRepo(vm, r, p), hit = [...new Set([...work.keys(), ...r.index.keys(), ...r.conflicts.keys()])].filter(x => picks(at, x));
      if (!hit.length && at !== '' && !vm.dirs.has(`${r.root}/${at}`)) die(`fatal: pathspec '${p}' did not match any files`);
      const good = hit.filter(x => r.index.has(x) || r.conflicts.has(x) || (!upd && !skip(x)));
      if (hit.length && !good.length && at !== '' && !upd && !/[*?]/.test(p)) bad.push(hit.includes(at) ? at : (ignoredBy(vm, r, at, list) ? at : null));
      good.forEach(x => todo.add(x));
    }
    for (const p of todo) { r.conflicts.delete(p); if (work.has(p)) r.index.set(p, blob(r, work.get(p))); else r.index.delete(p); }
    sortIndex(r);
    const no = bad.filter(Boolean);
    if (no.length) die(`The following paths are ignored by one of your .gitignore files:\n${no.map(p => `${p}\n`).join('')}hint: Use -f if you really want to add them.\nhint: Disable this message with "git config set advice.addIgnoredFile false"`, 1);
    return {};
  },
  commit(vm, r, args) {
    const [f, rest, more] = opts('commit', args, 'm: a all amend no-edit allow-empty q edit e fixup: squash:');
    if (rest.length || more?.length) die('UNKNOWN git commit <fayl>', 129);
    const old = headOid(r), prev = old && r.objects.get(old);
    for (const k of ['fixup', 'squash']) if (f[k]) { const o = rev(r, f[k], true) ?? die(`fatal: could not lookup commit '${f[k]}'`); f.m = [`${k}! ${subject(r.objects.get(o))}`, ...(f.m ?? [])]; }
    if (f.amend && /^(merge|cherry)$/.test(r.state?.type)) die(`fatal: You are in the middle of a ${r.state.type === 'merge' ? 'merge' : 'cherry-pick'} -- cannot amend.`);
    if (f.amend && !old) die('fatal: You have nothing to amend.');
    const all = f.a || f.all, open = new Map(r.conflicts), saved = new Map(r.index);
    if (all) { const w = workFiles(vm, r); for (const p of open.keys()) if (w.has(p)) r.index.set(p, blob(r, w.get(p))); r.conflicts.clear(); sortIndex(r); }
    if (r.conflicts.size) throw Object.assign(new Fail(`error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add/rm <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.`, 128), { out: [...r.conflicts.keys()].map(p => `U\t${p}\n`).join('') });
    if (all) { const w = workFiles(vm, r); for (const p of [...r.index.keys()]) if (w.has(p)) r.index.set(p, blob(r, w.get(p))); else r.index.delete(p); }
    const merging = r.state?.type === 'merge' && !f.amend, cherry = r.state?.type === 'cherry' && r.state.oid ? r.state : null, tree = writeTree(r.objects, r.index), parents = f.amend ? prev.parents : old ? [old, ...(merging ? r.state.heads : [])] : [], base = filesAt(r, parents[0]);
    if (!f.amend && !merging && !f['allow-empty'] && !compare(r, base, r.index).length) { who(vm, r); throw Object.assign(new Fail(cherry ? EMPTY.trimEnd() : '', 1), { out: status(vm, r).replace('\nNo commits yet\n', '\nInitial commit\n').replace('  (use "git pull" if you want to integrate the remote branch with yours)\n', '') }); }
    const me = who(vm, r), ready = f.m ? clean(f.m.join('\n\n')) : f.amend && f['no-edit'] ? prev.message : f['no-edit'] ? r.state?.full ?? r.state?.message ?? '' : null;
    if (ready == null) { r.index = saved; r.conflicts = open; vm.edit = { commit: args.filter(x => x !== '--edit' && x !== '-e'), name: 'COMMIT_EDITMSG', text: f.amend ? prev.message : r.state?.message ?? '' }; return { text: '' }; }
    if (!ready) { r.index = saved; r.conflicts = open; die('Aborting commit due to empty commit message.', 1); }
    const c = { type: 'commit', tree, parents, author: f.amend ? prev.author : cherry?.author ?? me, committer: me, message: ready }, oid = put(r.objects, c);
    moveHead(vm, r, oid, `commit${f.amend ? ' (amend)' : merging ? ' (merge)' : cherry ? ' (cherry-pick)' : r.state?.type === 'revert' ? '' : parents.length ? '' : ' (initial)'}: ${subject(c)}`);
    if (cherry?.todo.length) r.state = { ...cherry, oid: null }; else if (r.state?.type !== 'rebase') r.state = null;
    r.squash = null;
    return { text: f.q ? '' : summary(vm, r, oid, c, c.parents.length > 1 ? [] : changesOf(r, c), f.amend || cherry ? `${c.author.email !== c.committer.email ? ` Author: ${c.author.name} <${c.author.email}>\n` : ''} Date: ${date(c.author.time)}\n` : '', f.amend) };
  },
  log(vm, r, args) {
    const [f, rest, more] = opts('log', args, 'oneline n: N p patch stat name-only name-status graph all reverse author: grep: S: format: pretty: i decorate max-count: follow no-merges merges first-parent diff-filter:');
    if (f.pretty === 'oneline') { f.oneline = f.full = true; f.pretty = undefined; }
    const revs = [], pos = [], minus = [];
    for (const x of rest) {
      const two = x.match(/^(.*?)\.\.(.*)$/);
      if (two && !pos.length) { minus.push(commitish(r, two[1] || 'HEAD')); revs.push(commitish(r, two[2] || 'HEAD')); } else if (rev(r, x, true) && !pos.length) revs.push(commitish(r, x));
      else if (vm.files.has(resolve(vm, x)) || vm.dirs.has(resolve(vm, x))) pos.push(x); else rev(r, x);
    }
    const paths = [...pos, ...(more ?? [])];
    if (f.all) revs.push(...r.refs.values(), headOid(r));
    if (f['first-parent']) die('UNKNOWN git log --first-parent', 129);
    if (!revs.length) revs.push(headOid(r) ?? die(`fatal: your current branch '${branchOf(r)}' does not have any commits yet`));
    const on = limit(vm, r, paths), hide = new Set(history(r, minus)), re = (s, k) => new RegExp(s, k || f.i ? 'i' : '');
    let list = history(r, revs).filter(o => !hide.has(o));
    if (f.graph) list = topo(r.objects, revs.map(o => peel(r, o)), list);
    list = list.filter(o => {
      const c = r.objects.get(o);
      if (f.author && !re(f.author).test(`${c.author.name} <${c.author.email}>`)) return false;
      if (f.grep && !re(f.grep).test(c.message)) return false;
      if ((f['no-merges'] && c.parents.length > 1) || (f.merges && c.parents.length < 2)) return false;
      if (c.parents.length > 1 && (f.S != null || (paths.length && c.parents.some(q => !compare(r, filesAt(r, q), readTree(r.objects, c.tree)).some(x => on(x.path)))))) return false;
      if (paths.length && !changesOf(r, c).some(x => on(x.path) || (x.from && on(x.from)))) return false;
      if (f['diff-filter'] && (c.parents.length > 1 || !changesOf(r, c).some(x => f['diff-filter'].includes(x.kind[0]) && on(x.path)))) return false;
      if (f.S != null && !compare(r, parentFiles(r, c), readTree(r.objects, c.tree), false).some(x => on(x.path) && data(r, x.old).split(f.S).length !== data(r, x.now).split(f.S).length)) return false;
      return true;
    });
    const n = f.n ?? f['max-count'];
    if (n != null) list = list.slice(0, Number(n));
    if (f.reverse) list.reverse();
    if (f.graph && (!(f.oneline || f.format || f.pretty) || f.p || f.stat || paths.length || f.grep || f.author)) die('UNKNOWN git log --graph: bu terminalda uni --oneline bilan birga yozing', 129);
    const body = f.p || f.patch || f.stat || f['name-only'] || f['name-status'], tight = f.oneline || f.format || f.pretty;
    const ends = /^format:/.test(f.pretty ?? '') ? -1 : undefined;
    if (f.graph) { const g = drawGraph(list.map(o => ({ oid: o, parents: r.objects.get(o).parents.filter(p => !hide.has(p)) }))); return { text: list.map((o, i) => `${g[i].line}${commitHead(r, o, f)}${g[i].post.map(l => `${l}\n`).join('')}`).join('') }; }
    return { text: list.map(o => { const c = r.objects.get(o), d = body && c.parents.length < 2 ? show(r, compare(r, parentFiles(r, c), readTree(r.objects, c.tree)).filter(x => on(x.path)), f) : ''; return `${commitHead(r, o, f)}${d ? `${tight ? '' : '\n'}${d}` : ''}`; }).join(tight ? '' : '\n').slice(0, ends) };
  },
  show(vm, r, args) {
    const [f, rest, more] = opts('show', args, 'stat oneline name-only name-status p s no-patch format: pretty:');
    return { text: (rest.length ? rest : ['HEAD']).map(x => {
      const at = x.match(/^([^:]*):(.+)$/);
      if (at) {
        const files = at[1] ? filesAt(r, commitish(r, at[1])) : r.index, p = at[2].startsWith('./') ? inRepo(vm, r, at[2]) : at[2], oid = files.get(p);
        if (!oid) die(`fatal: path '${p}' ${vm.files.has(`${r.root}/${p}`) ? 'exists on disk, but not in' : 'does not exist in'} '${at[1]}'`);
        return data(r, oid);
      }
      if (!headOid(r) && x === 'HEAD') die(`fatal: your current branch '${branchOf(r)}' does not have any commits yet`);
      const raw = objectOf(r, x), tag = r.objects.get(raw).type === 'tag' ? r.objects.get(raw) : null, o = peel(r, raw), c = r.objects.get(o), top = tag ? `tag ${tag.tag}\nTagger: ${tag.tagger.name} <${tag.tagger.email}>\nDate:   ${date(tag.tagger.time)}\n\n${tag.message}\n` : '';
      if (c.type === 'blob') return c.data;
      if (c.type === 'tree') return `tree ${x}\n\n${c.entries.map(e => `${e.name}${e.mode === '40000' ? '/' : ''}\n`).join('')}`;
      const d = f.s || f['no-patch'] ? '' : c.parents.length > 1 && !f.stat && !f['name-only'] && !f['name-status'] ? showMerge(r, c) : show(r, changesOf(r, c).filter(y => limit(vm, r, more)(y.path)), f);
      return `${top}${commitHead(r, o, f)}${!d && c.parents.length > 1 && !(f.s || f['no-patch'] || f.oneline || f.format || f.pretty) ? '\n' : ''}${d ? `${f.oneline || f.format || f.pretty ? '' : '\n'}${d}` : ''}`;
    }).join('\n') };
  },
  diff(vm, r, args) {
    const [f, rest, more] = opts('diff', args, 'staged cached stat name-only name-status'), revs = [], pos = [];
    for (const x of rest) {
      const two = x.match(/^(.*?)\.\.\.?(.*)$/);
      if (two) revs.push(commitish(r, two[1] || 'HEAD'), commitish(r, two[2] || 'HEAD')); else if (!pos.length && rev(r, x, true)) revs.push(commitish(r, x));
      else if (vm.files.has(resolve(vm, x)) || vm.dirs.has(resolve(vm, x))) pos.push(x); else rev(r, x);
    }
    const paths = [...pos, ...(more ?? [])], on = limit(vm, r, paths), work = () => { const w = workFiles(vm, r); return new Map([...r.index.keys()].filter(p => w.has(p)).map(p => [p, blob(r, w.get(p))])); };
    const [a, b] = f.staged || f.cached ? [filesAt(r, revs[0] ?? headOid(r)), r.index] : revs.length > 1 ? [filesAt(r, revs[0]), filesAt(r, revs[1])] : revs.length ? [filesAt(r, revs[0]), work()] : [r.index, work()];
    if (/^.*?\.\.\./.test(rest[0] ?? '') && rest.length === 1) { const A = new Set(history(r, revs[0])); return { text: show(r, compare(r, filesAt(r, history(r, revs[1]).find(o => A.has(o))), filesAt(r, revs[1])).filter(x => on(x.path)), f) }; }
    if (r.conflicts.size && !revs.length && !(f.staged || f.cached) && !f.stat && !f['name-only'] && !f['name-status']) return { text: [...[...r.conflicts].filter(([p, c]) => c.ours && c.theirs && vm.files.has(`${r.root}/${p}`)).map(([p, c]) => [0, p, () => cc(r, p, [c.ours, c.theirs], vm.files.get(`${r.root}/${p}`))]), ...compare(r, a, b).filter(x => !r.conflicts.has(x.path)).map(x => [1, x.path, () => patch(r, [x])]), ...[...r.conflicts].filter(([p, c]) => !(c.ours && c.theirs && vm.files.has(`${r.root}/${p}`))).map(([p]) => [1, p, () => `* Unmerged path ${p}\n`])].filter(x => on(x[1])).sort((x, y) => x[0] - y[0] || cmp(x[1], y[1])).map(x => x[2]()).join('') };
    return { text: `${(f.staged || f.cached) && !revs.length ? [...r.conflicts.keys()].filter(on).map(p => `* Unmerged path ${p}\n`).join('') : ''}${show(r, compare(r, a, b).filter(x => on(x.path) && !r.conflicts.has(x.path)), f)}` };
  },
  restore(vm, r, args) {
    const [f, rest, more] = opts('restore', args, 'staged S worktree W source: s:'), paths = [...rest, ...(more ?? [])], idx = f.staged || f.S, wt = f.worktree || f.W || !idx, src = f.source ?? f.s;
    if (!paths.length) die('fatal: you must specify path(s) to restore');
    if (src && !rev(r, src, true)) die(`fatal: could not resolve '${src}'`);
    const from = src ? filesAt(r, commitish(r, src)) : idx ? filesAt(r, headOid(r)) : new Map(r.index), hit = known(vm, r, paths, [...from.keys(), ...r.index.keys()]);
    if (idx && !headOid(r)) die("fatal: could not resolve 'HEAD'");
    for (const p of hit) { if (idx) { if (from.has(p)) r.index.set(p, from.get(p)); else r.index.delete(p); } if (wt) setFile(vm, r, p, from.has(p) ? data(r, from.get(p)) : null); }
    sortIndex(r);
    return {};
  },
  rm(vm, r, args) {
    const [f, rest, more] = opts('rm', args, 'cached r f force q'), paths = [...rest, ...(more ?? [])], hit = [];
    for (const p of paths) {
      const at = inRepo(vm, r, p), h = [...r.index.keys(), ...r.conflicts.keys()].filter(x => picks(at, x));
      if (!h.length) die(`fatal: pathspec '${p}' did not match any files`);
      if (!f.r && !h.includes(at) && !/[*?]/.test(p)) die(`fatal: not removing '${p}' recursively without -r`);
      hit.push(...h);
    }
    const s = treeStatus(vm, r), ch = p => s.changed.some(x => x.path === p && x.kind === 'M'), st = p => s.staged.some(x => x.path === p);
    if (!f.cached && !f.f && !f.force) {
      const both = hit.filter(p => ch(p) && st(p)), loc = hit.filter(p => ch(p) && !st(p)), idx = hit.filter(p => st(p) && !ch(p)), say = (l, what, tip) => (l.length ? `error: the following file${l.length > 1 ? 's have' : ' has'} ${what}:\n${l.map(p => `    ${p}\n`).join('')}${tip}` : '');
      const m = say(both, 'staged content different from both the\nfile and the HEAD', '(use -f to force removal)\n') + say(idx, 'changes staged in the index', '(use --cached to keep the file, or -f to force removal)\n') + say(loc, 'local modifications', '(use --cached to keep the file, or -f to force removal)\n');
      if (m) die(m, 1);
    }
    for (const p of hit) { r.index.delete(p); r.conflicts.delete(p); if (!f.cached) dropFile(vm, r, p); }
    return { text: f.q ? '' : hit.map(p => `rm '${p}'\n`).join('') };
  },
  mv(vm, r, args) {
    const [, rest] = opts('mv', args, 'f k v'), to = rest.at(-1);
    if (rest.length < 2) die('UNKNOWN git mv: ikki nom kerak, masalan git mv eski.txt yangi.txt', 129);
    for (const p of rest.slice(0, -1)) {
      const at = inRepo(vm, r, p), hit = [...r.index.keys()].filter(x => picks(at, x)), dest = inRepo(vm, r, to), into = vm.dirs.has(resolve(vm, to)) ? `${dest ? `${dest}/` : ''}${at.split('/').at(-1)}` : dest;
      if (!vm.files.has(resolve(vm, p)) && !vm.dirs.has(resolve(vm, p))) die(`fatal: bad source, source=${at}, destination=${into}`);
      if (!hit.length) die(`fatal: not under version control, source=${at}, destination=${into}`);
      if (vm.files.has(`${r.root}/${into}`)) die(`fatal: destination exists, source=${at}, destination=${into}`);
      move(vm, 'mv', [p, to], true);
      for (const x of hit) { const o = r.index.get(x); r.index.delete(x); r.index.set(into + x.slice(at.length), o); }
    }
    sortIndex(r);
    return {};
  },
  'ls-files': (vm, r, args) => { const [f, rest, more] = opts('ls-files', args, 'cached s stage'), on = limit(vm, r, [...rest, ...(more ?? [])]); return { text: [...r.index.keys()].filter(p => under(vm.cwd, `${r.root}/${p}`) && on(p)).map(p => `${f.s || f.stage ? `100644 ${r.index.get(p)} 0\t` : ''}${relTo(vm, r, p)}\n`).join('') }; },
  'check-ignore'(vm, r, args) {
    const [f, rest] = opts('check-ignore', args, 'v verbose'), hit = rest.flatMap(p => { const at = inRepo(vm, r, p), h = r.index.has(at) ? null : ignoredBy(vm, r, at); return h && (f.v || f.verbose || !h.no) ? [`${f.v || f.verbose ? `${h.file}:${h.line}:${h.text}\t` : ''}${p}\n`] : []; });
    if (!hit.length) throw new Fail('', 1);
    return { text: hit.join('') };
  },
  clean(vm, r, args) {
    const [f] = opts('clean', args, 'n dry-run f force d'), dry = f.n || f['dry-run'];
    if (!dry && !f.f && !f.force) die('fatal: clean.requireForce is true and -f not given: refusing to clean');
    const s = treeStatus(vm, r).untracked.filter(p => f.d || !p.endsWith('/'));
    if (!dry) for (const p of s) { if (!p.endsWith('/')) { dropFile(vm, r, p); continue; } const at = `${r.root}/${p.slice(0, -1)}`; for (const x of [...vm.files.keys()]) if (under(at, x)) vm.files.delete(x); for (const x of [...vm.dirs]) if (x === at || under(at, x)) vm.dirs.delete(x); }
    return { text: s.map(p => `${dry ? 'Would remove' : 'Removing'} ${relTo(vm, r, p)}\n`).join('') };
  },
  reset(vm, r, args) {
    const [f, rest, more] = opts('reset', args, 'soft mixed hard'), mode = f.hard ? 'hard' : f.soft ? 'soft' : 'mixed';
    let target = rest[0] && (rev(r, rest[0], true) || (!vm.files.has(resolve(vm, rest[0])) && !r.index.has(inRepo(vm, r, rest[0])) && rev(r, rest[0]))) ? rest.shift() : 'HEAD';
    const paths = [...rest, ...(more ?? [])], left = () => { const l = treeStatus(vm, r).changed; return l.length ? `Unstaged changes after reset:\n${l.map(x => `${x.kind}\t${x.path}\n`).join('')}` : ''; };
    if (paths.length) {
      if (f.hard || f.soft) die(`fatal: Cannot do ${mode} reset with paths.`);
      const from = filesAt(r, headOid(r) && commitish(r, target));
      const on = limit(vm, r, paths);
      for (const p of new Set([...from.keys(), ...r.index.keys()])) if (!on(p)) continue; else if (from.has(p)) r.index.set(p, from.get(p)); else r.index.delete(p);
      sortIndex(r); return { text: left() };
    }
    const oid = headOid(r) ? commitish(r, target) : null, moved = oid && moveTo();
    function moveTo() {
      if (mode === 'soft' && r.conflicts.size) die('fatal: Cannot do a soft reset in the middle of a merge.');
      if (mode === 'hard') toTree(vm, r, filesAt(r, oid)); else if (mode === 'mixed') r.index = filesAt(r, oid);
      r.conflicts.clear(); if (mode !== 'soft' && r.state?.type !== 'rebase') r.state = null; sortIndex(r);
      r.orig = headOid(r); moveHead(vm, r, oid, `reset: moving to ${target}`);
      return true;
    }
    if (!moved) { r.index.clear(); return {}; }
    return { text: mode === 'hard' ? `HEAD is now at ${short(oid)} ${subject(r.objects.get(oid))}\n` : mode === 'mixed' ? left() : '' };
  },
  revert(vm, r, args) {
    const [f, rest] = opts('revert', args, 'no-edit n no-commit abort continue skip edit m:');
    if (f.abort || f.continue || f.skip) {
      if (r.state?.type !== 'revert') die('error: no cherry-pick or revert in progress\nfatal: revert failed');
      if (f.abort || f.skip) { toTree(vm, r, filesAt(r, headOid(r))); r.conflicts.clear(); r.state = null; moveHead(vm, r, headOid(r), `reset: moving to ${headOid(r)}`); return {}; }
      if (r.conflicts.size) die("error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add/rm <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.");
      return commitNow(vm, r, r.state.message, 'commit');
    }
    if (!rest.length) die('UNKNOWN git revert: qaysi commit? Masalan git revert HEAD', 129);
    let text = '';
    for (const x of rest) {
      const oid = commitish(r, x), c = r.objects.get(oid), s = treeStatus(vm, r);
      if (c.parents.length > 1) die('UNKNOWN git revert -m', 129);
      if (s.staged.length && !f.n) die('error: your local changes would be overwritten by revert.\nhint: commit your changes or stash them to proceed.\nfatal: revert failed');
      const base = readTree(r.objects, c.tree), theirs = parentFiles(r, c), ours = new Map(r.index), bad = [], notes = [];
      const touched = [...new Set([...base.keys(), ...theirs.keys()])].filter(p => base.get(p) !== theirs.get(p)).sort(), dirty = touched.filter(p => s.changed.some(y => y.path === p));
      if (dirty.length) die(`error: Your local changes to the following files would be overwritten by merge:\n${dirty.map(p => `\t${p}\n`).join('')}Please commit your changes or stash them before you merge.\nAborting\nfatal: revert failed`);
      for (const p of touched) {
        const b = base.get(p), o = ours.get(p), t = theirs.get(p);
        if (o === b) { if (t) r.index.set(p, t); else r.index.delete(p); setFile(vm, r, p, t ? data(r, t) : null); } else if (o !== t) {
          const label = `parent of ${short(oid)} (${subject(c)})`;
          if (!o || !t) { bad.push(p); notes.push(!o ? `CONFLICT (modify/delete): ${p} deleted in HEAD and modified in ${label}.  Version ${label} of ${p} left in tree.` : `CONFLICT (modify/delete): ${p} deleted in ${label} and modified in HEAD.  Version HEAD of ${p} left in tree.`); r.conflicts.set(p, { base: b, ours: o, theirs: t }); setFile(vm, r, p, data(r, o ?? t)); continue; }
          const m = merge3(data(r, b), data(r, o), data(r, t), ['HEAD', label]);
          notes.push(`Auto-merging ${p}`); setFile(vm, r, p, m.text);
          if (m.conflict) { bad.push(p); notes.push(`CONFLICT (content): Merge conflict in ${p}`); r.conflicts.set(p, { base: b, ours: o, theirs: t }); } else r.index.set(p, blob(r, m.text));
        }
      }
      sortIndex(r);
      const again = subject(c).match(/^Revert "(.*)"$/), message = `${again ? `Reapply "${again[1]}"` : `Revert "${subject(c)}"`}\n\nThis reverts commit ${oid}.\n`;
      text += notes.map(n => `${n}\n`).join('');
      if (bad.length) { r.state = { type: 'revert', oid, message }; return { text, err: `error: could not revert ${short(oid)}... ${subject(c)}\nhint: After resolving the conflicts, mark them with\nhint: "git add/rm <pathspec>", then run\nhint: "git revert --continue".\nhint: You can instead skip this commit with "git revert --skip".\nhint: To abort and get back to the state before "git revert",\nhint: run "git revert --abort".\nhint: Disable this message with "git config set advice.mergeConflict false"\n`, code: 1 }; }
      if (f.n || f['no-commit']) { r.state = { type: 'revert', oid, message }; continue; }
      if (writeTree(r.objects, r.index) === r.objects.get(headOid(r)).tree) throw Object.assign(new Fail('', 1), { out: text + status(vm, r) });
      text += commitNow(vm, r, message, 'revert').text;
      if (!f['no-edit']) vm.silent = 'revert';
    }
    return { text };
  },
  reflog(vm, r, args) {
    const [f, rest] = opts('reflog', args, 'n: N'), at = rest.filter(x => x !== 'show')[0] ?? 'HEAD', list = r.logs.get(at === 'HEAD' ? 'HEAD' : r.logs.has(`refs/heads/${at}`) ? `refs/heads/${at}` : `refs/remotes/${at}`);
    if (!list) headOid(r) ? rev(r, at) : die(`fatal: your current branch '${branchOf(r)}' does not have any commits yet`);
    return { text: list.slice(0, Number(f.n ?? Infinity)).map((e, i) => `${short(e.oid)}${deco(r, e.oid)} ${at}@{${i}}: ${e.msg}\n`).join('') };
  },
  switch(vm, r, args) {
    const [f, rest] = opts('switch', args, 'c: create: C: detach d t track no-track'), fresh = f.c ?? f.create;
    if (r.state && r.state.type !== 'rebase') die(`fatal: cannot switch branch while ${{ merge: 'merging', revert: 'reverting', cherry: 'cherry-picking' }[r.state.type]}\nConsider "git ${r.state.type === 'cherry' ? 'cherry-pick' : r.state.type} --quit" or "git worktree add".`);
    if (r.state) die('fatal: cannot switch branch while rebasing\nConsider "git rebase --quit" or "git worktree add".');
    if (fresh) return goto(vm, r, fresh, { fresh: true, start: rest[0] });
    if (!rest.length && (f.detach || f.d)) rest.push('HEAD');
    if (!rest.length) die('fatal: missing branch or commit argument');
    if (rest[0] === '-') rest[0] = r.last ?? die("fatal: invalid reference: @{-1}");
    if (f.detach || f.d) return goto(vm, r, rest[0], { detach: true, brief: true });
    if (r.conflicts.size) die(`${[...r.conflicts.keys()].map(p => `${p}: needs merge\n`).join('')}error: you need to resolve your current index first`, 1);
    const far = f.t || f.track ? rest[0].match(/^([^/]+)\/(.+)$/) : r.refs.has(`refs/heads/${rest[0]}`) ? null : [...r.refs.keys()].map(k => k.match(/^refs\/remotes\/([^/]+)\/(.+)$/)).find(m => m && m[2] === rest[0] && m[2] !== 'HEAD');
    if (far && !r.refs.has(`refs/heads/${rest[0]}`)) return goto(vm, r, far.at(-1), { fresh: true, start: `${far.at(-2)}/${far.at(-1)}` });
    if (!r.refs.has(`refs/heads/${rest[0]}`)) { if (rev(r, rest[0], true)) die(`fatal: a branch is expected, got ${r.refs.has(`refs/tags/${rest[0]}`) ? 'tag ' : /^[0-9a-f]{4,40}$|HEAD|[~^@]/.test(rest[0]) ? 'commit ' : ''}'${rest[0]}'\nhint: If you want to detach HEAD at the commit, try again with the --detach option.`); die(`fatal: invalid reference: ${rest[0]}`); }
    return goto(vm, r, rest[0], {});
  },
  checkout(vm, r, args) {
    const [f, rest, more] = opts('checkout', args, 'b: B: detach ours theirs');
    if (f.b) return goto(vm, r, f.b, { fresh: true, start: rest[0] });
    if (f.ours || f.theirs) { const ps = more ?? rest, hit = known(vm, r, ps, [...r.conflicts.keys(), ...r.index.keys()]); let n = 0; for (const p of hit) { const c = r.conflicts.get(p); if (!c) continue; const o = f.ours ? c.ours : c.theirs; if (!o) die(`error: path '${p}' does not have ${f.ours ? 'our' : 'their'} version`, 1); setFile(vm, r, p, data(r, o)); n++; } return { err: more ? '' : `Updated ${plural(n, 'path')} from the index\n` }; }
    if (rest.length === 1 && !more && !r.refs.has(`refs/heads/${rest[0]}`) && !rev(r, rest[0], true) && !vm.files.has(resolve(vm, rest[0])) && [...r.refs.keys()].some(k => k.startsWith('refs/remotes/') && k.endsWith(`/${rest[0]}`))) return COMMANDS.switch(vm, r, rest);
    if (more?.length || rest.length > 1 || (rest.length && !r.refs.has(`refs/heads/${rest[0]}`) && !rev(r, rest[0], true))) {
      const src = more || rev(r, rest[0], true) ? rest[0] : null, paths = more ?? rest.slice(src ? 1 : 0), from = src ? filesAt(r, commitish(r, src)) : new Map(r.index), hit = known(vm, r, paths, [...from.keys()]);
      const n = hit.filter(p => src || !vm.files.has(`${r.root}/${p}`) || blob(r, vm.files.get(`${r.root}/${p}`)) !== from.get(p)).length;
      for (const p of hit) { setFile(vm, r, p, data(r, from.get(p))); if (src) r.index.set(p, from.get(p)); }
      sortIndex(r);
      return { text: '', err: more ? '' : `Updated ${plural(n, 'path')} from ${src ? short(r.objects.get(rev(r, src)).tree) : 'the index'}\n` };
    }
    if (!rest.length) return {};
    if (rest[0] === '-') rest[0] = r.last ?? die("error: pathspec '-' did not match any file(s) known to git", 1);
    return goto(vm, r, rest[0], { detach: f.detach || !r.refs.has(`refs/heads/${rest[0]}`) });
  },
  'rev-parse'(vm, r, args) { const [f, rest] = opts('rev-parse', args, 'short abbrev-ref show-toplevel'); if (f['show-toplevel']) return { text: `${r.root}\n` }; return { text: rest.map(x => `${f['abbrev-ref'] ? branchOf(r) ?? 'HEAD' : f.short ? short(objectOf(r, x)) : objectOf(r, x.replace(/\^\{tree\}$/, '')).replace(/^.*$/, o => (x.endsWith('^{tree}') ? r.objects.get(peel(r, o)).tree : o))}\n`).join('') }; },
  'cat-file'(vm, r, args) {
    const [f, [x = '']] = opts('cat-file', args, 't p s'), path = x.match(/^([^:]*):(.*)$/), oid = path ? filesAt(r, commitish(r, path[1])).get(path[2]) : objectOf(r, x.replace(/\^\{tree\}$/, ''), true), found = oid && x.endsWith('^{tree}') ? r.objects.get(peel(r, oid)).tree : oid;
    if (!found) die(`fatal: Not a valid object name ${x}`);
    const o = r.objects.get(found);
    if (f.t) return { text: `${o.type}\n` };
    if (f.s) return { text: `${o.size}\n` };
    return { text: o.type === 'blob' ? o.data : o.type === 'commit' ? commitText(o) : o.type === 'tag' ? tagText(o) : o.entries.map(e => `${e.mode.padStart(6, '0')} ${r.objects.get(e.oid).type} ${e.oid}\t${e.name}\n`).join('') };
  },
};

function known(vm, r, paths, all) {
  const hit = new Set();
  for (const p of paths) { const at = inRepo(vm, r, p), h = all.filter(x => picks(at, x)); if (!h.length) die(`error: pathspec '${p}' did not match any file(s) known to git`, 1); h.forEach(x => hit.add(x)); }
  return [...hit].sort();
}
function commitNow(vm, r, message, what) {
  const me = who(vm, r), c = { type: 'commit', tree: writeTree(r.objects, r.index), parents: [headOid(r)], author: me, committer: me, message }, oid = put(r.objects, c);
  moveHead(vm, r, oid, `${what}: ${subject(c)}`); r.state = null;
  return { text: summary(vm, r, oid, c, changesOf(r, c), what === 'revert' ? ` Date: ${date(me.time)}\n` : '') };
}
export function make(vm, r, name, start) {
  if (!headOid(r)) die(`fatal: not a valid object name: '${branchOf(r)}'`);
  if (/^-|\s|\.\.|[~^:?*[\\]|\/$|\.lock$|^$/.test(name)) die(`fatal: '${name}' is not a valid branch name\nhint: See 'git help check-ref-format'\nhint: Disable this message with "git config set advice.refSyntax false"`);
  if (r.refs.has(`refs/heads/${name}`)) die(`fatal: a branch named '${name}' already exists`);
  const oid = rev(r, start, true) ?? die(`fatal: not a valid object name: '${start}'`);
  r.refs.set(`refs/heads/${name}`, oid); log(vm, r, `refs/heads/${name}`, oid, `branch: Created from ${r.refs.has(`refs/remotes/${start}`) ? `refs/remotes/${start}` : start}`);
  const far = r.refs.has(`refs/remotes/${start}`) && start.match(/^([^/]+)\/(.+)$/);
  if (!far) return {};
  r.config.set(`branch.${name}.remote`, far[1]); r.config.set(`branch.${name}.merge`, `refs/heads/${far[2]}`);
  return { text: `branch '${name}' set up to track '${start}'.\n` };
}
export function goto(vm, r, to, { fresh, start, detach, brief }) {
  let track = '';
  const from = branchOf(r) ?? headOid(r), was = branchOf(r) ? null : headOid(r);
  if (fresh) { if (!headOid(r) && !start) { r.head = `refs/heads/${to}`; return { err: `Switched to a new branch '${to}'\n` }; } track = make(vm, r, to, start ?? 'HEAD').text ?? ''; }
  const oid = fresh ? r.refs.get(`refs/heads/${to}`) : detach ? commitish(r, to) : r.refs.get(`refs/heads/${to}`);
  if (!fresh && !detach && to === branchOf(r)) log(vm, r, 'HEAD', oid, `checkout: moving from ${to} to ${to}`);
  if (!fresh && !detach && to === branchOf(r)) return { post: tracking(r, to, 'long').trimEnd() && `${tracking(r, to, 'long').trimEnd()}\n`, err: `Already on '${to}'\n` };
  if (!fresh || start) { try { toTree(vm, r, filesAt(r, oid), true); } catch (e) { if (fresh) { r.refs.delete(`refs/heads/${to}`); r.logs.delete(`refs/heads/${to}`); } throw e; } }
  const old = was && was !== oid ? leave(r, was, oid) : '';
  r.last = from; r.head = detach ? oid : `refs/heads/${to}`; r.from = detach ? oid : null;
  log(vm, r, 'HEAD', oid, `checkout: moving from ${from} to ${to}`);
  const now = `HEAD is now at ${short(oid)} ${subject(r.objects.get(oid))}\n`;
  if (detach) return { err: brief || was ? old + now : `Note: switching to '${to}'.\n\nYou are in 'detached HEAD' state. You can look around, make experimental\nchanges and commit them, and you can discard any commits you make in this\nstate without impacting any branches by switching back to a branch.\n\nIf you want to create a new branch to retain commits you create, you may\ndo so (now or later) by using -c with the switch command. Example:\n\n  git switch -c <new-branch-name>\n\nOr undo this operation with:\n\n  git switch -\n\nTurn off this advice by setting config variable advice.detachedHead to false\n\n${now}` };
  const dirty = treeStatus(vm, r), list = [...dirty.staged, ...dirty.changed.filter(x => !dirty.staged.some(y => y.path === x.path))].sort((a, b) => cmp(a.path, b.path));
  return { text: (fresh && !start ? '' : list.map(x => `${x.kind}\t${x.path}\n`).join('')) + track, post: fresh ? '' : tracking(r, to, 'long').trimEnd() && `${tracking(r, to, 'long').trimEnd()}\n`, err: `${old}Switched to ${fresh ? 'a new ' : ''}branch '${to}'\n` };
}
// Branch'siz qolgan commit'lar haqida ogohlantirish yoki oldingi joy
function leave(r, was, next) {
  const safe = new Set(history(r, [...r.refs.values(), next])), lost = history(r, was).filter(o => !safe.has(o));
  if (!lost.length) return `Previous HEAD position was ${short(was)} ${subject(r.objects.get(was))}\n`;
  return `Warning: you are leaving ${plural(lost.length, 'commit')} behind, not connected to\nany of your branches:\n\n${lost.slice(0, 4).map(o => `  ${short(o)} ${subject(r.objects.get(o))}\n`).join('')}\nIf you want to keep ${lost.length > 1 ? 'them' : 'it'} by creating a new branch, this may be a good time\nto do so with:\n\n git branch <new-branch-name> ${short(was)}\n\n`;
}

function near(name) {
  const d = (a, b) => { const m = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = m[0]++; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = t; } } return m[b.length]; };
  const best = [...NAMES, ...LATER].map(x => [d(name, x), x]).sort((a, b) => a[0] - b[0])[0];
  return best[0] <= 2 ? best[1] : null;
}
export function git(vm, args) {
  const [name, ...rest] = args;
  if (!name) die('UNKNOWN git: buyruq yozilmadi, masalan git status', 1);
  if (name === '--version' || name === 'version' || name === '-v') return { text: 'git version 2.54.0\n' };
  if (!Object.hasOwn(COMMANDS, name)) {
    if (LATER.includes(name)) die(`UNKNOWN git ${name}`, 1);
    const n = near(name);
    die(`git: '${name}' is not a git command. See 'git --help'.${n ? `\n\nThe most similar command is\n\t${n}` : ''}`, 1);
  }
  const r = repoAt(vm);
  if (!r && !['init', 'config', 'clone'].includes(name)) die('fatal: not a git repository (or any of the parent directories): .git');
  let res = COMMANDS[name](vm, r, rest);
  if (res.commit) res = COMMANDS.commit(vm, r, res.commit);         // merge --continue
  return { text: res.text || '', err: res.err, code: res.code, pre: res.pre, post: res.post };
}
