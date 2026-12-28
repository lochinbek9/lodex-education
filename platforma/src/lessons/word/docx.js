// Hujjatni haqiqiy .docx fayliga aylantiradi. docx kutubxonasi katta, shuning uchun bu fayl faqat saqlashda yuklanadi
import { AlignmentType, Bookmark, BorderStyle, CommentRangeEnd, CommentRangeStart, CommentReference, DeletedTextRun, Document, DocumentProtectionType, ExternalHyperlink, Footer, FootnoteReferenceRun, Header, ImageRun, InsertedTextRun, LeaderType, LevelFormat, Math as Formula, MathFraction, MathRadical, MathRoundBrackets, MathRun, MathSquareBrackets, MathSubScript, MathSubSuperScript, MathSum, MathSuperScript, NumberFormat, Packer, PageBreak, PageNumber, PageOrientation, Paragraph, ShadingType, SimpleField, Tab, TableOfContents, TabStopType, Table, TableCell, TableLayoutType, TableRow, TextRun, UnderlineType, WidthType } from 'docx';
import { MathEquationArray } from 'docx/math';
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { PICS, styleSheet } from './defaults.js';
import { parse, splitNumber } from './math.js';
import { sectionsOf } from './sections.js';
import { MARKS } from './ribbon.js';
import { talks } from './checks.js';
import { FORMAT } from './hisob.js';

const twip = cm => Math.round(cm * 566.93);
const A4 = { width: 11906, height: 16838 };
const ALIGN = { left: AlignmentType.LEFT, center: AlignmentType.CENTER, right: AlignmentType.RIGHT, justify: AlignmentType.JUSTIFIED };

