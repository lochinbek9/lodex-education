// Word muhitining hujjat tuzilishi. Tekshiruv skripti (scripts/check-word.mjs) ham shu ro'yxatni ishlatadi
import { Extension, Mark, Node } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import { Color, FontFamily, FontSize, TextStyle } from '@tiptap/extension-text-style';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import { TableKit } from '@tiptap/extension-table';
import { NodeSelection, Plugin } from '@tiptap/pm/state';
import { CellSelection } from '@tiptap/pm/tables';
import { Decoration, DecorationSet } from '@tiptap/pm/view';

import { MARGINS, PICS, styleSheet } from './defaults.js';
import { tabKey } from './commands.js';
import { mathml, splitNumber } from './math.js';
import { pagesPlugin } from './pages.js';
import { reviewKit } from './review.js';
import { mailKit } from './mailKit.js';
import { layoutTabs } from './tabs.js';

// Belgilangan matn foni: kursor lentada yoki oynada turganda ham, ustoz ko'rsatayotganda (tahrirlash o'chiq) ham ko'rinadi
const Selected = Extension.create({
  name: 'selected',
  addProseMirrorPlugins() {
    const { editor } = this;
    return [new Plugin({ props: {
      decorations({ doc, selection: s }) {
        if (s.empty || s instanceof NodeSelection || s instanceof CellSelection || (editor.isEditable && editor.isFocused)) return null;
        return DecorationSet.create(doc, [Decoration.inline(s.from, s.to, { class: 'w-sel' })]);
      },
    } })];
  },
});

const attr = css => ({ default: null, parseHTML: () => null, renderHTML: a => css(a) });

// Abzas sozlamalari: uslub, qatorlar oralig'i, oldin/keyin (pt), birinchi qator va chap chekinish (sm). Hujjat sozlamalari: sahifa, kolontitul, uslublar
const Para = Extension.create({
  name: 'para',
  priority: 200,
  addGlobalAttributes() {
    return [
      {
        types: ['paragraph'],
        attributes: {
          styleId: { default: null, parseHTML: e => e.getAttribute('data-style'), renderHTML: a => (a.styleId ? { 'data-style': a.styleId } : {}) },
          line: attr(a => (a.line == null ? {} : { style: `line-height:${(a.line * 1.18).toFixed(3)}` })),
          before: attr(a => (a.before == null ? {} : { style: `margin-top:${a.before}pt` })),
          after: attr(a => (a.after == null ? {} : { style: `margin-bottom:${a.after}pt` })),
          firstLine: attr(a => (a.firstLine == null ? {} : { style: `text-indent:${a.firstLine}cm` })),
          left: attr(a => (a.left == null ? {} : { style: `margin-left:${a.left}cm` })),
          // Tabulyatsiya to'xtashlari: [{ pos (sm), align: left | center | right, leader: none | dot | dash | line }]
          tabs: attr(() => ({})),
          // Havola shu belgi orqali abzasni topadi. Abzas bo'linsa, belgi birinchi yarmida qoladi
          anchor: { ...attr(() => ({})), keepOnSplit: false },
        },
      },
      { types: ['tableCell'], attributes: { fill: attr(a => (a.fill ? { style: `background:${a.fill}` } : {})), cw: attr(a => (a.cw ? { style: `width:${a.cw}cm` } : {})) } },
      { types: ['table'], attributes: { borders: attr(a => (a.borders === 'none' ? { 'data-borders': 'none' } : {})), repeatHead: attr(a => (a.repeatHead ? { 'data-repeat': '' } : {})) } },
      // Ko'p darajali raqamlash: 1. / 1.1. / 1.1.1. Belgi eng tashqi ro'yxatda turadi
      { types: ['orderedList'], attributes: { multi: attr(a => (a.multi ? { 'data-multi': '' } : {})) } },
      { types: ['doc'], attributes: { marks: { default: false }, margins: { default: MARGINS }, landscape: { default: false }, header: { default: '' }, footer: { default: '' }, pageNum: { default: null }, titlePg: { default: false }, fmt: { default: null }, start: { default: null }, styles: { default: {} },
        // Tekshirish bo'limi (review.js): kuzatish, ko'rinish, izohlar, imlo, himoya. locked — faylga parol qo'yilgan
        track: { default: false }, view: { default: 'all' }, comments: { default: [] }, lang: { default: 'uz' }, spell: { default: null }, protect: { default: null }, locked: { default: false }, mail: { default: null } } },
    ];
  },
  addKeyboardShortcuts() {
    return {
      // Ro'yxat va jadvalda Tab ning vazifasi boshqa, u yerda o'z kengaytmasi ishlaydi
      Tab: ({ editor }) => (editor.isActive('listItem') || editor.isActive('table') ? false : tabKey(editor)),
      // Sarlavhadan keyin Enter bosilsa, Word oddiy abzasga o'tadi
      Enter: ({ editor }) => {
        const { $from, empty } = editor.state.selection;
        if (!empty || !$from.parent.attrs.styleId || $from.parentOffset < $from.parent.content.size || !$from.parent.content.size) return false;
        return editor.chain().splitBlock({ keepMarks: false }).updateAttributes('paragraph', { styleId: null }).run();
      },
    };
  },
});

