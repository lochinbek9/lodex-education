// Buyruqlarni haqiqiy Git'da vaqtinchalik papkada bajaradi va o'z dvigatelimiz natijasi bilan solishtiradi.
// Foydalanuvchining o'z git sozlamalari o'qilmaydi va o'zgarmaydi: HOME ham, config ham vaqtinchalik.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createVm, exec, HOME, saveEdit } from '../src/lessons/git/shell.js';
import { branchOf, headOid } from '../src/lessons/git/git.js';

const run = promisify(execFile);
// GitHub o'rniga mahalliy server: https va ssh ulanishlari shu kompyuterdagi bare repozitoriyga buriladi, manzillar esa asl holida qoladi
const NONE = 'remote: Repository not found.';
let kit;
async function helpers() {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'git-ulanish-'))), core = (await run('git', ['--exec-path'])).stdout.trim();
  for (const f of fs.readdirSync(core)) if (f !== 'git-remote-https') fs.symlinkSync(path.join(core, f), path.join(dir, f));
  fs.writeFileSync(path.join(dir, 'git-remote-https'), `#!/bin/sh
d="$SERVER/\${2#https://github.com/}"
if [ ! -d "$d" ]; then echo "${NONE}" >&2; echo "fatal: repository '\${2%/}/' not found" >&2; exit 128; fi
while read c; do case "$c" in capabilities) echo connect; echo;; connect*) echo; exec git \${c#connect git-} "$d";; esac; done
`, { mode: 0o755 });
  fs.writeFileSync(path.join(dir, 'ulan'), `#!/bin/sh
c=\${2%% *}; d=\${2#* }; d=\${d#\\'}; d="$SERVER/\${d%\\'}"
if [ ! -d "$d" ]; then echo "ERROR: Repository not found." >&2; exit 1; fi
exec git \${c#git-} "$d"
`, { mode: 0o755 });
  process.on('exit', () => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}
