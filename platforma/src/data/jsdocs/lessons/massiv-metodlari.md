Massivning o'ttizdan ortiq metodi bor. Ularni vazifasiga qarab guruhlasangiz, eslab qolish oson. Har birida bitta savolni bering: **asl massivni o'zgartiradimi?**

## Qo'shish va o'chirish: splice, slice, concat

`splice(boshi, nechta, ...yangilari)` massivni joyida o'zgartiradi va o'chirilganlarni qaytaradi:

```js run
const a = ["Men", "bugun", "JS", "o'rganaman"];
console.log(a.splice(1, 1));        // [ 'bugun' ]
a.splice(1, 0, "har", "kuni");      // hech narsani o'chirmay qo'shish
console.log(a); // [ 'Men', 'har', 'kuni', 'JS', "o'rganaman" ]
```

`slice(boshi, oxiri)` esa nusxa qaytaradi, asl massivga tegmaydi. `concat` ulaydi, yoyish bilan ham yozsa bo'ladi:

```js run
const a = [1, 2, 3, 4];
console.log(a.slice(1, 3)); // [ 2, 3 ]
console.log(a.concat([5]), [...a, 5].length); // [ 1, 2, 3, 4, 5 ] 5
console.log(a.length); // 4
```

## Qidirish

```js run
const xodimlar = [
  { id: 1, ism: "Aziza", maosh: 9 },
  { id: 2, ism: "Bobur", maosh: 6 },
  { id: 3, ism: "Kamola", maosh: 11 },
];
console.log(xodimlar.find(x => x.id === 2).ism);      // Bobur
console.log(xodimlar.findIndex(x => x.maosh > 10));   // 2
console.log(xodimlar.filter(x => x.maosh > 8).length); // 2
console.log(xodimlar.some(x => x.maosh > 10), xodimlar.every(x => x.maosh > 10)); // true false
console.log([1, 2, NaN].includes(NaN), [1, 2, NaN].indexOf(NaN)); // true -1
```

`find` birinchisini qaytaradi (topilmasa `undefined`), `filter` — hammasini, massiv qilib. Oddiy qiymat uchun `includes`.

## Aylantirish: map

Har element uchun funksiya natijasidan yangi massiv:

```js run
const narxlar = [12000, 5000];
console.log(narxlar.map(n => `${n} so'm`)); // [ "12000 so'm", "5000 so'm" ]
console.log(["1", "2", "3"].map(parseInt)); // [ 1, NaN, NaN ]
```

Ikkinchi satr — mashhur tuzoq. `map` funksiyaga uch argument beradi: element, **indeks**, massiv. `parseInt` ikkinchisini sanoq asosi deb oladi. To'g'risi: `.map(Number)` yoki `.map(s => parseInt(s, 10))`.

Natija kerak bo'lmasa, `map` emas, `forEach` yoki `for..of` yozing.

## Saralash: sort

`sort` **joyida** saralaydi va elementlarni **satr** sifatida solishtiradi:

```js run
const sonlar = [1, 15, 2];
console.log(sonlar.sort());                // [ 1, 15, 2 ] — "15" < "2"
console.log(sonlar.sort((a, b) => a - b)); // [ 1, 2, 15 ]
```

Solishtirish funksiyasi manfiy son qaytarsa, `a` oldin; musbat bo'lsa, `b` oldin; nol — teng. Kamayish tartibi: `b - a`. Matn uchun `a.localeCompare(b)`. Bir nechta mezon `||` bilan ulanadi:

```js run
const r = [{ s: "9B", i: "Vali" }, { s: "9A", i: "Zuhra" }, { s: "9A", i: "Ali" }];
r.sort((x, y) => x.s.localeCompare(y.s) || x.i.localeCompare(y.i));
console.log(r.map(x => x.i)); // [ 'Ali', 'Zuhra', 'Vali' ]
```

Asl massivni saqlash uchun yangi metodlar bor: `toSorted`, `toReversed`, `toSpliced`, `with(indeks, qiymat)`:

```js run
const asl = [3, 1, 2];
console.log(asl.toSorted((a, b) => a - b), asl); // [ 1, 2, 3 ] [ 3, 1, 2 ]
console.log(asl.with(0, 99)); // [ 99, 1, 2 ]
```

## Yig'ish: reduce

Massivdan **bitta** qiymat hosil qiladi. Har qadamda oldingi natija keyingisiga uzatiladi:

```js run
const sonlar = [5, 10, 20];
const jami = sonlar.reduce((yigindi, son) => yigindi + son, 0);
console.log(jami); // 35
```

| Qadam | `yigindi` | `son` | Natija |
| --- | --- | --- | --- |
| 1 | 0 | 5 | 5 |
| 2 | 5 | 10 | 15 |
| 3 | 15 | 20 | 35 |

Boshlang'ich qiymatni (`0`) **har doim yozing**: usiz bo'sh massivda xato chiqadi:

```js run error
[].reduce((a, b) => a + b);
```

Natija obyekt ham bo'lishi mumkin, lekin ko'pincha `for..of` tushunarliroq. Guruhlash uchun yangi tayyor metod bor:

```js run
const xaridlar = [{ tur: "non", s: 2 }, { tur: "sut", s: 1 }, { tur: "non", s: 3 }];
const g = Object.groupBy(xaridlar, x => x.tur);
console.log(Object.keys(g), g.non.length); // [ 'non', 'sut' ] 2
```

## Boshqalari

```js run
console.log([1, [2, [3]]].flat(Infinity)); // [ 1, 2, 3 ]
console.log(["a b", "c"].flatMap(s => s.split(" "))); // [ 'a', 'b', 'c' ]
console.log([1, 2, 3].reverse()); // [ 3, 2, 1 ]
console.log(["Ali", "Vali"].join("; ")); // Ali; Vali
```

## Zanjir

```js run
const buyurtmalar = [
  { mijoz: "Aziza", summa: 120, holat: "tolandi" },
  { mijoz: "Bobur", summa: 80, holat: "bekor" },
  { mijoz: "Kamola", summa: 200, holat: "tolandi" },
];
const hisobot = buyurtmalar
  .filter(b => b.holat === "tolandi")
  .toSorted((a, b) => b.summa - a.summa)
  .map(b => `${b.mijoz}: ${b.summa}`);
