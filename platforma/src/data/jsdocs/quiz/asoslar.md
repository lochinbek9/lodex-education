## salom-dunyo
Bu teg sahifada nima qiladi?
`<script src="a.js">alert("Salom")</script>`
+ Faqat `a.js` ni bajaradi
- Avval `a.js`, keyin `alert` ni bajaradi
- Faqat `alert` ni bajaradi, fayl yuklanmaydi
- `a.js` topilmasa, uning o'rniga `alert` ni bajaradi
> `src` bo'lsa, teg ichidagi kod e'tiborga olinmaydi. Ikkalasi kerak bo'lsa, ikkita teg yoziladi.

## salom-dunyo
`<head>` dagi skript sahifadagi tugmani topa olmayapti. Eng to'g'ri tuzatish?
+ Tegga `defer` qo'shish
- Tegga `type="text/javascript"` qo'shish
- Faylni boshqa saytdan yuklash
- Skriptni ikki marta ulash
> `defer` bilan skript HTML to'liq o'qilgandan keyin bajariladi, tugma esa bu paytda bor bo'ladi.

## kod-tuzilishi
Bu funksiya nima qaytaradi?
```js nocheck
function f() {
  return
    42;
}
```
+ `undefined`
- `42`
- `null`
- Hech narsa, sintaksis xatosi chiqadi
> `return` dan keyingi yangi satr nuqtali vergul hisoblanadi, `42` ga navbat yetmaydi.

## kod-tuzilishi
Nuqtali vergulsiz kodda qaysi satr oldingisiga yopishib qoladi?
+ `[1, 2].forEach(f)`
- `let x = 1`
- `const y = 2`
- `if (x) f()`
> `[` yoki `(` bilan boshlangan satr oldingi ifodaning davomi deb o'qiladi.

## use-strict
Fayl `console.log(1); "use strict"; x = 5;` dan iborat. Nima bo'ladi?
+ `x` global o'zgaruvchi bo'lib yaratiladi
- `ReferenceError`: `x` e'lon qilinmagan
- Fayl umuman bajarilmaydi
- `x = 5` jimgina o'tkazib yuboriladi
> Ko'rsatma faylning eng boshida emas, shuning uchun u oddiy satr. Qat'iy rejim yoqilmaydi.

## use-strict
Qaysi joyda `"use strict"` yozish ortiqcha?
+ Modul ichida
- Oddiy `<script>` faylida
- Eski kutubxona faylining boshida
- Alohida oddiy funksiya boshida
> Modul va klass kodi har doim qat'iy rejimda ishlaydi.

## ozgaruvchilar
Qaysi satr xato beradi?
```js nocheck
const royxat = [1];
royxat.push(2);   // A
royxat[0] = 9;    // B
royxat = [];      // C
```
+ Faqat C
- Faqat A
- A va B
- Uchalasi ham
> `const` nomni qotiradi. Massivning ichini o'zgartirish mumkin, nomga yangi qiymat berish mumkin emas.

## ozgaruvchilar
Nega `var` o'rniga `let` tavsiya qilinadi?
+ `let` blok chegarasini hisobga oladi
- `let` xotirani ikki marta kam egallaydi
- `var` yangi brauzerlardan olib tashlangan
- `let` qiymat turini o'zgartirishga ruxsat bermaydi
> `var` faqat funksiya chegarasini biladi: `{ var x = 1 }` dan keyin ham `x` ko'rinadi.

## malumot-turlari
`typeof null` nima qaytaradi va nega?
+ `"object"`, bu tilning eski xatosi
- `"null"`, chunki u alohida tur
- `"undefined"`, chunki qiymat yo'q
- `"object"`, chunki `null` bo'sh obyekt
> `null` alohida primitiv tur. `"object"` javobi ilk versiyadagi xato, eski kodni buzmaslik uchun qoldirilgan.

## malumot-turlari
`0.1 + 0.2 === 0.3` natijasi `false`. Pul bilan ishlaganda qanday yo'l tutgan ma'qul?
+ Tiyinni butun son qilib saqlash
- Hamma narxni satrda saqlash
- `===` o'rniga `==` yozish
- Hisobdan oldin sonni `bigint` ga aylantirib, kasr qismini saqlash
> Butun sonlar aniq saqlanadi. `bigint` da kasr qismi yo'q, `==` esa sonlarni xuddi shunday solishtiradi.

