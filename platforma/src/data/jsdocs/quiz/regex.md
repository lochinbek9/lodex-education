## regex-kirish
Nima chiqadi?
```js
console.log("abc".match(/x/g));
```
+ `null`
- `[]`
- `undefined`
- `false`
> Hech narsa topilmasa, `g` bilan ham `null` qaytadi.

## regex-kirish
Nima chiqadi?
```js
console.log("a-b-c".replace(/-/, "+"));
```
+ `a+b-c`
- `a+b+c`
- `a-b+c`
- `a-b-c`
> `g` bo'lmasa, faqat birinchisi almashadi.

## belgi-sinflari
Nima chiqadi?
```js
console.log("tel: 90-12".replace(/\D/g, ""));
```
+ `9012`
- `tel: -`
- `90-12`
- `tel9012`
> `\D` — raqam bo'lmagan har qanday belgi, hammasi o'chdi.

## belgi-sinflari
`/a.c/` qaysi satrga mos **kelmaydi**?
+ `"ac"`
- `"abc"`
- `"a c"`
- `"a.c"`
> Nuqta bitta belgi bo'lishini talab qiladi.

## regex-unicode
Istalgan alifbo harfini topish uchun nima yoziladi?
+ `/\p{L}/u`
- `/\p{L}/`
- `/\w/u`
- `/[a-zа-я]/i`
> `\p{...}` faqat `u` yoki `v` bilan ishlaydi, `[а-я]` da esa `қ`, `ғ`, `ў` yo'q.

## regex-unicode
Nima chiqadi?
```js
console.log(/^.$/.test("😀"), /^.$/u.test("😀"));
```
+ `false true`
- `true true`
- `true false`
- `false false`
> Emoji ikki birlikdan iborat, uni bitta belgi deb faqat `u` ko'radi.

## langarlar
Nima chiqadi?
```js
console.log(/\d{4}/.test("yil 20267"), /^\d{4}$/.test("20267"));
```
+ `true false`
- `false false`
- `true true`
- `false true`
> Langarsiz `test` ichidan mos bo'lakni topsa ham yetadi.

## langarlar
`"ab".replace(/$/, "!")` natijasi qanday?
+ `ab!`
- `a!`
- `!`
- `!ab`
> `$` belgi emas, joy: hech narsa o'chmaydi, oxiriga qo'shiladi.

## kop-qator
Nima chiqadi?
```js
console.log("a1\nb2".match(/\d$/gm).length, "a1\nb2".match(/\d$/g).length);
```
+ `2 1`
- `1 2`
- `2 2`
- `1 1`
> `m` bilan `$` har qator oxiriga mos keladi.

## kop-qator
Foydalanuvchi qiymatini tekshirishda `/^\d+$/m` nega xavfli?
+ Bitta mos qator bo'lsa, butun matn o'tadi
- `m` bayrog'i raqam o'rniga harflarni ham oladi
- Uzun matnda qidiruv juda sekin ishlab ketadi
- Yangi qatorlar matndan o'chirilib, ma'nosi buziladi
> `"12\nkod"` satri ham tekshiruvdan o'tib ketadi.

## soz-chegarasi
Nima chiqadi?
```js
console.log("java javascript".match(/\bjava\b/g).length);
```
+ `1`
- `2`
- `0`
- `3`
> `javascript` da `java` dan keyin harf keladi, chegara yo'q.

## soz-chegarasi
`/\bкитоб\b/.test("китоб")` nega `false`?
+ `\b` faqat lotin harf, raqam va `_` ni taniydi
- Kirill harflarini regexda umuman yozib bo'lmaydi
- So'z yolg'iz turgani uchun chegara topilmaydi
- `g` bayrog'isiz qidiruv ikkinchi harfdan boshlanadi
> Buning o'rniga `(?<!\p{L})китоб(?!\p{L})` va `u`.

## ekranlash
Nima chiqadi?
```js
console.log(new RegExp("\d+").test("123"));
```
+ `false`
- `true`
- `SyntaxError`
- `null`
> Satrda `"\d"` oddiy `d` ga aylanadi. `"\\d+"` kerak.

## ekranlash
Foydalanuvchi yozgan matnni namunaga qo'shishdan oldin nima qilinadi?
+ Maxsus belgilari ekranlanadi
- Boshiga `^`, oxiriga `$` qo'shiladi
- `encodeURIComponent` bilan kodlanadi
- `JSON.stringify` bilan qo'shtirnoqqa olinadi
> Aks holda `c++` xato beradi, nuqta esa har belgiga mos keladi.

## toplamlar
Nima chiqadi?
```js
console.log("a-b_c".match(/[^\w]/g).join());
```
+ `-`
- `_`
- `-,_`
- `a,b,c`
> `_` belgisi `\w` ga kiradi, chiziqcha esa yo'q.

## toplamlar
`[+-*]` nega noto'g'ri?
+ O'rtadagi `-` oraliq deb tushuniladi
- `+` va `*` to'plam ichida ekranlanishi shart
- To'plamda uchta maxsus belgi birga turolmaydi
- Kvadrat qavs ichida `*` doim takrorni bildiradi
> Chiziqchani chetga qo'ying: `[+*-]`.

## miqdor
Nima chiqadi?
```js
console.log("1 22 333 4444".match(/\b\d{2,3}\b/g).join());
```
+ `22,333`
- `22,333,444`
- `1,22,333`
- `333,4444`
> `\b` tufayli `4444` ning bir qismi olinmaydi.

## miqdor
`/^\d*$/.test("")` natijasi qanday?
+ `true`, chunki `*` nol martaga ham rozi
- `false`, chunki satrda birorta ham raqam yo'q
- `null`, chunki qidiradigan matn mavjud emas
- `SyntaxError`, chunki `*` dan oldin son kerak
> Bo'sh qiymat o'tmasligi kerak bo'lsa, `+` yoziladi.

