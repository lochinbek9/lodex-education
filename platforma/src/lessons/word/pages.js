// Varaq ko'rinishi: kolontitullar, bo'limlar eni, varaq tagidagi snoskalar va alohida turgan formulalar
import { Plugin } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import { bandOf, frame, pagesOf, sectionsOf } from './sections.js';

const str = s => JSON.stringify(s || '');
const cm = x => `${Math.round(x * 1000) / 1000}cm`;
export function eachNote(doc, fn) { let n = 0; doc.descendants((x, pos) => { if (x.type.name === 'note') fn(x, pos, ++n); }); }

function notesDom(view, list) {
  const box = document.createElement('div');
  box.className = 'w-notes'; box.contentEditable = 'false';
  for (const n of list) {
    const row = document.createElement('label'), num = document.createElement('sup'), text = document.createElement('textarea');
    num.textContent = n; text.rows = 1; text.maxLength = 400; text.dataset.note = n; text.setAttribute('aria-label', `${n}`); text.spellcheck = false;
    text.addEventListener('input', () => {
      const v = text.value.replace(/\n/g, ' ');
      eachNote(view.state.doc, (x, pos, i) => { if (i === n) view.dispatch(view.state.tr.setNodeAttribute(pos, 'text', v)); });
    });
    // Enter va Esc matnga qaytaradi
    text.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); view.focus(); } });
    row.append(num, text); box.append(row);
  }
  return box;
}
// Snoska matni hujjatda, maydon esa uni ko'rsatadi. Yozilayotgan maydonga tegilmaydi
function fillNotes(view) {
  const box = view.dom.querySelectorAll('textarea[data-note]');
  if (!box.length) return;
  const texts = []; eachNote(view.state.doc, x => texts.push(x.attrs.text));
  box.forEach(t => { const v = texts[t.dataset.note - 1] ?? ''; if (t.value !== v) t.value = v; t.style.height = '0'; t.style.height = `${t.scrollHeight}px`; });
}
// Tor bo'lim yonidagi joy varaq emas: kulrang bo'lib turadi
function paintSides(view) {
  const page = view.dom.closest?.('.w-page');
  if (!page) return;
  const secs = sectionsOf(view.state.doc), f = frame(secs), css = { backgroundImage: '', backgroundPosition: '', backgroundSize: '', backgroundRepeat: '' };
  if (f.pads.some(p => p.inset > 0)) {
    const r = page.getBoundingClientRect(), k = r.width / page.offsetWidth || 1;
    const cuts = [0, ...[...view.dom.querySelectorAll('.w-break[data-sec] .w-br-gap')].map(g => { const b = g.getBoundingClientRect(); return ((b.top + b.bottom) / 2 - r.top) / k; }), r.height / k];
    const rows = f.pads.flatMap((p, i) => (p.inset > 0 ? ['left', 'right'].map(side => ({ side, y: cuts[i], h: cuts[i + 1] - cuts[i], w: p.inset })) : []));
    css.backgroundImage = rows.map(() => 'linear-gradient(#e2e8f0,#e2e8f0)').join(',');
    css.backgroundPosition = rows.map(x => `${x.side} 0 top ${x.y}px`).join(',');
    css.backgroundSize = rows.map(x => `${cm(x.w)} ${x.h}px`).join(',');
    css.backgroundRepeat = 'no-repeat';
  }
  Object.assign(page.style, css);
}

export const pagesPlugin = () => new Plugin({
  props: {
    decorations({ doc }) {
      const out = [], secs = sectionsOf(doc), pages = pagesOf(doc, secs), f = frame(secs);
      let page = 0, notes = [], n = 0;
      const flush = pos => { if (notes.length) { const list = notes; out.push(Decoration.widget(pos, view => notesDom(view, list), { side: -1, key: `notes-${page}-${list.join()}`, stopEvent: () => true, ignoreSelection: true })); } notes = []; };
      doc.forEach((node, pos) => {
        const end = pos + node.nodeSize;
        if (node.type.name === 'pageBreak') {
          flush(pos);
          const a = pages[page], b = pages[++page], foot = bandOf(a, secs, 'footer'), head = bandOf(b, secs, 'header'), p = f.pads[a.sec], q = f.pads[b.sec], ma = secs[a.sec].margins, mb = secs[b.sec].margins;
          out.push(Decoration.node(pos, end, {
            ...(foot.num && { 'data-f': foot.num }), ...(head.num && { 'data-h': head.num }), ...(node.attrs.section && { 'data-sec': String(b.sec + 1) }),
            style: `--foot:${str(foot.text)};--fn:${str(a.label)};--head:${str(head.text)};--hn:${str(b.label)};--pl:${cm(p.left)};--pr:${cm(p.right)};--ql:${cm(q.left)};--qr:${cm(q.right)};--pb:${cm(ma.bottom)};--qt:${cm(mb.top)}`,
          }));
          return;
        }
        const p = f.pads[pages[page].sec], l = p.left - f.left, r = p.right - f.right;
        // Chekka abzasning o'z chekinishiga tegmasligi uchun shaffof hoshiya bilan suriladi
        if (l > 0.001 || r > 0.001) out.push(Decoration.node(pos, end, { style: node.type.name === 'table' ? `margin-left:${cm(l)};width:calc(100% - ${cm(l + r)})` : `border-left:${cm(l)} solid transparent;border-right:${cm(r)} solid transparent` }));
        node.descendants(x => { if (x.type.name === 'note') notes.push(++n); });
      });
      doc.descendants((x, pos) => { if (!x.isTextblock) return true; if (x.childCount === 1 && x.firstChild.type.name === 'formula') out.push(Decoration.node(pos, pos + x.nodeSize, { class: 'w-disp' })); return false; });
      flush(doc.content.size);
      return DecorationSet.create(doc, out);
    },
  },
  view: view => {
    const go = () => { if (view.isDestroyed) return; fillNotes(view); paintSides(view); };
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => { if (!view.isDestroyed) paintSides(view); });
    ro?.observe(view.dom); requestAnimationFrame(go);
    return { update: go, destroy: () => ro?.disconnect() };
  },
});
