// Qidiruv mantig'i: brauzerda components/Search.jsx, tekshiruvda scripts/check-search.mjs ishlatadi.
// Tutuq belgisi, katta-kichik harf, kirill yozuvi va qo'shimchalar ("ro'yxatni") farq qilmaydi. So'z topilmasa, imlo xatosi hisobga olinadi.
const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 's', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h' };
export const norm = s => String(s).toLowerCase().replace(/['’‘ʻʼ`´]/g, '');
const latin = s => s.replace(/[а-яёўқғҳ]/g, x => CYR[x] ?? x);
const words = s => norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);

// Bir ma'noli so'zlar: darslikda "sikl", bolalar kursida "takrorlash" deyilgan
const SAME = [
  ['sikl', 'takrorlash', 'loop', 'цикл', 'for', 'while'], ['funksiya', 'function', 'функция', 'def'], ['royxat', 'list', 'список'], ['massiv', 'array', 'массив'],
  ['lugat', 'dict', 'dictionary', 'словарь'], ['ozgaruvchi', 'variable', 'переменная'], ['shart', 'condition', 'if', 'условие'], ['klass', 'class', 'класс', 'oop'],
  ['matn', 'string', 'satr', 'строка'], ['xato', 'error', 'exception', 'ошибка'], ['fayl', 'file', 'файл'], ['hodisa', 'event', 'событие'], ['tasodif', 'random', 'случайный'],
  ['jadval', 'table', 'таблица'], ['sana', 'date', 'дата'], ['test', 'imtihon', 'экзамен'], ['datchik', 'sensor', 'датчик'], ['oyin', 'game', 'игра'], ['kitob', 'книга', 'pdf'],
  ['oqituvchi', 'mentor', 'учитель', 'metodika'], ['ai', 'si', 'intellekt', 'idrok', 'ии', 'нейросеть'], ['sertifikat', 'certificate', 'сертификат'], ['robot', 'робот'], ['python', 'питон', 'piton'], ['bolalar', 'дети', 'kids'], ['malumot', 'data', 'данные'],
];
const same = w => SAME.filter(g => g.includes(w) || g.some(x => x.length > 4 && w.startsWith(x))).flat();

export function prepare(list) {
  return list.map(e => ({
    e,
    title: norm(e.t), titleRu: norm(e.tr || ''),
    fields: [[100, words(`${e.t} ${e.tr || ''}`)], [34, words(`${e.c || ''} ${e.cr || ''}`)], [26, words(e.a || '')], [30, words(e.w || '')]],
    heads: (e.h || []).map(words),
    codes: (e.w || '').split('|').map(norm),
  }));
}

// So'z oxiriga qo'shiladigan qo'shimchalar: ro'yxat+lar+ni, robot+da, dastur+chi emas
const SUFFIX = /^(lar)?(im|ing|i|si|imiz|ingiz|lari)?(ni|ning|ga|ka|qa|da|dan|dagi|cha|li|siz)?$/;
// 0..1: so'rovdagi q so'zi matndagi w so'ziga qanchalik mos
function match(q, w) {
  if (q === w) return 1;
  if (q.length >= 4 && w === `${q}lar`) return 0.97;
  if (q.length >= 2 && w.startsWith(q)) return q.length === 2 ? 0.5 : 0.8;
  // Qo'shimchalar: funksiyani → funksiya, royxatni → royxatlar
  if (w.length >= 3 && q.startsWith(w) && SUFFIX.test(q.slice(w.length))) return 0.7;
  // Ikkalasida ham qo'shimcha bor: royxatni → royxatlar
  let n = 0;
  while (n < q.length && q[n] === w[n]) n++;
  return n >= Math.max(5, q.length * 0.7) && q.length - n <= 4 ? 0.45 : 0;
}

// Tahrir masofasi: bitta harf tushib qolgan, ortiqcha, almashgan yoki o'rni almashgan
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let p2, p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) {
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
    }
    [p2, p] = [p, c];
  }
  return p[b.length] <= max;
}
const typo = (q, w) => (q.length >= 4 && (near(q, w, q.length >= 8 ? 2 : 1) || (w.length > q.length && near(q, w.slice(0, q.length), 1))) ? 0.35 : 0);

function tokens(query) {
  return norm(query).trim().split(/\s+/).filter(Boolean).flatMap(raw => {
    const ws = words(raw);
    if (!ws.length) return [{ sign: raw }];     // "==", "=>", "%"
    return ws.map(w => {
      const lat = latin(w);
      return { all: [...new Set([w, lat])], syn: [...new Set([...same(w), ...same(lat)].map(norm))].filter(x => x !== w && x !== lat) };
    });
  });
}

const BOOST = { course: 52, page: 45, topic: 12, guide: 0, project: 0, book: 25, lesson: 0, quiz: -12, plan: -14 };

export function search(items, query, limit = 200) {
  const toks = tokens(query), q = norm(query).trim();
  if (!toks.length || q.length < (toks[0].sign ? 1 : 2)) return [];
  const run = test => {
    const out = [];
    for (const it of items) {
      let score = 0, headScore = 0, head = -1;
      const headSum = it.heads.map(() => 0);
      for (const tk of toks) {
        let best = 0;
        if (tk.sign) best = it.codes.some(c => c === tk.sign) ? 40 : it.codes.some(c => c.split(/\s+/).includes(tk.sign)) ? 25 : 0;
        else {
          const value = ws => {
            let v = 0;
            for (const w of ws) {
              for (const x of tk.all) v = Math.max(v, match(x, w) || (test === 'typo' ? typo(x, w) : 0));
              if (v < 0.6) for (const x of tk.syn) if (x === w || (x.length > 3 && w.startsWith(x))) v = 0.6;
              if (v === 1) break;
            }
            return v;
          };
          for (const [weight, ws] of it.fields) best = Math.max(best, weight * value(ws));
          it.heads.forEach((ws, i) => { const v = 55 * value(ws); headSum[i] += v; best = Math.max(best, v); });
        }
        if (!best) { score = 0; break; }
        score += best;
      }
      if (!score) continue;
      score /= toks.length;
      headSum.forEach((v, i) => { if (v > headScore) { headScore = v; head = i; } });
      // Bir nechta so'z bitta joyda uchrasa, natija aniqroq
      if (toks.length > 1 && headScore / toks.length > 30) score += 15;
      for (const t of [it.title, it.titleRu]) {
        if (!t) continue;
        if (t === q) score += 80; else if (t === `${q}lar`) score += 50; else if (t.startsWith(q)) score += 30; else if (q.length > 3 && t.includes(q)) score += 18;
      }
      const inTitle = toks.every(tk => tk.sign || it.fields[0][1].some(w => tk.all.some(x => match(x, w))));
      out.push({ item: it.e, score: score + BOOST[it.e.k] * (inTitle || it.e.k === 'book' ? 1 : 0.2), head: !inTitle && headScore / toks.length >= 24 ? head : -1 });
    }
    return out.sort((a, b) => b.score - a.score);
  };
  const exact = run();
  return (exact.length ? exact : run('typo')).slice(0, limit);
}
