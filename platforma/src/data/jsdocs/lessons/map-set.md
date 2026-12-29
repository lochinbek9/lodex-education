Obyekt nomli, massiv tartibli to'plamlar uchun. Lekin ikki vaziyatda ular noqulay: kalit satr **bo'lmasa** va qiymatlar **takrorlanmasligi** kerak bo'lsa. Shular uchun `Map` va `Set` bor.

## Map

Kalit-qiymat to'plami, kaliti **istalgan turda**:

```js run
const m = new Map();
m.set("1", "satr kalit");
m.set(1, "son kalit");
m.set(true, "mantiqiy kalit");
console.log(m.get(1), "/", m.get("1")); // son kalit / satr kalit
console.log(m.size, m.has(false));      // 3 false
m.delete(true);
console.log(m); // Map(2) { '1' => 'satr kalit', 1 => 'son kalit' }
```

Oddiy obyektda `1` va `"1"` bitta kalit bo'lib qolardi. Obyekt ham kalit bo'la oladi:

```js run
const aziza = { ism: "Aziza" };
const tashriflar = new Map([[aziza, 5]]);
console.log(tashriflar.get(aziza)); // 5

const o = {};
o[aziza] = 5;
console.log(Object.keys(o)); // [ '[object Object]' ] — obyekt satrga aylandi
```

`m[kalit] = ...` deb yozmang: bu oddiy xossa qo'shadi, `Map` ma'lumotiga tushmaydi.

`set` map ning o'zini qaytaradi, zanjir qilish mumkin: `m.set("a", 1).set("b", 2)`. Kalitlar solishtirilganda `NaN` o'ziga teng hisoblanadi.

### Aylanish

Tartib — qo'shilgan tartib:

```js run
const savat = new Map([["olma", 3], ["non", 2]]);
for (const [nomi, soni] of savat) console.log(nomi, soni); // non 2
console.log([...savat.keys()], [...savat.values()]); // [ 'olma', 'non' ] [ 3, 2 ]
savat.forEach((soni, nomi) => console.log(nomi)); // olma
```

### Obyekt bilan almashish

```js run
const m = new Map(Object.entries({ til: "uz", mavzu: "tun" }));
console.log(m.get("til")); // uz
console.log(Object.fromEntries(m)); // { til: 'uz', mavzu: 'tun' }
```

### Qachon Map, qachon obyekt?

| Obyekt | Map |
| --- | --- |
| Tuzilishi oldindan ma'lum yozuv: `{ ism, yosh }` | Kalitlar ish paytida paydo bo'ladi |
| JSON'ga to'g'ridan-to'g'ri o'tadi | Ko'p qo'shib-o'chiriladi, `size` kerak |
| | Kalit satr emas yoki foydalanuvchidan keladi |

## Set

Har qiymat faqat bir marta uchraydi:

```js run
const mehmonlar = new Set(["Ali", "Vali", "Ali"]);
mehmonlar.add("Vali").add("Salim");
console.log(mehmonlar.size);        // 3
console.log(mehmonlar.has("Vali")); // true
console.log([...mehmonlar]);        // [ 'Ali', 'Vali', 'Salim' ]
```

Massivda `includes` har safar boshidan qidiradi, `Set.has` esa element soniga deyarli bog'liq emas. Katta ro'yxatda farq juda katta:

```js run
const N = 20000;
const massiv = Array.from({ length: N }, (_, i) => i);
const toplam = new Set(massiv);
let topildi = 0;
for (let i = 0; i < N; i++) if (toplam.has(i + N / 2)) topildi++;
console.log(topildi); // 10000
```

Takrorni olib tashlashning eng qisqa yo'li:

```js run
console.log([...new Set([3, 1, 3, 2, 1])]); // [ 3, 1, 2 ]
```

Obyektlar havola bo'yicha solishtiriladi: ichi bir xil ikki obyekt `Set` da ikkalasi ham qoladi.

### To'plam amallari

Yangi dvigatellarda tayyor metodlar bor: `union`, `intersection`, `difference`, `isSubsetOf`. Eski muhitda qo'lda yoziladi:

