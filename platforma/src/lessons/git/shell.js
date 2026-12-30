// Kichik terminal: papka va fayllar xotirada turadi. git buyrug'i git.js da.
import { git, kept } from './git.js';
import { hint } from './hints.js';
import { newServer } from './remote.js';

export const HOME = '/home/aziza';
const BASE = Date.UTC(2027, 0, 11, 4) / 1000;            // 2027-yil 11-yanvar, 09:00 (Toshkent)
export class Fail extends Error { constructor(text, code = 1) { super(text); this.code = code; } }

// clean — Git hali sozlanmagan kompyuter (ism va email yo'q)
export function createVm({ clean = false } = {}) {
  return {
    files: new Map(), dirs: new Set(['/', '/home', HOME]), cwd: HOME, repos: new Map(), servers: new Map(), log: [], n: 0, time: BASE,
    config: clean ? new Map() : new Map([['user.name', 'Aziza Karimova'], ['user.email', 'aziza@misol.uz'], ['init.defaultbranch', 'main']]),
  };
}

export const resolve = (vm, p) => {
  const out = [];
  for (const x of (p === '~' || p.startsWith('~/') ? HOME + p.slice(1) : p.startsWith('/') ? p : `${vm.cwd}/${p}`).split('/')) { if (x === '..') out.pop(); else if (x && x !== '.') out.push(x); }
  return `/${out.join('/')}`;
};
const parent = p => p.slice(0, p.lastIndexOf('/')) || '/';
export const under = (dir, p) => p.startsWith(dir === '/' ? '/' : `${dir}/`);
export function repoAt(vm) { for (let d = vm.cwd; ; d = parent(d)) { if (vm.repos.has(d)) return vm.repos.get(d); if (d === '/') return null; } }
export function mkdirs(vm, d) { for (; !vm.dirs.has(d); d = parent(d)) vm.dirs.add(d); }
export function writeFile(vm, path, text) { mkdirs(vm, parent(path)); vm.files.set(path, text); }
export function children(vm, dir) {
  const at = dir === '/' ? 1 : dir.length + 1, names = new Set();
  for (const p of [...vm.files.keys(), ...vm.dirs]) if (p !== dir && under(dir, p)) names.add(p.slice(at).split('/')[0]);
  if (vm.repos.has(dir)) names.add('.git');
  return [...names].sort();
}
const isDir = (vm, p) => vm.dirs.has(p) || (p.endsWith('/.git') && vm.repos.has(p.slice(0, -5)));

