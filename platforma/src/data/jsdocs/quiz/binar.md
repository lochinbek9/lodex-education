## arraybuffer
Nima chiqadi?
```js
const b = new ArrayBuffer(8);
console.log(new Uint8Array(b).length, new Uint32Array(b).length);
```
+ `8 2`
- `8 8`
- `8 4`
- `1 4`
> `Uint32Array` da har element 4 bayt, 8 baytga ikkitasi sig'adi.

## arraybuffer
Nima chiqadi?
```js
const a = new Uint8Array(1);
a[0] = 258;
console.log(a[0]);
```
+ `2`
- `255`
- `258`
- `0`
> Faqat pastki 8 bit qoladi: 258 − 256 = 2. Chegaraga siqish `Uint8ClampedArray` da.

## text-decoder
Matn tarmoqdan bo'laklab kelmoqda. Kirill harflari buzilmasligi uchun nima kerak?
+ Bitta dekoder va `{ stream: true }`
- Har bo'lakka yangi `TextDecoder` yaratish
- Har bo'lakni `fatal: true` bilan alohida o'qish
- Bo'laklarni satrga aylantirib, keyin `join("")` qilish
> Belgi baytlari ikki bo'lakka bo'linishi mumkin, `stream` tugallanmagan baytlarni eslab turadi.

## text-decoder
Nima chiqadi?
```js
console.log("иш".length, new TextEncoder().encode("иш").length);
```
+ `2 4`
- `2 2`
- `4 4`
- `4 2`
> Kirill harfi UTF-8 da 2 bayt, satrda esa bitta birlik.

## blob
`URL.createObjectURL(blob)` dan keyin nega `revokeObjectURL` chaqiriladi?
+ Blob xotiradan bo'shashi uchun
- Havola boshqa saytlarda ham ochilishi uchun
- Fayl kompyuterga oxirigacha yozilib bo'lishi uchun
- Blob turi va hajmi serverga to'g'ri yuborilishi uchun
> Havola bor ekan, Blob o'chirilmaydi va sahifa yopilguncha xotirada qoladi.

## blob
Nima chiqadi?
```js
const b = new Blob(["salom", "!"], { type: "text/plain" });
console.log(b.slice(0, 2).size, b.size);
```
+ `2 6`
- `2 2`
- `5 6`
- `2 4`
> `slice` yangi Blob beradi, asli o'zgarmaydi.

## fayl-oqish
`accept="image/*"` qo'yilgan maydon haqida qaysi gap to'g'ri?
+ Faqat tanlash oynasini filtrlaydi
- Rasm bo'lmagan faylni brauzer umuman qabul qilmaydi
- Tanlangan rasmni avtomatik kichraytirib beradi
- Server tomonidagi tekshiruvning o'rnini bosadi
> Foydalanuvchi baribir boshqa fayl tanlashi mumkin, kodda va serverda tekshirish shart.

## fayl-oqish
Fayl matnini yangi kodda o'qishning eng qisqa yo'li qaysi?
+ `await fayl.text()`
- `JSON.parse(fayl)`
- `fayl.toString("utf-8")`
- `new FileReader(fayl).result`
> `File` — `Blob` ning davomi, `text()` promise qaytaradi.
