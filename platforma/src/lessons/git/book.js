// Dars va mashq ssenariylari: matndagi buyruqlar ro'yxati, tayyor repozitoriylar va mashq tekshiruvi.
import { createVm, exec, HOME, repoAt, replay, resolve, saveEdit } from './shell.js';
import { branchOf, filesAt, headOid, history, rev, treeStatus } from './git.js';

// Bir necha darsda ishlatiladigan tayyor repozitoriylar. Darsda "@sayt" deb chaqiriladi
const PRESETS = {
  // Kichik oshxona sayti, 5 ta commit
  sayt: `mkdir sayt
cd sayt
git init -q
nano index.html
| <h1>Rayhon oshxonasi</h1>
| <p>Har kuni 10:00 dan 22:00 gacha</p>
git add index.html
git commit -m "Bosh sahifa ochildi"
nano menyu.txt
| Osh 35000
| Manti 28000
| Choy 5000
git add menyu.txt
git commit -m "Menyu qo'shildi"
nano uslub.css
| h1 { color: green; }
git add uslub.css
git commit -m "Sarlavha rangi berildi"
nano menyu.txt
| Osh 38000
| Manti 28000
| Choy 5000
git commit -am "Osh narxi yangilandi"
nano index.html
| <h1>Rayhon oshxonasi</h1>
| <p>Har kuni 10:00 dan 22:00 gacha</p>
| <p>Tel: 71 200 00 00</p>
git commit -am "Telefon raqami qo'shildi"`,
};

// "@ buyruq" — ko'rinmasdan oldindan bajariladi, "@nom" — tayyor repozitoriy, "| matn" — oldingi nano yoki git commit'ga yoziladigan matn
export function parseSteps(src = '') {
  const setup = [], steps = [];
  let list = steps;
  for (const line of src.split('\n')) {
    if (line.startsWith('|')) { const s = list.at(-1); s.text = `${s.text ?? ''}${line.replace(/^\| ?/, '')}\n`; continue; }
    if (!line.trim()) continue;
    const name = line.match(/^@(\w+)$/)?.[1];
    if (name) { if (!PRESETS[name]) throw new Error(`tayyor repozitoriy yo'q: ${name}`); setup.push(...parseSteps(PRESETS[name]).steps); list = setup; continue; }
    const hidden = line.startsWith('@ ');
    list = hidden ? setup : steps;
    list.push({ cmd: hidden ? line.slice(2) : line });
  }
  return { setup, steps };
}
export function runStep(vm, s) { const r = exec(vm, s.cmd); return s.text != null && vm.edit ? { ...saveEdit(vm, { text: s.text }), cmd: s.cmd } : { ...r, cmd: s.cmd }; }

// Boshlang'ich holat. log — o'quvchining avval yozgan buyruqlari
export function start(setup, { clean, log = [] } = {}) {
  const vm = createVm({ clean });
  for (const s of setup) runStep(vm, s);
  vm.base = vm.log.length;
  const r = repoAt(vm);
  vm.first = r ? headOid(r) : null;                      // mashq boshidagi oxirgi commit
  vm.cleared = false;
  return replay(vm, log);
}
export const typed = vm => vm.log.slice(vm.base);

