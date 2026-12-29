// "HTML va CSS" darsligini tekshiradi: misollar haqiqiy Chrome'da xatosiz ochiladi, HTML'i to'g'ri yozilgan, yechim o'tadi, boshlang'ich kod o'tmaydi.
// Ishga tushirish: npm run test:html [slug...]. Tezroq: `-- --qism=1/2` va `-- --qism=2/2` ni birga yuritish, har biri sahifalarning yarmini ochadi
import fs from 'node:fs';
import path from 'node:path';
import { parseTopic } from '../src/data/pydocs/parse.js';
import { parseQuiz } from '../src/data/pydocs/quiz.js';
import { quizBalance } from './quiz-balance.mjs';
import { runPages } from './browser.mjs';

const root = path.resolve(import.meta.dirname, '..'), dir = path.join(root, 'src/data/htmldocs');
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const only = process.argv.slice(2).filter(a => !a.startsWith('-'));
const sections = read('index.js').split(/^ {4}id: '/m).slice(1).map(s => ({ id: s.slice(0, s.indexOf("'")), exam: /exam: true/.test(s), slugs: [...s.matchAll(/^ {6}\['([\w-]+)'/gm)].map(m => m[1]) }));
const slugs = sections.flatMap(s => s.slugs), files = fs.readdirSync(path.join(dir, 'lessons')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3));
const jsSlugs = fs.readdirSync(path.join(root, 'src/data/jsdocs/lessons')).map(f => f.slice(0, -3));
const problems = [], jobs = [];
if (!only.length) {
  for (const s of slugs) if (!files.includes(s)) problems.push(`${s}: dars fayli yo'q`);
  for (const f of files) if (!slugs.includes(f)) problems.push(`${f}: index.js da yo'q`);
  const card = Number(fs.readFileSync(path.join(root, 'src/data/tracks.js'), 'utf8').match(/ns: 'htmldocs', topics: (\d+)/)?.[1]);
  if (card !== slugs.length) problems.push(`tracks.js: kartochkada ${card} mavzu, aslida ${slugs.length}`);
}

