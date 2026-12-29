Rasm, ovoz, fayl, tarmoqdan kelgan paket — bularning hammasi **baytlar** ketma-ketligi. JavaScript'da ular uchun alohida turlar bor: `ArrayBuffer` xotirani saqlaydi, «ko'rinishlar» esa uni o'qiydi.

## ArrayBuffer

Belgilangan uzunlikdagi uzluksiz xotira bo'lagi. Boshida nollar bilan to'ladi:

```js run
const bufer = new ArrayBuffer(16);
console.log(bufer.byteLength); // 16
console.log(bufer[0]);         // undefined
```

Bu **massiv emas**: indeks bilan o'qib bo'lmaydi, u ichida nima borligini bilmaydi. Ma'noni ko'rinish beradi.

## Ko'rinishlar (typed array)

Bir xil 16 bayt — 16 ta kichik son yoki 4 ta katta son bo'lishi mumkin:

```js run
const bufer = new ArrayBuffer(16);
const bayt = new Uint8Array(bufer);
const son = new Uint32Array(bufer);
console.log(bayt.length, son.length); // 16 4

son[0] = 1000;
console.log(bayt.slice(0, 4)); // Uint8Array(4) [ 232, 3, 0, 0 ]
```

1000 = 3·256 + 232. Ikkala ko'rinish **bitta xotiraga** qaraydi, biridagi o'zgarish ikkinchisida ko'rinadi.

| Tur | Element | Oraliq |
| --- | --- | --- |
| `Uint8Array` | 1 bayt | 0 … 255 |
| `Uint8ClampedArray` | 1 bayt | 0 … 255, chegaraga siqiladi |
| `Int8Array` | 1 bayt | −128 … 127 |
| `Uint16Array`, `Int16Array` | 2 bayt | 65 536 xil qiymat |
| `Uint32Array`, `Int32Array` | 4 bayt | ≈ 4,3 mlrd |
| `BigInt64Array`, `BigUint64Array` | 8 bayt | `BigInt` |
| `Float32Array`, `Float64Array` | 4 va 8 bayt | Kasr sonlar |

## Yaratish yo'llari

```js run
const massivdan = new Uint8Array([10, 20, 30]);
const uzunlikdan = new Uint16Array(3);
console.log(massivdan, uzunlikdan.byteLength); // Uint8Array(3) [ 10, 20, 30 ] 6

const qismi = new Uint8Array(massivdan.buffer, 1, 2); // bufer, siljish, uzunlik
qismi[0] = 99;
console.log(massivdan[1]); // 99
```

Har typed array'da `buffer`, `byteOffset`, `byteLength` xossalari bor.

## Sig'magan qiymat

Katta son yozilsa xato bo'lmaydi, faqat **pastki bitlar** qoladi:

```js run
const a = new Uint8Array(2);
a[0] = 256;
a[1] = 257;
console.log(a); // Uint8Array(2) [ 0, 1 ]

const c = new Uint8ClampedArray([300, -5]);
console.log(c); // Uint8ClampedArray(2) [ 255, 0 ]
```

`Uint8ClampedArray` rang bilan ishlashda (`canvas`) qulay: yorug'lik 255 dan oshsa oq bo'lib qoladi, qoraga aylanib ketmaydi.

## Metodlari

`map`, `filter`, `find`, `reduce`, `slice`, `for...of` ishlaydi. `push`, `splice`, `concat` yo'q: uzunlik o'zgarmaydi. Qo'shimcha ikkitasi:

- `a.set(boshqasi, joy)` — boshqa massivdan nusxalash;
- `a.subarray(boshi, oxiri)` — `slice` kabi, lekin **nusxa olmaydi**, o'sha xotiraga yangi ko'rinish beradi.

```js run
const a = new Uint8Array([1, 2, 3, 4]);
a.subarray(1, 3).fill(0);
console.log(a); // Uint8Array(4) [ 1, 0, 0, 4 ]
```

## DataView

Fayl sarlavhasida turli o'lchamdagi maydonlar aralash keladi. `DataView` istalgan joydan istalgan turni o'qiydi:

```js run
const bufer = new Uint8Array([255, 255, 0, 1]).buffer;
const d = new DataView(bufer);
console.log(d.getUint8(0), d.getUint16(0), d.getInt16(0)); // 255 65535 -1
console.log(d.getUint16(2), d.getUint16(2, true)); // 1 256
```