## muloqot
Foydalanuvchi `prompt` da «Bekor qilish» ni bosdi. Natija nima?
+ `null`
- `""`
- `undefined`
- `false`
> Bo'sh satr hech narsa yozmay OK bosilganda chiqadi. `false` esa `confirm` ga tegishli.

## muloqot
Foydalanuvchi ikkala savolga 5 deb javob berdi. Nima chiqadi?
```js nocheck
console.log(prompt("a?") + prompt("b?"));
```
+ `55`
- `10`
- `NaN`
- `"5 5"`
> `prompt` satr qaytaradi, `+` esa ikki satrni ulaydi. Hisoblash uchun `Number(...)` kerak.

## tur-ozgartirish
Qaysi qiymat mantiqiy kontekstda **rost**?
+ `"0"`
- `0`
- `""`
- `NaN`
> Bo'sh bo'lmagan har qanday satr rost, hatto `"0"` va `" "` ham.

## tur-ozgartirish
`Number(null)` va `Number(undefined)` natijalari qanday?
+ `0` va `NaN`
- `NaN` va `0`
- `0` va `0`
- `NaN` va `NaN`
> `null` — «bo'sh», songa aylanganda nol. `undefined` esa noma'lum qiymat, natijasi `NaN`.

## operatorlar
Nima chiqadi?
```js
console.log(1 + 2 + "3" + 4);
```
+ `334`
- `10`
- `1234`
- `37`
> Chapdan o'ngga: `1 + 2` — 3, `3 + "3"` — `"33"`, unga `4` ulanadi.

## operatorlar
`let a = 5; let b = a++;` dan keyin `a` va `b` nechaga teng?
+ `a` — 6, `b` — 5
- `a` — 5, `b` — 6
- `a` — 6, `b` — 6
- `a` — 5, `b` — 5
> `a++` eski qiymatni qaytaradi, keyin o'zgaruvchini oshiradi.

## taqqoslash
Nega `"10" < "9"` rost?
+ Satrlar belgima-belgi solishtiriladi
- `"10"` ikki belgi, uzun satr har doim kichik
- Ikkalasi `NaN` ga aylanadi
- `<` satrlarda teskari ishlaydi
> Birinchi belgilar `"1"` va `"9"`, `"1"` kichik. Son sifatida solishtirish uchun avval `Number` kerak.

## taqqoslash
`x == null` qaysi qiymatlarda rost bo'ladi?
+ Faqat `null` va `undefined`
- Faqat `null`
- `null`, `0` va `""`
- Hamma yolg'on qiymatlarda
> `==` da `null` faqat `undefined` ga va o'ziga teng. `0` va `""` bilan natija `false`.

## shartlar
Qoldiq `0` bo'lganda ham xabar chiqishi kerak. Qaysi shart to'g'ri?
+ `if (qoldiq !== undefined)`
- `if (qoldiq)`
- `if (!!qoldiq)`
- `if (qoldiq == true)`
> `0` yolg'on qiymat, shuning uchun `if (qoldiq)` uni «yo'q» deb hisoblaydi.

## shartlar
`ball` 90 ga teng. Nima chiqadi?
```js
const ball = 90;
if (ball >= 56) console.log("qoniqarli");
else if (ball >= 86) console.log("a'lo");
```
+ `qoniqarli`
- `a'lo`
- Ikkalasi ketma-ket
- Hech narsa
> Birinchi mos shart bajariladi, qolganlari tekshirilmaydi. Katta chegara oldin turishi kerak edi.

## mantiqiy-operatorlar
`null || 0 || "" ` ifodasi nima qaytaradi?
+ `""`
- `null`
- `0`
- `false`
> Rost qiymat topilmasa, `||` oxirgi operandni asl holida qaytaradi.

## mantiqiy-operatorlar
`a || b && c` qanday o'qiladi?
+ `a || (b && c)`
- `(a || b) && c`
- Tashqi qavs bo'lmasa, sintaksis xatosi
- Chapdan o'ngga, ustuvorlik teng
> `&&` ning ustuvorligi `||` dan baland.

## nullish
`const ovoz = 0;` bo'lsa, `ovoz || 50` va `ovoz ?? 50` nechaga teng?
+ `50` va `0`
- `0` va `50`
- `50` va `50`
- `0` va `0`
> `||` nolni yolg'on deb almashtiradi, `??` esa faqat `null` va `undefined` ni.

