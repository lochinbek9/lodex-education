JavaScript bo'yicha texnik suhbat odatda uch qismdan iborat: kod nima chiqarishini aytish, kichik funksiya yozish va qaroringizni tushuntirish. Savollar cheksizdek ko'rinadi, aslida o'nga yaqin mavzu aylanib keladi. Ularning hammasini kursda o'tdingiz. Bu yerda jamlaymiz va tez-tez so'raladigan ikki masalani yechamiz.

## Nima so'raladi

| Savol | Aslida nimani tekshiradi | Mavzu |
| --- | --- | --- |
| Sikldagi `var` va `setTimeout` | Ko'rinish sohasi, yopilma | [Yopilma](/javascript/yopilma) |
| Metodni o'zgaruvchiga oldim, `this` yo'qoldi | `this` chaqiruvda aniqlanishi | [Metodlar va this](/javascript/metodlar-this) |
| `Promise` va `setTimeout` tartibi | Mikrovazifa va makrovazifa | [Hodisalar sikli](/javascript/hodisalar-sikli) |
| `debounce` ni yozing | Yopilma, taymer, `this` ni uzatish | [Dekoratorlar](/javascript/dekoratorlar) |
| `Promise.all` ni yozing | Promise'lar holati va tartib | [Promise API](/javascript/promise-api) |
| Bir vaqtda ko'pi bilan N ta so'rov | Asinxron oqimni boshqarish | quyida, 1-mashq |
| Ikki obyekt tengmi | Rekursiya, turlar, chekka holatlar | quyida, 2-mashq |
| `class` siz meros | Prototip zanjiri | [Prototip merosi](/javascript/prototip-merosi) |
| 1000 qatorli ro'yxatda bosish | Hodisalarni topshirish | [Delegatsiya](/javascript/delegatsiya) |

## Bajarilish tartibi

Bu savol deyarli har suhbatda bor. Javobni yodlamang, qoidani ayting: avval oddiy kod, keyin **hamma** mikrovazifalar, undan keyin bitta makrovazifa.

```js run
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3")).then(() => console.log("4"));
(async () => {
  console.log("5");
  await null;
  console.log("6");
})();
console.log("7");
```

Natija: `1 5 7 3 6 4 2`. Ikki joyda adashiladi. `async` funksiya birinchi `await` gacha **darhol** ishlaydi, shuning uchun 5 raqami 7 dan oldin. 4 esa 6 dan keyin: ikkinchi `then` navbatga faqat birinchisi bajarilgach qo'shiladi.

## Yo'qolgan this

```js run
const ustoz = {
  ism: "Aziza",
  oddiy() { return this?.ism; },
};

const f = ustoz.oddiy;
console.log(ustoz.oddiy()); // Aziza
console.log(f.call({ ism: "Bobur" })); // Bobur
console.log(f.bind(ustoz).call({ ism: "Bobur" })); // Aziza — bind dan keyin call ta'sir qilmaydi
console.log((0, ustoz.oddiy) === f); // true — nuqta yo'qolsa, this ham yo'qoladi
```

Javobni bitta gap bilan boshlang: «`this` funksiya yozilgan joyda emas, chaqirilgan paytda aniqlanadi, strelka esa uni tashqaridan oladi».

## Parallel ishlarni cheklash

100 ta rasmni yuklash kerak. `for` ichida `await` ularni **birma-bir** yuklaydi, `Promise.all` esa yuztasini **birdaniga**. Birinchisi sekin, ikkinchisi serverni ham, telefon xotirasini ham qiynaydi. O'rtadagi yo'l: N ta «ishchi» umumiy navbatdan ish oladi.

```js run
const kut = ms => new Promise(r => setTimeout(r, ms));
const ishlar = ["a", "b", "c", "d"];
let keyingi = 0;

async function ishchi(nomi) {
  while (keyingi < ishlar.length) {
    const ish = ishlar[keyingi++];
    await kut(20);
    console.log(`${nomi}: ${ish}`);
  }
}

Promise.all([ishchi("1"), ishchi("2")]).then(() => console.log("tugadi")); // tugadi
```

`keyingi++` da ikki ishchi bitta ishni olib qolmaydimi? Yo'q: JavaScript bitta oqimda ishlaydi, `await` bo'lmagan joyda uni hech kim bo'la olmaydi. Buni suhbatda aytish kod yozishdan kam baholanmaydi.

## Tenglik nega qiyin

