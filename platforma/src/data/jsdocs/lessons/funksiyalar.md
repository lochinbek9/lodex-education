Bir xil amal dasturning bir necha joyida kerak bo'ladi. **Funksiya** — kodni bir marta yozib, istalgancha chaqirish imkonini beradigan asosiy «g'isht». `alert(...)`, `Number(...)` ham tayyor funksiyalar.

## E'lon qilish

```js run
function salomlash() {
  console.log("Assalomu alaykum!");
}

salomlash(); // chaqiruv
salomlash();
```

Avval `function` so'zi, keyin nom, qavs ichida parametrlar, jingalak qavsda **tana**. E'lonning o'zi hech narsa bajarmaydi, kod faqat chaqirilganda ishlaydi.

## Ichki va tashqi o'zgaruvchilar

Funksiya ichida e'lon qilingan o'zgaruvchi faqat o'sha yerda ko'rinadi. Funksiya esa tashqaridagini ko'radi va o'zgartira ham oladi:

```js run
let ism = "Kamola";

function almashtir() {
  const xabar = "Salom, " + ism;
  ism = "Bobur"; // tashqi o'zgaruvchi o'zgardi
  console.log(xabar); // Salom, Kamola
}

almashtir();
console.log(ism); // Bobur
console.log(typeof xabar); // undefined
```

Ichkarida xuddi shunday nomli o'zgaruvchi e'lon qilinsa, u tashqisini **to'sib qo'yadi** (shadowing), tashqisi o'zgarmaydi.

Hech qaysi funksiya ichida bo'lmagan o'zgaruvchilar **global** deyiladi. Ularni kamaytiring: qaysi funksiya qachon o'zgartirganini kuzatish qiyin.

## Parametrlar

```js run
function xabarYubor(kimdan, matn) {
  console.log(`${kimdan}: ${matn}`);
}
xabarYubor("Aziza", "Salom!"); // Aziza: Salom!
```

**Parametr** — e'londagi nom, **argument** — chaqiruvda berilgan qiymat. Funksiya argumentning **nusxasini** oladi, ichkaridagi o'zgarish tashqariga ta'sir qilmaydi:

```js run
function bezat(matn) {
  matn = `*** ${matn} ***`;
  return matn;
}
const asl = "Diqqat";
console.log(bezat(asl)); // *** Diqqat ***
console.log(asl);        // Diqqat
```

(Obyekt va massivda boshqacha, bu «Havola va nusxa olish» mavzusida.)

### Standart qiymat

Argument berilmasa, parametr `undefined` bo'ladi. Xato chiqmaydi. Standart qiymatni `=` bilan belgilash mumkin:

```js run
function xabar(kimdan, matn = "matn yo'q") {
  console.log(`${kimdan}: ${matn}`);
}
xabar("Aziza");            // Aziza: matn yo'q
xabar("Aziza", undefined); // Aziza: matn yo'q
xabar("Aziza", null);      // Aziza: null
```

Standart qiymat faqat `undefined` uchun ishlaydi, `null` uchun emas. U ifoda ham bo'lishi mumkin va faqat kerak bo'lganda, **har chaqiruvda** qaytadan hisoblanadi. Python'dan farqli o'laroq, `royxat = []` har safar yangi massiv beradi.

## Qiymat qaytarish

`return` natijani chaqirgan joyga qaytaradi va funksiyani shu zahoti tugatadi:

```js run
function maxi(a, b) {
  if (a > b) return a;
  return b;
}
console.log(maxi(3, 8) * 10); // 80
```

`return` bo'lmasa yoki qiymatsiz yozilsa, natija `undefined`:

```js run
function hechNarsa() {}
console.log(hechNarsa()); // undefined
```

Yangi boshlovchilarning keng tarqalgan xatosi — natijani `return` qilish o'rniga `console.log` bilan chiqarish. Unda natijani hisobda ishlatib bo'lmaydi. **Hisoblash va ko'rsatishni ajrating**: funksiya qiymat qaytarsin, uni chiqarishni chaqirgan joy hal qilsin.

> `return` va qiymat orasida yangi satr bo'lmasin: JavaScript `return` dan keyin nuqtali vergul qo'yib, `undefined` qaytaradi. Uzun ifodani qavsga oling: `return ( ... );`

## Nomlash

Funksiya — amal, shuning uchun nomi fe'l bo'ladi va nima qilishini aytadi. Ingliz tilidagi kodda qabul qilingan old qo'shimchalar:

| Boshlanishi | Ma'nosi |
| --- | --- |
| `show...` | Nimanidir ko'rsatadi |
| `get...` | Qiymat qaytaradi |
| `calc...` | Hisoblaydi |
| `create...` | Yaratadi |
| `check...`, `is...`, `has...` | Tekshirib, `true`/`false` qaytaradi |

**Bitta funksiya — bitta ish.** `getAge` yoshni ekranga ham chiqarsa, bu yomon: nom faqat olishni va'da qilyapti. Ikki ish kerak bo'lsa, ikki funksiya yozib, uchinchisida ikkalasini chaqiring.

## Funksiya — izoh o'rnida

Qisqa funksiyalar faqat takrorlanmaslik uchun emas, **tushunarli bo'lish** uchun ham yoziladi. Taqqoslang:

```js run
function tubmi(n) {
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return n > 1;
}

function tublarniChiqar(n) {
  for (let i = 2; i <= n; i++) {
    if (tubmi(i)) console.log(i); // 7
  }
}
tublarniChiqar(10);
```

`tubmi(i)` nomining o'zi nima tekshirilayotganini aytadi. Hech qachon ikkinchi marta chaqirilmasa ham, alohida funksiya bo'lgani ma'qul.

## Rekursiya haqida bir og'iz

Funksiya o'zini ham chaqirishi mumkin: `omil(n) = n * omil(n - 1)`. To'xtash sharti bo'lishi shart. Bu alohida mavzu, keyingi bo'limda keladi.

## Xulosa

- O'zgaruvchi funksiya ichida e'lon qilinsa, tashqaridan ko'rinmaydi.
- Standart qiymat faqat `undefined` da ishlaydi.
- `return` siz funksiya `undefined` qaytaradi.
- Nom — fe'l, vazifa — bitta.

--- task
`daraja(x, n)` funksiyasini yozing: `x` ning `n`-darajasini qaytarsin. `n` — natural son yoki nol. `**` va `Math.pow` ishlatmasdan, sikl bilan yeching. `n` manfiy yoki kasr bo'lsa, `NaN` qaytaring.
--- starter
function daraja(x, n) {

}

console.log(daraja(3, 4), daraja(5, 0));
--- checks
teng(daraja(3, 4), 81, "daraja(3, 4)");
teng(daraja(5, 0), 1, "daraja(5, 0)");
teng(daraja(2, 1), 2, "daraja(2, 1)");
teng(daraja(-2, 3), -8, "daraja(-2, 3)");
tekshir(Number.isNaN(daraja(2, -1)), "daraja(2, -1) NaN qaytarishi kerak");
tekshir(Number.isNaN(daraja(2, 1.5)), "daraja(2, 1.5) NaN qaytarishi kerak");
tekshir(!/\*\*|Math\.pow/.test(kod), "** va Math.pow ishlatmang");
--- solution
function daraja(x, n) {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  let natija = 1;
  for (let i = 0; i < n; i++) {
    natija *= x;
  }
  return natija;
}

console.log(daraja(3, 4), daraja(5, 0));
--- expected
81 1
--- hints
- natija ni 1 dan boshlab, n marta x ga ko'paytiring. n = 0 da sikl ishlamaydi va 1 qoladi.
- Butun sonni Number.isInteger(n) tekshiradi.

--- task
Quyidagi funksiya uch ish qiladi: hisoblaydi, chiqaradi va global o'zgaruvchini o'zgartiradi. Uni qayta yozing: `soliqBilan(narx, foiz)` **faqat** natijani qaytarsin. `foiz` berilmasa, `12` olinsin. Chiqarish funksiyadan tashqarida qolsin.
--- starter
let natija = 0;

function soliqBilan(narx) {
  natija = narx + (narx * 12) / 100;
  console.log("Natija: " + natija);
}

soliqBilan(100000);
--- checks
teng(soliqBilan(100000), 112000, "soliqBilan(100000)");
teng(soliqBilan(100000, 15), 115000, "soliqBilan(100000, 15)");
teng(soliqBilan(100000, 0), 100000, "soliqBilan(100000, 0)");
teng((await ushla(() => soliqBilan(500))).length, 0, "Funksiya ichida chiqarilgan satrlar soni");
teng(chiqish, "Natija: 112000", "Dastur chiqargan matn");
--- solution
function soliqBilan(narx, foiz = 12) {
  return narx + (narx * foiz) / 100;
}

console.log("Natija: " + soliqBilan(100000));
--- expected
Natija: 112000
--- hints
- Standart qiymat parametrlar ro'yxatida yoziladi: foiz = 12.
- foiz || 12 deb yozsangiz, 0 foiz ishlamaydi.
