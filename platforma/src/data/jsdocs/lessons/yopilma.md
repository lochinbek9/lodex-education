Funksiya tashqi o'zgaruvchini ko'radi. Lekin funksiya boshqa joyda, ancha keyin chaqirilsa-chi? Qaysi qiymatni oladi? Javob — **leksik muhit** va **yopilma** (closure).

## Blok ko'rinishi

`let` va `const` faqat o'z bloki ichida yashaydi:

```js run error
{
  const xabar = "Salom";
}
console.log(xabar);
```

`if`, `for`, `while` tanasi ham shunday. `for (let i ...)` dagi `i` sikldan tashqarida yo'q.

## Birinchi yopilma

```js run
function sanagichYarat() {
  let son = 0;
  return function () {
    return ++son;
  };
}
const sanagich = sanagichYarat();
console.log(sanagich(), sanagich(), sanagich()); // 1 2 3
const boshqasi = sanagichYarat();
console.log(boshqasi()); // 1
```

`sanagichYarat` allaqachon tugagan, ammo `son` yo'qolmadi. Ikkinchi sanagichda esa o'zining alohida `son` i bor. Nega?

## Leksik muhit

Har bajarilayotgan blok, funksiya va butun skriptning yashirin obyekti bor — **leksik muhit**. U ikki qismdan iborat:

1. shu joydagi lokal o'zgaruvchilar;
2. **tashqi** muhitga havola.

O'zgaruvchi kerak bo'lsa, avval o'z muhitidan, topilmasa tashqisidan, keyin yana tashqisidan qidiriladi. Global muhitda ham bo'lmasa — `ReferenceError`.

Asosiy qoida: **funksiya qayerda yaratilgan bo'lsa, o'sha yerning muhitini eslab qoladi** (yashirin `[[Environment]]` xossasida). Qayerda chaqirilgani ahamiyatsiz.

Sanagich misolida:

1. `sanagichYarat()` chaqirildi — yangi muhit: `{ son: 0 }`.
2. Ichki funksiya yaratildi va shu muhitga havolani oldi.
3. `sanagich()` chaqirilganda `son` o'z muhitida yo'q, tashqisidan topiladi va **o'sha yerda** o'zgaradi.
4. Ikkinchi `sanagichYarat()` — butunlay yangi muhit.

**Yopilma** — tashqi o'zgaruvchilarini eslab qolgan funksiya. JavaScriptda deyarli hamma funksiya shunday.

O'zgaruvchining **hozirgi** qiymati o'qiladi, yaratilgan paytdagisi emas:

```js run
let ism = "Aziza";
const salom = () => `Salom, ${ism}`;
ism = "Bobur";
console.log(salom()); // Salom, Bobur
```

## Nima uchun kerak?

**Yashirin holat.** Tashqaridan `son` ga tegib bo'lmaydi:

```js run
function hisobYarat(boshlangich = 0) {
  let balans = boshlangich;
  return {
    qosh(s) { if (s > 0) balans += s; return balans; },
    get balans() { return balans; },
  };
}
const h = hisobYarat(100);
h.qosh(50);
h.balans = 1e9;         // hech narsa o'zgarmaydi
console.log(h.balans);  // 150
```

**Sozlangan funksiya.** Bir umumiy funksiyadan bir necha maxsusini yasash:

```js run
const oraliqda = (a, b) => x => x >= a && x <= b;
const boyicha = maydon => (x, y) => (x[maydon] > y[maydon] ? 1 : -1);
console.log([3, 7, 12, 5].filter(oraliqda(4, 10))); // [ 7, 5 ]
const kishilar = [{ i: "Vali", y: 30 }, { i: "Ali", y: 40 }];
console.log(kishilar.sort(boyicha("i"))[0].i); // Ali
```

## Sikldagi yopilma

`for (let ...)` da har qadam uchun yangi muhit yaratiladi, shuning uchun har funksiya o'z `i` sini eslaydi:

```js run
const f = [];
for (let i = 0; i < 3; i++) f.push(() => i);
console.log(f.map(x => x())); // [ 0, 1, 2 ]

const g = [];
let j = 0;
while (j < 3) { g.push(() => j); j++; }
console.log(g.map(x => x())); // [ 3, 3, 3 ] — hammasida bitta j
```