const STOP = { left: TabStopType.LEFT, center: TabStopType.CENTER, right: TabStopType.RIGHT };
const LEADER = { none: LeaderType.NONE, dot: LeaderType.DOT, dash: LeaderType.HYPHEN, line: LeaderType.UNDERSCORE };
const WORD_ID = { title: 'Title', h1: 'Heading1', h2: 'Heading2', h3: 'Heading3', caption: 'Caption' };
const hex = c => (/^#[0-9a-f]{6}$/i.test(c || '') ? c.slice(1) : undefined);
const styleOf = s => ({
  run: { font: s.font, size: s.size * 2, bold: s.bold, italics: s.italic, color: hex(s.color) || '000000' },
  paragraph: { alignment: ALIGN[s.align], spacing: { line: Math.round(s.line * 240), before: s.before * 20, after: s.after * 20 } },
});
// Formula daraxti Word formulasiga aylanadi. Yig'indi belgisi o'zidan keyingi bo'lakni ham oladi
function omml(n) {
  switch (n?.t) {
    case 'row': { const out = []; for (let i = 0; i < n.of.length; i++) { const x = n.of[i]; if (x.t === 'sum') out.push(new MathSum({ children: n.of[i + 1] ? omml(n.of[++i]) : [new MathRun('')], subScript: x.sub ? omml(x.sub) : undefined, superScript: x.sup ? omml(x.sup) : undefined })); else out.push(...omml(x)); } return out.length ? out : [new MathRun('')]; }
    case 'op': return [new MathRun(n.v === '-' ? '−' : n.v)];
    case 'num': case 'var': case 'text': return [new MathRun(n.v)];
    case 'group': return n.close ? [new (n.open === '[' ? MathSquareBrackets : MathRoundBrackets)({ children: omml(n.body) })] : [new MathRun(n.open), ...omml(n.body)];
    case 'frac': return [new MathFraction({ numerator: omml(n.a), denominator: omml(n.b) })];
    case 'sqrt': return [new MathRadical({ children: omml(n.body) })];
    case 'script': return [n.sub && n.sup ? new MathSubSuperScript({ children: omml(n.base), subScript: omml(n.sub), superScript: omml(n.sup) }) : n.sub ? new MathSubScript({ children: omml(n.base), subScript: omml(n.sub) }) : new MathSuperScript({ children: omml(n.base), superScript: omml(n.sup) })];
    case 'sum': return omml({ t: 'row', of: [n] });
    default: return [new MathRun('')];
  }
}
const FIELD = { num: a => `REF ${a} \\r \\h`, label: a => `REF ${a}L \\h`, text: a => `REF ${a} \\h`, page: a => `PAGEREF ${a} \\h` };
// Tuzatish kim tomonidan va qachon qilingani. Raqami hujjatda takrorlanmaydi
const ME = "O'quvchi";
const stamp = (ctx, m) => ({ id: ++ctx.rev.n, author: m.attrs?.by || ME, date: `${m.attrs?.at ? `${m.attrs.at}T09:00:00` : new Date().toISOString().slice(0, 19)}Z` });
const revOf = n => n.marks?.find(m => m.type === 'del') || n.marks?.find(m => m.type === 'ins');
const GUARD = { read: DocumentProtectionType.READ_ONLY, comments: DocumentProtectionType.COMMENTS, track: DocumentProtectionType.TRACKED_CHANGES, forms: DocumentProtectionType.FORMS };
// Izohlar: har javob ham alohida izoh, faqat onasi ko'rsatiladi. Joyi — birinchi va oxirgi bo'lak
function notesOf(json) {
  const list = [], starts = new Map(), ends = new Map(), first = new Map(), last = new Map();
  (function walk(n) { for (const c of n.content || []) { for (const m of c.marks || []) if (m.type === 'comment') { if (!first.has(m.attrs.id)) first.set(m.attrs.id, c); last.set(m.attrs.id, c); } walk(c); } })(json);
  const add = (map, k, v) => map.set(k, [...(map.get(k) || []), v]);
  for (const c of talks(json)) {
    const top = list.length;
    [c, ...c.replies].forEach((x, i) => {
      const id = list.length;
      list.push({ id, author: x.by || ME, initials: (x.by || ME).split(' ').map(s => s[0]).join(''), date: x.at ? new Date(`${x.at}T09:00:00Z`) : new Date(), children: [new Paragraph({ children: [new TextRun(x.text)] })], ...(i ? { parentId: top } : { resolved: !!c.done }) });
      add(starts, first.get(c.id), id); add(ends, last.get(c.id), id);
    });
  }
  return { list, starts, ends };
}
function runOf(node, files, ctx) {
  if (node.type === 'note') return new FootnoteReferenceRun({ children: [new Paragraph({ style: 'FootnoteText', children: [new TextRun(` ${node.attrs.text}`)] })] });
  if (node.type === 'formula') { const { body, num } = splitNumber(node.attrs.src), of = omml(parse(body)); return new Formula({ children: num ? [new MathEquationArray({ rows: [{ parts: [of], equationNumber: num }] })] : of }); }
  if (node.type === 'hardBreak') return new TextRun({ break: 1 });
  if (node.type === 'picture') {
    const { src, width, alt } = node.attrs, px = Math.round(width * 37.795);
    return files?.[src] ? new ImageRun({ type: 'png', data: files[src], transformation: { width: px, height: Math.round(px * PICS[src].ratio) }, altText: { name: src, title: src, description: alt || '' } }) : new TextRun('');
  }
  const url = node.marks?.find(m => m.type === 'link')?.attrs.href;
  if (url && !node.linked) return new ExternalHyperlink({ link: url, children: [runOf({ ...node, linked: true })] });
  const mark = t => node.marks?.find(m => m.type === t);
  const s = mark('textStyle')?.attrs || {}, hl = mark('highlight');
  const look = {
    superScript: !!mark('superscript') || undefined, subScript: !!mark('subscript') || undefined, style: url ? 'Hyperlink' : undefined,
    bold: !!mark('bold') || undefined, italics: !!mark('italic') || undefined, strike: !!mark('strike') || undefined,
    underline: mark('underline') ? { type: UnderlineType.SINGLE } : undefined,
    font: s.fontFamily || undefined,
    size: s.fontSize ? Math.round(parseFloat(s.fontSize) * 2) : undefined,
    color: hex(s.color),
    highlight: hl ? MARKS[hl.attrs?.color] || 'yellow' : undefined,
  };
  if (node.type === 'xref') return ctx?.marks.has(node.attrs.to) ? new SimpleField(FIELD[node.attrs.show](node.attrs.to), { ...look, text: node.attrs.text }) : new TextRun({ ...look, text: node.attrs.text });
  if (node.type === 'calc') return new SimpleField(`${node.attrs.expr}${node.attrs.fmt ? ` \\# "${FORMAT[node.attrs.fmt]}"` : ''}`, { ...look, text: node.attrs.text });
  if (node.type === 'mfield') return new SimpleField(`MERGEFIELD ${node.attrs.name}`, { ...look, text: node.attrs.text });
  const rev = node.type === 'text' && revOf(node);
  if (rev) return new (rev.type === 'del' ? DeletedTextRun : InsertedTextRun)({ ...look, text: node.text, ...stamp(ctx, rev) });
  return new TextRun({ ...look, ...(node.type === 'tab' ? { children: [new Tab()] } : { text: node.text }) });
}
// Rasm va jadval nomidagi raqam Word'da o'zi hisoblanadigan maydon; havola qilingan abzasga xatcho'p qo'yiladi
function kids(node, extra) {
  const a = node.attrs || {}, all = node.content || [], run = n => runOf(n, extra.files, extra), first = all[0];
  const cap = a.styleId === 'caption' && first?.type === 'text' && first.text.match(/^(Rasm|Jadval) (\d+)/);
  const used = a.anchor && extra.marks.has(a.anchor);
  const talk = n => { const a0 = extra.notes.starts.get(n) || [], z = extra.notes.ends.get(n) || []; return [...a0.map(id => new CommentRangeStart(id)), run(n), ...z.flatMap(id => [new CommentRangeEnd(id), new TextRun({ children: [new CommentReference(id)] })])]; };
  let out = all.flatMap(talk);
  if (cap) {
    const label = [run({ ...first, text: `${cap[1]} ` }), new SimpleField(`SEQ ${cap[1]} \\* ARABIC`, cap[2])];
    out = [...(used ? [new Bookmark({ id: `${a.anchor}L`, children: label })] : label), run({ ...first, text: first.text.slice(cap[0].length) }), ...all.slice(1).flatMap(talk)];
  }
  return used ? [new Bookmark({ id: a.anchor, children: out })] : out;
}
function paraOf(node, extra = {}) {
  const a = node.attrs || {}, tight = extra.numbering || extra.cell, base = extra.sheet[a.styleId || 'normal'];
  const look = extra.numbering && node.content?.[0]?.marks?.find(m => m.type === 'textStyle')?.attrs;
  // Butunlay o'chirilgan yoki qo'shilgan abzasning belgisi ham shunday: qabul qilinganda bo'sh qator qolmaydi
  const revs = (node.content || []).map(revOf), whole = revs.length && revs.every(m => m && m.type === revs[0].type) && !tight ? revs[0] : null;
  return new Paragraph({
    // Raqam ko'rinishi abzas belgisidan olinadi
    run: look || whole ? { ...(look && { font: look.fontFamily || undefined, size: look.fontSize ? Math.round(parseFloat(look.fontSize) * 2) : undefined }), ...(whole && { [whole.type === 'del' ? 'deletion' : 'insertion']: stamp(extra, whole) }) } : undefined,
    children: kids(node, extra),
    style: WORD_ID[a.styleId],
    alignment: ALIGN[a.textAlign] || undefined,
    spacing: { line: Math.round((a.line ?? base.line) * 240), before: (a.before ?? base.before) * 20, after: (a.after ?? (tight && !a.styleId ? 0 : base.after)) * 20 },
    indent: a.left || a.firstLine ? { left: a.left ? twip(a.left) : undefined, firstLine: a.firstLine ? twip(a.firstLine) : undefined } : undefined,
    numbering: extra.numbering,
    tabStops: a.tabs?.length ? a.tabs.map(x => ({ type: STOP[x.align], position: twip(x.pos), leader: LEADER[x.leader] })) : undefined,
  });
}

// files — hujjatdagi rasmlar: { nom: baytlar }
export function toDocx(json, files = {}) {
  const attrs = json.attrs || {}, sheet = styleSheet(attrs), secs = sectionsOf(json);
  const widthOf = s => (s.landscape ? A4.height : A4.width) - twip(s.margins.left) - twip(s.margins.right);
  let width = widthOf(secs[0]);
  const marks = new Set(); (function walk(n) { if (n.type === 'xref') marks.add(n.attrs.to); (n.content || []).forEach(walk); })(json);
  const notes = notesOf(json), rev = { n: 0 };
  let lists = 0;
  const blocksOf = (nodes = [], c0 = {}) => nodes.flatMap(n => {
    const ctx = { ...c0, sheet, files, marks, notes, rev };
    if (n.type === 'pageBreak') return [new Paragraph({ children: [new PageBreak()], spacing: { before: 0, after: 0, line: 240 } })];
    const entries = n.type === 'toc' && n.attrs.entries.map(x => ({ title: x.text, level: x.level, page: x.page }));
    if (n.type === 'toc' && n.attrs.label) return [new TableOfContents(`${n.attrs.label}lar`, { captionLabelIncludingNumbers: n.attrs.label, beginDirty: false, cachedEntries: entries })];
    if (n.type === 'toc') return [new TableOfContents('Mundarija', { hyperlink: false, headingStyleRange: `1-${n.attrs.levels}`, beginDirty: false, cachedEntries: entries })];
    if (n.type === 'paragraph') return [paraOf(n, ctx)];
    if (n.type === 'bulletList' || n.type === 'orderedList') {
      const level = ctx.level ?? 0, multi = ctx.multi || !!n.attrs?.multi;
      // Har raqamli ro'yxat 1 dan boshlanadi: instance yangi hisob ochadi
      const numbering = { reference: multi && n.type === 'orderedList' ? 'multi' : n.type, level, instance: level ? ctx.instance : ++lists };
      return n.content.flatMap(li => (li.content || []).flatMap((c, i) => (c.type === 'paragraph' ? [paraOf(c, i ? ctx : { ...ctx, numbering })] : blocksOf([c], { ...ctx, multi, level: Math.min(level + 1, 8), instance: numbering.instance }))));
    }
    if (n.type === 'table') return [tableOf(n)];
    return blocksOf(n.content, ctx);
  });
  const tableOf = t => {
    const cols = t.content[0].content.reduce((s, c) => s + (c.attrs?.colspan || 1), 0), none = t.attrs?.borders === 'none';
    // Eni berilmagan ustunlar qolgan joyni teng bo'lib oladi
    const own = Array(cols).fill(0);
    for (const r of t.content) { let x = 0; for (const c of r.content) { if (c.attrs?.cw && (c.attrs.colspan || 1) === 1) own[x] = twip(c.attrs.cw); x += c.attrs?.colspan || 1; } }
    const free = own.filter(x => !x).length, spare = Math.max(width - own.reduce((s, x) => s + x, 0), free * 300);
    const ws = own.map(x => x || Math.floor(spare / free)), total = ws.reduce((s, x) => s + x, 0);
    const line = none ? { style: BorderStyle.NONE, size: 0, color: 'auto' } : { style: BorderStyle.SINGLE, size: 4, color: '000000' };
    return new Table({
      width: { size: total, type: WidthType.DXA }, columnWidths: ws, layout: TableLayoutType.FIXED,
      borders: { top: line, bottom: line, left: line, right: line, insideHorizontal: line, insideVertical: line },
      rows: t.content.map((r, i) => new TableRow({
        tableHeader: (i === 0 && !!t.attrs?.repeatHead) || undefined, cantSplit: true,
        children: r.content.map(c => new TableCell({
          shading: c.attrs?.fill ? { type: ShadingType.CLEAR, fill: hex(c.attrs.fill), color: 'auto' } : undefined, columnSpan: c.attrs?.colspan || 1, rowSpan: c.attrs?.rowspan || 1,
          children: blocksOf(c.content, { cell: true }),
        })),
      })),
    });
  };
  // Hujjat bo'limlarga ajratiladi, har birining eni o'zicha
  const parts = [[]];
  for (const n of json.content || []) if (n.type === 'pageBreak' && n.attrs?.section) parts.push([]); else parts.at(-1).push(n);
  const bodies = parts.map((nodes, i) => {
    width = widthOf(secs[i]);
    const out = blocksOf(nodes);
    if (nodes.at(-1)?.type === 'table' || !out.length) out.push(new Paragraph({}));   // Word jadvaldan keyin abzas talab qiladi
    return out;
  });
  const level = (format, text) => Array.from({ length: 9 }, (_, i) => ({ level: i, format, text: text(i), alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720 * (i + 1), hanging: 360 } } } }));
  // Kolontitul: matn chapda, sahifa raqami shu qatorning o'rtasida yoki o'ngida
  const band = (s, side) => {
    const n = s.pageNum?.[0] === (side === 'header' ? 't' : 'b') ? s.pageNum[1] : null, w = widthOf(s);
    if (!s[side] && !n) return null;
    return new Paragraph({ tabStops: [{ type: TabStopType.CENTER, position: Math.round(w / 2) }, { type: TabStopType.RIGHT, position: w }], spacing: { before: 0, after: 0, line: 240 }, alignment: AlignmentType.LEFT, children: [new TextRun(s[side] || ''), ...(n ? [new TextRun({ children: [...Array.from({ length: n === 'r' ? 2 : 1 }, () => new Tab()), PageNumber.CURRENT] })] : [])] });
  };
  // Bog'langan kolontitul yozilmaydi: Word uni oldingi bo'limdan oladi. O'ziniki bo'sh bo'lsa, bo'sh qilib yoziladi
  const bands = (s, side, Box) => { if (s.from[side] !== s.index) return undefined; const p = band(s, side); return p || s.index ? { default: new Box({ children: [p || new Paragraph({})] }) } : undefined; };
  const N = styleOf(sheet.normal), S = id => styleOf(sheet[id]);
  return new Document({
    comments: notes.list.length ? { children: notes.list } : undefined,
    features: attrs.track ? { trackRevisions: true } : undefined,
    // Mashqdagi parol saqlanmaydi, shuning uchun himoya parolsiz yoziladi
    protection: attrs.protect ? { type: GUARD[attrs.protect.kind] } : undefined,
    styles: { default: { document: { run: { ...N.run, color: hex(sheet.normal.color), language: { value: 'uz-Latn-UZ' } }, paragraph: N.paragraph }, title: S('title'), heading1: S('h1'), heading2: S('h2'), heading3: S('h3'), caption: S('caption'), footnoteText: { run: { size: 20, font: sheet.normal.font }, paragraph: { spacing: { before: 0, after: 0, line: 240 }, alignment: AlignmentType.LEFT } } } },
    numbering: { config: [
      { reference: 'bulletList', levels: level(LevelFormat.BULLET, () => '•') },
      { reference: 'orderedList', levels: level(LevelFormat.DECIMAL, i => `%${i + 1}.`) },
      { reference: 'multi', levels: level(LevelFormat.DECIMAL, i => `${Array.from({ length: i + 1 }, (_, k) => `%${k + 1}`).join('.')}.`).map((l, i) => ({ ...l, style: { paragraph: { indent: { left: 720 * (i + 1), hanging: 720 } } } })) },
    ] },
    sections: secs.map((s, i) => ({
      headers: bands(s, 'header', Header), footers: bands(s, 'footer', Footer),
      properties: { titlePage: s.titlePg || undefined, page: {
        size: { ...A4, orientation: s.landscape ? PageOrientation.LANDSCAPE : PageOrientation.PORTRAIT }, margin: { top: twip(s.margins.top), bottom: twip(s.margins.bottom), left: twip(s.margins.left), right: twip(s.margins.right), header: 624, footer: 624 },
        pageNumbers: s.fmt || s.start != null ? { start: s.start ?? undefined, formatType: s.fmt === 'roman' ? NumberFormat.LOWER_ROMAN : s.fmt === 'ROMAN' ? NumberFormat.UPPER_ROMAN : undefined } : undefined,
      } },
      children: bodies[i],
    })),
  });
}
export const picsOf = json => { const out = new Set(); const walk = n => { if (n.type === 'picture') out.add(n.attrs.src); (n.content || []).forEach(walk); }; walk(json); return [...out]; };
// Shablon oddiy hujjatdan faqat fayl turi yozuvi bilan farq qiladi
const TYPE = 'application/vnd.openxmlformats-officedocument.wordprocessingml.';
export function asTemplate(bytes) {
  const zip = unzipSync(bytes), key = '[Content_Types].xml', xml = strFromU8(zip[key]);
  if (!xml.includes(`${TYPE}document.main+xml`)) throw new Error('fayl turi topilmadi');
  zip[key] = strToU8(xml.replace(`${TYPE}document.main+xml`, `${TYPE}template.main+xml`));
  return zipSync(zip);
}
export const toBuffer = (json, files) => Packer.toBuffer(toDocx(json, files));
export const toBlob = async (json, files, kind) => { const b = await Packer.toBlob(toDocx(json, files)); return kind === 'dotx' ? new Blob([asTemplate(new Uint8Array(await b.arrayBuffer()))], { type: `${TYPE}template` }) : b; };
