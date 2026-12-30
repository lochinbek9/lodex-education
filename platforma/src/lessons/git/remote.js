// Sahifa ichidagi server: clone, remote, fetch, pull, push va branch. Server — vm.servers dagi yalang'och (bare) repozitoriy.
import { cmp } from './objects.js';
import { mkdirs, resolve } from './shell.js';
import { peel, branchOf, cfg, commitish, die, filesAt, headOid, history, log, make, opts, plural, rev, short, subject, toTree, upstream } from './git.js';
import { contains, mergeInto, rebaseOnto } from './merge.js';

const pathOf = url => url.match(/^(?:https:\/\/github\.com\/|git@github\.com:)([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/)?.[1];
const anon = url => url.replace(/^git@/, '');
const bare = url => anon(url).replace(/\/$/, '').replace(/\.git$/, '');
export const newServer = () => ({ objects: new Map(), refs: new Map(), head: 'refs/heads/main', logs: new Map(), config: new Map(), index: new Map(), conflicts: new Map() });
export function serverOf(vm, r, name = 'origin') { const url = r?.config.get(`remote.${name}.url`); return url ? vm.servers.get(pathOf(url)) ?? null : null; }
// GitHub'ning o'z javobi: repozitoriy yo'q yoki sizga ko'rinmaydi
const absent = url => (/^git@/.test(url) ? 'ERROR: Repository not found.\nfatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights\nand the repository exists.' : `remote: Repository not found.\nfatal: repository '${url}/' not found`);
function connect(vm, r, name) {
  const url = r.config.get(`remote.${name}.url`) ?? (/[/:]/.test(name) ? name : null);
  if (!url) die(`fatal: '${name}' does not appear to be a git repository\nfatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights\nand the repository exists.`);
  return [vm.servers.get(pathOf(url)) ?? die(absent(url)), url];
}
// Commit va u tayangan hamma obyektlar ko'chiriladi
function send(from, to, oid) {
  const queue = [oid];
  while (queue.length) { const o = queue.pop(); if (!o || to.objects.has(o)) continue; const x = from.objects.get(o); to.objects.set(o, x); if (x.type === 'commit') queue.push(x.tree, ...x.parents); else if (x.type === 'tag') queue.push(x.object); else if (x.type === 'tree') queue.push(...x.entries.map(e => e.oid)); }
}
// push'dagi teg: v1.0, refs/tags/v1.0, :v1.0. Boshqa narsa bo'lsa null
function pushTag(r, s, spec, del, force) {
  const [x, y = x] = spec.replace(/^\+/, '').split(':'), name = (y || x).replace(/^(refs\/)?tags\//, ''), k = `refs/tags/${name}`, own = !del && x ? r.refs.get(`refs/tags/${x.replace(/^(refs\/)?tags\//, '')}`) : null, old = s.refs.get(k);
  if (del || !x) { if (!old || (s.refs.has(`refs/heads/${name}`) && !/tags\//.test(spec))) return /tags\//.test(spec) ? { none: name } : null; s.refs.delete(k); return { ok: [' - [deleted]        ', name] }; }
  if (!own || (r.refs.has(`refs/heads/${x}`) && !/tags\//.test(x))) return null;
  if (old === own) return {};
  if (old && !force) return { bad: ['already exists', name, name] };
  send(r, s, own); s.refs.set(k, own);
  return { ok: [old ? ` + ${`${short(old)}...${short(own)}`.padEnd(17)}` : ` * ${'[new tag]'.padEnd(17)}`, `${name} -> ${name}${old ? ' (forced update)' : ''}`] };
}
const heads = s => [...s.refs].filter(([k]) => k.startsWith('refs/heads/')).map(([k, v]) => [k.slice(11), v]).sort((a, b) => cmp(a[0], b[0]));

const marks = s => [...s.refs].filter(([k]) => k.startsWith('refs/tags/')).map(([k, v]) => [k.slice(10), v]).sort((a, b) => cmp(a[0], b[0]));

export function counts(r, a, b) { const A = history(r, a), B = history(r, b), sa = new Set(A), sb = new Set(B); return [A.filter(o => !sb.has(o)).length, B.filter(o => !sa.has(o)).length]; }
export function tracking(r, b, how) {
  const u = upstream(r, b);
  if (!u) return '';
  if (!u.oid) return how === 'short' ? `...${u.short} [gone]` : how === 'long' ? `Your branch is based on '${u.short}', but the upstream is gone.\n  (use "git branch --unset-upstream" to fixup)\n\n` : `${u.short}: gone`;
  const [up, down] = counts(r, r.refs.get(`refs/heads/${b}`), u.oid), both = [up && `ahead ${up}`, down && `behind ${down}`].filter(Boolean).join(', ');
  if (how === 'short') return `...${u.short}${both ? ` [${both}]` : ''}`;
  if (how !== 'long') return `${u.short}${both ? `: ${both}` : ''}`;
  if (!up && !down) return `Your branch is up to date with '${u.short}'.\n\n`;
  if (!down) return `Your branch is ahead of '${u.short}' by ${plural(up, 'commit')}.\n  (use "git push" to publish your local commits)\n\n`;
  if (!up) return `Your branch is behind '${u.short}' by ${plural(down, 'commit')}, and can be fast-forwarded.\n  (use "git pull" to update your local branch)\n\n`;
  return `Your branch and '${u.short}' have diverged,\nand have ${up} and ${down} different commits each, respectively.\n  (use "git pull" if you want to integrate the remote branch with yours)\n\n`;
}

// Serverdagi branch'lar origin/… nomlari bilan ko'chiriladi. only — faqat shu branch
function fetch(vm, r, name, { only, prune, tags, how = 'fetch' } = {}) {
  const [s, url] = connect(vm, r, name), rows = [], all = heads(s);
  if (only && s.refs.has(`refs/tags/${only}`) && !all.some(([b]) => b === only)) { send(s, r, s.refs.get(`refs/tags/${only}`)); return `From ${bare(url)}\n * ${'tag'.padEnd(17)} ${only.padEnd(10)} -> FETCH_HEAD\n`; }
  if (only && !all.some(([b]) => b === only)) die(`fatal: couldn't find remote ref ${only}`);
  if (prune) for (const k of [...r.refs.keys()]) { const m = k.match(/^refs\/remotes\/([^/]+)\/(.+)$/); if (m && m[1] === name && m[2] !== 'HEAD' && !all.some(([b]) => b === m[2])) { r.refs.delete(k); r.logs.delete(k); rows.push([' - [deleted]        ', '(none)', `${name}/${m[2]}`, '']); } }
  for (const [b, oid] of all) {
    if (only && b !== only) continue;
    const ref = `refs/remotes/${name}/${b}`, old = r.refs.get(ref);
    if (only) rows.push([` * ${'branch'.padEnd(17)}`, b, 'FETCH_HEAD', '']);
    if (old === oid) continue;
    send(s, r, oid); r.refs.set(ref, oid);
    const ff = !old || contains(r, oid, old);
    log(vm, r, ref, oid, `${how}: ${!old ? 'storing head' : ff ? 'fast-forward' : 'forced-update'}`);
    rows.push([!old ? ` * ${'[new branch]'.padEnd(17)}` : `${ff ? '  ' : ' +'} ${`${short(old)}${ff ? '..' : '...'}${short(oid)}`.padEnd(17)}`, b, `${name}/${b}`, ff ? '' : '  (forced update)']);
  }
  if (!r.refs.has(`refs/remotes/${name}/HEAD`) && !only && r.remoteHead == null && r.refs.has(`refs/remotes/${name}/${s.head.slice(11)}`) && how !== 'clone') r.refs.set(`refs/remotes/${name}/HEAD`, r.refs.get(`refs/remotes/${name}/${s.head.slice(11)}`));
  // Yuklangan commit'larga qo'yilgan teglar ham birga keladi
  for (const [t, oid] of marks(s)) if (!r.refs.has(`refs/tags/${t}`) && (tags || (r.objects.has(peel(s, oid)) && !only))) { send(s, r, oid); r.refs.set(`refs/tags/${t}`, oid); rows.push([` * ${'[new tag]'.padEnd(17)}`, t, t, '']); }
  followHead(r, s, name);
  const w = Math.max(10, ...rows.map(x => x[1].length));
  const clash = tags ? marks(s).filter(([t, oid]) => r.refs.get(`refs/tags/${t}`) !== oid) : [];
  vm.clash = clash.length > 0;
  return rows.length || clash.length ? `From ${bare(url)}\n${rows.map(([a, b, c, d]) => `${a} ${b.padEnd(w)} -> ${c}${d}\n`).join('')}${clash.map(([t]) => ` ! [rejected] ${t.padEnd(w)} -> ${t}  (would clobber existing tag)\n`).join('')}` : '';
}
const followHead = (r, s, name) => { const h = `refs/remotes/${name}/HEAD`, to = r.refs.get(`refs/remotes/${name}/${s.head.slice(11)}`); if (r.refs.has(h) && to) r.refs.set(h, to); };
const DIVERGE = 'hint: You have divergent branches and need to specify how to reconcile them.\nhint: You can do so by running one of the following commands sometime before\nhint: your next pull:\nhint:\nhint:   git config pull.rebase false  # merge\nhint:   git config pull.rebase true   # rebase\nhint:   git config pull.ff only       # fast-forward only\nhint:\nhint: You can replace "git config" with "git config --global" to set a default\nhint: preference for all repositories. You can also pass --rebase, --no-rebase,\nhint: or --ff-only on the command line to override the configured default per\nhint: invocation.\n';

export const REMOTE = {
  clone(vm, _r, args) {
    const [, [url, dir]] = opts('clone', args, 'q');
    if (!url) die('fatal: You must specify a repository to clone.\n\nusage: git clone [<options>] [--] <repo> [<dir>]', 129);
    const at = dir ?? bare(url).split(/[/:]/).at(-1), root = resolve(vm, at), s = vm.servers.get(pathOf(url));
    if (vm.repos.has(root) || [...vm.files.keys()].some(f => f.startsWith(`${root}/`))) die(`fatal: destination path '${at}' already exists and is not an empty directory.`);
    if (!s) die(`Cloning into '${at}'...\n${absent(url)}`);
    const r = { ...newServer(), head: s.head, root, state: null };
    mkdirs(vm, root); vm.repos.set(root, r);
    r.config.set('remote.origin.url', url); r.config.set('remote.origin.fetch', '+refs/heads/*:refs/remotes/origin/*');
    for (const [b, oid] of heads(s)) { send(s, r, oid); r.refs.set(`refs/remotes/origin/${b}`, oid); }
    for (const [t, oid] of marks(s)) { send(s, r, oid); r.refs.set(`refs/tags/${t}`, oid); }
    const b = s.head.slice(11), oid = s.refs.get(s.head);
    r.config.set(`branch.${b}.remote`, 'origin'); r.config.set(`branch.${b}.merge`, s.head);
    if (oid) { r.refs.set('refs/remotes/origin/HEAD', oid); toTree(vm, r, filesAt(r, oid)); r.refs.set(s.head, oid); log(vm, r, 'HEAD', oid, `clone: from ${url}`); log(vm, r, s.head, oid, `clone: from ${url}`); }
    return { err: `Cloning into '${at}'...\n${oid ? '' : 'warning: You appear to have cloned an empty repository.\n'}` };
  },
  remote(vm, r, args) {
    const [f, [sub, a, b]] = opts('remote', args, 'v verbose'), names = [...r.config.keys()].map(k => k.match(/^remote\.(.+)\.url$/)?.[1]).filter(Boolean).sort(), has = n => names.includes(n) || die(`error: No such remote '${n}'`, 2);
    if (!sub || (sub === 'show' && !a)) return { text: names.map(n => (f.v || f.verbose ? `${n}\t${r.config.get(`remote.${n}.url`)} (fetch)\n${n}\t${r.config.get(`remote.${n}.url`)} (push)\n` : `${n}\n`)).join('') };
    if (sub === 'add') { if (!a || !b) die('UNKNOWN git remote add: nom va manzil kerak, masalan git remote add origin https://github.com/ism/loyiha.git', 129); if (names.includes(a)) die(`error: remote ${a} already exists.`, 3); r.config.set(`remote.${a}.url`, b); r.config.set(`remote.${a}.fetch`, `+refs/heads/*:refs/remotes/${a}/*`); return {}; }
    if (sub === 'get-url') { has(a); return { text: `${r.config.get(`remote.${a}.url`)}\n` }; }
    if (sub === 'set-url') { has(a); r.config.set(`remote.${a}.url`, b); return {}; }
    if (sub === 'remove' || sub === 'rm') { if (!names.includes(a)) die(`error: No such remote: '${a}'`, 2); for (const k of [...r.config.keys()]) if (k.startsWith(`remote.${a}.`)) r.config.delete(k); for (const k of [...r.config.keys()]) { const m = k.match(/^branch\.(.+)\.remote$/); if (m && r.config.get(k) === a) { r.config.delete(k); r.config.delete(`branch.${m[1]}.merge`); } } for (const k of [...r.refs.keys()]) if (k.startsWith(`refs/remotes/${a}/`)) { r.refs.delete(k); r.logs.delete(k); } return {}; }
    if (sub === 'rename') {
      if (!names.includes(a)) die(`error: No such remote: '${a}'`, 2); if (names.includes(b)) die(`fatal: remote ${b} already exists.`);
      const swap = map => { for (const [k, v] of [...map]) { const n = k.replace(`remote.${a}.`, `remote.${b}.`).replace(`refs/remotes/${a}/`, `refs/remotes/${b}/`), w = typeof v === 'string' ? v.replace(`refs/remotes/${a}/`, `refs/remotes/${b}/`) : v; if (n !== k) map.delete(k); map.set(n, /^branch\..+\.remote$/.test(k) && v === a ? b : w); } };
      swap(r.config); swap(r.refs); swap(r.logs); return {};
    }
    return die(`UNKNOWN git remote: ${sub} degan amal bu terminalda yo'q. Bori: add, remove, rename, set-url, -v`, 129);
  },
  fetch(vm, r, args) {
    const [f, [name, only]] = opts('fetch', args, 'p prune all tags t'), prune = f.p || f.prune, all = [...r.config.keys()].map(k => k.match(/^remote\.(.+)\.url$/)?.[1]).filter(Boolean);
    if (f.all) return { text: all.length > 1 ? all.map(n => `Fetching ${n}\n`).join('') : '', err: all.map(n => fetch(vm, r, n, { prune })).join('') };
    const n = name ?? r.config.get(`branch.${branchOf(r)}.remote`) ?? (all.length === 1 ? all[0] : 'origin');
    if (!name && !all.length) return {};
    return { err: fetch(vm, r, n, { only, prune, tags: f.tags || f.t, how: name ? `fetch ${[name, only].filter(Boolean).join(' ')}` : 'fetch' }), code: (f.tags || f.t) && vm.clash ? 1 : 0 };
  },
  pull(vm, r, args) {
    const [f, [name, only]] = opts('pull', args, 'rebase no-rebase ff-only no-ff ff no-edit p prune'), b = branchOf(r), u = upstream(r, b), typed = ['pull', ...args].join(' ');
    if (r.conflicts.size) die('error: Pulling is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use \'git add/rm <file>\'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.');
    if (r.state?.type === 'merge') die('fatal: You have not concluded your merge (MERGE_HEAD exists).\nhint: Please, commit your changes before merging.\nfatal: Exiting because of unfinished merge.'.replace('fatal: You', 'error: You'));
    const names = [...r.config.keys()].map(k => k.match(/^remote\.(.+)\.url$/)?.[1]).filter(Boolean), from = name ?? u?.remote ?? 'origin', rb = !f['no-rebase'] && (f.rebase || (cfg(vm, r, 'pull.rebase') === 'true' && !f['ff-only'] && !f['no-ff']));
    if (!name && !names.length && !u) die(`There is no tracking information for the current branch.\nPlease specify which branch you want to ${rb ? 'rebase against' : 'merge with'}.\nSee git-pull(1) for details.\n\n    git pull <remote> <branch>\n\nIf you wish to set tracking information for this branch you can do so with:\n\n    git branch --set-upstream-to=<remote>/<branch> ${b}\n\n`, 1);
    let err = fetch(vm, r, from, { only: name && only, prune: f.p || f.prune, how: typed });
    if (!only && !u) die(`${err}There is no tracking information for the current branch.\nPlease specify which branch you want to ${rb ? 'rebase against' : 'merge with'}.\nSee git-pull(1) for details.\n\n    git pull <remote> <branch>\n\nIf you wish to set tracking information for this branch you can do so with:\n\n    git branch --set-upstream-to=${names.length === 1 ? names[0] : '<remote>'}/<branch> ${b}\n\n`, 1);
    const [s, url] = connect(vm, r, from), target = only ?? u.name, oid = s.refs.get(`refs/heads/${target}`), head = headOid(r);
    if (!oid) die(`${err}Your configuration specifies to merge with the ref 'refs/heads/${target}'\nfrom the remote, but no such ref was fetched.`, 1);
    const ff = !head || contains(r, oid, head) || contains(r, head, oid), only1 = f['ff-only'] || cfg(vm, r, 'pull.ff') === 'only';
    if (!ff && !rb && !f['no-rebase'] && !only1 && !f['no-ff'] && !f.ff && cfg(vm, r, 'pull.rebase') == null) die(`${err}${DIVERGE}fatal: Need to specify how to reconcile divergent branches.`);
    if (rb && head === oid) return { text: 'Already up to date.\n', pre: err };
    const res = rb && !(head && contains(r, oid, head) && head !== oid) ? rebaseOnto(vm, r, oid, { pull: typed, at: oid }) : mergeInto(vm, r, oid, { title: `branch '${target}' of ${bare(url)}`, label: oid, how: typed, f: { ...f, 'ff-only': only1 } });
    return { ...res, pre: err };
  },
  push(vm, r, args) {
    const [f, rest] = opts('push', args, 'u set-upstream f force force-with-lease d delete all tags follow-tags'), b = branchOf(r), up = f.u || f['set-upstream'], u = upstream(r, b), name = rest[0] ?? u?.remote ?? r.config.get(`branch.${b}.remote`) ?? 'origin', del = f.d || f.delete;
    if (!rest.length && ![...r.config.keys()].some(k => /^remote\./.test(k))) die("fatal: No configured push destination.\nEither specify the URL from the command-line or configure a remote repository using\n\n    git remote add <name> <url>\n\nand then push using the remote name\n\n    git push <name>\n\n");
    if (rest.length < 2 && !b && !f.tags) die(`fatal: You are not currently on a branch.\nTo push the history leading to the current (detached HEAD)\nstate now, use\n\n    git push ${name} HEAD:<name-of-remote-branch>\n`);
    const [s, url] = connect(vm, r, name);
    if (rest.length < 2 && !f.all && !up && !u && !f.tags) die(`fatal: The current branch ${b} has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream ${name} ${b}\n\nTo have this happen automatically for branches without a tracking\nupstream, see 'push.autoSetupRemote' in 'git help config'.\n\n`);
    if (rest.length < 2 && !f.all && !f.tags && u && u.name !== b && !up) die(`fatal: The upstream branch of your current branch does not match\nthe name of your current branch.  To push to the upstream branch\non the remote, use\n\n    git push ${name} HEAD:${u.name}\n\nTo push to the branch of the same name on the remote, use\n\n    git push ${name} HEAD\n\nTo choose either option permanently, see push.default in 'git help config'.\n\nTo avoid automatically configuring an upstream branch when its name\nwon't match the local branch, see option 'simple' of branch.autoSetupMerge\nin 'git help config'.\n\n`);
    const mineTags = f.tags ? marks(r).map(x => `refs/tags/${x[0]}`) : f['follow-tags'] ? marks(r).filter(([, o]) => r.objects.get(o).type === 'tag' && contains(r, headOid(r), peel(r, o)) && !s.refs.has(`refs/tags/${marks(r).find(x => x[1] === o)[0]}`)).map(x => `refs/tags/${x[0]}`) : [];
    const specs = [...(f.all ? heads(r).map(x => x[0]) : rest.length > 1 ? rest.slice(1) : f.tags ? [] : [b]), ...mineTags], ok = [], bad = [];
    let text = '', stale = false, tip = '';
    for (const spec of specs) {
      const tag = pushTag(r, s, spec, del, f.f || f.force || spec[0] === '+');
      if (tag) { if (tag.none) die(`error: unable to delete '${tag.none}': remote ref does not exist\nerror: failed to push some refs to '${anon(url)}'`, 1); if (tag.ok) ok.push(tag.ok); if (tag.bad) bad.push(tag.bad); continue; }
      const [x, y] = del ? ['', spec] : spec.includes(':') ? spec.replace(/^\+/, '').split(':') : [spec, spec === 'HEAD' ? b : spec.replace(/^\+/, '')], src = x === 'HEAD' ? b : x, ref = `refs/heads/${y}`, old = s.refs.get(ref), far = `refs/remotes/${name}/${y}`;
      if (!src) { if (!old) die(`error: unable to delete '${y}': remote ref does not exist\nerror: failed to push some refs to '${anon(url)}'`, 1); s.refs.delete(ref); r.refs.delete(far); r.logs.delete(far); ok.push([' - [deleted]        ', y]); continue; }
      const oid = r.refs.get(`refs/heads/${src}`) ?? rev(r, src, true) ?? die(`error: src refspec ${src} does not match any\nerror: failed to push some refs to '${anon(url)}'`, 1);
      if (up) { r.config.set(`branch.${src}.remote`, name); r.config.set(`branch.${src}.merge`, ref); text += `branch '${src}' set up to track '${name}/${y}'.\n`; }
      if (old === oid) { r.refs.set(far, oid); continue; }
      const known = old && r.objects.has(old), ff = !old || (known && contains(r, oid, old)), lease = f['force-with-lease'] && r.refs.get(far) !== old;
      if (lease || (!ff && !f.f && !f.force && !f['force-with-lease'])) { bad.push([lease ? 'stale info' : known ? 'non-fast-forward' : 'fetch first', x, y]); stale = known; tip = src === b; if (up) text = ''; continue; }
      send(r, s, oid); s.refs.set(ref, oid); if (!s.refs.has(s.head) && heads(s).length === 1) s.head = ref;
      if (r.refs.get(far) !== oid) log(vm, r, far, oid, 'update by push');
      r.refs.set(far, oid); followHead(r, s, name);
      ok.push([!old ? ` * ${'[new branch]'.padEnd(17)}` : `${ff ? '  ' : ' +'} ${`${short(old)}${ff ? '..' : '...'}${short(oid)}`.padEnd(17)}`, `${x} -> ${y}${ff ? '' : ' (forced update)'}`]);
    }
    if (!ok.length && !bad.length) return { pre: 'Everything up-to-date\n', text };
    let err = `To ${anon(url)}\n${ok.map(([a, c]) => `${a.trimEnd().padEnd(a.startsWith(' - ') ? 20 : 20)} ${c}\n`).join('')}${bad.map(([w, a, c]) => ` ! ${'[rejected]'.padEnd(17)} ${a} -> ${c} (${w})\n`).join('')}`;
    if (bad.length) {
      err += `error: failed to push some refs to '${anon(url)}'\n`;
      if (bad[0][0] === 'already exists') err += 'hint: Updates were rejected because the tag already exists in the remote.\n'; else if (bad[0][0] !== 'stale info') err += stale ? tip ? "hint: Updates were rejected because the tip of your current branch is behind\nhint: its remote counterpart. If you want to integrate the remote changes,\nhint: use 'git pull' before pushing again.\nhint: See the 'Note about fast-forwards' in 'git push --help' for details.\n" : 'hint: Updates were rejected because a pushed branch tip is behind its remote\nhint: counterpart. If you want to integrate the remote changes, use \'git pull\'\nhint: before pushing again.\nhint: See the \'Note about fast-forwards\' in \'git push --help\' for details.\n' : "hint: Updates were rejected because the remote contains work that you do not\nhint: have locally. This is usually caused by another repository pushing to\nhint: the same ref. If you want to integrate the remote changes, use\nhint: 'git pull' before pushing again.\nhint: See the 'Note about fast-forwards' in 'git push --help' for details.\n";
    }
    return bad.length ? { err, post: text, code: 1 } : { pre: err, text };
  },
  'ls-remote'(vm, r, args) {
    const [f, [name]] = opts('ls-remote', args, 'heads h branches b tags t'), n = name ?? r.config.get(`branch.${branchOf(r)}.remote`) ?? 'origin', [s, url] = connect(vm, r, n), H = f.heads || f.h || f.branches || f.b, T = f.tags || f.t;
    const rows = [...(!H && !T && s.refs.has(s.head) ? [['HEAD', s.refs.get(s.head)]] : []), ...(T && !H ? [] : heads(s).map(([b, o]) => [`refs/heads/${b}`, o])), ...(H && !T ? [] : marks(s).flatMap(([t, o]) => [[`refs/tags/${t}`, o], ...(peel(s, o) !== o ? [[`refs/tags/${t}^{}`, peel(s, o)]] : [])]))];
    return { pre: name ? '' : `From ${url}\n`, text: rows.map(([k, o]) => `${o}\t${k}\n`).join('') };
  },
  branch(vm, r, args) {
    const [f, rest] = opts('branch', args, 'd D m M list l a all r remotes v vv show-current merged no-merged u: set-upstream-to: unset-upstream delete move'), cur = branchOf(r), H = heads(r).map(x => x[0]), vv = args.some(x => x === '-vv');
    if (f['show-current']) return { text: cur ? `${cur}\n` : '' };
    const to = f.u ?? f['set-upstream-to'];
    if (to) { const b = rest[0] ?? cur, m = to.match(/^([^/]+)\/(.+)$/); if (!m || !r.refs.has(`refs/remotes/${to}`)) die(`fatal: the requested upstream branch '${to}' does not exist\nhint:\nhint: If you are planning on basing your work on an upstream\nhint: branch that already exists at the remote, you may need to\nhint: run "git fetch" to retrieve it.\nhint:\nhint: If you are planning to push out a new local branch that\nhint: will track its remote counterpart, you may want to use\nhint: "git push -u" to set the upstream config as you push.\nhint: Disable this message with "git config set advice.setUpstreamFailure false"`); r.config.set(`branch.${b}.remote`, m[1]); r.config.set(`branch.${b}.merge`, `refs/heads/${m[2]}`); return { text: `branch '${b}' set up to track '${to}'.\n` }; }
    const forget = b => { r.config.delete(`branch.${b}.remote`); r.config.delete(`branch.${b}.merge`); };
    if (f['unset-upstream']) { forget(rest[0] ?? cur); return {}; }
    if (f.d || f.D || f.delete) {
      let text = '', err = '', code = 0;
      for (const b of rest) {
        if (f.r) { const k = `refs/remotes/${b}`, oid = r.refs.get(k) ?? die(`error: remote-tracking branch '${b}' not found`, 1); r.refs.delete(k); r.logs.delete(k); text += `Deleted remote-tracking branch ${b} (was ${short(oid)}).\n`; continue; }
        const oid = r.refs.get(`refs/heads/${b}`), u = upstream(r, b);
        if (!oid) { err += `error: branch '${b}' not found\n`; code = 1; continue; }
        if (b === cur || r.state?.branch === b) { err += `error: cannot delete branch '${b}' used by worktree at '${r.root}'\n`; code = 1; continue; }
        const inHead = contains(r, headOid(r), oid), inUp = u?.oid ? contains(r, u.oid, oid) : inHead;
        if (!f.D && !inUp) { err += `${inHead ? `warning: not deleting branch '${b}' that is not yet merged to\n         '${u.ref}', even though it is merged to HEAD\n` : ''}error: the branch '${b}' is not fully merged\nhint: If you are sure you want to delete it, run 'git branch -D ${b}'\nhint: Disable this message with "git config set advice.forceDeleteBranch false"\n`; code = 1; continue; }
        if (!f.D && u?.oid && !inHead) err += `warning: deleting branch '${b}' that has been merged to\n         '${u.ref}', but not yet merged to HEAD\n`;
        r.refs.delete(`refs/heads/${b}`); r.logs.delete(`refs/heads/${b}`); forget(b); text += `Deleted branch ${b} (was ${short(oid)}).\n`;
      }
      return { text, err, code };
    }
    if (f.m || f.M || f.move) {
      const [a, b] = rest.length > 1 ? rest : [cur, rest[0]], A = `refs/heads/${a}`, B = `refs/heads/${b}`;
      if (r.refs.has(B) && a !== b) die(`fatal: a branch named '${b}' already exists`);
      if (r.refs.has(A)) { const oid = r.refs.get(A); r.refs.delete(A); r.refs.set(B, oid); const l = r.logs.get(A) ?? []; r.logs.delete(A); r.logs.set(B, l); for (const k of ['remote', 'merge']) { const v = r.config.get(`branch.${a}.${k}`); if (v) { r.config.delete(`branch.${a}.${k}`); r.config.set(`branch.${b}.${k}`, v); } } log(vm, r, B, oid, `Branch: renamed ${A} to ${B}`); if (a === cur) { log(vm, r, 'HEAD', oid, `Branch: renamed ${A} to ${B}`); } } else if (a !== cur) die(`fatal: no branch named '${a}'`);
      if (a === cur) r.head = B;
      return {};
    }
    const only = f.merged || f['no-merged'];
    if (rest.length && !f.list && !f.l && !only) return make(vm, r, rest[0], rest[1] ?? 'HEAD');
    const tip = only ? commitish(r, rest[0] ?? 'HEAD') : null, pass = oid => !only || contains(r, tip, oid) === !!f.merged;
    const far = f.a || f.all || f.r || f.remotes ? [...r.refs].filter(([k]) => k.startsWith('refs/remotes/')).map(([k, v]) => [k.slice(13), v]).sort((a, b) => cmp(a[0], b[0])) : [], pre = f.r || f.remotes ? '' : 'remotes/';
    const lone = !cur && !pre.startsWith('x') && !(f.r || f.remotes) ? r.state?.type === 'rebase' ? `(no branch, rebasing ${r.state.branch})` : r.bisect ? `(no branch, bisect started on ${r.bisect.start})` : `(HEAD detached ${r.from && r.from !== r.head ? `from ${short(r.from)}` : `at ${short(r.head)}`})` : null;
    const rows = [...(lone ? [['*', lone, headOid(r)]] : []), ...(f.r || f.remotes ? [] : H.map(b => [b === cur ? '*' : ' ', b, r.refs.get(`refs/heads/${b}`)])), ...far.map(([b, o]) => [' ', pre + b, o])].filter(x => pass(x[2]));
    const w = Math.max(0, ...rows.map(x => x[1].length)), link = b => (/(^|\/)HEAD$/.test(b) ? ` -> ${b.replace(/^remotes\//, '').replace(/HEAD$/, '')}${[...r.refs].filter(([k, v]) => k.startsWith('refs/remotes/') && !k.endsWith('/HEAD') && v === r.refs.get(`refs/remotes/${b.replace(/^remotes\//, '')}`)).map(([k]) => k.split('/').slice(3).join('/')).sort((a, z) => (z === 'main') - (a === 'main'))[0]}` : '');
    return { text: rows.map(([m, b, o]) => { const l = link(b), t = H.includes(b) ? tracking(r, b, vv ? 'vv' : 'v') : '', n = !vv && t.includes(': ') ? t.split(': ')[1] : vv ? t : ''; return `${m} ${f.v || vv ? `${b.padEnd(w)}${l ? `${l}` : ` ${short(o)}${n ? ` [${n}]` : ''} ${subject(r.objects.get(o))}`}` : b + l}\n`; }).join('') };
  },
};
