// Word darslarini tekshiradi: namunaviy yechim har shartdan o'tadi, boshlang'ich hujjat o'tmaydi, .docx to'g'ri yig'iladi.
// Ishga tushirish: npm run test:word   (-- papka  berilsa, tayyor .docx fayllar o'sha yerga yoziladi)
import fs from 'node:fs';
import path from 'node:path';
import { NAMES, TABS, tabOf } from '../src/lessons/word/ribbon.js';
import { findText, placed, run, selectPlace } from '../src/lessons/word/commands.js';
import { allText, blocks, edits, list, noSpaces, noted, para, refers, section, style, table, talks, typos } from '../src/lessons/word/checks.js';
import { asTemplate, picsOf, toBuffer as pack } from '../src/lessons/word/docx.js';
import { actions, apply, attempt, before, diff, goalLeft, headless, left, located, plan } from '../src/lessons/word/tasks.js';
import { sameMath } from '../src/lessons/word/math.js';
import { evaluate, format, sorted } from '../src/lessons/word/hisob.js';
import { LISTS, mergeAll } from '../src/lessons/word/mail.js';
import { stopAt } from '../src/lessons/word/tabs.js';
import { parseAnswer, parseBeat } from '../src/lessons/word/beats.js';
import { WORD_LESSONS } from '../src/data/ofis/darslar.js';
import { WORD } from '../src/data/ofis/index.js';

const toBuffer = json => pack(json, Object.fromEntries(picsOf(json).map(x => [x, fs.readFileSync(new URL(`../public/word/${x}.png`, import.meta.url))])));
const bad = [];
const ok = (cond, msg) => { if (!cond) bad.push(msg); };
const make = headless;

const cells = e => { const out = []; e.state.doc.descendants((n, pos) => { if (n.type.name === 'tableCell') out.push({ n, pos }); }); return out; };
const label = (id, where) => ok(NAMES[id]?.ru && NAMES[id]?.en, `${where}: «${id}» nomi yo'q`);
const texts = (s, where) => { for (const [, id] of s.matchAll(/\{(\w+)\}/g)) label(id, where); };

const empty0 = { type: 'doc', content: [{ type: 'paragraph' }] };
const out = process.argv[2];
let steps = 0, items = 0;
const ids = WORD.modules.flatMap(m => m.lessons.map(l => l.id));
ok(ids.join() === Object.keys(WORD_LESSONS).join(), "kurs ro'yxati va darslar mos emas");
for (const g of TABS.flatMap(t => [t, ...t.groups])) label(g.id, 'lenta');
for (const id of TABS.flatMap(t => t.groups.flatMap(g => g.rows.flat()))) label(id, 'lenta');