`JSON.stringify(a) === JSON.stringify(b)` birinchi yechim sifatida keladi. Uning teshiklarini **o'zingiz** ayting:

```js run
const j = JSON.stringify;
console.log(j({ a: 1, b: 2 }) === j({ b: 2, a: 1 })); // false — tartib boshqa, mazmun bir xil
console.log(j({ a: undefined }) === j({})); // true — xossa yo'qoldi
console.log(j([NaN]) === j([null])); // true — ikkalasi ham null
```

Undan tashqari u halqali obyektda xato beradi, `Map` ni esa `{}` ga aylantiradi.

## Qanday ishlash kerak

1. **Savolni aniqlashtiring.** «Kirish bo'sh bo'lishi mumkinmi? Xato chiqsa, qolganlari davom etsinmi? Natija tartibi muhimmi?»
2. **Misol keltiring**: oddiy, bo'sh va chekka holat.
3. **Yechimni so'z bilan ayting**, keyin yozing.
4. Sodda ishlaydigan variantdan boshlang, keyin yaxshilang.
5. **Qo'lda yurgizib chiqing**, o'zgaruvchilar qiymatini ayting.
6. Murakkabligini baholang: massivda `includes` har safar boshidan qidiradi, `Set.has` esa yo'q.

Bilmasangiz, taxmin qilayotganingizni ochiq ayting: «Aniq eslolmayman, hujjatdan tekshirardim, menimcha bunday». Ishonch bilan aytilgan noto'g'ri javob bundan yomonroq.

## Qisqa savollar

- **`==` va `===`?** Birinchisi turlarni o'giradi. Amalda `===`, istisno: `x == null` bir yo'la `undefined` ni ham tekshiradi.
- **`null` va `undefined`?** `undefined` — qiymat berilmagan, `null` — ataylab bo'sh qoldirilgan.
- **Yopilma nima?** Funksiya va u yaratilgan joydagi o'zgaruvchilar. Hisoblagich, debounce, maxfiy holat shunga tayanadi.
- **`let`, `const`, `var`?** `var` blokni tan olmaydi va e'londan oldin `undefined` beradi, qolgan ikkitasi xato beradi.
- **`map` va `forEach`?** `map` yangi massiv qaytaradi. Natijasi kerak bo'lmasa, `map` yozmang.
- **Sayoz va chuqur nusxa?** `{ ...o }` ichki obyektlarning havolasini ko'chiradi, `structuredClone(o)` hammasini nusxalaydi, lekin funksiyani qabul qilmaydi.
- **XSS nima?** Birovning matni sahifada kod bo'lib ishlashi. Himoyasi: `textContent`, ishonchsiz HTML uchun tozalagich.

## Keyingi qadam

Imtihondan oldin 1–3-loyihalarni o'zingizcha kengaytirib, GitHub'ga joylang. Suhbatda «men yozgan loyiha» deb ko'rsatiladigan kod istalgan nazariy javobdan ishonchliroq.

--- task
`parallel(ishlar, n)` ni yozing. `ishlar` — promise qaytaradigan funksiyalar massivi. Bir vaqtda ko'pi bilan `n` tasi ishlasin, biri tugashi bilan navbatdagisi boshlansin. Natijalar **`ishlar` tartibida** massiv bo'lib qaytsin. Birortasi xato bersa, umumiy promise o'sha xato bilan rad etilsin va **yangi ish boshlanmasin**. Bo'sh massivda `[]`. Funksiya oddiy qiymat qaytarsa yoki darhol xato tashlasa ham to'g'ri ishlasin. `n` musbat butun son bo'lmasa, `RangeError`. Berilgan massivni o'zgartirmang.
--- starter
async function parallel(ishlar, n) {

}

