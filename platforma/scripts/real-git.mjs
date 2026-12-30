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
export async function compare(steps, { clean = false } = {}) {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'git-solishtirish-'))), vm = createVm({ clean }), bad = [];
  const side = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'git-yordamchi-'))), at = path.join(side, 'cwd'), conf = path.join(side, 'gitconfig');
  if (!clean) fs.writeFileSync(conf, '[user]\n\tname = Aziza Karimova\n\temail = aziza@misol.uz\n[init]\n\tdefaultBranch = main\n');
  let cwd = home, last = '';
  const both = async (step, mine, editor = 'true') => {
    const date = `${vm.time} +0500`;
    const env = { PATH: process.env.PATH, HOME: home, LC_ALL: 'C', TZ: 'Asia/Tashkent', GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: conf, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date, GIT_EDITOR: editor, GIT_PAGER: 'cat', GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'log.decorate', GIT_CONFIG_VALUE_0: 'short', GIT_CEILING_DIRECTORIES: path.dirname(home), ...(clean ? { GIT_AUTHOR_NAME: '', EMAIL: '' } : {}) };
    if (clean) { delete env.GIT_AUTHOR_NAME; delete env.EMAIL; }
    const r = await run('/bin/bash', ['-c', `${step.replace("sed -i 's", "sed -i '' 's")}\nk=$?; pwd > ${at}; exit $k`], { cwd, env }).catch(e => e);
    cwd = fs.readFileSync(at, 'utf8').trim();
    const norm = s => s.replaceAll(home, HOME).replace(/^\/bin\/bash: (line \d+: )?/gm, '');
    const want = { out: norm(r.stdout), err: norm(r.stderr), code: r.code ? 1 : 0 }, got = { out: '', err: '', code: mine.code ? 1 : 0 };
    for (const o of mine.out) got[o.err ? 'err' : 'out'] += o.text;
    for (const k of ['out', 'err', 'code']) if (want[k] !== got[k]) bad.push({ step, k, want: want[k], got: got[k], note: mine.note });
  };
  try {
    for (const step of steps) {
      if (vm.edit?.commit) {                             // git commit (xabarsiz): matnni muharrir o'rniga skript yozadi
        const mine = saveEdit(vm, step); fs.writeFileSync(path.join(side, 'xabar'), step.text);
        await both(last, mine, `cp ${path.join(side, 'xabar')}`); continue;
      }
      if (typeof step !== 'string') { step.path ??= vm.edit.path; const p = step.path.startsWith(HOME) ? step.path : `${HOME}/${step.path}`; saveEdit(vm, { path: p, text: step.text }); fs.mkdirSync(path.dirname(home + p.slice(HOME.length)), { recursive: true }); fs.writeFileSync(home + p.slice(HOME.length), step.text); continue; }
      const mine = exec(vm, step); last = step;
      if (vm.edit) continue;
      await both(step, mine);
    }
    for (const [root, r] of vm.repos) {
      const g = async (...a) => (await run('git', a, { cwd: home + root.slice(HOME.length), env: { PATH: process.env.PATH, HOME: home, GIT_CONFIG_NOSYSTEM: '1' } }).catch(() => ({ stdout: '' }))).stdout.trim();
      const want = [await g('rev-parse', '-q', '--verify', 'HEAD'), await g('branch', '--show-current')].join(' '), got = [headOid(r) ?? '', branchOf(r) ?? ''].join(' ');
      if (want !== got) bad.push({ step: '(oxirgi holat)', k: 'HEAD', want, got });
    }
  } finally { for (const d of [home, side]) fs.rmSync(d, { recursive: true, force: true }); }
  return bad;
}