// Imtihon: boshida bironta talab bajarilmagan, yechim ketma-ket bajarilsa oxirida hammasi bajarilgan
async function checkExam(id, { minutes, pass, docs }) {
  ok(minutes >= 10 && pass > 50 && pass <= 100, `${id}: vaqt yoki o'tish chegarasi`);
  for (const [k, d] of docs.entries()) {
    const e = make(d.doc), now = () => ({ doc: e.getJSON() });
    for (const it of d.items) { items++; ok(ids.includes(it.look), `${id}: ${it.look} darsi yo'q`); ok(!/\{\w+\}/.test(it.say), `${id}: tugma nomi aytilgan: ${it.say}`); ok(!it.check(now()), `${id} ${d.name}: boshidanoq bajarilgan: ${it.say}`); }
    for (const it of d.items) { try { it.solve.forEach(a => apply(e, {}, a)); } catch (x) { ok(false, `${id} ${d.name}: ${it.say}: ${x.message}`); } ok(it.check(now()), `${id} ${d.name}: yechim o'tmadi: ${it.say}`); }
    d.items.forEach(it => { ok(it.check(now()), `${id} ${d.name}: oxirida buzilgan: ${it.say}`); ok(!it.check({ doc: empty0 }), `${id} ${d.name}: bo'sh hujjat o'tib ketdi: ${it.say}`); });
    if (out) fs.writeFileSync(path.join(out, `${id}-${k + 1}.docx`), await toBuffer(e.getJSON()));
  }
}
for (const [id, l] of Object.entries(WORD_LESSONS)) {
  texts(l.body, id);
  if (l.exam) { await checkExam(id, l.exam); continue; }
  for (const q of l.quiz || []) ok(q.options.length >= 3 && new Set(q.options).size === q.options.length && q.options[q.answer] && q.why, `${id}: savol to'liq emas: ${q.q}`);
  const e = make(l.guided.doc), ctx = {};
  const now = () => ({ doc: e.getJSON(), ...ctx });
  l.guided.steps.forEach((s, i) => {
    const w = `${id} ${i + 1}-qadam`; steps++;
    texts(s.say, w); texts(s.why || '', w);
    if (s.then?.target) label(s.then.target, w);
    if (s.target) { label(s.target, w); ok(tabOf(s.target), `${w}: tugma lentada yo'q`); }
    if (s.field) label(s.field, w);
    ok(!s.check(now()), `${w}: shart amalsiz bajarilgan`);
    if (located(s)) { selectPlace(e, s); ok(placed(e.state, s), `${w}: joy topilmadi`); }
    ok(s.why, `${w}: izoh yo'q`);
    const doc0 = e.getJSON(), rest = left(doc0, s);
    // Matn o'zgarishi va fayl amallari farqlar ro'yxatiga kirmaydi
    ok(['saveAs', 'print', 'replace', 'cut', 'copy', 'symbol', 'pdf', 'stats', 'mailDone', null].includes(s.target) || rest.length > 0, `${w}: nima qolgani aytilmadi`);
    ok(plan(doc0, l.guided, i)?.own && plan(empty0, l.guided, i), `${w}: ko'rsatib bo'lmaydi`);
    actions(s).forEach(a => apply(e, ctx, a));
    ok(s.check(now()), `${w}: yechim o'tmadi`);
    ok(diff(e.getJSON(), before(l.guided, i + 1)).length === 0, `${w}: namunaviy hujjat mos emas`);
  });
  if (out) fs.writeFileSync(path.join(out, `${id}-1.docx`), await toBuffer(e.getJSON()));

  const f = make(l.solo.doc), c2 = {};
  const now2 = () => ({ doc: f.getJSON(), ...c2 });
  ok(!l.solo.items.some(it => it.check(now2())), `${id}: mustaqil ishda boshidanoq bajarilgan band bor`);
  for (const it of l.solo.items) {
    items++; texts(it.say, id);
    if (it.target) label(it.target, id);
    const i = l.solo.items.indexOf(it);
    ok(plan(l.solo.doc, l.solo, i) && plan(empty0, l.solo, i), `${id}: «${it.say}» ni ko'rsatib bo'lmaydi`);
    for (const a of it.solve) apply(f, c2, a);
    ok(it.check(now2()), `${id}: «${it.say}» yechimi o'tmadi`);
  }
  l.solo.items.forEach(it => ok(it.check(now2()), `${id}: oxirida «${it.say}» buzilgan`));
  // Matn butunlay o'chirilsa ham shartlar qulamaydi va o'tmaydi
  const empty = make({ type: 'doc', content: [{ type: 'paragraph' }] });
  for (const it of [...l.guided.steps, ...l.solo.items]) ok(it.check({ doc: empty.getJSON() }) === false || it.check.length === 0 || ['Abzaslar boshidagi'].some(x => it.say.startsWith(x)), `${id}: bo'sh hujjat o'tib ketdi: ${it.say.slice(0, 40)}`);
  l.guided.steps.forEach(s => placed(empty.state, s));
  if (out) fs.writeFileSync(path.join(out, `${id}-2.docx`), await toBuffer(f.getJSON()));
}