Oxirgi argument — **baytlar tartibi**. Sukut bo'yicha katta qism oldin (big-endian), `true` bilan kichik qism oldin (little-endian). Tarmoq protokollari ko'proq birinchisini, Windows formatlari (BMP, WAV) ikkinchisini ishlatadi. Typed array'lar esa kompyuterning o'z tartibida ishlaydi, shuning uchun fayl formatlariga `DataView` ishonchliroq.

## Xulosa

- `ArrayBuffer` — xotira, typed array va `DataView` — uni o'qish usuli.
- Uzunlik o'zgarmaydi, sig'magan qiymat kesiladi.
- Format o'qishda `DataView` va baytlar tartibiga e'tibor.

--- task
`birlashtir(massivlar)` bir nechta `Uint8Array` ni bittaga qo'shsin (kirish massivlari o'zgarmasin). `pngOlchami(baytlar)` PNG fayl boshidan eni va bo'yini o'qisin: birinchi 8 bayt imzo `137 80 78 71 13 10 26 10`, eni 16-bayt, bo'yi 20-baytdan, ikkalasi `Uint32`, katta qism oldin. Imzo mos kelmasa yoki 24 baytdan kam bo'lsa `null`, aks holda `{ eni, boyi }`. Berilgan `Uint8Array` kattaroq buferning **ichida** joylashgan bo'lishi mumkin.
--- starter
function birlashtir(massivlar) {

}

function pngOlchami(baytlar) {

}

const imzo = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
const boshi = new Uint8Array([0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 3, 32, 0, 0, 2, 88]);
const fayl = birlashtir([imzo, boshi]);
console.log(fayl?.length, fayl && pngOlchami(fayl));
--- checks
const a = new Uint8Array([1, 2]), b = new Uint8Array([3]);
const r = birlashtir([a, b, new Uint8Array(0)]);
tekshir(r instanceof Uint8Array, "birlashtir Uint8Array qaytarmadi");
teng([...r], [1, 2, 3], "birlashtir natijasi");
r[0] = 9; teng(a[0], 1, "Kirish massivi o'zgarmasin");
teng(birlashtir([]).length, 0, "Bo'sh ro'yxat");
const png = [137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 3, 32, 0, 0, 2, 88];
teng(pngOlchami(new Uint8Array(png)), { eni: 800, boyi: 600 }, "pngOlchami natijasi");
teng(pngOlchami(new Uint8Array([7, 7, 7, ...png]).subarray(3)), { eni: 800, boyi: 600 }, "Katta bufer ichidagi ko'rinish");
teng(pngOlchami(new Uint8Array([1, ...png.slice(1)])), null, "Noto'g'ri imzo");
teng(pngOlchami(new Uint8Array(png.slice(0, 20))), null, "Qisqa fayl");
--- solution
function birlashtir(massivlar) {
  const natija = new Uint8Array(massivlar.reduce((n, m) => n + m.length, 0));
  let joy = 0;
  for (const m of massivlar) {
    natija.set(m, joy);
    joy += m.length;
  }
  return natija;
}

function pngOlchami(baytlar) {
  const IMZO = [137, 80, 78, 71, 13, 10, 26, 10];
  if (baytlar.length < 24 || !IMZO.every((x, i) => baytlar[i] === x)) return null;
  const d = new DataView(baytlar.buffer, baytlar.byteOffset, baytlar.byteLength);
  return { eni: d.getUint32(16), boyi: d.getUint32(20) };
}

const imzo = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
const boshi = new Uint8Array([0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 3, 32, 0, 0, 2, 88]);
const fayl = birlashtir([imzo, boshi]);
console.log(fayl?.length, fayl && pngOlchami(fayl));
--- expected
24 { eni: 800, boyi: 600 }
--- hints
- Avval umumiy uzunlikni hisoblab, yangi massiv yarating, keyin set(m, joy) bilan ko'chiring.
- DataView ga baytlar.buffer ni byteOffset bilan bering, aks holda katta buferning boshidan o'qiydi.
- getUint32 sukut bo'yicha katta qism oldin o'qiydi, PNG ga aynan shu kerak.
