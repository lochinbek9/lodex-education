Odatda obyektga havola bor ekan, u xotirada turadi. **WeakRef** — obyektni ushlab turmaydigan **kuchsiz havola**, **FinalizationRegistry** esa obyekt tozalangandan keyin xabar beradi. Ikkalasi ham nozik vosita: ko'p dasturga umuman kerak emas.

## Eslatma: axlat yig'uvchi

Dvigatel hech qayerdan yetib bo'lmaydigan obyektlarni o'zi o'chiradi. **Qachon** o'chirishi esa noma'lum: darhol, keyinroq yoki sahifa yopilguncha umuman yo'q. Quyidagi hamma narsada shu noaniqlik bor.

## WeakRef

```js run
let user = { ism: "Aziza" };
const kuchsiz = new WeakRef(user);
console.log(kuchsiz.deref()?.ism); // Aziza
```

`deref()` obyektni qaytaradi, u allaqachon tozalangan bo'lsa — `undefined`. `user = null` qilinsa, obyektni faqat kuchsiz havola ko'rsatib turadi va dvigatel uni istagan payt o'chirishi mumkin.

`deref()` natijasini bir marta o'zgaruvchiga oling va tekshiring:

```js
const obyekt = kuchsiz.deref();
if (obyekt) {
  // shu blok davomida obyekt aniq tirik
}
```

`if (k.deref()) k.deref().ism` ko'rinishi mo'rt va o'qishga qiyin.

## Qayerda foydali: kesh

Kesh katta obyektlarni ushlab, xotirani to'ldirib yubormasligi kerak. Qiymat boshqa joyda ishlatilayotgan bo'lsa — keshdan, aks holda qaytadan yuklaymiz:

```js run
const kesh = new Map();
function rasmOl(nomi, yukla) {
  const bor = kesh.get(nomi)?.deref();
  if (bor) return bor;
  const yangi = yukla(nomi);
  kesh.set(nomi, new WeakRef(yangi));
  return yangi;
}
let n = 0;
const yukla = nomi => ({ nomi, tartib: ++n });
const a = rasmOl("logo", yukla);
console.log(rasmOl("logo", yukla) === a, n); // true 1
```

`WeakMap` dan farqi: unda **kalit** kuchsiz obyekt, bu yerda esa kalit satr, **qiymat** kuchsiz.

Bitta kamchilik: rasm tozalansa ham, `Map` da bo'sh `WeakRef` bilan kalit qolib ketadi.

## FinalizationRegistry

Obyekt tozalangach callback chaqiradi. Obyektning o'zi emas (u yo'q!), oldindan berilgan **belgi** keladi:

```js run
const royxat = new FinalizationRegistry(nomi => {
  console.log(`${nomi} tozalandi`); // — chiqishi kafolatlanmagan
});
let katta = { malumot: new Array(1000).fill(0) };
royxat.register(katta, "katta obyekt");
katta = null;
console.log("ro'yxatga olindi"); // ro'yxatga olindi
```

Keshdagi bo'sh kalitni shu bilan olib tashlash mumkin:

```js
const tozalovchi = new FinalizationRegistry(nomi => {
  if (!kesh.get(nomi)?.deref()) kesh.delete(nomi);
});
// rasmOl ichida: tozalovchi.register(yangi, nomi);
```

Tekshiruv kerak: xabar kelguncha shu nom bilan yangi rasm yuklangan bo'lishi mumkin.

Belgi obyektning **o'zi** bo'lmasin yoki unga havola qilmasin, aks holda obyekt hech qachon tozalanmaydi. `royxat.unregister(kalit)` bilan ro'yxatdan chiqariladi, kalit `register` ning uchinchi argumentida beriladi.

## Nimaga ishlatmaslik kerak

- **Muhim ish** uchun: faylni yopish, ma'lumotni saqlash, ulanishni uzish. Callback umuman chaqirilmasligi mumkin. Bunday ishni `try..finally` yoki aniq `yop()` metodi bajaradi.
- Dastur mantig'i uchun: natija dvigatelga va xotira holatiga qarab o'zgaradi, sinab bo'lmaydi.