export async function compare(steps, { clean = false } = {}) {
  const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'git-solishtirish-'))), home = `${tmp}/aziza`, vm = createVm({ clean }), bad = [];
  const side = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'git-yordamchi-'))), at = path.join(side, 'cwd'), conf = path.join(side, 'gitconfig');
  for (const d of ['aziza', 'bobur']) fs.mkdirSync(`${tmp}/${d}`);
  fs.mkdirSync(`${side}/server`);
  const kitDir = await (kit ??= helpers());
  let mate = `${tmp}/bobur`;
  if (!clean) fs.writeFileSync(conf, '[user]\n\tname = Aziza Karimova\n\temail = aziza@misol.uz\n[init]\n\tdefaultBranch = main\n');
  fs.writeFileSync(`${conf}-bobur`, `[user]\n\tname = Bobur Aliyev\n\temail = bobur@misol.uz\n[init]\n\tdefaultBranch = main\n`);
  let cwd = home, last = '';
  // Muharrir o'rniga skript: har ochilganda navbatdagi matnni yozadi
  const editing = async (step, mine, texts) => {
    texts.forEach((t, i) => fs.writeFileSync(path.join(side, `t${i}`), t)); fs.writeFileSync(path.join(side, 'n'), '0');
    fs.writeFileSync(path.join(side, 'muharrir'), `#!/bin/sh\nn=$(cat ${side}/n)\nif [ -f ${side}/t$n ]; then cp ${side}/t$n "$1"; fi\necho $((n+1)) > ${side}/n\n`, { mode: 0o755 });
    await both(step, mine, path.join(side, 'muharrir'));
    texts.forEach((_, i) => fs.rmSync(path.join(side, `t${i}`)));
  };
  let open = null;
  const both = async (step, mine, editor = 'true') => {
    if (/^github /.test(step)) { const d = `${side}/server/${step.slice(7).trim()}.git`; if (!mine.code) await run('git', ['init', '-q', '--bare', '-b', 'main', d], { env: { PATH: process.env.PATH, HOME: home, GIT_CONFIG_NOSYSTEM: '1' } }); return; }
    const his = /^bobur /.test(step);
    if (his) step = step.slice(6);
    const date = `${vm.time} +0500`;
    const env = { PATH: process.env.PATH, HOME: home, LC_ALL: 'C', TZ: 'Asia/Tashkent', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: his ? `${conf}-bobur` : conf, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date, GIT_EDITOR: editor, GIT_SEQUENCE_EDITOR: editor, GIT_PAGER: 'cat', GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'log.decorate', GIT_CONFIG_VALUE_0: 'short', GIT_CEILING_DIRECTORIES: tmp, SERVER: `${side}/server`, GIT_EXEC_PATH: kitDir, GIT_SSH_COMMAND: `${kitDir}/ulan`, GIT_SSH_VARIANT: 'simple', ...(clean ? { GIT_AUTHOR_NAME: '', EMAIL: '' } : {}) };
    if (clean) { delete env.GIT_AUTHOR_NAME; delete env.EMAIL; }
    const r = await run('/bin/bash', ['-c', `${step.replace(/sed -i (?=['"])/g, "sed -i '' ")}\nk=$?; pwd > ${at}; exit $k`], { cwd: his ? mate : cwd, env }).catch(e => e);
    const now = fs.readFileSync(at, 'utf8').trim();
    if (his) mate = now; else cwd = now;
    const norm = s => s.replaceAll(tmp, '/home').replace(/^(00000000 .*(?:Not Committed Yet|not\.committed\.yet>) +)\d{4}-\d\d-\d\d [\d:]+/gm, `$1${new Date((vm.time + 5 * 3600) * 1000).toISOString().slice(0, 19).replace('T', ' ')}`).replace(/^fatal: remote helper 'https' aborted session\n/gm, '').replace(/Rebasing \(\d+\/\d+\)[\r\n]/g, '').replace(/\r *\r/g, '').replace(/^(Cloning into .*\n(?:warning: .*\n)?)done\.\n/gm, '$1').replace(/^\/bin\/bash: (line \d+: )?/gm, '');
    const want = { out: norm(r.stdout), err: norm(r.stderr), code: r.code ? 1 : 0 }, got = { out: '', err: '', code: mine.code ? 1 : 0 };
    for (const o of mine.out) got[o.err ? 'err' : 'out'] += o.text;
    for (const k of ['out', 'err', 'code']) if (want[k] !== got[k]) bad.push({ step, k, want: want[k], got: got[k], note: mine.note });
  };
  try {
    for (const step of steps) {
      if (step.opt && !vm.edit?.go) continue;           // muharrir ochilmagan bo'lsa kerak emas (tasodifiy sinovlar)
      if (vm.edit?.commit || vm.edit?.go) {              // git commit (xabarsiz), git rebase -i
        open ??= { out: [], texts: [] };
        const mine = saveEdit(vm, step); open.out.push(...mine.out); open.texts.push(step.text);
        if (vm.edit) continue;
        const { out, texts } = open; open = null;
        await editing(last, { ...mine, out }, texts); continue;
      }
      if (typeof step !== 'string') { step.path ??= vm.edit.path; const p = step.path.startsWith('/home/') ? step.path : `${HOME}/${step.path}`; saveEdit(vm, { path: p, text: step.text }); fs.mkdirSync(path.dirname(tmp + p.slice(5)), { recursive: true }); fs.writeFileSync(tmp + p.slice(5), step.text); continue; }
      const mine = exec(vm, step); last = step;
      if (vm.edit) continue;
      await both(step, mine);
    }
    for (const [root, r] of vm.repos) {
      const g = async (...a) => (await run('git', a, { cwd: tmp + root.slice(5), env: { PATH: process.env.PATH, HOME: home, GIT_CONFIG_NOSYSTEM: '1' } }).catch(() => ({ stdout: '' }))).stdout.trim();
      const want = [await g('rev-parse', '-q', '--verify', 'HEAD'), await g('branch', '--show-current'), await g('for-each-ref', '--format=%(objectname) %(refname)', 'refs/heads', 'refs/tags', 'refs/bisect')].join(' '), got = [headOid(r) ?? '', branchOf(r) ?? '', [...r.refs].filter(([k]) => /^refs\/(heads|tags|bisect)\//.test(k)).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, v]) => `${v} ${k}`).join('\n')].join(' ');
      if (want !== got) bad.push({ step: '(oxirgi holat)', k: 'HEAD', want, got });
    }
  } finally { for (const d of [tmp, side]) fs.rmSync(d, { recursive: true, force: true }); }
  return bad;
}
