Obyekt va primitiv orasidagi eng muhim farq: obyekt **havola bo'yicha** saqlanadi va uzatiladi, primitiv esa qiymatining o'zi bilan.

## O'zgaruvchida nima turadi?

Primitivda ikki mustaqil nusxa hosil bo'ladi:

```js run
let a = "Salom";
let b = a;
b = "Xayr";
console.log(a, b); // Salom Xayr
```

Obyektda o'zgaruvchi ichida obyektning o'zi emas, uning xotiradagi **manzili** turadi. Nusxa olinganda manzil ko'chiriladi, obyekt esa bitta qoladi:

```js run
const uy = { xona: 3 };
const boshqaNom = uy;
boshqaNom.xona = 5;
console.log(uy.xona); // 5
```

Buni bitta uyning ikki kalitiga o'xshatish mumkin: qaysi kalit bilan kirib mebelni surmang, uy bitta.

Funksiyaga uzatganda ham manzil ko'chiriladi. Shuning uchun funksiya ichidagi o'zgarish tashqarida ko'rinadi:

```js run
function chegirma(mahsulot) {
  mahsulot.narx *= 0.5; // asl obyekt o'zgaradi
}
const sumka = { narx: 200000 };
chegirma(sumka);
console.log(sumka.narx); // 100000
```

## Solishtirish

Ikki obyekt faqat **aynan bitta** obyekt bo'lsa teng. Ichi bir xil bo'lishi yetmaydi:

```js run
const x = {};
const y = x;
console.log(x === y);   // true
console.log({} === {}); // false
```

## Yuza nusxa

Mustaqil nusxa uchun xossalarni yangi obyektga ko'chirish kerak. Eng qulay usuli — yoyish (spread):

```js run
const asl = { ism: "Aziza", yosh: 30 };
const nusxa = { ...asl, yosh: 31 }; // ko'chirdi va bittasini almashtirdi
console.log(asl.yosh, nusxa); // 30 { ism: 'Aziza', yosh: 31 }
```

`Object.assign(maqsad, manba1, manba2)` ham xuddi shunday qiladi, lekin birinchi argumentni **o'zgartiradi**. Bir xil kalitda oxirgi manba yutadi:

```js run
const standart = { til: "uz", mavzu: "kunduz" };
const tanlangan = { mavzu: "tun" };
console.log(Object.assign({}, standart, tanlangan)); // { til: 'uz', mavzu: 'tun' }
console.log(standart); // { til: 'uz', mavzu: 'kunduz' }
```

Birinchi argumentga bo'sh `{}` berilgani uchun `standart` o'zgarmadi. Massivda `[...massiv]` ishlatiladi.

## Chuqur nusxa

Xossaning o'zi obyekt bo'lsa, yuza nusxa uning **manzilini** ko'chiradi. Ichki obyekt umumiy bo'lib qoladi:

```js run
const kiyim = { nomi: "Ko'ylak", olcham: { boyi: 70, eni: 50 } };
const nusxa = { ...kiyim };
nusxa.olcham.eni = 99;
console.log(kiyim.olcham.eni); // 99 — asl obyekt ham o'zgardi
```

Hamma darajani ko'chirish — **chuqur nusxa**. Buning uchun tayyor `structuredClone` bor:

```js run
const kiyim = { nomi: "Ko'ylak", olcham: { boyi: 70, eni: 50 }, sana: new Date(0) };
const nusxa = structuredClone(kiyim);
nusxa.olcham.eni = 99;
console.log(kiyim.olcham.eni);            // 50
console.log(nusxa.sana.getTime());         // 0 — sana sana bo'lib qoldi
```

U ichma-ich obyekt, massiv, `Date`, `Map`, `Set` va hatto o'ziga ishora qiladigan obyektlarni ko'chiradi. **Funksiyalarni** esa ko'chira olmaydi:

```js run error
structuredClone({ salom() {} });
```

Eski kodda `JSON.parse(JSON.stringify(o))` uchraydi. U sanani satrga aylantiradi, `undefined` va funksiyalarni jimgina tashlab yuboradi, shuning uchun yangi kodda ishlatmang.

## O'zgartirish o'rniga yangisini yaratish

React kabi kutubxonalarda va umuman katta dasturlarda ma'lumot o'zgartirilmaydi, **yangilangan nusxa** yaratiladi. Shunda «kim o'zgartirdi?» degan savol tug'ilmaydi. Ichki darajani o'zgartirish uchun yo'ldagi har obyekt yoyiladi:

```js run
const holat = { savat: { soni: 1 }, til: "uz" };
const yangi = { ...holat, savat: { ...holat.savat, soni: 2 } };
console.log(holat.savat.soni, yangi.savat.soni); // 1 2
console.log(yangi.til); // uz
```

