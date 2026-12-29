## obyektlar
Nima chiqadi?
```js
const k = "narx";
const m = { narx: 100 };
console.log(m.k, m[k]);
```
+ `undefined 100`
- `100 100`
- `100 undefined`
- `narx 100`
> `m.k` aynan `"k"` nomli xossani qidiradi. O'zgaruvchidagi kalit uchun kvadrat qavs kerak.

## obyektlar
Xossa bor, lekin qiymati `undefined`. Uning borligini nima to'g'ri aniqlaydi?
+ `"x" in o`
- `o.x !== undefined`
- `Boolean(o.x)`
- `typeof o.x === "object"`
> `in` qiymatga emas, kalitning borligiga qaraydi.

## obyektlar
`Object.keys({ b: 1, 2: 1, a: 1, 1: 1 })` qanday tartibda qaytadi?
+ `1, 2, b, a`
- `b, 2, a, 1`
- `1, 2, a, b`
- `b, a, 1, 2`
> Butun songa o'xshash kalitlar o'sish tartibida oldinga chiqadi, qolganlari qo'shilgan tartibda.

## obyekt-nusxasi
Nima chiqadi?
```js
const a = { ichki: { n: 1 } };
const b = { ...a };
b.ichki.n = 5;
console.log(a.ichki.n);
```
+ `5`
- `1`
- `undefined`
- Xato, chunki `a` — `const`
> Yoyish yuza nusxa oladi: `ichki` ikkala obyektda bitta. Chuqur nusxa uchun `structuredClone` kerak.

## obyekt-nusxasi
`{ a: 1 } === { a: 1 }` nega `false`?
+ Bular ikki alohida obyekt
- Obyektlarga `===` qo'llab bo'lmaydi
- Ichidagi sonlar solishtirilmagan
- `const` bilan e'lon qilinmagan
> Obyektlar havola bo'yicha solishtiriladi, ichi hisobga olinmaydi.

## obyekt-nusxasi
`structuredClone` qaysi obyektda xato beradi?
+ Metodi bor obyektda
- Ichida sana bor obyektda
- O'ziga ishora qiladigan obyektda
- Ichma-ich massivlari bor obyektda
> Funksiyalarni ko'chirib bo'lmaydi. Sana, `Map`, `Set` va halqali havolalar esa muammosiz.

## axlat-yiguvchi
Ikki obyekt bir-biriga ishora qiladi, lekin boshqa hech kim ularga murojaat qila olmaydi. Ular o'chiriladimi?
+ Ha, ildizdan ularga yo'l yo'q
- Yo'q, har birida kamida bitta havola bor
- Faqat ikkalasi ham `null` qilinsa
- Faqat sahifa yopilganda
> Havola soni emas, ildizdan yetib borish mumkinligi hal qiladi.

## axlat-yiguvchi
Qaysi holat xotira sizishiga olib keladi?
+ To'xtatilmagan `setInterval`
- Funksiya ichidagi katta massiv
- `null` qilinmagan mahalliy o'zgaruvchi
- `const` bilan e'lon qilingan obyekt
> Taymer funksiyasi va u ko'radigan qiymatlar to'xtatilguncha yashaydi. Mahalliy o'zgaruvchilar funksiya tugagach o'zi yo'qoladi.

## metodlar-this
`const f = hisob.malumot; f();` qat'iy rejimda. Metod ichida `this` nimaga teng?
+ `undefined`
- `hisob`
- `f`
- Bo'sh obyektga
> `this` chaqiruvda nuqtadan oldingi obyekt. Bu yerda nuqta yo'q.

## metodlar-this
Metod ichidagi `map` callbackida obyektning xossasi kerak. Qaysi yozuv `this` ni saqlaydi?
+ `x => this.nomi + x`
- `function (x) { return this.nomi + x; }`
- `function map(x) { return this.nomi + x; }`
- Hech qaysisi, `this` callbackda ishlamaydi
> Strelkaning o'z `this` i yo'q, uni metoddan oladi.

## konstruktor-new
`new F()` chaqirilganda birinchi nima bo'ladi?
+ Yangi bo'sh obyekt yaratiladi
- Funksiya tanasi bajariladi
- `this` qaytariladi
- `F` ning nusxasi olinadi
> Tartib: bo'sh obyekt, keyin tana, oxirida `this` qaytadi.

## konstruktor-new
Konstruktor oxirida `return 5;` yozilgan. `new F()` nima beradi?
+ Yaratilgan obyektni
- `5` sonini
- `undefined`
- `TypeError`
> Primitiv qaytarilsa, e'tiborga olinmaydi. Obyekt qaytarilsa, `this` o'rniga o'sha olinadi.

## ixtiyoriy-zanjir
`mijoz` — `{}`. Qaysi ifoda xato beradi?
+ `mijoz.manzil.shahar`
- `mijoz.manzil?.shahar`
- `mijoz?.manzil?.shahar`
- `mijoz.manzil`
> `mijoz.manzil` — `undefined`, uning xossasini `?.` siz o'qib bo'lmaydi.

## ixtiyoriy-zanjir
Nega hamma nuqtani `?.` ga almashtirish yomon odat?
+ Haqiqiy xatolar yashirinib qoladi
- Kod bir necha marta sekinlashadi
- `?.` faqat birinchi darajada ishlaydi
- Natija har doim `null` bo'lib qoladi
> Bo'lishi shart bo'lgan qiymat yo'qolsa, dastur jim davom etadi va sababini topish qiyinlashadi.

## symbol
`Symbol("id") === Symbol("id")` natijasi?
+ `false`
- `true`
- `TypeError`
- `undefined`
> Har chaqiruv yangi qiymat yaratadi, matn faqat tavsif. Umumiy symbol uchun `Symbol.for("id")`.

## symbol
Symbol kalitli xossa qaysi amalda **saqlanib qoladi**?
+ `{ ...obyekt }`
- `JSON.stringify(obyekt)`
- `Object.keys(obyekt)`
- `for (k in obyekt)`
> Yoyish va `Object.assign` symbol kalitlarni ham ko'chiradi, qolgan uchtasi ularni o'tkazib yuboradi.

## obyekt-primitiv
Sahifada `Salom, [object Object]` chiqdi. Sababi nima?
+ Obyektning o'zi satrga aylangan
- Obyekt bo'sh bo'lgan
- Obyekt `null` ga teng bo'lgan
- Shablon satr noto'g'ri yozilgan
> Xossasi o'rniga obyekt berilgan: `${mijoz}` emas, `${mijoz.ism}` kerak edi.

## obyekt-primitiv
Ikki `Date` ayirmasi nima beradi?
+ Millisekundlar sonini
- Kunlar sonini
- Yangi `Date` obyektini
- Ulangan ikki satrni
> `-` songa aylantiradi, sana esa millisekund bo'ladi. `+` bo'lsa, ikki satr ulanardi.
