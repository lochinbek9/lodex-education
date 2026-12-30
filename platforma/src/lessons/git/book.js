// Dars va mashq ssenariylari: matndagi buyruqlar ro'yxati, tayyor repozitoriylar va mashq tekshiruvi.
import { createVm, exec, HOME, repoAt, replay, resolve, saveEdit } from './shell.js';
import { branchOf, filesAt, headOid, history, rev, treeStatus, upstream } from './git.js';
import { serverOf } from './remote.js';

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
  // Shu sayt, GitHub'ga ham yuborilgan
  onlayn: `@sayt
github aziza/sayt
git remote add origin https://github.com/aziza/sayt.git
git push -u origin main`,
  // Yana hamkasb: Bobur nusxa olgan, uning buyruqlari "bobur" so'zi bilan boshlanadi
  jamoa: `@onlayn
bobur git clone https://github.com/aziza/sayt.git
bobur cd sayt`,
  // Boshqalarning loyihasi: egasi oshxona, sizda hali nusxa yo'q
  oshxona: `github oshxona/sayt
bobur git clone https://github.com/oshxona/sayt.git
bobur cd sayt
bobur echo "<h1>Rayhon oshxonasi</h1>" > index.html
bobur git add .
bobur git commit -m "Bosh sahifa ochildi"
bobur echo "Osh 38000" > menyu.txt
bobur echo "Manti 28000" >> menyu.txt
bobur git add .
bobur git commit -m "Menyu qo'shildi"
bobur git push -u origin main`,
};

// "@ buyruq" — ko'rinmasdan oldindan bajariladi, "@nom" — tayyor repozitoriy, "| matn" — oldingi nano, git commit yoki rebase -i ga yoziladigan matn, "|---" — o'sha buyruq ochadigan keyingi muharrir
export function parseSteps(src = '') {
  const setup = [], steps = [];
  let list = steps;
  for (const line of src.split('\n')) {
    if (line === '|---') { list.at(-1).texts.push(''); continue; }
    if (line.startsWith('|')) { const t = (list.at(-1).texts ??= ['']); t[t.length - 1] += `${line.replace(/^\| ?/, '')}\n`; continue; }
    if (!line.trim()) continue;
    const name = line.match(/^@(\w+)$/)?.[1];
    if (name) { if (!PRESETS[name]) throw new Error(`tayyor repozitoriy yo'q: ${name}`); const p = parseSteps(PRESETS[name]); setup.push(...p.setup, ...p.steps); list = setup; continue; }
    const hidden = line.startsWith('@ ');
    list = hidden ? setup : steps;
    list.push({ cmd: hidden ? line.slice(2) : line });
  }
  return { setup, steps };
}
export function runStep(vm, s) {
  let r = exec(vm, s.cmd);
  for (const text of s.texts ?? []) if (vm.edit) { const x = saveEdit(vm, { text }); r = { ...x, out: [...r.out, ...x.out] }; }
  return { ...r, cmd: s.cmd };
}

// Boshlang'ich holat. log — o'quvchining avval yozgan buyruqlari
export function start(setup, { clean, log = [] } = {}) {
  const vm = createVm({ clean });
  for (const s of setup) runStep(vm, s);
  vm.base = vm.log.length;
  const r = repoAt(vm);
  vm.first = r ? headOid(r) : null;                      // mashq boshidagi oxirgi commit
  vm.refs = new Map(r?.refs); vm.far = new Map(serverOf(vm, r)?.refs);
  vm.cleared = false;
  return replay(vm, log);
}
export const typed = vm => vm.log.slice(vm.base);