const Picture = Node.create({
  name: 'picture', group: 'inline', inline: true, atom: true, selectable: true, draggable: false,
  addAttributes: () => ({ src: { default: 'diagramma', parseHTML: e => e.getAttribute('data-pic') }, width: { default: 15, parseHTML: e => Number(e.getAttribute('data-width')) || 15 }, alt: { default: '', parseHTML: e => e.getAttribute('alt') || '' } }),
  parseHTML: () => [{ tag: 'img[data-pic]', getAttrs: e => (Object.hasOwn(PICS, e.getAttribute('data-pic')) ? null : false) }],
  renderHTML: ({ node: { attrs: a } }) => ['img', { 'data-pic': a.src, 'data-width': a.width, src: `/word/${a.src}.png`, alt: a.alt, style: `width:${a.width}cm;aspect-ratio:${1 / PICS[a.src].ratio}` }],
});
// Tab belgisi. Enini tabs.js o'lchab qo'yadi: keyingi to'xtashgacha
const TabChar = Node.create({
  name: 'tab', group: 'inline', inline: true, atom: true, selectable: false,
  parseHTML: () => [{ tag: 'span[data-tab]' }],
  renderHTML: () => ['span', { 'data-tab': '' }],
  renderText: () => '\t',
  addNodeView: () => () => { const dom = document.createElement('span'); dom.className = 'w-tabch'; dom.dataset.tab = ''; return { dom, ignoreMutation: () => true }; },
  addProseMirrorPlugins: () => [new Plugin({ view: view => { layoutTabs(view); document.fonts?.ready.then(() => view.isDestroyed || layoutTabs(view)); return { update: layoutTabs }; } })],
});
// Word band raqamini shu abzas yozuvi shrifti va o'lchamida chiqaradi
const NumberLook = Extension.create({
  name: 'numberLook',
  addProseMirrorPlugins: () => [new Plugin({ props: {
    decorations({ doc }) {
      const out = [], sheet = styleSheet(doc.attrs);
      doc.descendants((n, pos) => {
        if (n.type.name === 'paragraph' || n.type.name === 'table') return n.type.name === 'table';
        if (n.type.name !== 'listItem') return true;
        const a = n.firstChild?.firstChild?.marks.find(m => m.type.name === 'textStyle')?.attrs, s = sheet[n.firstChild?.attrs.styleId || 'normal'];
        out.push(Decoration.node(pos, pos + n.nodeSize, { style: `--n-size:${a?.fontSize || `${s.size}pt`};--n-font:'${a?.fontFamily || s.font}'` }));
        return true;
      });
      return DecorationSet.create(doc, out);
    },
  } })],
});
// Yashirin belgilar: probel o'rnida nuqta. Abzas oxiri (¶) va tab (→) CSS bilan chiqadi
const Marks = Extension.create({
  name: 'signs',
  addProseMirrorPlugins: () => [new Plugin({ props: {
    attributes: ({ doc }) => (doc.attrs.marks ? { 'data-signs': '' } : {}),
    decorations({ doc }) {
      if (!doc.attrs.marks) return null;
      const out = [];
      doc.descendants((n, pos) => { if (n.isText) for (const m of n.text.matchAll(/[ \u00a0]/g)) out.push(Decoration.inline(pos + m.index, pos + m.index + 1, { class: m[0] === ' ' ? 'w-sp' : 'w-nb' })); });
      return DecorationSet.create(doc, out);
    },
  } })],
});
const PageBreak = Node.create({
  name: 'pageBreak', group: 'block', atom: true, selectable: true,
  addAttributes: () => ({ section: { default: null, rendered: false } }),   // yangi bo'lim ochsa — uning sozlamalari (sections.js)
  parseHTML: () => [{ tag: 'section[data-break]' }],
  renderHTML: () => ['section', { 'data-break': '', class: 'w-break' }, ['span', { class: 'w-br-line' }], ['span', { class: 'w-br-foot' }], ['span', { class: 'w-br-gap' }], ['span', { class: 'w-br-head' }]],
});
// Mundarija Word'dagidek o'zi yangilanmaydi: yozuvlar qo'yilgan yoki yangilangan paytdagi holida turadi
const Toc = Node.create({
  name: 'toc', group: 'block', atom: true, selectable: true,
  // label bo'lsa — rasm yoki jadvallar ro'yxati
  addAttributes: () => ({ label: { default: null, rendered: false }, levels: { default: 3, rendered: false }, entries: { default: [], rendered: false } }),
  parseHTML: () => [{ tag: 'div[data-toc]' }],
  renderHTML: ({ node }) => ['div', { 'data-toc': '', class: 'w-toc' }, ...node.attrs.entries.map(x => ['div', { style: `padding-left:${(x.level - 1) * 0.4}cm` }, ['span', x.text], ['i'], ['span', String(x.page)]])],
});

