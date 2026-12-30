// Sayt qidiruvi tekshiruvi: ro'yxat to'liqmi, havolalar mavjudmi va odatiy so'rovlarda kerakli natija yuqorida chiqadimi.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { lessonMeta } from '../lesson-meta.js';
import { buildSearchIndex } from '../search-index.js';
import { prepare, search } from '../src/search/engine.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const server = await createServer({ root, configFile: false, plugins: [lessonMeta()], logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true } });
const load = f => server.ssrLoadModule(f);
const errors = [];
try {
  const list = await buildSearchIndex(root, load);
  const { COURSES } = await load('/src/data/courses.js');
  const py = await load('/src/data/pydocs/index.js'), html = await load('/src/data/htmldocs/index.js'), js = await load('/src/data/jsdocs/index.js'), sql = await load('/src/data/sqldocs/index.js'), git = await load('/src/data/gitdocs/index.js');
  const urls = new Set();
  for (const e of list) {
    if (!e.u || !e.t) errors.push(`manzili yoki sarlavhasi yo'q: ${JSON.stringify(e).slice(0, 120)}`);
    if (/`|\*\*/.test(`${e.t}${e.c || ''}${e.a || ''}${(e.h || []).join('')}`)) errors.push(`matnda ortiqcha belgi: ${e.u} — ${e.t}`);
    if (urls.has(e.u)) errors.push(`takror: ${e.u}`);
    urls.add(e.u);
  }
  const need = [
    ...COURSES.filter(c => c.status === 'open').flatMap(c => [`/kurslar/${c.slug}`, ...c.modules.flatMap(m => m.lessons.map(l => `/kurslar/${c.slug}/dars/${l.id}`))]),
    ...py.TOPICS.map(x => `/python/${x.slug}`), ...html.TOPICS.map(x => `/html-css/${x.slug}`), ...js.TOPICS.map(x => `/javascript/${x.slug}`), ...sql.TOPICS.map(x => `/sql/${x.slug}`), ...git.TOPICS.map(x => `/git/${x.slug}`),
  ];
  for (const u of need) if (!urls.has(u)) errors.push(`ro'yxatda yo'q: ${u}`);

  // [so'rov, birinchi N natija ichida shu manzil bo'lishi kerak, N]
  const CASES = [
    ['python', '/python', 3], ['python', '/kurslar/python-bolalar', 3], ['pyton', '/python', 3], ['питон', '/python', 5], ['word', '/kurslar/word-noldan', 1],
    ['lambda', '/python/lambda', 1], ["ro'yxat", '/python/royxatlar', 2], ['royxatni', '/python/royxatlar', 3], ['RO‘YXATLAR', '/python/royxatlar', 1], ['рўйхат', '/python/royxatlar', 3],
    ['sikl', '/python/sikllar', 2], ['цикл', '/python/sikllar', 3], ['fnuksiya', '/python/funksiyalar', 3], ['promise', '/javascript/promise', 1], ['jadval html', '/html-css/jadvallar', 3], ['svg', '/html-css/svg', 2], ['async await', '/javascript/async-await', 1],
    ['toshbaqa', '/kurslar/python-bolalar', 1], ['kitob', '/kitoblar/11-13.pdf', 10], ['simulyator', '/simulyator/', 1], ['maxfiylik', '/biz-haqimizda#maxfiylik', 1],
    ['arduino', '/kurslar/arduino-asoslari', 1], ['6-sinf', '/qollanma/#/6', 1], ['neyron tarmoq', '/kurslar/si-11-13/dars/c4-5', 3], ['=>', '/javascript/strelkali-funksiyalar', 2], ['__init__', '/python/klasslar', 5],
    ['flexbox', '/html-css/flex-asoslari', 4], ['bem', '/html-css/bem', 1], ['sass', '/html-css/sass-tailwind', 1], ['tailwind', '/html-css/sass-tailwind', 1], ['github pages', '/html-css/github-pages', 1], ['core web vitals', '/html-css/sayt-tezligi', 2], ['portfolio', '/html-css/loyiha-portfolio', 3], ['dashboard', '/html-css/loyiha-panel', 3], ['grid', '/html-css/grid-asoslari', 5], ['tungi rejim', '/html-css/tungi-rejim', 3], ['media query', '/html-css/media-sorovlar', 3], ['container query', '/html-css/konteyner-sorovlari', 3], ['clamp', '/html-css/clamp', 1], ['z-index', '/html-css/qatlamlar', 1], ['selektor', '/html-css/selektorlar', 2], ['box-sizing', '/html-css/quti-modeli', 2],
    ['indeks', '/sql/indeks', 2], ['normallashtirish', '/sql/normallashtirish', 1], ['sql inyeksiya', '/sql/inyeksiya', 1], ['postgresql', '/sql/postgresql', 2], ['create table', '/sql/jadval-yaratish', 2], ['alter table', '/sql/bazani-ozgartirish', 1], ["sekin so'rov", '/sql/sekin-sorov', 1], ['view', '/sql/view', 2], ['suhbat masalalari', '/sql/loyiha-suhbat', 1],
    ['git', '/git', 2], ['cherry-pick', '/git/cherry-pick', 1], ['git tag', '/git/teg', 1], ['bisect', '/git/bisect', 1], ['git blame', '/git/bisect', 1], ['github actions', '/git/github-actions', 1], ['squash', '/git/rebase-i', 2], ['github flow', '/git/jamoa-tartibi', 1], ['git ichkaridan', '/git/ichkaridan', 1], ['sirqib chiqqan', '/git/sirqqan-kalit', 1], ['readme', '/git/portfolio', 2], ['github', '/git/github-hisob', 3], ['git commit', '/git/commit', 3], ['gitignore', '/git/gitignore', 1], ['git reset', '/git/reset', 1], ['revert', '/git/revert', 1], ['reflog', '/git/reflog', 1], ['amend', '/git/amend', 1], ['git diff', '/git/diff', 1], ['git log', '/git/log', 1], ['terminal', '/git/terminal', 2], ['repozitoriy', '/git/birinchi-repozitoriy', 2], ['git restore', '/git/restore', 1], ['git merge', '/git/merge', 1], ['git branch', '/git/branch-nima', 2], ['konflikt', '/git/konflikt', 1], ['rebase', '/git/rebase', 1], ['git stash', '/git/stash', 1], ['git clone', '/git/clone', 1], ['git push', '/git/push', 2], ['git pull', '/git/pull', 2], ['pull request', '/git/pull-request', 1], ['code review', '/git/code-review', 1], ['fork', '/git/issue-fork', 1], ['ssh kalit', '/git/github-hisob', 2],
    ['javascript suhbat', '/javascript/loyiha-suhbat', 2], ['jonli qidiruv', '/javascript/loyiha-qidiruv', 1],
    ['sql', '/sql', 2], ['group by', '/sql/group-by', 1], ['having', '/sql/having', 1], ['null', '/sql/null', 2], ['coalesce', '/sql/null', 2], ['order by', '/sql/order-by', 2], ["ma'lumotlar bazasi", '/sql/baza-nima', 3], ['birlamchi kalit', '/sql/jadval-va-kalit', 1], ['count distinct', '/sql/distinct', 3], ['like', '/sql/like', 3], ['left join', '/sql/left-join', 1], ['inner join', '/sql/inner-join', 1], ['union', '/sql/union', 2], ['exists', '/sql/exists', 1], ['upsert', '/sql/upsert', 1], ['tranzaksiya', '/sql/tranzaksiya', 1], ['reyting', '/sql/reyting', 3], ["ichki so'rov", '/sql/ichki-sorov', 2],
  ];
  const items = prepare(list);
  for (const [q, u, n] of CASES) {
    const top = search(items, q).slice(0, n).map(x => x.item.u);
    if (!top.includes(u)) errors.push(`«${q}»: ${u} birinchi ${n} ta ichida yo'q (${top.join(', ')})`);
  }
  for (const q of ['', ' ', 'a', 'qwertyz', '((']) { const n = search(items, q).length; if (n) errors.push(`«${q}»: natija bo'lmasligi kerak edi, ${n} ta chiqdi`); }
  console.log(`Qidiruv: ${list.length} yozuv, ${CASES.length} so'rov`);
} finally { await server.close(); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Hammasi joyida');
process.exit(0);