// Aldash yo'llari: hammasini qalin qilish, probel bilan surish
{
  const l = WORD_LESSONS['w1-1'], e = make(l.solo.doc);
  e.commands.selectAll(); run(e, 'bold');
  ok(!l.solo.items[3].check({ doc: e.getJSON() }), 'hammasi qalin bo\'lsa ham qabul qilindi');
  const x = { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: '   SARLAVHA' }] }] };
  ok(!noSpaces()({ doc: x }) && !para('SARLAVHA', { align: 'center' })({ doc: x }), 'probel bilan surish qabul qilindi');
  ok(!style('yo\'q', {})({ doc: x }) && !list(['a', 'b'], 'bulletList')({ doc: x }) && !table({})({ doc: x }) && allText({ bold: false })({ doc: x }), 'tekshiruv funksiyalari');
  // Bo'sh hujjat va birlashtirilgan katak
  const m = make({ type: 'doc', content: [{ type: 'paragraph' }] });
  await toBuffer(m.getJSON());
  run(m, 'table', { rows: 2, cols: 2 });
  const [a, b] = cells(m);
  m.commands.setCellSelection({ anchorCell: a.pos, headCell: b.pos }); run(m, 'merge'); run(m, 'orientation', 'landscape');
  ok(m.getJSON().content.find(n => n.type === 'table').content[0].content[0].attrs.colspan === 2, 'katak birlashmadi');
  const buf = await toBuffer(m.getJSON());
  if (out) fs.writeFileSync(path.join(out, 'birlashgan.docx'), buf);
  ok(blocks(m.getJSON()).length > 0 && !findText(m.state.doc, 'zzz'), 'findText');
}
// AI rejasi: faqat ro'yxatdagi tugma va qiymatlar o'tadi, natija o'quvchinikiga solishtiriladi
{
  const b = (cmd, value = '', select = '', to = '') => parseBeat({ say: 'x', select, to, cmd, value });
  for (const x of [b('eval'), b('font', 'Comic Sans'), b('size', '13'), b('table', '99x99'), b('margins', 'left=99'), b('margins', 'a=1'), b('paraDialog', ''), b('paraDialog', 'constructor=1'), b('type'), b('none'), b('toString'), parseBeat(null), parseBeat({ cmd: 5 })]) ok(x === null, `noto'g'ri harakat o'tdi: ${JSON.stringify(x)}`);
  for (const x of [b('style', 'h9'), b('styleEdit', 'font=Arial'), b('styleEdit', 'id=h1'), b('styleEdit', 'id=h1;font=Comic'), b('styleEdit', 'id=h1;__proto__=1'), b('toc', 'levels=9'), b('toc'), b('picture', 'src=../x'), b('link', 'url='), b('replace', 'to=x'), b('print', 'copies=0'), b('pageNum', 'zz'), b('header')]) ok(x === null, `noto'g'ri harakat o'tdi: ${JSON.stringify(x)}`);
  ok(b('styleEdit', 'id=h1;size=14;bold=true;color=auto')?.run[1].color === null && b('replace', 'find=a')?.run[1].to === '' && b('print', 'copies=2;pages=2-4')?.run[1].pages === '2-4' && b('alt', 'text=x', '#picture')?.pic === 0 && b('pageBreak')?.run[0] === 'pageBreak', 'yangi harakatlar rad etildi');
  ok(JSON.stringify(b('table', '3x2', 'a').run) === '["table",{"cols":3,"rows":2}]' && b('line', '1,5').run[1] === 1.5 && b('size', '14').run[1] === 14 && b('font', 'times new roman').run[1] === 'Times New Roman' && b('paraDialog', 'textAlign=center;after=12').run[1].after === 12, 'to\'g\'ri harakat rad etildi');
  ok(parseAnswer({ say: '', beats: [] }) === null && parseAnswer({ say: 'a' }) === null && parseAnswer({ say: 'a', beats: [{ cmd: 'bold', select: "E'LON" }, { cmd: 'x' }, { cmd: 'bold' }] }).beats.length === 1, 'parseAnswer');
  const d0 = WORD_LESSONS['w1-1'].guided.doc, one = attempt(d0, [b('bold', '', "E'LON")]), two = attempt(d0, [b('italic', '', "E'LON")]);
  ok(attempt(d0, [b('bold', '', 'yoq matn')]) === null, "yo'q matn");
  ok(goalLeft(d0, one.doc, d0).length === 1 && goalLeft(d0, one.doc, two.doc).length === 1 && goalLeft(d0, one.doc, attempt(one.doc, [b('italic', '', "E'LON")]).doc).length === 0, 'goalLeft');
}
// Format nusxasi: so'z namuna bo'lsa abzas o'zgarmaydi, butun abzas bo'lsa o'zgaradi; bufer va tabulyatsiya
{
  const mk = () => make({ type: 'doc', content: [{ type: 'paragraph', attrs: { textAlign: 'center' }, content: [{ type: 'text', text: 'Bir ' }, { type: 'text', text: 'ikki', marks: [{ type: 'bold' }] }] }, { type: 'paragraph', content: [{ type: 'text', text: 'uch besh olti' }] }] });
  const go = list => { const e = mk(); list.forEach(a => apply(e, {}, a)); return e.getJSON(); };
  const part = go([{ select: 'ikki', run: ['painter'] }, { select: 'besh', run: ['paint'] }]), whole = go([{ select: 'Bir ikki', run: ['painter'] }, { select: 'uch besh olti', run: ['paint'] }]), key = go([{ select: 'ikki', run: ['fmtCopy'] }, { select: 'olti', run: ['fmtPaste'] }]);
  ok(style('besh', { bold: true })({ doc: part }) && style('uch', { bold: false })({ doc: part }) && para('besh', { align: 'left' })({ doc: part }), "so'z formati");
  ok(para('uch', { align: 'center' })({ doc: whole }) && style('uch', { bold: false })({ doc: whole }), 'abzas formati');
  ok(style('olti', { bold: true })({ doc: key }) && style('besh', { bold: false })({ doc: key }), 'klaviaturadan format');
  const moved = go([{ select: 'besh', run: ['cut'] }, { at: 'Bir', run: ['paste', 'text'] }]);
  ok(blocks(moved).map(b => b.text).join('|') === 'Bir ikki besh|uch olti', `kesib qo'yish: ${blocks(moved).map(b => b.text).join('|')}`);
  const e = mk(); ok(run(e, 'paste', 'keep') === false && run(e, 'cut') === false, "bo'sh bufer");
  ok(stopAt([{ pos: 16.5, align: 'right', leader: 'none' }], 2, 3).width === 11.5 && Math.abs(stopAt([], 2, 3).width - 0.54) < 1e-9 && stopAt([{ pos: 5, align: 'center', leader: 'dot' }], 1, 2).width === 3, 'tab eni');
  const b = (cmd, value = '') => parseBeat({ say: 'x', select: '', to: '', cmd, value });
  ok(b('tabs', 'pos=16.5;align=right;leader=dot')?.run[1].pos === 16.5 && !b('tabs', 'pos=16.5') && !b('tabs', 'pos=99;align=right;leader=dot') && !b('tabs', 'pos=5;align=up;leader=dot') && b('multi', 'legal') && !b('multi', 'x') && !b('painter'), 'yangi AI harakatlari');
}
// Snoska, havola, bo'lim, formula: chegaradagi holatlar
{
  const para0 = (text, attrs) => ({ type: 'paragraph', ...(attrs && { attrs }), content: [{ type: 'text', text }] }), of = (...content) => make({ type: 'doc', content });
  const e = of(para0('bir ikki uch'));
  apply(e, {}, { select: 'ikki', run: ['note', 'izoh'] });
  ok(blocks(e.getJSON())[0].text === 'bir ikki uch' && noted('ikki')({ doc: e.getJSON() }), 'snoska belgilangan matnni o\'chirdi');
  const x = of(para0('qarang: Z'), { type: 'orderedList', content: ['bir', 'ikki'].map(q => ({ type: 'listItem', content: [para0(q)] })) });
  apply(x, {}, { select: 'Z', run: ['xref', { kind: 'num', show: 'num', item: 1 }] });
  ok(refers('qarang', 'ikki', 'num')({ doc: x.getJSON() }) && blocks(x.getJSON())[0].text === 'qarang: 2', 'havola');
  apply(x, {}, { at: 'bir', enter: 'keep', text: 'yangi' });
  ok(!refers('qarang', 'ikki', 'num')({ doc: x.getJSON() }), 'eskirgan havola qabul qilindi');
  apply(x, {}, { select: '*', key: 'F9' });
  ok(blocks(x.getJSON())[0].text === 'qarang: 3', 'F9');
  apply(x, {}, { select: 'ikki', run: ['cut'] }); apply(x, {}, { select: '*', key: 'F9' });
  await toBuffer(x.getJSON());
  const d = of(para0('A'), para0('B'), para0('C'));
  run(d, 'margins', { left: 3 }); d.commands.setTextSelection(4); run(d, 'breaks', 'next');
  ok(section('B', { left: 3 })({ doc: d.getJSON() }), "bo'lim hoshiyani olmadi");
  apply(d, {}, { at: 'B', run: ['footer', 'umumiy'] });
  ok(section('A', { footer: 'umumiy' })({ doc: d.getJSON() }), "bog'langan kolontitul");
  apply(d, {}, { at: 'B', run: ['linkPrev', 'footer'] }); apply(d, {}, { at: 'B', run: ['footer', 'ikkinchi'] });
  ok(section('A', { footer: 'umumiy' })({ doc: d.getJSON() }) && section('B', { footer: 'ikkinchi', label: '2' })({ doc: d.getJSON() }), 'uzilgan kolontitul');
  ok(run(of(para0('A')), 'linkPrev', 'footer') === false, "birinchi bo'limda bog'lanish yo'q");
  await toBuffer(d.getJSON());
  ok(sameMath('(a+b)/2', '(a + b) / 2') && !sameMath('a+b/2', '(a+b)/2') && !sameMath('x=1#(1)', 'x=1'), 'formula solishtirish');
  for (const src of ['', '(', ')', 'a/', '/b', '^', '√', '∑', '∑_(i=1)^n x_i/n', '#(1)', 'a^b^c', '((((']) await toBuffer(of({ type: 'paragraph', content: [{ type: 'formula', attrs: { src } }] }).getJSON());
  const b = (cmd, value = '') => parseBeat({ say: 'x', select: '', to: '', cmd, value });
  ok(b('breaks', 'next') && !b('breaks', 'x') && b('xref', 'kind=num;show=num;item=0')?.run[1].item === 0 && !b('xref', 'kind=num') && b('pnFormat', 'fmt=roman;start=1')?.run[1].start === 1 && b('pnFormat', 'fmt=arabic;start=continue')?.run[1].start === null && b('equation', 'src=(a+b)/2')?.run[1].src === '(a+b)/2' && b('symbol', '°') && !b('symbol', 'zz'), '6-modul AI harakatlari');
}
// Tekshirish bo'limi: kuzatuv, izoh, himoya, imlo
{
  const para0 = (...c) => ({ type: 'paragraph', content: c.map(x => (typeof x === 'string' ? { type: 'text', text: x } : x)) }), of = (attrs, ...content) => headless({ type: 'doc', attrs, content });
  const rev = (type, text, by = 'A') => ({ type: 'text', text, marks: [{ type, attrs: { by } }] }), raw = e => edits(e.getJSON()).map(x => `${x.type}:${x.text}`).join('|'), txt = e => blocks(e.getJSON()).map(b => b.text).join('|');
  const go = (e, ...list) => { list.forEach(a => { try { apply(e, {}, a); } catch { /* himoya rad etdi */ } }); return e; };
  const a = go(of({ track: true }, para0('muddat 10 kun')), { select: '10', text: '15' });
  ok(raw(a) === 'del:10|ins:15' && txt(a) === 'muddat 15 kun', `kuzatuv: ${raw(a)}`);
  go(a, { select: '15', run: ['cut'] }); ok(raw(a) === 'del:10', "o'zi yozgani chizilib qoldi");
  const m = go(of({ track: true }, para0('aa x aa')), { run: ['replace', { find: 'aa', to: 'b' }] });
  ok(raw(m) === 'del:aa|ins:b|del:aa|ins:b', `almashtirish kuzatuvi: ${raw(m)}`);
  const src = () => of({}, para0('a ', rev('del', '10'), rev('ins', '15'), ' kun'), para0(rev('del', 'butun')), para0('z'));
  ok(txt(go(src(), { run: ['accept', 'all'] })) === 'a 15 kun|z' && txt(go(src(), { run: ['reject', 'all'] })) === 'a 10 kun|butun|z', 'hammasini hal qilish');
  ok(run(of({}, para0('a')), 'accept', 'next') === false, "tuzatish yo'q");
  for (const kind of ['read', 'forms', 'comments']) { const g = go(of({}, para0('bir ikki')), { run: ['protect', { kind, pass: '' }] }, { select: 'ikki', text: 'Z' }, { select: 'ikki', run: ['bold'] }, { select: 'ikki', run: ['comment', 'izoh'] }); ok(txt(g) === 'bir ikki' && talks(g.getJSON()).length === (kind === 'comments' ? 1 : 0) && style('ikki', { bold: false })({ doc: g.getJSON() }), `himoya: ${kind}`); }
  const tr = go(of({}, para0('bir ikki')), { run: ['protect', { kind: 'track', pass: 'x' }] }, { select: 'ikki', text: 'Z' }, { run: ['track'] }, { run: ['accept', 'all'] });
  ok(raw(tr) === 'del:ikki|ins:Z' && tr.getJSON().attrs.track && !JSON.stringify(tr.getJSON().attrs).includes('"x"'), 'kuzatuv himoyasi');
  const c = go(of({}, para0('bir ikki uch')), { select: 'ikki', run: ['comment', '1'] }, { select: 'bir ikki', run: ['comment', '2'] }, { select: 'ikki', run: ['cut'] });
  ok(talks(c.getJSON()).length === 1 && talks(c.getJSON())[0].text === '2', "joyi o'chgan izoh");
  await toBuffer(c.getJSON()); await toBuffer(tr.getJSON()); await toBuffer(src().getJSON());
  const s = of({ lang: 'uz', spell: { words: { xto: ['xato'] }, skip: [] } }, para0('xto toString constructor'));
  ok(typos(s.getJSON()).join() === 'xto' && run(s, 'spell', { word: 'xto', act: 'all', to: 'boshqa' }) === false, 'imlo');
  const b = (cmd, value = '') => parseBeat({ say: 'x', select: '', to: '', cmd, value });
  ok(b('accept', 'all') && !b('accept', 'x') && b('reply', 'id=1;text=a; b')?.run[1].text === 'a; b' && !b('reply', 'id=1') && b('resolve', 'id=2')?.run[1].id === 2 && b('protect', 'kind=track')?.run[1].pass === '' && !b('protect', 'kind=x') && b('pdf', 'name=A;pdfA=false')?.run[1].pages === '' && b('spell', 'word=a;act=all;to=b') && !b('spell', 'word=a;act=all') && b('track') && !b('lang', 'lang=de'), '7-modul AI harakatlari');
}
// Hisob, saralash va ommaviy xat: chegaradagi holatlar
{
  const g = [['Oy', '2026', 'x'], ['a', "1 500 so'm", '3'], ['b', '', '0'], ['c', '2,5', '4'], ['', '', '']];
  const is = (r, c, expr, want, heads) => ok(evaluate(g, r, c, expr, heads) === want, `hisob: ${expr} = ${evaluate(g, r, c, expr, heads)}, kerak ${want}`);
  is(4, 1, '=SUM(ABOVE)', 2.5); is(4, 2, '=SUM(ABOVE)', 7); is(2, 1, '=SUM(ABOVE)', 3526); is(2, 1, '=SUM(ABOVE)', 1500, 1); is(1, 0, '=B2*C2', 4500); is(1, 0, '=(B2+C2*2)/2', 753); is(4, 1, '=COUNT(C2:C4)', 3); is(4, 1, 'sum(b2:b4)', 1502.5);
  for (const x of ['', '=', '=SUM(', '=FOO(1)', '=B9', '=1 2', '=alert(1)', '=SUM(ABOVE)x']) ok(String(evaluate(g, 4, 1, x)).startsWith('!'), `hisob: «${x}» qabul qilindi`);
  is(1, 0, '=B2/C3', '!Деление на 0');
  ok(format(1234567.5, 'dec') === '1\u00a0234\u00a0567,50' && format(-500, 'int') === '-500' && format(0.1 + 0.2, '') === '0,3', "son ko'rinishi");
  ok(sorted(['10', '9', '100'], 'number', 'asc').join() === '1,0,2' && sorted(['10', '9', '100'], 'text', 'asc').join() === '0,2,1' && sorted(['02.03.2027', '01.12.2026'], 'date', 'asc').join() === '1,0' && sorted(['a', 'b', 'A'], 'text', 'desc').join() === '1,0,2', 'saralash');
  const l = WORD_LESSONS['w8-1'], e = make(l.guided.doc), v = { by: 0, type: 'text', dir: 'asc', head: 'yes' };
  e.commands.setTextSelection(findText(e.state.doc, 'Papka').from); run(e, 'sort', v);
  ok(!l.guided.steps[0].check({ doc: e.getJSON() }), "«Jami» ham saralangan jadval qabul qilindi");
  const s = make(l.solo.doc); s.commands.setTextSelection(findText(s.state.doc, 'filialida').from); ok(run(s, 'sort', v) === false && run(s, 'calc', { expr: '=1', fmt: '' }) === false, 'jadvaldan tashqarida ishladi');
  const m = WORD_LESSONS['w8-2'], a = attempt(m.guided.doc, m.guided.steps.flatMap(x => actions(x))), all = mergeAll(a.doc, 'all'), txt = blocks(all).map(b => b.text).join('\n');
  ok(blocks(all).at(-1).page === 3 && txt.includes('Karimov Anvar Salimovichga') && txt.includes('31 200 000') && !txt.includes('Yusupova') && !/[«]Rahbar[»]/.test(txt) && blocks(mergeAll(a.doc, 'cur')).at(-1).page === 1, 'birlashtirish');
  ok(!m.guided.steps[2].check({ doc: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: '«Tashkilot» rahbari' }] }] } }), "qo'lda yozilgan maydon qabul qilindi");
  const f = make(m.guided.doc); ok(run(f, 'mailField', 'Qarz') === false && run(f, 'mailShow') === false && run(f, 'mailNext') === false && run(f, 'mailList', { list: 'x' }) === false, "ro'yxatsiz ishladi");
  run(f, 'mailList', { list: 'qarzdorlar' }); ok(run(f, 'mailEdit', { skip: LISTS.qarzdorlar.rows.map((_, i) => i) }) === false, "hamma chiqarib tashlandi");
  ok(JSON.stringify(parseBeat({ say: '', select: '', cmd: 'calc', value: 'expr==SUM(ABOVE);fmt=int' })?.run) === '["calc",{"expr":"=SUM(ABOVE)","fmt":"int"}]' && parseBeat({ say: '', select: '', cmd: 'sort', value: 'by=1;type=number;dir=desc;head=no' })?.run[1].by === 1 && !parseBeat({ say: '', select: '', cmd: 'mailField', value: 'Parol' }), 'AI: yangi tugmalar');
  if (out) { fs.writeFileSync(path.join(out, 'w8-xatlar.docx'), await toBuffer(all)); fs.writeFileSync(path.join(out, 'w8-shablon.dotx'), asTemplate(await toBuffer(a.doc))); }
}

if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`OK: ${ids.length} dars, ${steps} qadam, ${items} mustaqil band`);
process.exit(0);