```js run
const js = new Set(["Ali", "Laylo"]);
const py = new Set(["Laylo", "Vali"]);
const ikkalasi = new Set([...js].filter(x => py.has(x)));
const hammasi = new Set([...js, ...py]);
console.log([...ikkalasi], hammasi.size); // [ 'Laylo' ] 3
```

## Xulosa

- `Map`: `set get has delete size`, kalit istalgan turda, tartib saqlanadi.
- `Set`: `add has delete size`, takror yo'q.
- `Object.entries` va `Object.fromEntries` — obyekt va `Map` orasidagi ko'prik.

--- task
`anagrammalar(sozlar)` — bir xil harflardan tuzilgan so'zlarni guruhlasin va guruhlar massivini qaytarsin. Katta-kichik harf farqlanmaydi. Guruhlar va ichidagi so'zlar birinchi uchrash tartibida bo'lsin, so'zlar asl holicha qolsin.
--- starter
function anagrammalar(sozlar) {
  const guruhlar = new Map();

  return [];
}

console.log(anagrammalar(["kitob", "olma", "Botik", "mola", "non"]));
--- checks
teng(anagrammalar(["kitob", "olma", "Botik", "mola", "non"]), [["kitob", "Botik"], ["olma", "mola"], ["non"]], "Beshta so'z");
teng(anagrammalar([]), [], "Bo'sh massiv");
teng(anagrammalar(["ab", "ba", "aab"]), [["ab", "ba"], ["aab"]], '["ab", "ba", "aab"]');
--- solution
function anagrammalar(sozlar) {
  const guruhlar = new Map();
  for (const soz of sozlar) {
    const kalit = [...soz.toLowerCase()].sort().join("");
    if (!guruhlar.has(kalit)) guruhlar.set(kalit, []);
    guruhlar.get(kalit).push(soz);
  }
  return [...guruhlar.values()];
}

console.log(anagrammalar(["kitob", "olma", "Botik", "mola", "non"]));
--- expected
[ [ 'kitob', 'Botik' ], [ 'olma', 'mola' ], [ 'non' ] ]
--- hints
- Anagrammalarning harflari saralansa, bir xil satr chiqadi. Shu satr — Map kaliti.
- Har kalitda massiv saqlang, natija — map.values().

--- task
`farq(eski, yangi)` ikki ro'yxatni solishtirib, `{ qoshildi, ochirildi }` qaytarsin. Ikkala ro'yxatda takror bo'lishi mumkin, natijada takror bo'lmasin. 100 000 elementda ham tez ishlasin.
--- starter
function farq(eski, yangi) {
  return { qoshildi: [], ochirildi: [] };
}

console.log(farq(["a", "b", "c"], ["b", "c", "d"]));
--- checks
teng(farq(["a", "b", "c"], ["b", "c", "d"]), { qoshildi: ["d"], ochirildi: ["a"] }, "Oddiy holat");
teng(farq(["a", "a"], ["b", "b"]), { qoshildi: ["b"], ochirildi: ["a"] }, "Takrorli ro'yxatlar");
teng(farq([], []), { qoshildi: [], ochirildi: [] }, "Bo'sh ro'yxatlar");
const A = Array.from({ length: 100000 }, (_, i) => i), B = A.map(x => x + 1);
const t0 = Date.now(), r = farq(A, B);
teng([r.qoshildi, r.ochirildi], [[100000], [0]], "100 000 element");
tekshir(Date.now() - t0 < 1500, "Juda sekin: includes o'rniga Set.has ishlating");
--- solution
function farq(eski, yangi) {
  const e = new Set(eski);
  const y = new Set(yangi);
  return {
    qoshildi: [...y].filter(x => !e.has(x)),
    ochirildi: [...e].filter(x => !y.has(x)),
  };
}

console.log(farq(["a", "b", "c"], ["b", "c", "d"]));
--- expected
{ qoshildi: [ 'd' ], ochirildi: [ 'a' ] }
--- hints
- Ikkala ro'yxatdan Set yasang: takror yo'qoladi va has tez ishlaydi.
- Qo'shilgan — yangida bor, eskida yo'q. O'chirilgan — aksincha.
