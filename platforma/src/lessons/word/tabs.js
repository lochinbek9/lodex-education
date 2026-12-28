// Tab belgilarining enini hisoblaydi: brauzer CSS'ida Word'dagidek turli to'xtash joylari yo'q
const CM = 37.795, STEP = 1.27;   // Word'da to'xtash qo'yilmagan bo'lsa, Tab har 1,27 sm da to'xtaydi

// x — tab boshlangan joy, w — undan keyingi matn eni (sm). Chapga tekislangan to'xtashda matn shu joydan boshlanadi, o'ngda — tugaydi
export function stopAt(tabs, x, w) {
  const hit = (tabs || []).find(s => s.pos > x + 0.05);
  if (!hit) return { width: Math.max(0.05, (Math.floor((x + 0.05) / STEP) + 1) * STEP - x), leader: 'none' };
  const shift = hit.align === 'right' ? w : hit.align === 'center' ? w / 2 : 0;
  return { width: Math.max(0.05, hit.pos - x - shift), leader: hit.leader };
}
export function layoutTabs(view) {
  view.state.doc.descendants((n, pos) => {
    if (!n.isTextblock) return true;
    let any = false; n.forEach(c => { any ||= c.type.name === 'tab'; });
    const p = any && view.nodeDOM(pos);
    if (!p?.querySelectorAll) return false;
    const list = [...p.querySelectorAll('.w-tabch')];
    list.forEach(e => { e.style.width = '0px'; });
    // Varaq kichraytirilgan bo'lishi mumkin: o'lchovlar haqiqiy santimetrga qaytariladi
    const box = p.getBoundingClientRect(), k = (box.width / p.offsetWidth || 1) * CM, zero = box.left / k + p.clientLeft / CM - parseFloat(getComputedStyle(p).marginLeft) / CM;
    // Yarim piksel kam: yaxlitlash sabab matn keyingi qatorga tushib ketmasin
    list.forEach((e, i) => {
      const r = document.createRange();
      r.setStartAfter(e);
      if (list[i + 1]) r.setEndBefore(list[i + 1]); else r.setEnd(p, p.childNodes.length);
      const next = r.getClientRects()[0] ? r.getBoundingClientRect().width / k : 0;
      const { width, leader } = stopAt(n.attrs.tabs, e.getBoundingClientRect().left / k - zero, next);
      e.style.width = `${Math.max(1, width * CM - 0.5).toFixed(2)}px`;
      e.dataset.leader = leader;
    });
    return false;
  });
}