// Oddiy HTML qoidalari: teglar yopilgan va to'g'ri ketma-ketlikda, atributlar qo'shtirnoqda, takror id yo'q, rasmda alt bor, fayllar mavjud
const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const OPTIONAL = new Set('li dt dd p tr td th thead tbody tfoot option optgroup colgroup html head body'.split(' '));
const PHRASING_ONLY = new Set(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']), BLOCK = new Set('div p ul ol dl table form section article header footer nav main aside h1 h2 h3 h4 h5 h6 figure blockquote pre hr'.split(' '));
function lint(code) {
  const out = [], stack = [], ids = new Set(), fors = [];
  const src = code.replace(/<!--[\s\S]*?-->/g, '').replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2>)/gi, '$1$3');
  for (const [all, close, name0, attrs] of src.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?|\s*\/(?=>)|\s+)*)>/g)) {
    const name = name0.toLowerCase(), svg = stack.includes('svg') || name === 'svg';
    if (name0 !== name && !svg) out.push(`${all}: teg katta harfda`);
    if (close) {
      const at = stack.lastIndexOf(name);
      if (at < 0) { out.push(`ortiqcha ${all}`); continue; }
      for (const x of stack.splice(at).slice(1)) if (!OPTIONAL.has(x)) out.push(`<${x}> yopilmagan`);
      continue;
    }
    if (BLOCK.has(name) && stack.some(x => PHRASING_ONLY.has(x)) && !svg) out.push(`<${name}> <${stack.find(x => PHRASING_ONLY.has(x))}> ichida`);
    if (name === 'li' && !['ul', 'ol', 'menu', 'li'].includes(stack.at(-1))) out.push('<li> ro\'yxatdan tashqarida');
    if ((name === 'a' || name === 'button') && stack.some(x => x === 'a' || x === 'button')) out.push(`<${name}> boshqa havola yoki tugma ichida`);
    for (const [, k, v] of attrs.matchAll(/([\w:-]+)\s*=\s*("[^"]*"|'[^']*'|[^\s"'>]+)/g)) {
      if (!/^["']/.test(v)) out.push(`${all}: ${k} qiymati qo'shtirnoqsiz`);
      const value = v.replace(/^["']|["']$/g, '');
      if (k === 'id') { if (ids.has(value)) out.push(`takror id: ${value}`); ids.add(value); }
      if (k === 'for') fors.push(value);
      if (!/fayl-yoq/.test(attrs)) for (const [, f] of value.matchAll(/\/darslik\/([\w.-]+)/g)) if (!fs.existsSync(path.join(root, 'public/darslik', f))) out.push(`fayl yo'q: /darslik/${f}`);
    }
    if (name === 'img' && !/\salt(\s|=|$|\/)/.test(attrs)) out.push('<img> da alt yo\'q');
    if (!VOID.has(name) && !/\/\s*$/.test(attrs)) stack.push(name);
  }
  for (const x of stack) if (!OPTIONAL.has(x)) out.push(`<${x}> yopilmagan`);
  for (const f of fors) if (!ids.has(f)) out.push(`for="${f}" uchun id yo'q`);
  return out;
}

// CSS: har «xossa: qiymat» brauzer tushunadigan bo'lishi kerak. Ataylab xato qator oldida yoki yonida /* xato */ turadi
const CSS_CHECK = `const cssXato = css => [...css.replace(/[^\\n]*\\/\\* xato[\\s\\S]*?\\*\\/[^\\n]*/g, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').replace(/@(font-face|property)[^{]*\\{[^}]*\\}/g, '').matchAll(/([{;]|^)\\s*([a-z-]+)\\s*:\\s*([^;{}]+?)\\s*(?=[;}]|$)/g)].filter(([, , k, v]) => !k.startsWith('--') && !CSS.supports(k, v.replace(/\\s*!important$/, ''))).map(([, , k, v]) => k + ': ' + v);`;
const add = (what, code, height, checks, check, width) => jobs.push({ id: jobs.length, width, what, code, lang: 'html', height: height || 140, guard: true, checks, check });
const topics = files.filter(f => !only.length || only.includes(f)).map(slug => ({ slug, ...parseTopic(read(`lessons/${slug}.md`)) }));
let claims = 0;
for (const x of topics) {
  if (!x.exercises.length) problems.push(`${x.slug}: mashq yo'q`);
  // Matndagi ```css parchalari ham tekshiriladi (qoida ichisiz yozilgan bo'lsa ham)
  const css = x.parts.filter(p => p.type === 'md').flatMap(p => [...p.text.matchAll(/^```css\n([\s\S]*?)^```$/gm)].map(m => m[1]));
  if (css.length) add(`${x.slug}: matndagi CSS`, '<p>x</p>', 0, `${CSS_CHECK}\nconst x = ${JSON.stringify(css)}.flatMap(cssXato); tekshir(!x.length, 'CSS xato: ' + x.join(' | '));`, r => r.message || (r.error ? r.error.msg : null));
  for (const [k, p] of x.parts.entries()) {
    if (p.type === 'md') {
      if (/```(js|html|css) \S/.test(p.text)) problems.push(`${x.slug}: tanilmagan yoki yopilmagan misol`);
      for (const [, l] of p.text.matchAll(/\]\((\/[^)#]+)[^)]*\)/g)) if (!(l.startsWith('/html-css/') && slugs.includes(l.slice(10))) && !(l.startsWith('/javascript/') && jsSlugs.includes(l.slice(12))) && l !== '/javascript') problems.push(`${x.slug}: noto'g'ri havola ${l}`);
      for (const [, code] of p.text.matchAll(/^```html\n([\s\S]*?)^```$/gm)) if (!/^<!-- (xato|noto'g'ri)/im.test(code) && !/\.\.\./.test(code)) for (const e of lint(code).filter(e => !/uchun id/.test(e))) problems.push(`${x.slug}: matndagi kod «${code.split('\n')[0].slice(0, 40)}»: ${e}`);
      continue;
    }
    const name = `${x.slug}: misol «${p.code.split('\n').find(l => l.trim())?.slice(0, 50)}»`;
    if (!p.bad) for (const e of lint(p.code)) problems.push(`${name}: ${e}`);
    // Misoldan keyingi «<!-- sinov: ... -->» foydalanuvchi amalini takrorlaydi va natijani tekshiradi
    const drive = x.parts[k + 1]?.text?.match(/^\s*<!-- sinov: ([\s\S]*?) -->/)?.[1] || '';
    // en: oyna eni o'zgaradigan misol telefon va kompyuter enida ham sinaladi
    for (const width of p.sized ? [360, 1100] : [640])
    // Rasm va video ham haqiqatan yuklanishi kerak, oyna balandligi esa mazmunga yetishi
    add(name, p.code, p.height, `${CSS_CHECK}\n${p.bad ? '' : `for (const s of document.querySelectorAll('style:not([data-lodex])')) { const x = cssXato(s.textContent); tekshir(!x.length, 'CSS xato: ' + x.join(' | ')); }`}\nawait kut(250);\nfor (const i of document.images) tekshir(i.loading === "lazy" || (i.complete && i.naturalWidth > 0) || /fayl-yoq/.test(i.src), "rasm yuklanmadi: " + i.currentSrc);\nconst bor = document.documentElement.scrollHeight, oyna = innerHeight; tekshir(${p.bad || /scrollTop/.test(drive)} || bor <= oyna + 24, "mazmun oynaga sig'madi: " + bor + " > " + oyna);${p.sized && !p.bad ? ' tekshir(document.documentElement.scrollWidth <= innerWidth, innerWidth + " px da yonga suriladi");' : ''}\n__lodex.capture = null;\n${drive}\nawait kut(60);`, r => {
      if (r.timeout) return 'vaqtida tugamadi';
      if (!p.error && r.error) return `kutilmagan xato: ${r.error.name}: ${r.error.msg}`;
      if (r.message) return r.message;
      const bad = [...p.code.matchAll(/console\.log\(.*\);?.*?\/\/ (.+)$/gm)].map(m => m[1].split(' — ')[0].trim()).filter(w => { claims++; return !r.lines.includes(w); });
      return bad.length ? `izohdagi natija topilmadi: ${bad.join(' | ')} (chiqdi: ${r.lines.join(' | ').slice(0, 300)})` : null;
    }, width);
  }
  x.exercises.forEach((e, i) => {
    const name = `${x.slug} #${i + 1}`;
    for (const k of ['task', 'starter', 'checks', 'solution', 'page']) if (!e[k]) problems.push(`${name}: ${k} yo'q`);
    if (!e.hints.length) problems.push(`${name}: maslahat yo'q`);
    for (const p of lint(e.solution || '')) problems.push(`${name} yechim: ${p}`);
    add(`${name} yechim`, e.solution || '', e.page?.height, e.checks || '', r => (r.timeout ? 'vaqtida tugamadi' : r.error ? `xato: ${r.error.name}: ${r.error.msg}` : r.passed ? null : r.message || "o'tmadi"));
    add(`${name} boshlang'ich kod`, e.starter, e.page?.height, e.checks || '', r => (r.passed ? "boshlang'ich kod tekshiruvdan o'tib ketdi" : /Tekshirish paytida xato/.test(r.message) ? `boshlang'ich kodda tushunarsiz xabar: ${r.message}` : null));
    // Bo'sh kod ham tushunarli xabar olishi kerak
    add(`${name} bo'sh kod`, '<p>x</p>', e.page?.height, e.checks || '', r => (r.passed ? "bo'sh kod o'tib ketdi" : /Tekshirish paytida xato/.test(r.message) ? `bo'sh kodda tushunarsiz xabar: ${r.message}` : null));
  });
}

let questions = 0;
if (!only.length) for (const s of sections) {
  if (!fs.existsSync(path.join(dir, 'quiz', `${s.id}.md`))) { problems.push(`${s.id}: bo'lim testi yo'q`); continue; }
  const qs = parseQuiz(read(`quiz/${s.id}.md`)).map((q, i) => ({ ...q, name: `test ${s.id} #${i + 1}` }));
  questions += qs.length;
  // Yakuniy imtihon butun kursdan so'raydi: har bo'limdan savol bo'lishi kerak, soni matnda aytilgan
  if (s.exam) {
    for (const o of sections) if (!o.exam && !qs.some(q => o.slugs.includes(q.slug))) problems.push(`imtihon: "${o.id}" bo'limidan savol yo'q`);
    if (qs.length !== 30) problems.push(`imtihonda 30 savol bo'lishi kerak, hozir ${qs.length}`);
  } else for (const x of s.slugs) if (!qs.some(q => q.slug === x)) problems.push(`test ${s.id}: "${x}" bo'yicha savol yo'q`);
  for (const q of qs) {
    if (!(s.exam ? slugs : s.slugs).includes(q.slug)) problems.push(`${q.name}: "${q.slug}" bu bo'limda yo'q`);
    if (!q.question || !q.why) problems.push(`${q.name}: savol matni yoki izoh yo'q`);
    if (q.correct.length !== 1 || new Set([...q.correct, ...q.wrong]).size !== 4) problems.push(`${q.name}: 1 ta to'g'ri va 3 ta har xil noto'g'ri variant kerak`);
    // Koddan tashqaridagi teg brauzerda element bo'lib ketadi va variantda ko'rinmay qoladi
    for (const t of [q.question.replace(/```[\s\S]*?```/g, ''), q.why, ...q.correct, ...q.wrong]) if (/<\/?[a-z]/i.test(t.replace(/`[^`]*`/g, ''))) problems.push(`${q.name}: teg \`...\` ichida emas: ${t.slice(0, 60)}`);
  }
  problems.push(...quizBalance([{ id: `test ${s.id}`, questions: qs.filter(q => q.correct.length).map(q => ({ options: [q.correct[0], ...q.wrong], answer: 0 })) }]));
}
// Dars matnida ham: teg faqat `...` yoki kod ichida
for (const x of topics) for (const t of [...x.parts.filter(p => p.type === 'md').map(p => p.text), ...x.exercises.flatMap(e => [e.task || ''])]) {
  const rest = t.replace(/```[\s\S]*?```/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/``[^\n]*?``|`[^`\n]*`/g, '');
  const m = rest.match(/<\/?[a-z][^\n]{0,30}/i) || rest.match(/&[a-z]+;/);
  if (m) problems.push(`${x.slug}: teg yoki belgi \`...\` ichida emas: ${m[0]}`);
}

const harness = ['harness.js', 'server.js'].map(f => fs.readFileSync(path.join(root, 'src/lessons/js', f), 'utf8')).join('\n');
const [qism, jami] = (process.argv.find(a => a.startsWith('--qism='))?.slice(7) || '1/1').split('/').map(Number);
const mine = jobs.filter(j => j.id % jami === qism - 1), done = await runPages(harness, mine);
if (done && done.length !== mine.length) problems.push(`${mine.length} sahifadan ${done.length} tasi ishladi`);
if (!done) problems.push("Chrome topilmadi: misollar tekshirilmadi (CHROME=/yo'l bilan ko'rsating)");
else for (const r of done) { const p = jobs[r.id].check(r); if (p) problems.push(`${jobs[r.id].what}: ${p}`); }
if (problems.length) { console.log(problems.join('\n')); console.log(`XATO: ${problems.length} ta`); process.exit(1); }
console.log(`OK: ${topics.length} mavzu, ${mine.length} sahifa brauzerda ishladi (${claims} natija izohi), ${topics.reduce((a, x) => a + x.exercises.length, 0)} mashq, ${questions} test savoli`);