## nullish
`a && b ?? c` nima beradi?
+ Sintaksis xatosi
- `(a && b) ?? c` natijasi
- `a && (b ?? c)` natijasi
- Har doim `c`
> `??` ni `&&` va `||` bilan qavssiz aralashtirish taqiqlangan.

## sikllar
Sikl tanasi necha marta bajariladi?
```js nocheck
let n = 0;
do { n++; } while (n > 5);
console.log(n);
```
+ Bir marta
- Hech marta
- Olti marta
- Cheksiz
> `do..while` avval tanani bajaradi, keyin shartni tekshiradi. `1 > 5` yolg'on, sikl tugaydi.

## sikllar
Ichma-ich ikki siklning ikkalasidan ham birdan chiqish kerak. Qaysi usul ishlaydi?
+ Tashqi siklga belgi qo'yib, `break belgi`
- Ichki siklda oddiy `break`
- Ichki siklda ikki marta ketma-ket `break; break;`
- Ichki siklda `continue`
> Oddiy `break` faqat eng ichki siklni to'xtatadi. Funksiya ichida `return` ham mos.

## switch
Nima chiqadi?
```js nocheck
switch (1) {
  case 1: console.log("a");
  case 2: console.log("b"); break;
  case 3: console.log("c");
}
```
+ `a` va `b`
- Faqat `a`
- `a`, `b` va `c`
- Faqat `b`
> Birinchi `case` da `break` yo'q, bajarish keyingisiga o'tib ketadi va u yerdagi `break` da to'xtaydi.

## switch
`switch (prompt("Son?"))` ichida `case 3:` hech qachon ishlamayapti. Nega?
+ `prompt` satr beradi, solishtirish esa `===`
- `switch` faqat satrlar bilan ishlaydi
- `case` da son yozish taqiqlangan
- `prompt` natijasini `switch` ichida o'qib bo'lmaydi
> `"3" === 3` yolg'on. `switch (Number(...))` yoki `case "3":` yozish kerak.

## funksiyalar
`function f(x = 5) { return x; }` bo'lsa, `f(null)` nima qaytaradi?
+ `null`
- `5`
- `undefined`
- `0`
> Standart qiymat faqat `undefined` uchun ishlaydi, `null` esa berilgan qiymat hisoblanadi.

## funksiyalar
`return` yozilmagan funksiyaning natijasi nima?
+ `undefined`
- `null`
- `0`
- Oxirgi satr qiymati
> JavaScript oxirgi ifodani o'zi qaytarmaydi, `return` ochiq yozilishi kerak.

## funksiya-ifodalari
`const natija = hisobla;` satrida qavs yozilmagan. `natija` da nima turadi?
+ Funksiyaning o'zi
- Funksiya natijasi
- `undefined`
- Funksiya nomi, satr ko'rinishida
> Qavssiz nom funksiyaga murojaat, chaqiruv emas. Natija uchun `hisobla()` yoziladi.

## funksiya-ifodalari
Qaysi funksiyani u yozilgan satrdan **yuqorida** chaqirish mumkin?
+ `function f() {}`
- `const f = function () {}`
- `const f = () => {}`
- Hech qaysisini
> Funksiya e'loni skript boshlanishidan oldin tayyorlanadi. Ifoda esa o'z satrida yaratiladi.

## strelkali-funksiyalar
Nima chiqadi?
```js
const f = (a, b) => { a + b };
console.log(f(2, 3));
```
+ `undefined`
- `5`
- `{ a: 5 }`
- `NaN`
> Jingalak qavsli tanada natija o'zi qaytmaydi, `return` kerak.

## strelkali-funksiyalar
Obyekt qaytaradigan strelka qanday yoziladi?
+ `x => ({ x })`
- `x => { x }`
- `x => { x: x }`
- `x => [{ x }]`
> Qavssiz `{` funksiya tanasi deb tushuniladi. Oddiy qavs uni ifodaga aylantiradi.

## takrorlash
Qaysi juftlik `==` bilan **teng**, `===` bilan esa **teng emas**?
+ `0` va `""`
- `null` va `0`
- `NaN` va `NaN`
- `"a"` va `"b"`
> `""` songa aylansa, nol. `null` esa `==` da faqat `undefined` ga teng, `NaN` hech narsaga teng emas.
