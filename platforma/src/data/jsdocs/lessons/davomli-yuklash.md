2 GB videoni yuklash 95 % da uzilib qolsa, qaytadan boshlash alam qiladi. Buning tayyor sozlamasi yo'q, lekin bor narsalardan yig'ish mumkin: faylni **bo'laklarga** ajratib, qayerda to'xtaganini serverdan so'raymiz.

## Nega progress yetmaydi

`xhr.upload.onprogress` qancha **ketganini** aytadi, qancha **yetib borganini** emas. Baytlar yo'lda yo'qolishi, proksi serverda qolib ketishi mumkin. Aniq raqamni faqat server biladi, shuning uchun undan so'raladi.

## Reja

1. Faylga barqaror nom: `nom + hajm + o'zgartirilgan vaqt`. Sahifa yopilib qayta ochilsa ham, o'sha fayl tanlansa nom bir xil chiqadi.
2. Serverdan so'raymiz: «bu fayldan nechta bayt bor?»
3. `file.slice(borBaytlar)` — qolganini yuboramiz, qayerdan boshlanishini sarlavhada aytamiz.
4. Uzilsa — 2-qadamga qaytamiz.

```js
const kalit = `${file.name}-${file.size}-${file.lastModified}`;

const javob = await fetch("/yuklash/holat", { headers: { "X-Fayl": encodeURIComponent(kalit) } });
const boshi = Number(await javob.text());

await fetch("/yuklash", {
  method: "POST",
  headers: { "X-Fayl": encodeURIComponent(kalit), "X-Boshi": String(boshi) },
  body: file.slice(boshi),
});
```

Sarlavha qiymatida faqat lotin belgilari bo'lishi mumkin, shuning uchun kalit kodlangan.

`slice` faylni xotiraga o'qimaydi, 2 GB fayl bilan ham bir zumda ishlaydi.

## Bo'laklab yuborish

Qolganini bitta so'rovda yuborish o'rniga 5–10 MB bo'laklar qulayroq: har bo'lak tasdiqlanadi, uzilganda ko'pi bilan bitta bo'lak qaytadan ketadi, ko'p serverlardagi so'rov hajmi cheklovi ham xalaqit bermaydi.

## Qayta urinish

Tarmoq uzilganda darhol emas, **kutish oralig'ini oshirib** urinish kerak: 1, 2, 4, 8 soniya. Aks holda tiklanayotgan serverga minglab mijoz bir vaqtda tashlanadi. 4xx xatolarda qayta urinish befoyda: so'rovning o'zi noto'g'ri.

```js run
const kechikish = urinish => Math.min(30_000, 1000 * 2 ** urinish);
console.log([0, 1, 2, 3, 6].map(kechikish)); // [ 1000, 2000, 4000, 8000, 30000 ]
```

## Tayyor yechimlar

Amalda bu protokollar standartlashgan: ochiq **tus** protokoli, bulut omborlaridagi «multipart upload». Yangi loyihada o'zingiz yozishdan oldin shularga qarang. Lekin ichida aynan shu g'oya turadi.

## Xulosa

- Qayerdan davom etishni server aytadi.
- `file.slice()` — xotirani band qilmasdan bo'lak olish.
- Qayta urinishda kutish oralig'i oshib borsin.

--- task
`yukla(fayl, server, { hajm, urinish, jarayon })` ni yozing. `server.holat(kalit)` — yetib borgan baytlar soni, `server.yubor(kalit, boshi, blob)` — bo'lakni yuboradi; ikkalasi promise, uzilsa rad etiladi. Kalit `nom-hajm-lastModified`. Faylni `hajm` baytli bo'laklarga ajratib **ketma-ket** yuboring, har bo'lakdan keyin `jarayon(foiz)` (butun son). `yubor` xato bersa, holat qaytadan **so'ralsin** va o'sha joydan davom etilsin. **Ketma-ket** `urinish` martadan ko'p xato bo'lsa, oxirgi xato tashlansin; muvaffaqiyatli bo'lak hisobni nolga qaytaradi. Kutish oralig'i kerak emas.
--- starter
async function yukla(fayl, server, { hajm = 4, urinish = 3, jarayon = () => {} } = {}) {

}

