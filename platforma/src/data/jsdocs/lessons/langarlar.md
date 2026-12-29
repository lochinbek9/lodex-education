`^` va `$` — **langarlar**. Ular belgiga emas, **joyga** mos keladi: `^` — matn boshi, `$` — matn oxiri.

## Boshi va oxiri

```js run
const manzil = "https://lodex.uz";
console.log(/^https/.test(manzil), /uz$/.test(manzil)); // true true
console.log(/^lodex/.test(manzil)); // false
```

Oddiy holatda `startsWith` va `endsWith` ham yetadi. Langarlar namuna ichida boshqa shartlar bilan birga kerak bo'ladi.

## To'liq moslik

Eng muhim qo'llanishi — satr **butunlay** namunaga mosligini tekshirish. `test` qidiradi, tekshirmaydi: langarsiz namuna ichidagi bir bo'lakni topsa ham `true` beradi:

```js run
console.log(/\d\d:\d\d/.test("vaqt 12:34 yoki 99")); // true
console.log(/^\d\d:\d\d$/.test("vaqt 12:34 yoki 99")); // false
console.log(/^\d\d:\d\d$/.test("12:34")); // true
```

Forma maydonlarini tekshirishda ikki langar unutilsa, noto'g'ri qiymat o'tib ketadi. Bu eng ko'p uchraydigan regex xatosi va ba'zan xavfsizlik teshigi: `/lodex\.uz/` namunasi `lodex.uz.yovuz.com` ni ham qabul qiladi.

## HTML'dagi pattern

`<input pattern="\d{4}">` atributida langarlar **kerak emas**: brauzer namunani o'zi to'liq moslikka tekshiradi.

## Langar uzunlikka ega emas

Langarlar hech qanday belgini «yemaydi». Shuning uchun `replace(/^/, "> ")` matn boshiga qo'shimcha qo'yadi, hech narsani o'chirmaydi:

```js run
console.log("salom".replace(/^/, "> "));  // > salom
console.log("salom".replace(/$/, "!"));   // salom!
console.log(/^$/.test(""), /^$/.test(" ")); // true false
```

`/^$/` — bo'sh satr. Faqat bo'shliqdan iborat satrni ham qamrash uchun `/^\s*$/`.

## $ va oxirgi yangi qator

JavaScript'da `m` bayrog'isiz `$` faqat matnning eng oxiri. Python va PHP'da u oxirgi `\n` dan oldin ham mos keladi. Bir tildan ikkinchisiga namuna ko'chirganda shuni yodda tuting.

## Xulosa

- `^` — boshi, `$` — oxiri, ikkalasi ham belgi emas, joy.
- To'liq tekshirish: `/^...$/`.
- `/^$/` — bo'sh satr.

--- task
Tekshiruvchi funksiyalar yozing, hammasi `true`/`false` qaytarsin va **butun** satrni tekshirsin. `rang(s)` — `#a1B2c3` ko'rinishidagi olti xonali rang. `mashina(s)` — toshkentcha davlat raqami: `01 A 123 BC` (ikki raqam, katta harf, uch raqam, ikki katta harf, orasida bittadan bo'shliq). `ichkiHavola(s)` — `https://lodex.uz` bilan boshlanib, undan keyin **yo hech narsa, yo `/`** kelgan manzil.
--- starter
function rang(s) {

}

function mashina(s) {

}

function ichkiHavola(s) {

}

console.log(rang("#a1B2c3"), mashina("01 A 123 BC"), ichkiHavola("https://lodex.uz/kurslar"));
--- checks
for (const [s, j] of [["#a1B2c3", true], ["#a1b2c", false], ["#a1b2c3d", false], ["a1b2c3", false], ["#g1b2c3", false], ["rang #a1b2c3", false]]) teng(rang(s), j, `rang(${JSON.stringify(s)})`);
for (const [s, j] of [["01 A 123 BC", true], ["01 a 123 BC", false], ["01A123BC", false], ["01 A 123 BCD", false], ["101 A 123 BC", false]]) teng(mashina(s), j, `mashina(${JSON.stringify(s)})`);
for (const [s, j] of [["https://lodex.uz", true], ["https://lodex.uz/", true], ["https://lodex.uz/kurslar", true], ["https://lodex.uz.yovuz.com", false], ["https://lodexXuz/", false], ["x https://lodex.uz", false]]) teng(ichkiHavola(s), j, `ichkiHavola(${JSON.stringify(s)})`);
--- solution
function rang(s) {
  return /^#[0-9a-f]{6}$/i.test(s);
}

function mashina(s) {
  return /^\d\d [A-Z] \d\d\d [A-Z][A-Z]$/.test(s);
}

function ichkiHavola(s) {
  return /^https:\/\/lodex\.uz(\/|$)/.test(s);
}

console.log(rang("#a1B2c3"), mashina("01 A 123 BC"), ichkiHavola("https://lodex.uz/kurslar"));
--- expected
true true true
--- hints
- To'plam: [0-9a-f] — bitta o'n oltilik raqam, {6} — olti marta, i bayrog'i katta harfni ham qabul qiladi.
- Boshiga ^, oxiriga $ qo'ying, aks holda matn ichidagi bo'lak ham o'tadi.
- «Yo / yo oxiri»: (\/|$). Nuqtani ekranlang: \. aks holda u har belgiga mos.