// Mashq tekshiruvi: har satr "shart :: xabar". Bajarilmagan birinchi shartning xabari qaytadi.
//   toza | commitlar =3 | yangi =1 (mashq boshidan beri qo'shilgani) | saqlangan (eski tarix joyida)
//   fayl yo'l … | index yo'l … | head yo'l … | commit REV yo'l …   … o'rnida: bor, yoq, ~ ifoda, !~ ifoda, = matn (\\n — yangi satr)
//   bitta 3 (oxirgi 3 commit'da bittadan fayl) | harxil 3 (xabarlari har xil) | hash fayl REV (faylda shu commit hash'i)
//   server BRANCH bor (yoki yoq) | serverda BRANCH yo'l … | yuborilgan BRANCH (serverda ham xuddi shu commit) | butun BRANCH (serverdagi eski commit'lar joyida)
//   ichida REV REV (birinchisi ikkinchisining tarixida) | otalar REV =2 | birlashish =0 (tarixdagi merge commit'lar) | kuzatadi BRANCH origin/x | manzil origin ~ ifoda | stash =1 | muallif REV = email | belgi origin/x yoq
//   teg v1.0 bor (yoq, izohli) | serverteg v1.0 bor | tarix REV yoq ifoda (hech bir commit'ning faylida yo'q) | bisect yoq (qidiruv tugatilgan)
//   REV o'rnida BOSH — mashq boshidagi HEAD, BOSH:nom — o'sha paytdagi branch, server:nom — serverdagi branch
//   xabar REV ~ ifoda | branch nom (turgan joyi) | bor nom (shunday branch bor) | branchlar a,b (faqat shular bor) | sozlama kalit ~ ifoda | yozdi ifoda (shunday buyruq yozilgan) | teng REV REV
export function check(vm, src) {
  const r = repoAt(vm) ?? [...vm.repos.values()].find(x => x.root.startsWith(`${HOME}/`)), far = serverOf(vm, r), head = r && headOid(r), at = x => { try { return r && (x.startsWith('BOSH:') ? vm.refs.get(`refs/heads/${x.slice(5)}`) ?? null : x.startsWith('server:') ? far && rev(far, x.slice(7), true) : x === 'BOSH' ? vm.first : rev(r, x.replace(/^BOSH(?=[~^])/, vm.first ?? ''), true)); } catch { return null; } };
  const num = (n, w) => { const [, op, k] = w.match(/^(>=|<=|=)(\d+)$/); return op === '=' ? n === +k : op === '>=' ? n >= +k : n <= +k; };
  const text = (got, how, want) => (how === 'bor' ? got != null : how === 'yoq' ? got == null : got == null ? false : how === '~' ? new RegExp(want, 'im').test(got) : how === '!~' ? !new RegExp(want, 'im').test(got) : how === '=' ? got.trim() === want.replace(/\\n/g, '\n').trim() : (() => { throw new Error(`tekshiruv: ${how}`); })());
  const blob = (files, p, from = r) => (files.has(p) ? from.objects.get(files.get(p)).data : null), within = (from, a, b) => !!a && !!b && from.objects.has(b) && history(from, b).includes(a);
  const rules = {
    server: ([b, how]) => !!far && far.refs.has(`refs/heads/${b}`) === (how === 'bor'),
    serverda: ([b, p, how, ...w]) => { const o = at(`server:${b}`); return !!o && text(blob(filesAt(far, o), p, far), how, w.join(' ')); },
    yuborilgan: ([b]) => !!at(`server:${b}`) && at(`server:${b}`) === r.refs.get(`refs/heads/${b}`),
    butun: ([b]) => !!far && within(far, vm.far.get(`refs/heads/${b}`), at(`server:${b}`)),
    ichida: ([a, b]) => { const from = b.startsWith('server:') ? far : r; return !!from && within(from, at(a), at(b)); },
    otalar: ([x, w]) => { const o = at(x); return !!o && num(r.objects.get(o).parents.length, w); },
    birlashish: ([w]) => !!head && num(history(r, head).filter(o => r.objects.get(o).parents.length > 1).length, w),
    kuzatadi: ([b, u]) => !!r && upstream(r, b)?.short === u,
    manzil: ([n, how, ...w]) => text(r?.config.get(`remote.${n}.url`) ?? null, how, w.join(' ')),
    stash: ([w]) => !!r && num(r.stash?.length ?? 0, w),
    toza: () => { if (!r || !head) return false; const s = treeStatus(vm, r); return !r.state && !r.bisect && !s.staged.length && !s.changed.length && !s.untracked.length && !s.unmerged.length; },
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
    muallif: ([x, how, ...w]) => { const o = at(x); return !!o && text(r.objects.get(o).author.email, how, w.join(' ')); },
    teg: ([x, how]) => { const o = r?.refs.get(`refs/tags/${x}`); return how === 'izohli' ? !!o && r.objects.get(o).type === 'tag' : !!o === (how === 'bor'); },
    serverteg: ([x, how]) => !!far && far.refs.has(`refs/tags/${x}`) === (how === 'bor'),
    // tarix REV yoq ifoda — shu joydan ko'rinadigan birorta commit faylida bunday matn yo'q
    tarix: ([x, how, ...w]) => { const from = x.startsWith('server:') ? far : r, o = at(x), re = new RegExp(w.join(' ')); return !!o && history(from, o).some(c => [...filesAt(from, c)].some(([p, b]) => re.test(p) || re.test(from.objects.get(b).data))) === (how === 'bor'); },
    bisect: ([how]) => !!r && !!r.bisect === (how === 'bor'),
    belgi: ([x, how]) => !!r && r.refs.has(`refs/remotes/${x}`) === (how === 'bor'),
    teng: ([a, b]) => !!at(a) && at(a) === at(b),
    bor: ([b]) => !!r?.refs.has(`refs/heads/${b}`),
    branchlar: ([l]) => !!r && [...r.refs.keys()].filter(k => k.startsWith('refs/heads/')).map(k => k.slice(11)).sort().join() === l,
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
  const live = new Set(history(r, [headOid(r), ...[...r.refs].filter(([k]) => k !== 'refs/stash').map(x => x[1])])), lost = (r.logs.get('HEAD') ?? []).map(e => e.oid).filter(o => !live.has(o));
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