Avval `WeakMap` va `WeakSet` ni ko'ring: obyektga qo'shimcha ma'lumot biriktirish uchun ular yetarli va oddiyroq.

## Xulosa

- `WeakRef` — ushlab turmaydigan havola, `deref()` natijasi `undefined` bo'lishi mumkin.
- `FinalizationRegistry` — tozalangandan keyingi xabar, kafolatsiz.
- Faqat xotirani tejaydigan **qo'shimcha** sifatida, usiz ham dastur to'g'ri ishlasin.

--- task
`KuchsizKesh` klassini yozing: `ol(kalit, yarat)` — tirik qiymat bo'lsa o'shani, aks holda `yarat(kalit)` natijasini saqlab qaytaradi; `tozala()` — qiymati yo'qolgan kalitlarni o'chirib, nechta o'chirilganini qaytaradi; `size` getter — hozir saqlangan kalitlar soni. Qiymatlar `WeakRef` da tursin. (Tekshiruvda axlat yig'uvchi o'rniga `WeakRef` ning sinov nusxasi ishlatiladi.)
--- starter
class KuchsizKesh {
  #m = new Map();

  ol(kalit, yarat) {
    return yarat(kalit);
  }
}

const kesh = new KuchsizKesh();
const a = kesh.ol("logo", nomi => ({ nomi }));
console.log(kesh.ol("logo", nomi => ({ nomi })) === a, kesh.size);
--- checks
const Asl = globalThis.WeakRef;
const olik = new Set();
globalThis.WeakRef = class { constructor(x) { this.x = x; } deref() { return olik.has(this.x) ? undefined : this.x; } };
try {
  const k = new KuchsizKesh();
  let n = 0;
  const yarat = kalit => ({ kalit, n: ++n });
  const a1 = k.ol("a", yarat), a2 = k.ol("a", yarat), b1 = k.ol("b", yarat);
  tekshir(a1 === a2, "Tirik qiymat keshdan qaytsin");
  teng([n, k.size, a1.kalit], [2, 2, "a"], "[yaratishlar soni, size, yarat ga berilgan kalit]");
  olik.add(a1);
  teng(k.size, 2, "tozala() dan oldin size");
  teng([k.tozala?.(), k.size], [1, 1], "tozala() natijasi va size");
  olik.add(b1);
  const b2 = k.ol("b", yarat);
  tekshir(b2 !== b1, "Yo'qolgan qiymat qaytadan yaratilsin");
  teng([k.ol("b", yarat) === b2, k.tozala?.(), k.size], [true, 0, 1], "Qayta yaratilgandan keyin");
} finally { globalThis.WeakRef = Asl; }
tekshir(/new\s+WeakRef/.test(kod), "Qiymatni new WeakRef(...) da saqlang");
--- solution
class KuchsizKesh {
  #m = new Map();

  get size() {
    return this.#m.size;
  }

  ol(kalit, yarat) {
    const bor = this.#m.get(kalit)?.deref();
    if (bor !== undefined) return bor;
    const yangi = yarat(kalit);
    this.#m.set(kalit, new WeakRef(yangi));
    return yangi;
  }

  tozala() {
    let soni = 0;
    for (const [kalit, havola] of this.#m) {
      if (havola.deref() === undefined) {
        this.#m.delete(kalit);
        soni++;
      }
    }
    return soni;
  }
}

const kesh = new KuchsizKesh();
const a = kesh.ol("logo", nomi => ({ nomi }));
console.log(kesh.ol("logo", nomi => ({ nomi })) === a, kesh.size);
--- expected
true 1
--- hints
- Map da kalit → new WeakRef(qiymat).
- deref() ni bir marta chaqirib, natijasini o'zgaruvchiga oling.
- Map ni for..of bilan aylanayotganda joriy kalitni o'chirish xavfsiz.