const kut = ms => new Promise(r => setTimeout(r, ms));
const yukla = (nom, ms) => async () => {
  await kut(ms);
  console.log(`${nom} tayyor`);
  return nom;
};
parallel([yukla("a", 60), yukla("b", 20), yukla("c", 20)], 2).then(x => console.log(x));
--- checks
const uxla = ms => new Promise(r => setTimeout(r, ms));
let faol = 0, kop = 0, boshlangan = [];
const ish = (i, ms, xato) => async () => { boshlangan.push(i); kop = Math.max(kop, ++faol); await uxla(ms); faol--; if (xato) throw xato; return i; };
const olti = [50, 10, 30, 10, 20, 10].map((ms, i) => ish(i, ms));
teng(await parallel(olti, 2), [0, 1, 2, 3, 4, 5], "n = 2 da natijalar tartibi");
teng([kop, olti.length, boshlangan.length], [2, 6, 6], "[bir vaqtda eng ko'pi, massiv uzunligi, boshlangan ishlar]");
kop = 0; const t0 = performance.now(); await parallel([ish(0, 90), ish(1, 30), ish(2, 30), ish(3, 30)], 2);
tekshir(performance.now() - t0 < 135, "Bitta ish tugashi bilan keyingisi boshlansin: ishlarni n tadan guruhlab kutmang");
kop = 0; teng([await parallel([ish(0, 5), ish(1, 5)], 10), kop], [[0, 1], 2], "n ishlar sonidan katta bo'lganda [natija, bir vaqtda]");
kop = 0; await parallel([ish(0, 5), ish(1, 5), ish(2, 5)], 1); teng(kop, 1, "n = 1 da bir vaqtda ishlagani");
teng(await parallel([], 3), [], "Bo'sh massiv");
teng(await parallel([() => 5, () => undefined, async () => null], 2), [5, undefined, null], "Oddiy qiymat qaytaradigan funksiyalar");
boshlangan = []; const e1 = new Error("buzildi"); let ushlandi;
try { await parallel([ish(0, 40), ish(1, 10, e1), ish(2, 10), ish(3, 10), ish(4, 10)], 2); } catch (e) { ushlandi = e; }
tekshir(ushlandi === e1, "Ishning xatosi tashqariga o'zgarmasdan chiqsin"); await uxla(90);
teng(boshlangan, [0, 1], "Xatodan keyin boshlangan ishlar");
let darhol; try { await parallel([() => { throw e1; }, ish(9, 5)], 1); } catch (e) { darhol = e; } tekshir(darhol === e1, "Darhol tashlangan xato ham rad etilgan promise bo'lib chiqsin");
for (const n of [0, -1, 1.5, "2", undefined]) { let nom = "xato chiqmadi"; try { await parallel([], n); } catch (e) { nom = e.name; } teng(nom, "RangeError", `n = ${String(n)} bo'lganda`); }
--- solution
async function parallel(ishlar, n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new RangeError("n musbat butun son bo'lsin");
  }
  const natijalar = new Array(ishlar.length);
  let keyingi = 0, toxtadi = false;

  async function ishchi() {
    while (!toxtadi && keyingi < ishlar.length) {
      const i = keyingi++;
      try {
        natijalar[i] = await ishlar[i]();
      } catch (e) {
        toxtadi = true;
        throw e;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(n, ishlar.length) }, ishchi));
  return natijalar;
}

const kut = ms => new Promise(r => setTimeout(r, ms));
const yukla = (nom, ms) => async () => {
  await kut(ms);
  console.log(`${nom} tayyor`);
  return nom;
};
parallel([yukla("a", 60), yukla("b", 20), yukla("c", 20)], 2).then(x => console.log(x));
--- expected
b tayyor
c tayyor
a tayyor
[ 'a', 'b', 'c' ]
--- hints
- Navbat uchun massivni kesmang: umumiy keyingi o'zgaruvchisi yetadi. Har ishchi const i = keyingi++ bilan o'z ishini oladi.
- Natijani push bilan emas, natijalar[i] ga yozing: tugash tartibi boshqacha bo'ladi.
- Bitta ishchi xatoga uchrasa, boshqalari buni bilishi kerak: umumiy bayroq qo'ying va sikl shartida tekshiring.
--- task
`birXil(a, b)` ni yozing: u ikki qiymatni **ichigacha** solishtirib, `true` yoki `false` qaytarsin.

