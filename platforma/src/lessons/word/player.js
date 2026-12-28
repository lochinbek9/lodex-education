// Ustozning qo'li: ko'rsatkich varaqda matnni belgilaydi va lentadagi haqiqiy tugma, menyu, oynalarni bosadi.
// Harakatlar tasks.js dagidek; natija ko'rinmas nusxadagi bilan bir xil chiqishi kerak
import { CellSelection } from '@tiptap/pm/tables';
import { cellsBetween, isActive, newLine, place, run, selectPlace, tabKey } from './commands.js';
import { choice, colorName, FORMS, name, tabOf } from './ribbon.js';
import { misspelt } from './review.js';
import { cells, emptyLine, headRange, leading, located, brief, words } from './tasks.js';

const ARROW = '<svg class="w-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 11.500-6.500.900 3.800 7-2.900 1.500-3.700-7.100L4 20z" fill="#111827" stroke="#fff" stroke-width="1.600" stroke-linejoin="round"/></svg><div class="w-tutor-say"></div>';
const ALIGN = { left: 'sLeft', center: 'sCenter', right: 'sRight', justify: 'sJustify' };

// tr(kalit, qiymatlar) — tarjima, onSay — aytilgan gap yon panelga yoziladi va ovoz chiqarib aytiladi (tugashi kutiladi), onBig — qo'l harakatining katta rasmi (null — yopish), known — katta rasmda allaqachon ko'rsatilgan harakatlar
export async function play({ root, editor, w, list, tr, onSay, onBig, known = new Set(), signal }) {
  // Lenta saytning yuqori menyusi ostida qolmasin
  scrollTo({ top: scrollY + root.getBoundingClientRect().top - 76, behavior: 'instant' });
  const hand = document.createElement('div');
  hand.className = 'w-tutor'; hand.popover = 'manual'; hand.innerHTML = ARROW;
  document.body.append(hand);
  const bubble = hand.querySelector('.w-tutor-say');
  const r0 = root.getBoundingClientRect();
  Object.assign(hand.style, { left: `${r0.left + r0.width / 2}px`, top: `${Math.min(r0.top + 200, innerHeight - 80)}px` });
  bubble.hidden = true;
  const top = () => { if (hand.matches(':popover-open')) hand.hidePopover(); hand.showPopover(); };
  top();

  const wait = ms => new Promise((ok, no) => {
    if (signal.aborted) { no(signal.reason); return; }
    const end = () => { clearTimeout(id); no(signal.reason); };
    const id = setTimeout(() => { signal.removeEventListener('abort', end); ok(); }, ms);
    signal.addEventListener('abort', end, { once: true });
  });
  const $ = s => root.querySelector(s);
  const need = s => { const e = $(s); if (!e) throw new Error(`ustoz topa olmadi: ${s}`); return e; };
  const move = (x, y) => { hand.style.left = `${x}px`; hand.style.top = `${y}px`; line(y); };
  // Gap ko'rsatkich yonida emas, oynaning pastida bir joyda turadi; ko'rsatkich o'sha yerga tushsa, tepaga o'tadi
  const line = y => { const r = root.getBoundingClientRect(), low = Math.min(r.bottom, innerHeight) - 24, up = y > low - 110; Object.assign(bubble.style, { left: `${r.left + r.width / 2}px`, top: up ? `${r.top + 150}px` : '', bottom: up ? '' : `${innerHeight - low}px` }); };
  const talk = async text => { if (!text) return; bubble.hidden = false; bubble.textContent = text; await Promise.all([onSay(text), wait(Math.min(6000, 900 + text.length * 42))]); };
  const to = async el => { el.scrollIntoView({ block: 'nearest' }); const r = el.getBoundingClientRect(); move(r.left + Math.min(r.width / 2, 60), r.top + r.height * 0.6); await wait(620); };
  const tap = async el => { hand.dataset.tap = ''; await wait(380); el.click(); delete hand.dataset.tap; await wait(320); };
  const press = async (el, text) => { await to(el); await talk(text); await tap(el); };
  const put = (el, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, v); el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); };
  const show = v => String(v).replace(/^(\d+)\.(\d+)$/, '$1,$2');   // faqat sonlarda vergul, manzilda nuqta qoladi
  const at0 = el => { const r = el.getBoundingClientRect(); move(r.left + 20, r.top + r.height * 0.6); };
  const at = pos => { const c = editor.view.coordsAtPos(pos); move(c.left, c.bottom - 3); };
  const reveal = pos => { const d = editor.view.domAtPos(pos).node; (d.nodeType === 1 ? d : d.parentElement).scrollIntoView({ block: 'nearest' }); };
  // Bosib turib tortadi: matn foni ko'rsatkich ortidan ko'karib boradi
  const drag = async (from, end, finish) => {
    const n = 40, ms = Math.min(3200, Math.max(1800, (end - from) * 30)) / n;
    at(from); await wait(300); hand.dataset.tap = ''; await wait(800);
    hand.dataset.drag = '';
    for (let i = 1; i <= n; i++) { const p = Math.round(from + ((end - from) * i) / n); editor.commands.setTextSelection({ from, to: p }); at(p); await wait(ms); }
    finish(); delete hand.dataset.tap; delete hand.dataset.drag; await wait(1200);
  };

  // Avval qo'l harakati butun oynada katta rasmda ko'rsatiladi, keyin ustoz hujjatda bajaradi. Har harakat bir marta; o'tkazib yuborsa ham bo'ladi
  const intro = async g => {
    if (!onBig || known.has(g)) return;
    known.add(g); bubble.hidden = true; hand.hidePopover();
    let over = false, skip;
    const skipped = new Promise(ok => { skip = () => { over = true; ok(); }; });
    const show = phase => over || onBig({ g, phase, skip });
    const run = async () => {
      show(-1); await wait(900);
      // Lahzalar gapga mos: «bosib turaman» — «tortaman» — «foni ko'karsa»
      const steps = g === 'drag' ? [[0, 2600], [1, 3000], [2, 2600]] : g === 'all' ? [[0, 2800], [1, 2600]] : [[0, 900], [1, 2200]];
      await Promise.all([g === 'two' ? null : onSay(tr(g === 'drag' ? 'howDrag' : 'howAll')), (async () => { for (const [phase, ms] of steps) { show(phase); await wait(ms); } })()]);
      await wait(400);
    };
    const all = run(); all.catch(() => {});
    try { await Promise.race([all, skipped]); } finally { over = true; onBig(null); }
    top(); await wait(300);
  };
  async function choose(a, said) {
    const p = place(editor.state.doc, a);
    if (!p) throw new Error(`joy topilmadi: ${JSON.stringify(a)}`);
    if (a.pic != null) {
      await to(editor.view.nodeDOM(p.from)); await talk(said || tr('pic')); hand.dataset.tap = ''; await wait(200); delete hand.dataset.tap;
      selectPlace(editor, a); await wait(350); return;
    }
    if (a.cells) {
      const all = cellsBetween(editor.state.doc, p), [i, j] = a.cells;
      if (i !== j) await intro('drag');
      reveal(p.from); at(p.from); await wait(620); await talk(said || (i === j ? tr('cell') : tr('cellsPick')));
      if (i !== j) { hand.dataset.tap = ''; await wait(800); hand.dataset.drag = ''; }
      for (const [pos] of all) { at(pos + 2); if (i !== j) editor.view.dispatch(editor.state.tr.setSelection(CellSelection.create(editor.state.doc, p.anchorCell, pos))); await wait(all.length > 6 ? 220 : 450); }
      delete hand.dataset.tap; delete hand.dataset.drag;
      selectPlace(editor, a); await wait(i === j ? 350 : 1200); return;
    }
    const x = [a.select ?? a.at].flat();
    const text = said || (a.change ? tr('change', { a: brief(a.change) }) : a.gap ? tr('gap', { a: brief(a.gap) }) : a.select === '*' ? tr('all') : x.length > 1 ? tr('range', { a: brief(x[0]), b: brief(x[1]) }) : a.tail ? tr('tail', { a: brief(x[0]) }) : a.select ? tr('select', { a: brief(x[0]) }) : a.edge === 'after' ? tr('after', { a: brief(x[0]) }) : tr('cursor', { a: brief(x[0]) }));
    if (a.select === '*') { await intro('all'); reveal(1); at(1); await wait(620); await talk(text); selectPlace(editor, a); await wait(1400); return; }
    const pull = a.select || a.gap || a.change || x.length > 1;
    if (pull) await intro('drag');
    reveal(p.from); at(p.from); await wait(620); await talk(text);
    if (pull) await drag(p.from, p.to, () => selectPlace(editor, a));
    else { hand.dataset.tap = ''; at(a.edge === 'start' ? p.start : a.edge === 'after' ? p.to : p.end); selectPlace(editor, a); await wait(500); delete hand.dataset.tap; }
    if (a.enter) { await talk(tr('enter')); newLine(editor, a.enter === 'keep'); at(editor.state.selection.to); await wait(400); }
  }
  async function type(text, said) {
    if (said !== null) { await talk(said || tr('type')); }
    for (let i = 0; i < text.length; i += 2) { editor.commands.insertContent({ type: 'text', text: text.slice(i, i + 2) }); if (i % 12 === 0) at(editor.state.selection.to); await wait(35); }
  }
  const write = async (el, text, said) => { el.scrollIntoView({ block: 'nearest' }); await wait(150); at0(el); if (said !== null || text) await talk(said || tr('type')); for (let i = 2; i < text.length + 2; i += 2) { put(el, text.slice(0, i)); await wait(35); } await wait(400); };
  // Yopilgan oyna sahifadan ketguncha kutadi: aks holda keyingisi ochilmay qoladi
  const gone = async () => { for (let i = 0; i < 40 && $('dialog'); i++) await wait(50); };
  // Oynadagi maydonlarni to'ldirib, tasdiqlaydi
  async function form(id, v) {
    await wait(120);
    for (let i = 0; i < 40 && !$('dialog[open]'); i++) await wait(50);   // sekin kompyuterda oyna kechroq ochiladi
    top();
    const { ok, fields } = FORMS[id];
    for (const [k, label, type, min] of fields) {
      if (!(k in v)) continue;
      if (type === 'pic') { await press(need(`dialog input[value="${v[k]}"]`), tr('press', { a: `${v[k]}.png` })); continue; }
      const el = need(`dialog [data-field="${k}"]`), a = name(label, w);
      if (type === 'check') { if (el.checked !== v[k]) await press(el, tr('press', { a })); continue; }
      const text = type === 'col' ? el.querySelector(`option[value="${v[k]}"]`)?.textContent || '' : type === 'show' || type === 'item' ? brief(el.querySelector(`option[value="${v[k]}"]`)?.textContent || '') : type === 'align' ? name(ALIGN[v[k]], w) : type === 'color' ? colorName(v[k], w) : type === 'pick' ? name(min.find(o => o[0] === v[k])[1], w) : show(v[k]);
      if (text === '' || v[k] == null && type === 'intOpt') continue;
      await to(el); await talk(text.trim() ? tr(el.tagName === 'SELECT' ? 'pick' : 'field', { a, b: text }) : tr('blanks', { a, b: text.length }));
      put(el, ['text', 'math', 'show', 'pick'].includes(type) || type === 'align' || type === 'color' ? v[k] ?? '' : show(v[k])); await wait(300);
    }
    await press(need('dialog button[type=submit]'), ok ? tr('press', { a: name(ok, w) }) : tr('ok'));
    await gone();
  }
  // Kolontitul ochiladi: matn yoziladi yoki sozlama belgilanadi, keyin yopiladi
  async function band(id, inside) {
    await press(need(`[data-cmd="${id}"]`), tr('press', { a: name(id, w) }));
    await press(need(`.w-menu [data-val="${inside.edit ? 'edit' : 'blank'}"]`), tr('press', { a: name(inside.edit ? (id === 'header' ? 'editHeader' : 'editFooter') : 'hfBlank', w) }));
    await wait(150);
    await inside.run();
    await press(need('[data-cmd="closeHF"]'), tr('press', { a: name('closeHF', w) }));
  }
  async function command([id, v], said) {
    if (id === 'cells') {
      await talk(said || tr('cells'));
      const list = words(v);
      for (let i = 0; i < list.words.length; i++) { const c = cells(editor.state)[list.from + i]; editor.commands.setTextSelection({ from: c.from, to: c.to }); at(c.from); await wait(260); await type(list.words[i], null); }
      return;
    }
    // Format nusxasi matn belgilanishi bilan qo'yiladi, tugma bosilmaydi
    if (id === 'paint') { run(editor, 'paint'); await wait(1200); return; }
    if (id === 'boldHead') {
      const h = headRange(editor.state);
      await intro('drag');
      at(h.from); await wait(620); await talk(tr('head'));
      await drag(h.from, h.to, () => editor.commands.setTextSelection(h));
      // Kataklar allaqachon qalin bo'lsa, yana bosish qalinlikni o'chirib qo'yadi
      if (!isActive(editor, 'bold')) await command(['bold'], said);
      return;
    }
    if (id === 'save' || id === 'print' || id === 'pdf' || id === 'encrypt') {
      await press(need('[data-cmd="file"]'), tr('tab', { a: name('file', w) }));
      const cmd = id === 'save' ? 'saveAs' : id;
      await press(need(`.w-menu [data-cmd="${cmd}"]`), tr('press', { a: name(cmd, w) }));
      if (id !== 'save') { await form(id, v); return; }
      top();
      if (v === 'dotx') { const s = need('dialog [data-field="type"]'); await to(s); await talk(tr('pick', { a: name('fileType', w), b: name('ft_dotx', w) })); put(s, v); await wait(300); }
      const b = need('dialog button[type=submit]');
      await to(b); await talk(said || tr('save', { a: name('save', w) }));
      $('dialog').close(); await gone(); await wait(200); return;
    }
    // Izoh kartochkasi varaq yonida turadi
    if (id === 'reply' || id === 'resolve' || id === 'delThread') {
      const card = need(`[data-thread="${v.id}"]`);
      card.scrollIntoView({ block: 'nearest' });
      if (id === 'reply') { await write(need(`[data-thread="${v.id}"] [data-reply]`), v.text, said); await press(need(`[data-thread="${v.id}"] [data-cmd="reply"]`), tr('press', { a: name(id, w) })); } else await press(need(`[data-thread="${v.id}"] [data-cmd="${id}"]`), said || tr('press', { a: name(id, w) }));
      return;
    }
    const opener = id === 'unprotect' ? 'unprotect' : id === 'titlePg' ? 'header' : id === 'linkPrev' ? v : id === 'pnFormat' ? 'pageNum' : id === 'styleEdit' ? 'style' : id === 'tabs' ? 'paraDialog' : id;
    const tab = opener === id ? tabOf(id) : tabOf(opener);
    if (!$(`[data-cmd="${opener}"]`) && tab) await press(need(`[data-cmd="${tab}"]`), tr('tab', { a: name(tab, w) }));
    if (id === 'tabs') {
      await press(need('[data-cmd="paraDialog"]'), tr('press', { a: name('paraDialog', w) })); await wait(120); top();
      await press(need('dialog [data-cmd="tabs"]'), said || tr('press', { a: name('tabs', w) }));
      await form('tabs', v); return;
    }
    if (id === 'style') { const el = need(`[data-cmd="style"][data-val="${v}"]`); await press(el, said || tr('press', { a: choice(id, v, w) })); return; }
    if (id === 'styleEdit') {
      const { id: which, ...rest } = v, el = need(`[data-cmd="style"][data-val="${which}"]`);
      await intro('two');
      await to(el); await talk(said || tr('context', { a: name(`s_${which}`, w) }));
      hand.dataset.tap = ''; await wait(220); el.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })); delete hand.dataset.tap; await wait(320);
      await press(need('.w-menu [data-val="modify"]'), tr('press', { a: name('styleEdit', w) }));
      await form(id, rest); return;
    }
    if (id === 'header' || id === 'footer') {
      await band(id, { run: async () => { const el = need('[data-band]'); at0(el); await talk(said || tr('type')); for (let i = 2; i < v.length + 2; i += 2) { put(el, v.slice(0, i)); await wait(45); } } });
      return;
    }
    if (id === 'linkPrev') { await band(v, { edit: true, run: () => press(need('[data-cmd="linkPrev"]'), said || tr('press', { a: name(id, w) })) }); return; }
    if (id === 'titlePg') { await band('header', { edit: true, run: () => press(need('[data-cmd="titlePg"]'), said || tr('press', { a: name(id, w) })) }); return; }
    if (id === 'pnFormat') { await press(need('[data-cmd="pageNum"]'), said || tr('press', { a: name('pageNum', w) })); await press(need('.w-menu [data-val="format"]'), tr('press', { a: name(id, w) })); await form(id, v); return; }
    if (id === 'note') {
      await press(need('[data-cmd="note"]'), said || tr('press', { a: name(id, w) }));
      const el = [...root.querySelectorAll('textarea[data-note]')].find(x => !x.value);
      if (!el) throw new Error('snoska maydoni yo\'q');
      el.scrollIntoView({ block: 'nearest' }); await wait(200); at0(el); await talk(tr('noteText'));
      for (let i = 2; i < v.length + 2; i += 2) { put(el, v.slice(0, i)); await wait(35); }
      await wait(600); return;
    }
    if (id === 'comment') { await press(need('[data-cmd="comment"]'), said || tr('press', { a: name(id, w) })); await write(need('[data-draft]'), v, null); await press(need('[data-cmd="post"]'), tr('press', { a: name('post', w) })); return; }
    if (id === 'spell') {
      if (!$('[data-speller]')) await press(need('[data-cmd="spell"]'), tr('press', { a: name(id, w) }));
      const hit = misspelt(editor.state.doc).find(x => x.word === v.word);
      editor.commands.setTextSelection({ from: hit.from, to: hit.to }); reveal(hit.from); await wait(500);
      if (v.to) await press(need(`[data-speller] [data-val="${v.to}"]`), tr('choose', { a: v.to }));
      await press(need(`[data-cmd="sp_${v.act}"]`), said || tr('press', { a: name(`sp_${v.act}`, w) })); return;
    }
    if (id === 'stats') {
      await press(need('[data-cmd="stats"]'), said || tr('press', { a: name(id, w) })); await wait(150); top();
      const row = need('dialog [data-stat="words"]'); await to(row); await talk(tr('statRead', { a: name('stWords', w), b: row.dataset.n }));
      await press(need('dialog [data-cmd="close"]'), null); await gone(); return;
    }
    const el = need(`[data-cmd="${id}"]`), title = name(id, w);
    // Ikki marta bosilsa, format nusxasi yoqilgan holda qoladi
    if (id === 'painter' && v) { await press(el, said || tr('twice', { a: title })); el.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })); await wait(300); return; }
    if (el.tagName === 'SELECT') { await to(el); await talk(said || tr('pick', { a: title, b: v })); hand.dataset.tap = ''; await wait(200); delete hand.dataset.tap; put(el, String(v)); await wait(400); return; }
    await press(el, said || tr('press', { a: title }));
    if (id === 'mailEdit') {
      await wait(150); top();
      for (const i of v.skip) { const box = need(`dialog [data-row="${i}"]`); if (box.checked) await press(box, tr('uncheck', { a: box.getAttribute('aria-label').replace(/[«»]/g, '') })); }
      await press(need('dialog button[type=submit]'), tr('ok')); await gone(); return;
    }
    if (id === 'mailList' || id === 'mailDone') { await press(need(`.w-menu [data-val="${id === 'mailList' ? 'old' : 'docs'}"]`), tr('press', { a: name(id === 'mailList' ? 'mailOld' : 'mailDocs', w) })); await form(id, v); }
    else if (id === 'margins' || id === 'toc') { const item = id === 'toc' ? 'customToc' : 'customMargins'; await press(need('.w-menu [data-val="custom"]'), tr('press', { a: name(item, w) })); await form(id, v); }
    else if (FORMS[id]) await form(id, v);
    else if (id === 'table') { const c = need(`.w-menu [aria-label="${v.cols}×${v.rows}"]`); c.focus({ preventScroll: true }); await press(c, tr('grid', { a: v.cols, b: v.rows })); }
    else if (v !== undefined) await press(need(`.w-menu [data-val="${v}"]`), tr('choose', { a: choice(id, v, w) || title, b: typeof v === 'number' ? show(v) : '' }));
  }

  try {
    for (const a of list) {
      if (a.trim) for (let r = leading(editor.state), first = true; r; r = leading(editor.state), first = false) { reveal(r.to); at(r.to); await wait(500); if (first) await talk(tr('trim')); editor.commands.setTextSelection(r); await wait(350); await wait(450); editor.commands.deleteRange(r); await wait(200); }
      if (a.squeeze) for (let r = emptyLine(editor.state), first = true; r; r = emptyLine(editor.state), first = false) { reveal(r.from + 1); at(r.from + 1); await wait(400); if (first) await talk(tr('squeeze')); editor.commands.deleteRange(r); await wait(200); }
      // AI harakatida bitta gap: joy ham, tugma ham shu gap bilan aytiladi
      if (located(a) && a.run?.[0] !== 'boldHead') await choose(a, a.run || a.text || a.key ? null : a.say);
      if (a.text) await type(a.text, a.say);
      if (a.key === 'tab') { await talk(a.text || a.gap ? tr('tabKey') : a.say || tr('tabKey')); tabKey(editor); at(editor.state.selection.to); await wait(700); }
      if (a.key === 'F9') { await talk(tr('f9')); run(editor, 'fields'); await wait(1200); }
      if (a.run) await command(a.run, a.say);
      await wait(250);
    }
    bubble.hidden = true;
    await wait(900);
  } finally {
    hand.remove();
    root.querySelectorAll('dialog[open]').forEach(d => d.close());
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  }
}
