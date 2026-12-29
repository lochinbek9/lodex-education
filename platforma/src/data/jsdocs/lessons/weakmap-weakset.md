Oddiy `Map` kalit sifatida berilgan obyektni xotirada **ushlab turadi**. Boshqa joyda u kerak bo'lmasa ham, tozalanmaydi:

```js run
let aziza = { ism: "Aziza" };
const m = new Map([[aziza, "ma'lumot"]]);
aziza = null;
console.log([...m.keys()][0].ism); // Aziza — obyekt hali ham xotirada
```

`WeakMap` bu jihatdan farq qiladi: kalitga boshqa yo'l qolmasa, obyekt ham, unga tegishli yozuv ham o'zi yo'qoladi.

## WeakMap

Kalit faqat **obyekt** (yoki ro'yxatdan o'tmagan symbol) bo'ladi:

```js run
const izohlar = new WeakMap();
const maqola = { nomi: "JS" };
izohlar.set(maqola, ["Zo'r!"]);
console.log(izohlar.get(maqola)); // [ "Zo'r!" ]
console.log(izohlar.has({ nomi: "JS" })); // false — boshqa obyekt
```

```js run error
new WeakMap().set("matn", 1);
```

Metodlari atigi to'rtta: `get`, `set`, `has`, `delete`. `size`, `keys()`, `forEach` va aylanish **yo'q**. Sababi: tozalash qachon bo'lishini dvigatel hal qiladi, shuning uchun «hozir nechta element bor?» degan savolga aniq javob yo'q.

## Nima uchun kerak?

**1. Obyektga qo'shimcha ma'lumot.** Obyekt boshqa kodga tegishli, unga xossa qo'shib bo'lmaydi yoki qo'shish noto'g'ri. Ma'lumot obyekt bilan birga yashashi va u bilan birga yo'qolishi kerak:

```js run
const tashriflar = new WeakMap();
function kirdi(foydalanuvchi) {
  tashriflar.set(foydalanuvchi, (tashriflar.get(foydalanuvchi) ?? 0) + 1);
}
const bobur = { ism: "Bobur" };
kirdi(bobur);
kirdi(bobur);
console.log(tashriflar.get(bobur)); // 2
```

Oddiy `Map` bilan har foydalanuvchi chiqib ketganda yozuvni qo'lda o'chirish kerak bo'lardi. Unutilsa, xotira sizib boraveradi.

**2. Kesh.** Obyekt uchun qimmat hisob natijasini saqlash. Obyekt yo'qolsa, keshi ham tozalanadi:

```js run
const kesh = new WeakMap();
let hisoblandi = 0;
function yigindi(massiv) {
  if (!kesh.has(massiv)) {
    hisoblandi++;
    kesh.set(massiv, massiv.reduce((a, b) => a + b, 0));
  }
  return kesh.get(massiv);
}
const sonlar = [1, 2, 3];
yigindi(sonlar);
console.log(yigindi(sonlar), hisoblandi); // 6 1
```

Ehtiyot bo'ling: massiv ichi o'zgarsa, kesh buni bilmaydi va eski javobni qaytaradi.

**3. Maxfiy ma'lumot.** `#maydon` paydo bo'lguncha klasslarning yashirin ma'lumoti shunday saqlangan.

## WeakSet

Xuddi shu g'oya, faqat qiymatsiz: «bu obyekt ko'rilganmi?» degan ha/yo'q savol uchun. Metodlari `add`, `has`, `delete`:

```js run
const korilgan = new WeakSet();
const a = { id: 1 }, b = { id: 2 };
korilgan.add(a);
console.log(korilgan.has(a), korilgan.has(b)); // true false
```

Amaliy misol — o'ziga ishora qiladigan obyektda cheksiz aylanib qolmaslik:

```js run
function chuqurlik(o, yolda = new WeakSet()) {
  if (o === null || typeof o !== "object" || yolda.has(o)) return 0;
  yolda.add(o);
  return 1 + Math.max(0, ...Object.values(o).map(x => chuqurlik(x, yolda)));
}
const d = { a: { b: {} } };
d.a.ota = d; // halqa
console.log(chuqurlik(d)); // 3
```

## Xulosa

| | `Map` / `Set` | `WeakMap` / `WeakSet` |
| --- | --- | --- |
| Kalit | Istalgan | Obyekt yoki symbol |
| Kalitni ushlab turadi | Ha | Yo'q |
| `size`, aylanish | Bor | Yo'q |
| Vazifasi | Asosiy ma'lumot ombori | Obyektga ilova ma'lumot |

--- task
Xabarlar boshqa tizimdan obyekt bo'lib keladi, ularni o'zgartirib bo'lmaydi. `oqildi(xabar)` xabarni hozirgi vaqt bilan o'qilgan deb belgilasin, `oqilganVaqt(xabar)` o'sha vaqtni (o'qilmagan bo'lsa `null`) qaytarsin. Ikkinchi marta o'qilsa, birinchi vaqt saqlansin. Vaqt `soat()` funksiyasidan olinadi. Xabar yo'qolganda belgi xotirada qolmasin.
--- starter
let hozir = 100;
const soat = () => hozir;

function oqildi(xabar) {

}

function oqilganVaqt(xabar) {

}

const xabar = Object.freeze({ matn: "Salom" });
oqildi(xabar);
console.log(oqilganVaqt(xabar));
--- checks
const x = Object.freeze({ matn: "A" }), y = Object.freeze({ matn: "A" });
teng(oqilganVaqt(x), null, "Hali o'qilmagan xabar");
hozir = 500; oqildi(x);
hozir = 900; oqildi(x);
teng(oqilganVaqt(x), 500, "Birinchi o'qilgan vaqt");
teng(oqilganVaqt(y), null, "Matni bir xil, lekin boshqa xabar");
hozir = 0; oqildi(y); hozir = 7; oqildi(y);
teng(oqilganVaqt(y), 0, "Vaqt 0 bo'lsa ham saqlansin");
tekshir(/new WeakMap/.test(kod), "Xotirada qolmasligi uchun WeakMap ishlating");
--- solution
let hozir = 100;
const soat = () => hozir;

const vaqtlar = new WeakMap();

function oqildi(xabar) {
  if (!vaqtlar.has(xabar)) vaqtlar.set(xabar, soat());
}

function oqilganVaqt(xabar) {
  return vaqtlar.get(xabar) ?? null;
}

const xabar = Object.freeze({ matn: "Salom" });
oqildi(xabar);
console.log(oqilganVaqt(xabar));
--- expected
100
--- hints
- Kalit — xabar obyekti, qiymat — vaqt.
- Yozishdan oldin has bilan tekshiring, get natijasi 0 bo'lishi ham mumkin.