// Snoska belgisi. Raqamni CSS sanagichi, matnini varaq tagida pages.js ko'rsatadi
const Note = Node.create({
  name: 'note', group: 'inline', inline: true, atom: true, selectable: true,
  addAttributes: () => ({ text: { default: '', parseHTML: e => e.getAttribute('data-text') || '', renderHTML: a => ({ 'data-text': a.text }) } }),
  parseHTML: () => [{ tag: 'sup[data-ref]' }],
  renderHTML: ({ HTMLAttributes }) => ['sup', { 'data-ref': '', class: 'w-ref', ...HTMLAttributes }],
  renderText: () => '',
  addProseMirrorPlugins: () => [pagesPlugin()],
});
// Hujjat ichidagi havola: to — abzas belgisi, show — nima chiqadi. Matni yangilanguncha eskiligicha turadi, Word'dagidek
const Xref = Node.create({
  name: 'xref', group: 'inline', inline: true, atom: true, selectable: true,
  addAttributes: () => Object.fromEntries(['to', 'show', 'text'].map(k => [k, { default: '', parseHTML: e => e.getAttribute(`data-${k}`) || '', renderHTML: a => ({ [`data-${k}`]: a[k] }) }])),
  parseHTML: () => [{ tag: 'span[data-to]' }],
  renderHTML: ({ node, HTMLAttributes }) => ['span', { class: 'w-field', ...HTMLAttributes }, node.attrs.text],
  renderText: ({ node }) => node.attrs.text,
});
const Formula = Node.create({
  name: 'formula', group: 'inline', inline: true, atom: true, selectable: true,
  addAttributes: () => ({ src: { default: '', parseHTML: e => e.getAttribute('data-src') || '', renderHTML: a => ({ 'data-src': a.src }) } }),
  parseHTML: () => [{ tag: 'span[data-src]' }],
  renderHTML: ({ node, HTMLAttributes }) => { const { body, num } = splitNumber(node.attrs.src); return ['span', { class: 'w-math', ...HTMLAttributes }, mathml(body), ...(num ? [['b', num]] : [])]; },
  renderText: ({ node }) => node.attrs.src,
});
// Jadvaldagi hisob: expr — formula, fmt — son ko'rinishi, text — oxirgi hisoblangan natija. F9 bosilmaguncha o'zgarmaydi
const Calc = Node.create({
  name: 'calc', group: 'inline', inline: true, atom: true, selectable: true,
  addAttributes: () => Object.fromEntries(['expr', 'fmt', 'text'].map(k => [k, { default: '', parseHTML: e => e.getAttribute(`data-${k}`) || '', renderHTML: a => ({ [`data-${k}`]: a[k] }) }])),
  parseHTML: () => [{ tag: 'span[data-expr]' }],
  renderHTML: ({ node, HTMLAttributes }) => ['span', { class: 'w-field', ...HTMLAttributes }, node.attrs.text],
  renderText: ({ node }) => node.attrs.text,
});
const script = (name, tag, other) => Mark.create({ name, excludes: other, parseHTML: () => [{ tag }], renderHTML: () => [tag, 0] });

export const extensions = () => [
  // Markdown belgilari va dasturchilar bloklari Word'da yo'q
  StarterKit.configure({ heading: false, code: false, codeBlock: false, blockquote: false, horizontalRule: false, link: { openOnClick: false, autolink: false, linkOnPaste: false, HTMLAttributes: { target: null, rel: null, class: null } }, trailingNode: { notAfter: ['paragraph'] } }),
  TextStyle, FontFamily, FontSize, Color,
  Highlight.configure({ multicolor: true }),
  TextAlign.configure({ types: ['paragraph'] }),
  TableKit.configure({ table: { resizable: false } }),
  Selected,
  Para, Picture, PageBreak, Toc, TabChar, NumberLook, Marks, Note, Xref, Formula, script('superscript', 'sup', 'subscript'), script('subscript', 'sub', 'superscript'), Calc, ...mailKit(), ...reviewKit(),
];
// Word o'zi ham «1. » va «* » ni ro'yxatga aylantiradi, qolgan avtomatik almashtirishlar o'chiq
export const INPUT_RULES = ['bulletList', 'orderedList'];