## ochkoz-dangasa
Nima chiqadi?
```js
console.log("<a><b>".match(/<.+>/)[0]);
```
+ `<a><b>`
- `<a>`
- `<b>`
- `a`
> `.+` ochko'z: oxirigacha olib, keyin orqaga qaytadi.

## ochkoz-dangasa
`"[^"]*"` namunasi `".*?"` dan nimasi bilan ishonchliroq?
+ Qo'shtirnoq chegarasidan chiqa olmaydi
- Faqat harflarni olib, raqamlarni tashlab ketadi
- Bir vaqtda ham birlik, ham juft qo'shtirnoqni topadi
- `g` bayrog'i bo'lmasa ham hamma mosliklarni qaytaradi
> Dangasa miqdor keyingi shart bajarilmasa, baribir cho'zilib ketadi.

## guruhlar
Nima chiqadi?
```js
console.log("2026-12".replace(/(\d+)-(\d+)/, "$2.$1"));
```
+ `12.2026`
- `2026.12`
- `$2.$1`
- `12-2026`
> `$1` va `$2` — birinchi va ikkinchi qavs topgan matn.

## guruhlar
Hamma mosliklarni **guruhlari bilan** qaysi metod beradi?
+ `matn.matchAll(/.../g)`
- `matn.match(/.../g)`
- `matn.search(/.../g)`
- `matn.split(/.../g)`
> `match` `g` bilan guruhlarni tashlab yuboradi.

## orqaga-havola
Nima chiqadi?
```js
console.log("12 33 45 77".match(/(\d)\1/g).join());
```
+ `33,77`
- `12,33,45,77`
- `3,7`
- `33`
> `\1` namunani emas, birinchi guruh topgan **matnni** takrorlaydi.

## orqaga-havola
Almashtiriladigan matnda birinchi guruh qanday yoziladi?
+ `$1`
- `\1`
- `\k<1>`
- `(1)`
> `\1` namunaning ichida ishlatiladi.

## yoki
Nima chiqadi?
```js
console.log("JavaScript".match(/Java|JavaScript/)[0]);
```
+ `Java`
- `JavaScript`
- `Script`
- `null`
> Birinchi mos variant olinadi, uzunini oldinga yozish kerak.

## yoki
`/^jpg|png$/` nimani bildiradi?
+ `jpg` bilan boshlanadi yoki `png` bilan tugaydi
- Butun satr yo `jpg`, yo `png` ga teng bo'ladi
- Satrda `jpg` va `png` ikkalasi ham uchraydi
- `jpg` dan keyin darhol `png` kelishi kerak bo'ladi
> To'liq moslik uchun qavs kerak: `/^(?:jpg|png)$/`.

## oldinga-orqaga
Nima chiqadi?
```js
console.log("5kg 7m 9kg".match(/\d(?=kg)/g).join());
```
+ `5,9`
- `5kg,9kg`
- `7`
- `5,7,9`
> Qarash shartni tekshiradi, lekin `kg` natijaga kirmaydi.

## oldinga-orqaga
`$` belgisidan keyin turgan sonni belgining o'zisiz olish uchun nima yoziladi?
+ `/(?<=\$)\d+/`
- `/(?=\$)\d+/`
- `/(?<!\$)\d+/`
- `/(?:\$)\d+/`
> `(?<=...)` — oldida bo'lsin, `(?<!...)` — bo'lmasin, `(?:...)` esa belgini natijaga qo'shadi.

## halokatli-qaytish
Qaysi namuna halokatli qaytishga olib kelishi mumkin?
+ `/^(\w+\s?)*$/`
- `/^\w+(\s\w+)*$/`
- `/^[\w\s]*$/`
- `/^\w{1,50}$/`
> Takror ichida takror bor va ajratgich ixtiyoriy: bitta so'zni juda ko'p usulda bo'lish mumkin.

## halokatli-qaytish
Bunday xatoni testda ko'rish uchun qanday matn kerak?
+ Uzun, deyarli mos, oxirida buzilgan
- Qisqa va namunaga to'liq mos keladigan
- Bo'sh satr yoki faqat bitta bo'shliqdan iborat
- Uzun va boshidanoq umuman mos kelmaydigan
> Moslik topilsa, dvigatel to'xtaydi. Hamma yo'llarni faqat oxiridagi xato sinatadi.

## yopishqoq
Nima chiqadi?
```js
const re = /a/g;
console.log(re.test("a"), re.test("a"));
```
+ `true false`
- `true true`
- `false true`
- `false false`
> `g` bilan `lastIndex` saqlanadi, ikkinchi qidiruv satr oxiridan boshlanadi.

## yopishqoq
`y` bayrog'i `g` dan nimasi bilan farq qiladi?
+ Faqat aynan `lastIndex` joyidan qidiradi
- `lastIndex` ni har doim nolda ushlab turadi
- Matnni oxiridan boshiga qarab ko'rib chiqadi
- Bir vaqtda bir nechta satrdan birga qidira oladi
> `g` esa mos joy topilguncha oldinga ketaveradi.

## regex-metodlari
Nima chiqadi?
```js
console.log("1+2-3".split(/([+-])/).length);
```
+ `5`
- `3`
- `2`
- `6`
> Qavsga olingan ajratgichlar natijada qoladi: 1, +, 2, −, 3.

## regex-metodlari
Nima chiqadi?
```js
console.log("a1b2".replace(/\d/g, n => n * 2));
```
+ `a2b4`
- `a1b2`
- `a11b22`
- `aNaNbNaN`
> Funksiya har moslikda chaqiriladi va yangi matnni qaytaradi.