Ikkinchisini tuzatish uchun sikl ichida nusxa oling: `const k = j; g.push(() => k)`.

## O'lik zona

O'zgaruvchi muhitda blok **boshidan** bor, lekin e'lon satrigacha «ishga tushmagan» holatda turadi. Shuning uchun tashqi nomdoshi ham ko'rinmaydi:

```js run error
const x = 1;
{
  console.log(x);
  const x = 2;
}
```

## Xotira

Muhit unga yo'l bor ekan, xotirada qoladi. Yopilma katta ma'lumotni ushlab tursa va o'zi biror joyda saqlansa (hodisa ishlovchisi, taymer), ma'lumot ham tozalanmaydi. Kerak bo'lmaganda ishlovchi va taymerlarni olib tashlang.

## Xulosa

- Funksiya **yaratilgan** joyining muhitini eslaydi.
- Har chaqiruv yangi muhit yaratadi.
- Yopilma yashirin holat va sozlangan funksiyalar uchun ishlatiladi.

--- task
`birMarta(f)` yangi funksiya qaytarsin: birinchi chaqiruvda `f` ishlaydi, keyingilarida `f` qayta ishlamaydi va **birinchi natija** qaytadi. `f` ning natijasi `undefined` bo'lsa ham qayta chaqirilmasin.
--- starter
function birMarta(f) {
  return f;
}

const ulan = birMarta(() => {
  console.log("Ulanmoqda...");
  return "ulandi";
});
console.log(ulan());
console.log(ulan());
--- checks
let n = 0;
const g = birMarta((a, b) => { n++; return a + b; });
teng([g(2, 3), g(10, 10), n], [5, 5, 1], "[birinchi, ikkinchi, chaqiruvlar soni]");
let m = 0;
const u = birMarta(() => { m++; });
u(); u(); u();
teng(m, 1, "undefined qaytargan funksiya chaqiruvlari soni");
const p = birMarta(() => 1), q = birMarta(() => 2);
teng([p(), q()], [1, 2], "Ikki mustaqil funksiya");
--- solution
function birMarta(f) {
  let boldi = false;
  let natija;
  return (...args) => {
    if (!boldi) {
      boldi = true;
      natija = f(...args);
    }
    return natija;
  };
}

const ulan = birMarta(() => {
  console.log("Ulanmoqda...");
  return "ulandi";
});
console.log(ulan());
console.log(ulan());
--- expected
Ulanmoqda...
ulandi
ulandi
--- hints
- Tashqi funksiyada ikki o'zgaruvchi: bajarildimi va natija.
- Natijaning undefined ekaniga qarab tekshirmang, alohida bayroq tuting.

--- task
Kod uchta tugma uchun funksiya yaratmoqchi, lekin hammasi bir xil javob beryapti. `for..of` yoki `forEach` ga o'tmay, `while` siklini saqlab, xatoni tuzating.
--- starter
function tugmalar(nomlar) {
  const natija = [];
  let i = 0;
  while (i < nomlar.length) {
    natija.push(() => `${i + 1}: ${nomlar[i]}`);
    i++;
  }
  return natija;
}

const [birinchi] = tugmalar(["Saqlash", "Bekor", "Yopish"]);
console.log(birinchi());
--- checks
teng(tugmalar(["A", "B", "C"]).map(f => f()), ["1: A", "2: B", "3: C"], "Uch tugma");
teng(tugmalar([]), [], "Bo'sh ro'yxat");
tekshir(/while/.test(kod), "while siklini saqlang");
--- solution
function tugmalar(nomlar) {
  const natija = [];
  let i = 0;
  while (i < nomlar.length) {
    const j = i;
    natija.push(() => `${j + 1}: ${nomlar[j]}`);
    i++;
  }
  return natija;
}

const [birinchi] = tugmalar(["Saqlash", "Bekor", "Yopish"]);
console.log(birinchi());
--- expected
1: Saqlash
--- hints
- Hamma funksiya bitta i ni ko'radi, sikl tugaganda u nomlar.length ga teng.
- Sikl tanasida const j = i; e'lon qiling: har qadamda yangi blok muhiti yaratiladi.