console.log(hisobot); // [ 'Kamola: 200', 'Aziza: 120' ]
```

## Xulosa

| O'zgartiradi | Yangisini qaytaradi |
| --- | --- |
| `push pop shift unshift` | `slice concat map filter flat` |
| `splice sort reverse fill` | `toSpliced toSorted toReversed with` |

--- task
`statistika(talabalar)` quyidagi obyektni qaytarsin: `ortacha` — o'rtacha ball, `eng` — eng yuqori ballilarning ismi, `otmagan` — 60 dan past ball olganlar ismlari, **ball kamayish** tartibida. Bo'sh ro'yxat uchun `{ ortacha: 0, eng: null, otmagan: [] }`. Asl massiv o'zgarmasin.
--- starter
function statistika(talabalar) {
  return { ortacha: 0, eng: null, otmagan: [] };
}

const guruh = [
  { ism: "Ali", ball: 40 }, { ism: "Zuhra", ball: 95 },
  { ism: "Vali", ball: 55 }, { ism: "Laylo", ball: 70 },
];
console.log(statistika(guruh));
--- checks
const g = [{ ism: "Ali", ball: 40 }, { ism: "Zuhra", ball: 95 }, { ism: "Vali", ball: 55 }, { ism: "Laylo", ball: 70 }];
const nusxa = structuredClone(g);
teng(statistika(g), { ortacha: 65, eng: "Zuhra", otmagan: ["Vali", "Ali"] }, "To'rt talaba");
teng(g, nusxa, "Asl massiv");
teng(statistika([]), { ortacha: 0, eng: null, otmagan: [] }, "Bo'sh ro'yxat");
teng(statistika([{ ism: "A", ball: 0 }]), { ortacha: 0, eng: "A", otmagan: ["A"] }, "Bitta talaba, 0 ball");
--- solution
function statistika(talabalar) {
  if (!talabalar.length) return { ortacha: 0, eng: null, otmagan: [] };

  const saralangan = talabalar.toSorted((a, b) => b.ball - a.ball);
  const jami = talabalar.reduce((s, t) => s + t.ball, 0);
  return {
    ortacha: jami / talabalar.length,
    eng: saralangan[0].ism,
    otmagan: saralangan.filter(t => t.ball < 60).map(t => t.ism),
  };
}

const guruh = [
  { ism: "Ali", ball: 40 }, { ism: "Zuhra", ball: 95 },
  { ism: "Vali", ball: 55 }, { ism: "Laylo", ball: 70 },
];
console.log(statistika(guruh));
--- expected
{ ortacha: 65, eng: 'Zuhra', otmagan: [ 'Vali', 'Ali' ] }
--- hints
- Bir marta ball kamayishi bo'yicha saralasangiz, eng va otmagan ikkalasi ham shundan olinadi.
- sort asl massivni o'zgartiradi, toSorted yoki [...talabalar].sort ishlating.

--- task
`takrorsiz(royxat, kalit)` obyektlar massividan `kalit` xossasi takrorlanganlarini olib tashlasin, har qiymatdan **birinchisi** qolsin. Tartib saqlansin.
--- starter
function takrorsiz(royxat, kalit) {
  return royxat;
}

console.log(takrorsiz([{ id: 1, n: "a" }, { id: 2, n: "b" }, { id: 1, n: "c" }], "id"));
--- checks
teng(takrorsiz([{ id: 1, n: "a" }, { id: 2, n: "b" }, { id: 1, n: "c" }], "id"), [{ id: 1, n: "a" }, { id: 2, n: "b" }], "id bo'yicha");
teng(takrorsiz([{ s: "x" }, { s: "x" }, { s: "y" }], "s"), [{ s: "x" }, { s: "y" }], "s bo'yicha");
teng(takrorsiz([{ id: 1 }, { id: "1" }], "id"), [{ id: 1 }, { id: "1" }], "1 va \"1\" har xil");
teng(takrorsiz([], "id"), [], "Bo'sh massiv");
--- solution
function takrorsiz(royxat, kalit) {
  return royxat.filter((x, i) => royxat.findIndex(y => y[kalit] === x[kalit]) === i);
}

console.log(takrorsiz([{ id: 1, n: "a" }, { id: 2, n: "b" }, { id: 1, n: "c" }], "id"));
--- expected
[ { id: 1, n: 'a' }, { id: 2, n: 'b' } ]
--- hints
- filter ga indeks ham keladi. Element birinchi marta uchraganini findIndex(...) === i bildiradi.
- Kalit nomi o'zgaruvchida: x[kalit].