// Mashq tekshiruvi: har satr "shart :: xabar". Bajarilmagan birinchi shartning xabari qaytadi.
//   toza | commitlar =3 | yangi =1 (mashq boshidan beri qo'shilgani) | saqlangan (eski tarix joyida)
//   fayl yo'l … | index yo'l … | head yo'l … | commit REV yo'l …   … o'rnida: bor, yoq, ~ ifoda, !~ ifoda, = matn (\\n — yangi satr)
//   bitta 3 (oxirgi 3 commit'da bittadan fayl) | harxil 3 (xabarlari har xil) | hash fayl REV (faylda shu commit hash'i)
//   xabar REV ~ ifoda | branch nom (turgan joyi) | bor nom (shunday branch bor) | sozlama kalit ~ ifoda | yozdi ifoda (shunday buyruq yozilgan) | teng REV REV
export function check(vm, src) {
  const r = repoAt(vm) ?? [...vm.repos.values()][0], head = r && headOid(r), at = x => { try { return r && (x === 'BOSH' ? vm.first : rev(r, x.replace(/^BOSH(?=[~^])/, vm.first ?? ''), true)); } catch { return null; } };
  const num = (n, w) => { const [, op, k] = w.match(/^(>=|<=|=)(\d+)$/); return op === '=' ? n === +k : op === '>=' ? n >= +k : n <= +k; };
  const text = (got, how, want) => (how === 'bor' ? got != null : how === 'yoq' ? got == null : got == null ? false : how === '~' ? new RegExp(want, 'im').test(got) : how === '!~' ? !new RegExp(want, 'im').test(got) : how === '=' ? got.trim() === want.replace(/\\n/g, '\n').trim() : (() => { throw new Error(`tekshiruv: ${how}`); })());
  const blob = (files, p) => (files.has(p) ? r.objects.get(files.get(p)).data : null);
  const rules = {
    toza: () => { if (!r || !head) return false; const s = treeStatus(vm, r); return !r.state && !s.staged.length && !s.changed.length && !s.untracked.length && !s.unmerged.length; },
    repo: ([p]) => vm.repos.has(resolve({ cwd: HOME }, p)),
    papka: ([p]) => vm.dirs.has(resolve({ cwd: HOME }, p)),
    joy: ([p]) => vm.cwd === resolve({ cwd: HOME }, p),
    commitlar: ([w]) => num(head ? history(r, head).length : 0, w),
    yangi: ([w]) => { const old = new Set(vm.first ? history(r, vm.first) : []); return num(head ? history(r, head).filter(o => !old.has(o)).length : 0, w); },
    saqlangan: () => !!head && history(r, head).includes(vm.first),
    fayl: ([p, how, ...w]) => text(vm.files.get(resolve({ cwd: r?.root ?? HOME }, p)) ?? null, how, w.join(' ')),
    index: ([p, how, ...w]) => !!r && text(blob(r.index, p), how, w.join(' ')),
    head: ([p, how, ...w]) => !!head && text(blob(filesAt(r, head), p), how, w.join(' ')),
    commit: ([x, p, how, ...w]) => { const o = at(x); return !!o && text(blob(filesAt(r, o), p), how, w.join(' ')); },
    xabar: ([x, how, ...w]) => { const o = at(x); return !!o && text(r.objects.get(o).message, how, w.join(' ')); },
    teng: ([a, b]) => !!at(a) && at(a) === at(b),
    bor: ([b]) => !!r?.refs.has(`refs/heads/${b}`),
    branch: ([b]) => !!r && branchOf(r) === b,
    sozlama: ([k, how, ...w]) => text(vm.config.get(k) ?? null, how, w.join(' ')),
    bitta: ([n]) => !!head && history(r, head).slice(0, +n).every(o => { const a = filesAt(r, o), b = filesAt(r, r.objects.get(o).parents[0]); return [...new Set([...a.keys(), ...b.keys()])].filter(p => a.get(p) !== b.get(p)).length === 1; }),
    harxil: ([n]) => !!head && new Set(history(r, head).slice(0, +n).map(o => r.objects.get(o).message)).size === +n,
    hash: ([p, x]) => { const w = (vm.files.get(resolve({ cwd: r?.root ?? HOME }, p)) ?? '').trim(); return /^[0-9a-f]{7,40}$/.test(w) && at(x)?.startsWith(w); },
    yozdi: w => typed(vm).some(x => typeof x === 'string' && new RegExp(w.join(' ')).test(x)),
  };
  for (const line of src.split('\n').filter(l => l.trim())) {
    const [cond, msg] = line.split(' :: ');
    const [name, ...args] = cond.trim().split(' ');
    if (!msg || !rules[name]) throw new Error(`tekshiruv satri noto'g'ri: ${line}`);
    if (!rules[name](args)) return { passed: false, message: msg };
  }
  return { passed: true };
}

// Commit chizmasi: yangisi tepada, har biriga yo'lak. Branch'siz qolganlar (reflog'dagilar) xira ko'rsatiladi
export function graph(r) {
  const live = new Set(history(r, [headOid(r), ...r.refs.values()])), lost = (r.logs.get('HEAD') ?? []).map(e => e.oid).filter(o => !live.has(o));
  const all = history(r, [...live, ...lost]), lanes = [], rows = [];
  for (const oid of all) {
    let lane = lanes.indexOf(oid);
    if (lane < 0) { lane = lanes.indexOf(null); if (lane < 0) lane = lanes.length; }
    for (let i = 0; i < lanes.length; i++) if (lanes[i] === oid) lanes[i] = null;
    const [p, ...more] = r.objects.get(oid).parents;
    lanes[lane] = p && !lanes.includes(p) ? p : null;
    for (const m of more) if (!lanes.includes(m)) { const k = lanes.indexOf(null); if (k < 0) lanes.push(m); else lanes[k] = m; }
    rows.push({ oid, lane, parents: r.objects.get(oid).parents, lost: !live.has(oid) });
  }
  return rows;
}