let olindi = "";
const server = {
  holat: async () => olindi.length,
  yubor: async (kalit, boshi, blob) => { olindi += await blob.text(); },
};
const fayl = new File(["0123456789"], "a.txt", { lastModified: 1 });
yukla(fayl, server, { jarayon: x => console.log(`${x}%`) }).then(() => console.log(olindi));
--- checks
const F = new File(["0123456789"], "a.txt", { lastModified: 7 });
const yasa = (bor, uzilish = () => false) => {
  const s = { olindi: bor, jurnal: [], holatlar: 0, n: 0, kalitlar: new Set(),
    async holat(k) { s.holatlar++; s.kalitlar.add(k); return s.olindi.length; },
    async yubor(k, b, blob) {
      s.n++; s.kalitlar.add(k); const t = await blob.text(); s.jurnal.push([b, t]);
      if (b !== s.olindi.length) throw new Error("noto'g'ri joy");
      const u = uzilish(s.n);
      if (u) { s.olindi += t.slice(0, u.yetdi ?? 0); throw new Error("uzildi"); }
      s.olindi += t;
    } };
  return s;
};
let s = yasa(""), f = [];
await yukla(F, s, { hajm: 4, jarayon: x => f.push(x) });
teng([s.olindi, s.jurnal.map(x => x[0]), f], ["0123456789", [0, 4, 8], [40, 80, 100]], "Uzilishsiz [olingan, boshlanishlar, foizlar]");
teng([...s.kalitlar], ["a.txt-10-7"], "Fayl kaliti");
s = yasa("01234"); await yukla(F, s, { hajm: 4 });
teng([s.olindi, s.jurnal[0]], ["0123456789", [5, "5678"]], "Yarmidan davom etish [olingan, birinchi bo'lak]");
s = yasa("", n => n === 2 && { yetdi: 2 }); await yukla(F, s, { hajm: 4 });
teng([s.olindi, s.jurnal.map(x => x[0])], ["0123456789", [0, 4, 6]], "Bo'lak yarmida uzilganda [olingan, boshlanishlar]");
s = yasa("0123456789"); await yukla(F, s, {});
teng(s.n, 0, "To'liq yetib borgan faylda yuborishlar soni");
s = yasa("", () => ({})); let e1; try { await yukla(F, s, { urinish: 2 }); } catch (e) { e1 = e.message; }
teng([e1, s.n], ["uzildi", 3], "Doim uzilganda [xato, yuborishlar soni] (urinish: 2)");
s = yasa("", n => n % 2 === 1 && {}); await yukla(F, s, { hajm: 2, urinish: 1 });
teng(s.olindi, "0123456789", "Har muvaffaqiyatdan keyin hisob nolga qaytishi");
--- solution
async function yukla(fayl, server, { hajm = 4, urinish = 3, jarayon = () => {} } = {}) {
  const kalit = `${fayl.name}-${fayl.size}-${fayl.lastModified}`;
  let boshi = await server.holat(kalit);
  let xatolar = 0;

  while (boshi < fayl.size) {
    const bolak = fayl.slice(boshi, boshi + hajm);
    try {
      await server.yubor(kalit, boshi, bolak);
      boshi += bolak.size;
      xatolar = 0;
      jarayon(Math.round((boshi / fayl.size) * 100));
    } catch (e) {
      if (++xatolar > urinish) throw e;
      boshi = await server.holat(kalit);
    }
  }
}

let olindi = "";
const server = {
  holat: async () => olindi.length,
  yubor: async (kalit, boshi, blob) => { olindi += await blob.text(); },
};
const fayl = new File(["0123456789"], "a.txt", { lastModified: 1 });
yukla(fayl, server, { jarayon: x => console.log(`${x}%`) }).then(() => console.log(olindi));
--- expected
40%
80%
100%
0123456789
--- hints
- while (boshi < fayl.size) sikli: bo'lak oling, yuboring, boshi ni suring.
- catch da taxmin qilmang: boshi = await server.holat(kalit), bo'lakning bir qismi yetib borgan bo'lishi mumkin.
- Muvaffaqiyatdan keyin xatolar = 0.
