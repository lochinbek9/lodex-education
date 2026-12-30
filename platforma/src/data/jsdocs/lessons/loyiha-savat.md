Do'kon savati — pul hisoblanadigan kod. Bu yerda «deyarli to'g'ri» degan natija yo'q. Loyihada sahifa umuman yo'q: savatning **mantig'ini** alohida klass qilib yozamiz. Uni keyin saytga, Telegram botga yoki Node.js serveriga o'zgartirmasdan qo'yasiz.

## Pul butun sonda

```js run
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(19.99 * 100); // 1998.9999999999998
console.log(1999 * 3); // 5997 — tiyinda, butun son
```

Kasr sonlar ikkilik sanoqda aniq saqlanmaydi. Shuning uchun pulni **eng kichik birlikda** (so'm yoki tiyin) butun son qilib yuritasiz, foiz hisoblanganda esa darhol yaxlitlaysiz. Yaxlitlash qoidasi (`Math.floor`, `Math.round`) dasturchining emas, buxgalteriyaning qarori: so'rab oling.

## Klass nimani va'da qiladi

Yaxshi klass o'zining **doim rost** bo'ladigan shartlarini saqlaydi. Savatda ular bunday:

- har mahsulot bir marta uchraydi, soni ortadi xolos;
- soni — musbat butun son, narxi — manfiy bo'lmagan butun son;
- xato amal savatni **umuman** o'zgartirmaydi.

Oxirgisi eng ko'p buziladi. Avval hammasini tekshiring, keyin o'zgartiring: shunda yarmi bajarilgan amal qolmaydi.

Tashqaridan `savat.qatorlar.push(...)` qilib bo'lsa, bu va'dalarning birortasi ishlamaydi. Shuning uchun ma'lumot [maxfiy maydonda](/javascript/maxfiy-maydonlar) turadi:

```js run
class Hisob {
  #qatorlar = [{ nom: "Choy", soni: 1 }];
  get ochiq() { return this.#qatorlar; }
  get nusxa() { return this.#qatorlar.map(q => ({ ...q })); }
  get soni() { return this.#qatorlar[0].soni; }
}

const h = new Hisob();
h.nusxa[0].soni = 99;
console.log(h.soni); // 1
h.ochiq[0].soni = 99;
console.log(h.soni); // 99 — maxfiy maydon tashqariga chiqib ketdi
```

`#` maydonning **nomini** yashiradi, lekin havolani o'zingiz berib yuborsangiz, obyektni himoya qilmaydi. Tashqariga nusxa bering, tashqaridan kelganini ham nusxalab oling.

## Xatoning turi

Chaqiruvchi xatoga qarab turlicha ish tutadi: «mahsulot topilmadi» da jim o'tadi, «soni noto'g'ri» da maydonni qizartiradi. Buning uchun xabar matnini solishtirish ishonchsiz: matn tarjima qilinsa, kod buziladi. O'zgarmaydigan `kod` bering:

```js run
class SavatXatosi extends Error {
  constructor(kod, xabar) {
    super(xabar);
    this.name = "SavatXatosi";
    this.kod = kod;
  }
}

try {
  throw new SavatXatosi("SONI", "Soni musbat butun son bo'lsin");
} catch (e) {
  console.log(e.kod, e instanceof Error); // SONI true
}
```

## Ekran savatni qanday biladi

Savat sahifa haqida hech narsa bilmasligi kerak. U faqat «o'zgardim» deydi, kim eshitishi unga qiziq emas. Bu **kuzatuvchi** andozasi:

```js run
const kuzatuvchilar = new Set();
const kuzat = f => {
  kuzatuvchilar.add(f);
  return () => kuzatuvchilar.delete(f);
};

const toxtat = kuzat(jami => console.log(`Savat: ${jami}`)); // Savat: 5000
for (const f of kuzatuvchilar) f(5000);
toxtat();
console.log(kuzatuvchilar.size); // 0
```

Obuna bo'lish funksiyasi **bekor qilish** funksiyasini qaytaradi. Usiz yopilgan oyna savatni kuzatishda davom etadi va xotirada qoladi.

## Orqaga qaytarish

Eng sodda usul: har o'zgarishdan **oldin** joriy holatni tarixga qo'yish. Buning ishlashi uchun eski holat o'zgarmasligi shart. `soni++` tarixdagi nusxani ham buzadi, yangi qator obyekti yaratish esa yo'q.

## Saqlash

`JSON.stringify` obyektda `toJSON` metodini ko'rsa, o'shaning natijasini oladi: [JSON](/javascript/json). Qaytarib o'qishda ma'lumotni maydonga to'g'ridan-to'g'ri yozmang, o'sha tekshiruvlardan o'tkazing. Saqlangan faylni ham kimdir o'zgartirgan bo'lishi mumkin.

Muhim ogohlantirish: brauzerdagi hisob faqat **ko'rsatish** uchun. To'lov summasini server o'z narxlari bo'yicha qaytadan hisoblaydi, chunki sahifadagi istalgan sonni foydalanuvchi o'zgartira oladi.

## Kengaytirish

- ombordagi qoldiq: `qosh` mavjudidan ortig'ini qabul qilmasin;
- `oldinga()`: qaytarilgan amalni takrorlash;
- savatni [IndexedDB](/javascript/indexeddb) da saqlash;
- shu klassga birinchi loyihadagi kabi ekran yozish: `kuzat(chiz)` yetarli.

--- task
`Savat` klassini va `SavatXatosi` ni (`Error` vorisi, `kod` xossasi bilan) yozing.

- `qosh({ id, nom, narx }, soni = 1)`: o'sha `id` bor bo'lsa, soni qo'shiladi (nom va narx birinchisidan qoladi). `soni` musbat butun bo'lmasa, kod `"SONI"`; `narx` manfiy bo'lmagan butun son bo'lmasa, `"NARX"`.
- `ochir(id)`: qatorni olib tashlaydi; bo'lmasa, `"TOPILMADI"`.
- `soni` va `jami` getterlari: dona soni va chegirmasiz summa.
- `chegirma(f)`: qoida qo'shadi. `f(qatorlar)` chegirma summasini qaytaradi. `tolov` getteri — `jami` dan hamma qoidalar ayrilgani, pastga yaxlitlangan va 0 dan kam bo'lmagan son.
- Savat `for..of` bilan aylanadi va `{ id, nom, narx, soni }` **nusxalarini** beradi.
- `qaytar()`: oxirgi `qosh` yoki `ochir` ni bekor qilib `true` beradi, bekor qiladigan narsa bo'lmasa — `false`.
- `kuzat(f)`: `qosh`, `ochir` va muvaffaqiyatli `qaytar` dan keyin `f(savat)` chaqiriladi. Obunani bekor qiladigan funksiya qaytaradi.
- `JSON.stringify(savat)` qatorlar massivini bersin, `Savat.tikla(json)` undan yangi savat yasasin: qiymatlar tekshirilsin, tarix bo'sh bo'lsin.

Xato bilan tugagan amal savatni ham, tarixni ham o'zgartirmasin va kuzatuvchilarni chaqirmasin.
--- starter
class SavatXatosi extends Error {

}

class Savat {

}

const savat = new Savat();
savat.kuzat?.(s => console.log(`${s.soni} dona, ${s.tolov} so'm`));
savat.chegirma?.(qatorlar => (qatorlar.length > 1 ? 1000 : 0));
savat.qosh?.({ id: 1, nom: "Choy", narx: 12000 }, 2);
savat.qosh?.({ id: 2, nom: "Non", narx: 4000 });
savat.qaytar?.();
--- checks
const choy = { id: 1, nom: "Choy", narx: 12000 }, non = { id: 2, nom: "Non", narx: 4000 };
const xato = f => { try { f(); return "xato chiqmadi"; } catch (e) { return e instanceof SavatXatosi && e instanceof Error ? e.kod : `${e.name}: ${e.message}`; } };
tekshir(typeof new Savat().qosh === "function", "qosh metodi yo'q");
const s = new Savat(); let n = 0; const toxtat = s.kuzat(x => { n++; if (x !== s) n = NaN; });
teng([s.soni, s.jami, s.tolov, [...s]], [0, 0, 0, []], "Yangi savat [soni, jami, tolov, qatorlar]");
s.qosh(choy, 2); s.qosh(non); s.qosh({ ...choy, nom: "Boshqa", narx: 1 });
teng([...s], [{ ...choy, soni: 3 }, { ...non, soni: 1 }], "Qatorlar (bir xil id birlashadi, narx birinchisidan)");
teng([s.soni, s.jami, n], [4, 40000, 3], "[soni, jami, kuzatuvchi necha marta chaqirildi]");
for (const x of [0, -1, 1.5, "2", NaN, null]) teng(xato(() => s.qosh(non, x)), "SONI", `soni = ${String(x)} bo'lganda xato kodi`);
for (const x of [-1, 0.5, "100", undefined, Infinity]) teng(xato(() => s.qosh({ id: 9, nom: "X", narx: x })), "NARX", `narx = ${String(x)} bo'lganda xato kodi`);
teng(xato(() => s.ochir(77)), "TOPILMADI", "Yo'q mahsulotni o'chirishdagi xato kodi");
teng([s.soni, s.jami, n], [4, 40000, 3], "Xato amallardan keyin [soni, jami, chaqiruvlar] o'zgarmasin");
for (const q of s) q.soni = 100; [...s][0].narx = 0; choy.narx = 5;
teng([s.soni, s.jami], [4, 40000], "Tashqaridagi obyektlar o'zgartirilgandan keyin [soni, jami]");
s.chegirma(q => q.reduce((a, x) => a + x.narx * x.soni, 0) * 0.1); s.chegirma(q => (q.some(x => x.id === 2) ? 0.5 : 0));
teng([s.jami, s.tolov], [40000, 35999], "Ikki chegirma bilan [jami, tolov]");
s.chegirma(q => { for (const x of q) x.soni = 0; return 0; }); void s.tolov; teng(s.soni, 4, "Chegirma qoidasi qatorlarni o'zgartirganda soni");
s.ochir(1); teng([[...s].map(x => x.id), s.jami, n], [[2], 4000, 4], "ochir dan keyin [id lar, jami, chaqiruvlar]");
teng([s.qaytar(), s.jami, [...s].map(x => x.id), n], [true, 40000, [1, 2], 5], "Birinchi qaytar [natija, jami, id lar, chaqiruvlar]");
teng([s.qaytar(), s.soni], [true, 3], "Ikkinchi qaytar [natija, soni]");
toxtat(); teng([s.qaytar(), s.qaytar(), s.qaytar(), s.soni, n], [true, true, false, 0, 6], "Oxirigacha qaytarish [.., soni, bekor qilingan kuzatuvchi chaqiruvlari]");
const k = new Savat(); k.chegirma(() => 1e9); k.qosh(non); teng(k.tolov, 0, "Chegirma jamidan katta bo'lganda tolov");
const json = JSON.stringify(k); teng(JSON.parse(json), [{ ...non, soni: 1 }], "JSON.stringify natijasi");
const t = Savat.tikla(json); teng([t instanceof Savat, [...t], t.tolov, t.qaytar()], [true, [{ ...non, soni: 1 }], 4000, false], "Savat.tikla [turi, qatorlar, tolov, qaytar()]");
teng(xato(() => Savat.tikla('[{"id":1,"nom":"X","narx":-5,"soni":1}]')), "NARX", "Buzilgan narxli JSON dagi xato kodi");
teng(xato(() => Savat.tikla('[{"id":1,"nom":"X","narx":5}]')), "SONI", "soni yozilmagan JSON dagi xato kodi");
--- solution
class SavatXatosi extends Error {
  constructor(kod, xabar) {
    super(xabar);
    this.name = "SavatXatosi";
    this.kod = kod;
  }
}

class Savat {
  #qatorlar = [];
  #tarix = [];
  #qoidalar = [];
  #kuzatuvchilar = new Set();

  static tikla(json) {
    const savat = new Savat();
    for (const { soni = null, ...mahsulot } of JSON.parse(json)) savat.qosh(mahsulot, soni);
    savat.#tarix = [];
    return savat;
  }

  qosh({ id, nom, narx }, soni = 1) {
    if (!Number.isSafeInteger(soni) || soni <= 0) {
      throw new SavatXatosi("SONI", "Soni musbat butun son bo'lsin");
    }
    if (!Number.isSafeInteger(narx) || narx < 0) {
      throw new SavatXatosi("NARX", "Narx manfiy bo'lmagan butun son bo'lsin");
    }
    const bor = this.#qatorlar.some(q => q.id === id);
    this.#almashtir(bor
      ? this.#qatorlar.map(q => (q.id === id ? { ...q, soni: q.soni + soni } : q))
      : [...this.#qatorlar, { id, nom, narx, soni }]);
  }

  ochir(id) {
    const qolgan = this.#qatorlar.filter(q => q.id !== id);
    if (qolgan.length === this.#qatorlar.length) {
      throw new SavatXatosi("TOPILMADI", `Savatda ${id} yo'q`);
    }
    this.#almashtir(qolgan);
  }

  qaytar() {
    if (!this.#tarix.length) return false;
    this.#qatorlar = this.#tarix.pop();
    this.#xabar();
    return true;
  }

  get soni() {
    return this.#qatorlar.reduce((a, q) => a + q.soni, 0);
  }

  get jami() {
    return this.#qatorlar.reduce((a, q) => a + q.narx * q.soni, 0);
  }

  get tolov() {
    const chegirma = this.#qoidalar.reduce((a, f) => a + f([...this]), 0);
    return Math.max(0, Math.floor(this.jami - chegirma));
  }

  chegirma(f) {
    this.#qoidalar.push(f);
  }

  kuzat(f) {
    this.#kuzatuvchilar.add(f);
    return () => this.#kuzatuvchilar.delete(f);
  }

  *[Symbol.iterator]() {
    for (const q of this.#qatorlar) yield { ...q };
  }

  toJSON() {
    return [...this];
  }

  #almashtir(yangi) {
    this.#tarix.push(this.#qatorlar);
    this.#qatorlar = yangi;
    this.#xabar();
  }

  #xabar() {
    for (const f of this.#kuzatuvchilar) f(this);
  }
}

const savat = new Savat();
savat.kuzat?.(s => console.log(`${s.soni} dona, ${s.tolov} so'm`));
savat.chegirma?.(qatorlar => (qatorlar.length > 1 ? 1000 : 0));
savat.qosh?.({ id: 1, nom: "Choy", narx: 12000 }, 2);
savat.qosh?.({ id: 2, nom: "Non", narx: 4000 });
savat.qaytar?.();
--- expected
2 dona, 24000 so'm
3 dona, 27000 so'm
2 dona, 24000 so'm
--- hints
- Qatorlarni o'zgartiradigan bitta maxfiy metod qiling: eskisini tarixga qo'yadi, yangisini yozadi, kuzatuvchilarni chaqiradi. qosh va ochir faqat yangi massivni tayyorlaydi.
- Mavjud qatorga soni qo'shganda obyektni o'zgartirmang, { ...q, soni: ... } bilan yangisini yarating. Aks holda tarixdagi nusxa ham o'zgaradi.
- Aylanish uchun *[Symbol.iterator]() generatori { ...q } bersin. toJSON va chegirma qoidalari ham [...this] dan foydalansin.
- tikla da soni yozilmagan bo'lsa, qosh ning sukutdagi 1 qiymati ishlab ketadi. Yo'q soni o'rniga null bering.