// Satrni so'zlarga ajratadi: qo'shtirnoq, \ va belgilar (| && ; > >>) tushuniladi
function tokens(line) {
  const out = [];
  let cur = null, quoted = false;
  const push = () => { if (cur != null) out.push({ text: cur, quoted }); cur = null; quoted = false; };
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === "'" || c === '"') {
      const end = (() => { for (let j = i + 1; j < line.length; j++) { if (line[j] === c) return j; if (c === '"' && line[j] === '\\') j++; } return -1; })();
      if (end < 0) throw new Fail(`QUOTE ${c}`, 2);
      const body = line.slice(i + 1, end);
      cur = (cur ?? '') + (c === '"' ? body.replace(/\\(["\\$`])/g, '$1') : body); quoted = true; i = end;
    } else if (c === '\\' && i + 1 < line.length) cur = (cur ?? '') + line[++i];
    else if (/\s/.test(c)) push();
    else if (c === '#' && cur == null) break;
    else if ('|&;>'.includes(c)) { push(); const op = line[i + 1] === c && c !== ';' ? c + c : c; out.push({ op }); i += op.length - 1; }
    else cur = (cur ?? '') + c;
  }
  push();
  return out;
}

const globRe = g => new RegExp(`^${g.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]')}$`);
function expand(vm, t) {
  if (t.quoted) return [t.text];
  if (/^~(\/|$)/.test(t.text)) return [HOME + t.text.slice(1)];
  if (!/[*?[]/.test(t.text)) return [t.text];
  const at = t.text.lastIndexOf('/'), dir = t.text.slice(0, at + 1), re = globRe(t.text.slice(at + 1));
  const hit = children(vm, resolve(vm, dir || '.')).filter(x => re.test(x) && (x[0] !== '.' || t.text[at + 1] === '.')).map(x => dir + x);
  return hit.length ? hit.sort() : [t.text];
}

const flags = (args, known, cmd) => {
  const f = {}, rest = [];
  for (const a of args) { if (/^-[a-zA-Z]+$/.test(a) && a !== '-') for (const c of a.slice(1)) { if (!known.includes(c)) throw new Fail(`UNKNOWN ${cmd} -${c}`, 1); f[c] = true; } else rest.push(a); }
  return [f, rest];
};
const need = (vm, cmd, p) => { const at = resolve(vm, p); if (isDir(vm, at)) throw new Fail(`${cmd}: ${p}: Is a directory`); if (!vm.files.has(at)) { const v = gitFile(vm, at); if (v != null) return v; throw new Fail(`${cmd}: ${p}: No such file or directory`); } return vm.files.get(at); };
// .git ichidagi eng muhim fayllarni o'qish mumkin
function gitFile(vm, at) {
  const m = at.match(/^(.*)\/\.git\/(.+)$/), r = m && vm.repos.get(m[1]);
  if (!r) return null;
  if (m[2] === 'HEAD') return `${r.head.startsWith('refs/') ? `ref: ${r.head}` : r.head}\n`;
  return r.refs.has(m[2]) ? `${r.refs.get(m[2])}\n` : null;
}
// .git/refs va .git/objects papkalari ro'yxati (obyektlar 2 + 38 belgili nom bilan turadi)
function gitList(vm, at) {
  const m = at.match(/^(.*)\/\.git\/((?:refs|objects)(?:\/.+)?)$/), r = m && vm.repos.get(m[1]);
  if (!r) return null;
  if (m[2].startsWith('objects')) { const all = kept(r), d = m[2].slice(8); return !d ? [...new Set(all.map(o => o.slice(0, 2)))].sort().concat('info', 'pack') : /^(info|pack)$/.test(d) ? [] : (l => (l.length ? l.sort() : null))(all.filter(o => o.startsWith(d)).map(o => o.slice(2))); }
  const names = new Set(m[2] === 'refs' ? ['heads', 'tags', ...(r.stash?.length ? ['stash'] : [])] : []);
  for (const k of r.refs.keys()) if (k.startsWith(`${m[2]}/`) && !k.startsWith('refs/bisect')) names.add(k.slice(m[2].length + 1).split('/')[0]);
  return names.size || /^refs\/(heads|tags)$/.test(m[2]) ? [...names].sort() : null;
}
const gitDir = r => [...(r.logs.size ? ['COMMIT_EDITMSG'] : []), 'HEAD', 'config', 'description', 'hooks', ...(r.index.size || r.logs.size ? ['index'] : []), 'info', ...(r.logs.size ? ['logs'] : []), 'objects', 'refs'];
const text = (vm, cmd, args, input) => (args.length ? args.map(p => need(vm, cmd, p)).join('') : input ?? '');
const split = s => s.match(/[^\n]*\n|[^\n]+$/g) || [];

const CMDS = {
  // GitHub'da bo'sh repozitoriy ochish o'rniga: github aziza/sayt
  github(vm, [name = '']) { if (!/^[\w.-]+\/[\w.-]+$/.test(name)) throw new Fail('UNKNOWN github: ega va nom kerak, masalan github aziza/sayt', 1); if (vm.servers.has(name)) throw new Fail(`github: ${name}: already exists`); vm.servers.set(name, newServer()); return `https://github.com/${name}.git\n`; },
  pwd: vm => `${vm.cwd}\n`,
  whoami: () => 'aziza\n',
  clear: vm => { vm.cleared = true; return ''; },
  history: vm => vm.log.filter(x => typeof x === 'string').map((x, i) => `${String(i + 1).padStart(5)}  ${x}\n`).join(''),
  help: () => `Bu terminalda bor buyruqlar:\n  git\n  ${Object.keys(CMDS).filter(x => x !== 'help' && x !== 'github').join(', ')}\n`,
  cd(vm, [p = '~']) {
    const at = resolve(vm, p);
    if (!isDir(vm, at)) throw new Fail(`cd: ${p}: ${vm.files.has(at) ? 'Not a directory' : 'No such file or directory'}`);
    vm.cwd = at; return '';
  },
  ls(vm, args) {
    const [f, rest] = flags(args, 'aAl1', 'ls');
    return (rest.length ? rest : ['.']).map((p, i, all) => {
      const at = resolve(vm, p);
      if (vm.files.has(at)) return `${p}\n`;
      const inner = gitList(vm, at);
      if (!inner && gitFile(vm, at) != null) return `${p}\n`;
      if (!inner && !isDir(vm, at)) throw new Fail(`ls: ${p}: No such file or directory`);
      const names = inner ?? (at.endsWith('/.git') ? gitDir(vm.repos.get(at.slice(0, -5))) : children(vm, at).filter(x => f.a || f.A || x[0] !== '.'));
      return `${all.length > 1 ? `${i ? '\n' : ''}${p}:\n` : ''}${[...(f.a ? ['.', '..'] : []), ...names].map(x => `${x}\n`).join('')}`;
    }).join('');
  },
  mkdir(vm, args) {
    const [f, rest] = flags(args, 'p', 'mkdir');
    for (const p of rest) { const at = resolve(vm, p); if (!f.p && (isDir(vm, at) || vm.files.has(at))) throw new Fail(`mkdir: ${p}: File exists`); if (!f.p && !isDir(vm, parent(at))) throw new Fail(`mkdir: ${parent(p) === '/' ? p : parent(p)}: No such file or directory`); mkdirs(vm, at); }
    return '';
  },
  touch(vm, args) { for (const p of args) { const at = resolve(vm, p); if (!vm.files.has(at)) { if (!isDir(vm, parent(at))) throw new Fail(`touch: ${p}: No such file or directory`); writeFile(vm, at, ''); } } return ''; },
  echo: (vm, args) => `${args.join(' ')}\n`,
  printf: (vm, [f = '', ...a]) => { let i = 0; return f.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/%s/g, () => a[i++] ?? ''); },
  cat: (vm, args, input) => text(vm, 'cat', args, input),
  head: (vm, args, input) => { const [n, rest] = num(args); return split(text(vm, 'head', rest, input)).slice(0, n).join(''); },
  tail: (vm, args, input) => { const [n, rest] = num(args); return split(text(vm, 'tail', rest, input)).slice(-n).join(''); },
  wc(vm, args, input) { const [, rest] = flags(args, 'l', 'wc'); return `${String(split(text(vm, 'wc', rest, input)).length).padStart(8)}${rest.length ? ` ${rest[0]}` : ''}\n`; },
  grep(vm, args, input) {
    const [f, [pat, ...rest]] = flags(args, 'invqc', 'grep'), re = new RegExp(pat, f.i ? 'i' : '');
    const out = (rest.length ? rest : [null]).flatMap(p => split(p == null ? input ?? '' : need(vm, 'grep', p)).flatMap((l, i) => (re.test(l) !== !!f.v ? [`${rest.length > 1 ? `${p}:` : ''}${f.n ? `${i + 1}:` : ''}${l.endsWith('\n') ? l : `${l}\n`}`] : [])));
    if (f.c && rest.length < 2) { if (!out.length) throw Object.assign(new Fail('', 1), { out: '0\n' }); return `${out.length}\n`; }
    if (!out.length) throw new Fail('', 1);
    return f.q ? '' : out.join('');
  },
  rm(vm, args) {
    const [f, rest] = flags(args, 'rfR', 'rm');
    for (const p of rest) {
      const at = resolve(vm, p);
      if (at.endsWith('/.git') && vm.repos.has(at.slice(0, -5))) { if (!f.r && !f.R) throw new Fail(`rm: ${p}: is a directory`); vm.repos.delete(at.slice(0, -5)); continue; }
      if (vm.files.delete(at)) continue;
      if (!vm.dirs.has(at)) { if (f.f) continue; throw new Fail(`rm: ${p}: No such file or directory`); }
      if (!f.r && !f.R) throw new Fail(`rm: ${p}: is a directory`);
      for (const x of [...vm.files.keys()]) if (under(at, x)) vm.files.delete(x);
      for (const x of [...vm.dirs]) if (x === at || under(at, x)) { vm.dirs.delete(x); vm.repos.delete(x); }
    }
    return '';
  },
  mv: (vm, args) => move(vm, 'mv', args, true),
  cp: (vm, args) => move(vm, 'cp', args, false),
  sed(vm, args) {
    const i = args.indexOf('-i'), [expr, ...rest] = args.filter((_, k) => k !== i), m = expr?.match(/^s\/((?:[^/\\]|\\.)*)\/((?:[^/\\]|\\.)*)\/(g?)$/);
    if (i < 0 || !m || !rest.length) throw new Fail("UNKNOWN sed: faqat sed -i 's/eski/yangi/' fayl", 1);
    for (const p of rest) { const s = need(vm, 'sed', p); writeFile(vm, resolve(vm, p), split(s).map(l => l.replace(new RegExp(m[1], m[3]), m[2].replace(/\\\//g, '/'))).join('')); }
    return '';
  },
  nano(vm, args) { if (args.length !== 1) throw new Fail('UNKNOWN nano: fayl nomini yozing, masalan nano reja.txt', 1); const at = resolve(vm, args[0]); if (isDir(vm, at)) throw new Fail(`nano: ${args[0]}: Is a directory`); vm.edit = { path: at, name: args[0], text: vm.files.get(at) ?? '' }; return ''; },
};
CMDS.code = CMDS.nano;
const num = args => { const i = args.findIndex(a => /^-(n|\d+)$/.test(a)); if (i < 0) return [10, args]; const own = args[i] !== '-n'; return [Number(own ? args[i].slice(1) : args[i + 1]), args.filter((_, k) => k !== i && (own || k !== i + 1))]; };
export function move(vm, cmd, args, cut) {
  const [, rest] = flags(args, 'rfR', cmd), to = rest.pop(), dest = resolve(vm, to ?? '.');
  if (!rest.length) throw new Fail(`UNKNOWN ${cmd}: ikki nom kerak, masalan ${cmd} eski.txt yangi.txt`, 1);
  for (const p of rest) {
    const from = resolve(vm, p), into = isDir(vm, dest) ? `${dest}/${from.split('/').at(-1)}` : dest;
    if (vm.files.has(from)) { if (!isDir(vm, parent(into))) throw new Fail(`${cmd}: rename ${p} to ${to}: No such file or directory`); const s = vm.files.get(from); if (cut) vm.files.delete(from); writeFile(vm, into, s); }
    else if (vm.dirs.has(from)) {
      for (const [x, s] of [...vm.files]) if (under(from, x)) { if (cut) vm.files.delete(x); writeFile(vm, into + x.slice(from.length), s); }
      for (const x of [...vm.dirs]) if (x === from || under(from, x)) { if (cut) vm.dirs.delete(x); mkdirs(vm, into + x.slice(from.length)); }
      if (cut && vm.repos.has(from)) { const r = vm.repos.get(from); vm.repos.delete(from); vm.repos.set(into, r); r.root = into; }
    } else throw new Fail(`${cmd}: ${p}: No such file or directory`);
  }
  return '';
}

// Bitta satrni bajaradi. Natija: { out: [{ text, err }], note, code }
export function exec(vm, line, { quiet } = {}) {
  vm.edit = null; vm.cleared = false;
  if (!line.trim() || line.trim().startsWith('#')) return { out: [], code: 0 };
  if (/^\s*bobur(\s|$)/.test(line)) return mate(vm, line, quiet);
  vm.log.push(line); vm.n++; vm.time = BASE + vm.n * 420;
  const out = [];
  let note = null, code = 0, failed = '';
  try {
    const toks = tokens(line), groups = [{ cmds: [[]] }];
    for (const t of toks) {
      if (t.op === '&&' || t.op === ';' || t.op === '||') groups.push({ after: t.op, cmds: [[]] });
      else if (t.op === '|') groups.at(-1).cmds.push([]);
      else if (t.op === '&') throw new Fail('UNKNOWN &', 2);
      else groups.at(-1).cmds.at(-1).push(t);
    }
    for (const g of groups) {
      if ((g.after === '&&' && code) || (g.after === '||' && !code)) continue;
      let input = null;
      for (const [k, cmd] of g.cmds.entries()) {
        let to = null;
        const args = [];
        for (let i = 0; i < cmd.length; i++) { if (cmd[i].op) { to = { add: cmd[i].op === '>>', path: cmd[++i]?.text }; if (!to.path) throw new Fail('REDIRECT', 2); } else args.push(...expand(vm, cmd[i])); }
        const [name, ...rest] = args;
        if (!name) { if (cmd.length || g.after) throw new Fail('REDIRECT', 2); continue; }
        let text = '', late = '', tail = ''; code = 0;
        try {
          if (name === 'git') { vm.input = input; const r = git(vm, rest); text = r.text; if (r.pre) out.push({ text: r.pre, err: true }); if (r.err) late = r.err; tail = r.post; code = r.code || 0; if (code) failed ||= `${r.err || r.pre || ''}${r.text ?? ''}`; }
          else if (Object.hasOwn(CMDS, name)) text = CMDS[name](vm, rest, input);
          else throw new Fail(`${name}: command not found`, 127);
        } catch (e) {
          if (!(e instanceof Fail)) throw e;
          code = e.code; failed ||= `${e.message}${e.out ?? ''}`;
          if (e.out) text = e.out;
          if (/^(UNKNOWN|QUOTE|REDIRECT)/.test(e.message)) throw e;
          if (e.message) out.push({ text: e.message.endsWith('\n') ? e.message : `${e.message}\n`, err: true });
        }
        if (to) { const at = resolve(vm, to.path); if (isDir(vm, at)) throw new Fail(`${to.path}: Is a directory`); if (!isDir(vm, parent(at))) throw new Fail(`${to.path}: No such file or directory`); writeFile(vm, at, (to.add ? vm.files.get(at) ?? '' : '') + text); text = ''; }
        if (k < g.cmds.length - 1) input = text; else if (text) out.push({ text });
        if (late) out.push({ text: late, err: true });
        if (tail) out.push({ text: tail });
      }
    }
  } catch (e) {
    if (!(e instanceof Fail)) throw e;
    code = e.code; failed = e.message;
    if (!/^(UNKNOWN|QUOTE|REDIRECT)/.test(e.message)) out.push({ text: `${e.message}\n`, err: true });
  }
  if (!quiet) note = hint(vm, line, failed, code);
  return { out, note, code };
}
// "bobur …" — hamkasbning kompyuteri: papkasi, ismi va joyi alohida, server umumiy
function mate(vm, line, quiet) {
  const own = { cwd: vm.cwd, config: vm.config }, me = vm.mate ??= { cwd: '/home/bobur', config: new Map([['user.name', 'Bobur Aliyev'], ['user.email', 'bobur@misol.uz'], ['init.defaultbranch', 'main']]) };
  mkdirs(vm, '/home/bobur');
  Object.assign(vm, me);
  const rest = line.replace(/^\s*bobur\s*/, ''), r = exec(vm, rest || 'pwd', { quiet });
  me.cwd = vm.cwd; me.config = vm.config; Object.assign(vm, own);
  if (vm.log.at(-1) === (rest || 'pwd')) vm.log[vm.log.length - 1] = line;
  return r;
}
// git bisect run uchun: bitta buyruqni bajarib, natija va chiqish kodini qaytaradi
export function runArgs(vm, [name, ...rest]) {
  try {
    if (name === 'git') { const r = git(vm, rest); return { text: r.text, err: r.err ?? '', code: r.code || 0 }; }
    if (!Object.hasOwn(CMDS, name)) throw new Fail(`${name}: command not found`, 127);
    return { text: CMDS[name](vm, rest), err: '', code: 0 };
  } catch (e) { if (!(e instanceof Fail)) throw e; if (/^UNKNOWN/.test(e.message)) throw e; return { text: '', err: e.message ? `${e.message}\n` : '', code: e.code }; }
}
// Muharrirda saqlangan matn: fayl yoki commit xabari. Qayta tiklashda ham shu yozuv ishlatiladi
export function saveEdit(vm, { path = vm.edit?.path, text }) {
  if (vm.edit?.go) {                                       // rebase -i ro'yxati yoki uning ichidagi commit xabari
    const { go } = vm.edit, out = [];
    let r = {};
    vm.edit = null; vm.log.push({ go: true, text });
    try { r = go(text); } catch (e) { if (!(e instanceof Fail)) throw e; r = { err: /^UNKNOWN/.test(e.message) ? '' : `${e.message}\n`, code: e.code, note: e.message }; }
    for (const [t, err] of [[r.pre, true], [r.text], [r.err, true], [r.post]]) if (t) out.push({ text: t, err });
    return { out, code: r.code || 0, note: hint(vm, 'git rebase', r.code ? r.note ?? `${r.err ?? ''}${r.text ?? ''}` : '', r.code) };
  }
  if (vm.edit?.commit) {
    const m = text.split('\n').filter(l => l[0] !== '#').join('\n').trim(), args = vm.edit.commit.map(a => (/^[\w=./-]+$/.test(a) ? a : `'${a}'`));
    return exec(vm, `git ${vm.edit.cmd ?? 'commit'} ${[...args, '-m'].join(' ')} "${m.replace(/["\\$`]/g, '\\$&')}"`);
  }
  writeFile(vm, path, text && !text.endsWith('\n') ? `${text}\n` : text);
  vm.log.push({ path, text }); vm.edit = null;
  return { out: [], code: 0 };
}
export const replay = (vm, log) => { for (const x of log) if (typeof x === 'string') exec(vm, x, { quiet: true }); else { if (!x.go) vm.edit = null; if (!x.go || vm.edit?.go) saveEdit(vm, x); } return vm; };
