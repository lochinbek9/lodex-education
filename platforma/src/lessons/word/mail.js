// Ommaviy xat: qabul qiluvchilar jadvallari, maydonlar va birlashtirish. Holati hujjatda: mail { type, list, skip: [qator], show: nechanchi xat yoki null }

// Haqiqiy ishda bular Excel fayllari. Ismlar, tashkilotlar va summalar o'ylab topilgan
export const LISTS = {
  qarzdorlar: { file: 'qarzdorlar.xlsx', cols: ['Tashkilot', 'Rahbar', 'Shartnoma', 'Qarz', 'Muddat'], rows: [
    ['«Baraka Savdo» MCHJ', 'Karimov Anvar Salimovich', '14', '12 400 000', '20.01.2027'],
    ['«Nur Qurilish» MCHJ', 'Yusupova Dilfuza Rahimovna', '17', '0', '20.01.2027'],
    ['«Orzu Tekstil» MCHJ', 'Hamidov Jasur Botirovich', '21', '8 750 000', '25.01.2027'],
    ['«Sharq Logistika» MCHJ', 'Azizova Nargiza Olimovna', '26', '31 200 000', '15.01.2027'],
    ['«Zamin Agro» MCHJ', "Qodirov Bekzod To'lqinovich", '30', '0', '25.01.2027'],
  ] },
  nomzodlar: { file: 'nomzodlar.xlsx', cols: ['Ism', 'Familiya', 'Lavozim', 'Sana', 'Vaqt', 'Holat'], rows: [
    ['Malika', 'Ergasheva', 'buxgalter', '18.01.2027', '10:00', 'taklif'],
    ['Zilola', 'Usmonova', "kadrlar bo'yicha mutaxassis", '19.01.2027', '10:00', 'taklif'],
    ['Sardor', 'Nazarov', 'omborchi', '18.01.2027', '11:00', 'rad'],
    ['Otabek', 'Raximov', 'buxgalter', '19.01.2027', '11:30', 'taklif'],
    ['Kamola', 'Tursunova', 'omborchi', '20.01.2027', '10:00', 'rad'],
    ['Shavkat', 'Mirzayev', 'haydovchi', '20.01.2027', '14:00', 'taklif'],
  ] },
  qatnashchilar: { file: 'qatnashchilar.xlsx', cols: ['Tashkilot', 'Vakil', 'Mavzu', 'Xona', 'Tasdiq'], rows: [
    ['«Alfa Trening» MCHJ', 'Sobirova Lola Akramovna', 'Mehnat shartnomasi', '204', 'ha'],
    ['«Ishonch Audit» MCHJ', 'Raximov Temur Olimovich', 'Ichki nazorat', '301', "yo'q"],
    ['«Bilim Markazi» NTM', 'Abdullayeva Sevara Komilovna', 'Hujjat aylanishi', '204', 'ha'],
    ['«Vodiy Press» MCHJ', 'Jalilov Akmal Shuhratovich', 'Arxiv ishi', '115', 'ha'],
  ] },
};
export const NO_MAIL = { type: null, list: null, skip: [], show: null };
export const mailOf = attrs => ({ ...NO_MAIL, ...attrs?.mail });
// Xat oladiganlar: ro'yxatdagi belgisi olib tashlanmagan qatorlar
export const letters = m => (LISTS[m.list]?.rows || []).map((row, i) => ({ row, i })).filter(x => !m.skip.includes(x.i)).map(x => x.row);
export const valueOf = (m, row, name) => row?.[LISTS[m.list]?.cols.indexOf(name)] ?? '';

// Bitta xat: maydonlar o'rniga shu qatordagi qiymatlar yoziladi
export function letterOf(json, m, row) {
  const walk = n => (n.type === 'mfield' ? [valueOf(m, row, n.attrs.name)].filter(Boolean).map(text => ({ type: 'text', text, ...(n.marks && { marks: n.marks }) })) : [n.content ? { ...n, content: n.content.flatMap(walk) } : n]);
  return { ...json, attrs: { ...json.attrs, mail: null }, content: json.content.flatMap(walk) };
}
export const chosen = (m, range) => { const all = letters(m); return range === 'cur' ? all.slice(m.show ?? 0, (m.show ?? 0) + 1) : all; };
// Hamma xat bitta hujjatda, har biri yangi sahifadan
export function mergeAll(json, range) {
  const m = mailOf(json.attrs), docs = chosen(m, range).map(row => letterOf(json, m, row));
  return { ...json, attrs: { ...json.attrs, mail: null }, content: docs.flatMap((d, i) => (i ? [{ type: 'pageBreak' }, ...d.content] : d.content)) };
}