- Oddiy qiymatlar `===` kabi, lekin `NaN` o'ziga teng.
- Obyekt va massiv: o'z xossalari soni, nomlari va qiymatlari bir xil, tartibi ahamiyatsiz. `{ a: undefined }` va `{}` teng emas. Massiv oddiy obyektga teng emas.
- `Date` vaqti bo'yicha, `Map` kalit va qiymati bo'yicha (kalitlar `===`, qiymatlar ichigacha), `Set` elementlari bo'yicha (`===`) solishtiriladi.
- Prototipi har xil obyektlar teng emas. Funksiyalar faqat o'ziga teng.
- Halqali obyekt dasturni qulatmasin: tuzilishi bir xil halqalar teng.
--- starter
function birXil(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

console.log(birXil({ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 }));
console.log(birXil({ a: undefined }, {}));
--- checks
const T = (a, b, nima) => { teng(birXil(a, b), true, nima); teng(birXil(b, a), true, `${nima}, o'rni almashganda`); };
const F = (a, b, nima) => { teng(birXil(a, b), false, nima); teng(birXil(b, a), false, `${nima}, o'rni almashganda`); };
T(5, 5, "5 va 5"); T("a", "a", "Bir xil satrlar"); T(NaN, NaN, "NaN va NaN"); T(0, -0, "0 va -0"); T(null, null, "null va null");
F(5, "5", '5 va "5"'); F(null, undefined, "null va undefined"); F(null, {}, "null va {}"); F(0, false, "0 va false");
T({ a: 1, b: { c: [1, { d: 2 }] } }, { b: { c: [1, { d: 2 }] }, a: 1 }, "Tartibi boshqa obyektlar"); F({ a: { b: 1 } }, { a: { b: 2 } }, "Ichida farqi bor obyektlar");
F({ a: undefined }, {}, "{ a: undefined } va {}"); F({ a: undefined }, { b: undefined }, "Nomi boshqa undefined xossalar"); F([1, 2], [1, 2, 3], "Uzunligi boshqa massivlar"); F([], {}, "[] va {}"); F([1], { 0: 1 }, "[1] va { 0: 1 }");
T(new Date(5), new Date(5), "Bir xil sanalar"); F(new Date(5), new Date(6), "Har xil sanalar"); T(new Date(NaN), new Date(NaN), "Ikki yaroqsiz sana");
T(new Map([["a", { x: 1 }], ["b", 2]]), new Map([["b", 2], ["a", { x: 1 }]]), "Tartibi boshqa Map"); F(new Map([["a", 1]]), new Map([["a", 2]]), "Qiymati boshqa Map"); F(new Map([["a", undefined]]), new Map([["b", undefined]]), "Kaliti boshqa Map");
T(new Set([1, 2]), new Set([2, 1]), "Tartibi boshqa Set"); F(new Set([1, 2]), new Set([1, 3]), "Har xil Set"); F(new Set(), new Map(), "Bo'sh Set va Map");
class A { x = 1; } F(new A(), { x: 1 }, "Klass obyekti va oddiy obyekt"); T(new A(), new A(), "Bitta klassning ikki obyekti");
const f = () => 1; T(f, f, "Funksiya o'ziga"); F(f, () => 1, "Matni bir xil ikki funksiya");
const h1 = { n: 1 }, h2 = { n: 1 }, h3 = { n: 2 }; h1.o = h1; h2.o = h2; h3.o = h3; T(h1, h2, "Bir xil halqali obyektlar"); F(h1, h3, "Qiymati boshqa halqali obyektlar");
const u = { q: 1 }; T({ a: u, b: u }, { a: { q: 1 }, b: { q: 1 } }, "Bitta obyekt ikki joyda ishlatilganda"); F([u, u], [{ q: 1 }, { q: 2 }], "Takror ishlatilgan obyekt va boshqa qiymat");
--- solution
function birXil(a, b, juftlar = new Map()) {
  if (a === b || (Number.isNaN(a) && Number.isNaN(b))) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;

  if (juftlar.get(a)?.has(b)) return true;
  if (!juftlar.has(a)) juftlar.set(a, new Set());
  juftlar.get(a).add(b);

  if (a instanceof Date) return birXil(a.getTime(), b.getTime());
  if (a instanceof Set) return a.size === b.size && [...a].every(x => b.has(x));
  if (a instanceof Map) {
    return a.size === b.size && [...a].every(([k, v]) => b.has(k) && birXil(v, b.get(k), juftlar));
  }
  const nomlar = Object.keys(a);
  return nomlar.length === Object.keys(b).length
    && nomlar.every(k => Object.hasOwn(b, k) && birXil(a[k], b[k], juftlar));
}

console.log(birXil({ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 }));
console.log(birXil({ a: undefined }, {}));
--- expected
true
false
--- hints
- Tartib: avval === va NaN, keyin biri obyekt bo'lmasa false, keyin prototiplar. Shundan so'nggina turlarga ajrating.
- Xossalar sonini solishtirib, keyin har nomni Object.hasOwn bilan tekshiring. Faqat qiymatni solishtirsangiz, undefined xossa yo'q xossadan ajralmaydi.
- Halqa uchun solishtirilayotgan juftlarni uchinchi argumentda olib yuring. Juft yana uchrasa, true qaytaring: farq bo'lsa, uni birinchi solishtirish topadi.