`Object.freeze(o)` obyektni qotiradi, lekin u ham **yuza**: ichki obyektlar o'zgaraveradi.

## Xulosa

- O'zgaruvchida obyektning manzili turadi, `=` manzilni ko'chiradi.
- `{ ...o }` va `Object.assign` — yuza nusxa, ichki obyektlar umumiy.
- `structuredClone(o)` — chuqur nusxa, funksiyalarsiz.

--- task
`qoshBir(savat, nomi)` savatdagi berilgan mahsulot sonini 1 ga oshirgan **yangi** massiv qaytarsin. Asl massiv ham, undagi obyektlar ham o'zgarmasin.
--- starter
function qoshBir(savat, nomi) {
  for (const m of savat) {
    if (m.nomi === nomi) m.soni++;
  }
  return savat;
}

const savat = [{ nomi: "non", soni: 1 }, { nomi: "sut", soni: 2 }];
console.log(qoshBir(savat, "sut"));
console.log(savat);
--- checks
const asl = [{ nomi: "non", soni: 1 }, { nomi: "sut", soni: 2 }];
const yangi = qoshBir(asl, "sut");
teng(yangi, [{ nomi: "non", soni: 1 }, { nomi: "sut", soni: 3 }], "Yangi savat");
teng(asl, [{ nomi: "non", soni: 1 }, { nomi: "sut", soni: 2 }], "Asl savat");
tekshir(yangi !== asl, "Yangi massiv qaytaring");
teng(qoshBir(asl, "choy"), asl, "Savatda yo'q mahsulot");
--- solution
function qoshBir(savat, nomi) {
  return savat.map(m => (m.nomi === nomi ? { ...m, soni: m.soni + 1 } : m));
}

const savat = [{ nomi: "non", soni: 1 }, { nomi: "sut", soni: 2 }];
console.log(qoshBir(savat, "sut"));
console.log(savat);
--- expected
[ { nomi: 'non', soni: 1 }, { nomi: 'sut', soni: 3 } ]
[ { nomi: 'non', soni: 1 }, { nomi: 'sut', soni: 2 } ]
--- hints
- map yangi massiv qaytaradi, lekin ichidagi obyektlar o'sha-o'sha qoladi.
- O'zgarishi kerak bo'lgan obyektni yoying: { ...m, soni: m.soni + 1 }.

--- task
`nusxala(qiymat)` — chuqur nusxa oladigan funksiya yozing. Oddiy obyekt, massiv va primitivlarni qo'llasin, funksiya qiymatli xossalarni ham **o'z holicha** ko'chirsin. `structuredClone` va `JSON` ishlatmang.
--- starter
function nusxala(qiymat) {
  return { ...qiymat };
}

const asl = { a: 1, ichki: { b: [1, 2, { c: 3 }] } };
const nusxa = nusxala(asl);
nusxa.ichki.b[2].c = 99;
console.log(asl.ichki.b[2].c);
--- checks
const salom = () => 1;
const o = { a: 1, bosh: null, ichki: { b: [1, 2, { c: 3 }] }, salom };
const n = nusxala(o);
teng(n.ichki, { b: [1, 2, { c: 3 }] }, "Nusxaning ichki qismi");
n.ichki.b[2].c = 99;
n.ichki.b.push(4);
teng(o.ichki.b, [1, 2, { c: 3 }], "Asl obyekt ichidagi massiv");
tekshir(Array.isArray(n.ichki.b), "Massiv nusxasi ham massiv bo'lsin");
teng(n.bosh, null, "null xossa");
tekshir(n.salom === salom, "Funksiya o'z holicha ko'chsin");
teng(nusxala(5), 5, "nusxala(5)");
teng(nusxala(null), null, "nusxala(null)");
tekshir(!/structuredClone|JSON/.test(kod), "structuredClone va JSON ishlatmang");
--- solution
function nusxala(qiymat) {
  if (qiymat === null || typeof qiymat !== "object") return qiymat;
  if (Array.isArray(qiymat)) return qiymat.map(nusxala);

  const natija = {};
  for (const kalit in qiymat) {
    natija[kalit] = nusxala(qiymat[kalit]);
  }
  return natija;
}

const asl = { a: 1, ichki: { b: [1, 2, { c: 3 }] } };
const nusxa = nusxala(asl);
nusxa.ichki.b[2].c = 99;
console.log(asl.ichki.b[2].c);
--- expected
3
--- hints
- Funksiya o'zini chaqirsin: har bir ichki qiymat uchun nusxala(...).
- To'xtash sharti: qiymat obyekt bo'lmasa, uning o'zini qaytaring. typeof null "object" ekanini unutmang.
- Massivni Array.isArray bilan ajrating.
