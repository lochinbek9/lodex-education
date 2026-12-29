Oddiy ko'ringan regex ba'zi matnlarda bir necha soniya, hatto yillab ishlashi mumkin. Brauzer qotadi, server javob bermay qo'yadi. Bu **halokatli qaytish** (catastrophic backtracking).

## Misol

So'zlardan iborat satrni tekshiramiz: har so'zdan keyin bo'shliq bo'lishi ham, bo'lmasligi ham mumkin:

```js run
const YOMON = /^(\w+\s?)*$/;
console.log(YOMON.test("Yaxshi gap"));  // true
console.log(YOMON.test("Yomon gap!"));  // false

let oldingi = 0;
for (const n of [16, 18, 20]) {
  const t = performance.now();
  YOMON.test("a".repeat(n) + "!");
  oldingi = performance.now() - t;
}
console.log(oldingi > 1 ? "sekinlashyapti" : "hali tez"); // — kompyuterga bog'liq
```

`n` har **bittaga** oshganda ish **ikki barobar** ko'payadi. 20 ta belgida millisekundlar, 30 tada soniyalar, 50 tada haftalar.

## Sababi

`(\w+\s?)*` da bir xil matnni ko'p usulda bo'lish mumkin. `aaa` ni `\w+` bitta bo'lakda olishi mumkin: `(aaa)`, yoki ikkita: `(aa)(a)`, `(a)(aa)`, yoki uchta. Matn oxirida `!` borligi uchun moslik yo'q, lekin dvigatel buni bilmaydi va **hamma** bo'linishni sinab chiqadi. Ular soni 2ⁿ⁻¹.

Alomatlari:

- takror ichida takror: `(a+)+`, `(\w*)*`, `(\d+\s?)*`;
- takror ichida bir-birini qoplaydigan variantlar: `(a|a)*`, `(\w|\d)+`;
- ketma-ket ikki o'xshash qism: `\s*\s*`, `.*.*=` (bunisi sekinroq o'sadi, lekin uzun matnda seziladi).

Muvaffaqiyatli moslikda muammo bilinmaydi. Faqat **oxirida buziladigan** matnda chiqadi, shuning uchun testda o'tib, keyin ishlab turgan saytda portlaydi.

## Yechim 1: bir xil ma'no, bitta yo'l

Takror orasidagi ajratgichni **majburiy** qilamiz:

```js run
const YAXSHI = /^(\w+\s)*\w*$/;
const t = performance.now();
console.log(YAXSHI.test("a".repeat(5000) + "!")); // false
console.log(performance.now() - t < 1000); // true
```

Endi yangi takror faqat bo'shliqdan keyin boshlanadi, bo'lishning bitta usuli qoladi.

## Yechim 2: qaytishni taqiqlash

Boshqa tillarda «egalik qiluvchi» miqdor (`\w++`) bor: olganini qaytarmaydi. JavaScript'da uni oldinga qarash va havola bilan yasash mumkin: `(?=(\w+))\1`. Qarash ichida topilgan narsa qayta ko'rib chiqilmaydi:

```js run
const EGA = /^((?=(\w+))\2\s?)*$/;
console.log(EGA.test("Yaxshi gap"), EGA.test("a".repeat(5000) + "!")); // true false
```

O'qish qiyin, shuning uchun avval birinchi yechimni qidiring.

## Yechim 3: regexsiz

```js run
const togri = s => s.split(/\s/).every(x => /^\w*$/.test(x));
console.log(togri("Yaxshi gap"), togri("a".repeat(5000) + "!")); // true false
```

Kod o'qiladigan bo'ldi va xavf yo'qoldi.

## Himoya

- Kiritilgan matn uzunligini oldin cheklang.
- Internetdan olingan uzun email yoki URL namunasini ko'chirmang, sinab ko'ring: uzun mos matn va oxirida bitta buzuvchi belgi.
- Foydalanuvchi yozgan namunani serverda ishlatmang. Bunday hujumning nomi ham bor: **ReDoS**.

## Xulosa

- Takror ichidagi takror — xavf belgisi.
- Har bo'lakning boshlanishi bir ma'noli bo'lsin.
- «Oxirida buziladigan» uzun matn bilan sinang.

--- task
Uchta sekin tekshiruvchi berilgan. Ma'nosini saqlab, uzun matnda ham (10 000 belgi) bir zumda ishlaydigan qiling: `royxat(s)` — vergul bilan ajratilgan sonlar, vergul atrofida bo'shliq bo'lishi mumkin, chetida ham (`"1, 22 ,3"`); `domen(s)` — nuqta bilan ajratilgan, harf, raqam va chiziqchadan iborat kamida ikki bo'lak, hech bir bo'lak bo'sh yoki chiziqcha bilan boshlangan/tugagan emas; `gap(s)` — bittadan bo'shliq bilan ajratilgan lotin so'zlari, oxirida ixtiyoriy nuqta.
--- starter
const royxat = s => /^(\s*\d+\s*,?\s*)+$/.test(s);
const domen = s => /^(([a-z0-9]+-?)+\.?)+$/i.test(s);
const gap = s => /^([a-z]+ ?)+\.?$/i.test(s);

console.log(royxat("1, 22 ,3"), domen("a-b.lodex.uz"), gap("Bu gap."));
--- checks
const qoidalar = [
  [royxat, "royxat", { "1, 22 ,3": true, " 7 ": true, "1,,2": false, "1 2": false, "1,": false, "": false, "a,1": false }],
  [domen, "domen", { "a-b.lodex.uz": true, "lodex.uz": true, "lodex": false, "a..uz": false, "-a.uz": false, "a-.uz": false, "a.uz.": false, "a_b.uz": false, "a--b.uz": true }],
  [gap, "gap", { "Bu gap.": true, "Bu": true, "Bu  gap": false, "Bu ": false, ".": false, "Bu gap..": false }],
];
for (const [f, nom, holatlar] of qoidalar) for (const [s, j] of Object.entries(holatlar)) teng(f(s), j, `${nom}(${JSON.stringify(s)})`);
for (const [f, nom, uzun] of [[royxat, "royxat", "1".repeat(1e4) + "x"], [royxat, "royxat", " ".repeat(3000) + "x"], [domen, "domen", "a".repeat(1e4) + "!"], [domen, "domen", "a-".repeat(3000) + "!"], [gap, "gap", "a".repeat(1e4) + "!"]]) {
  const t = performance.now(); f(uzun);
  tekshir(performance.now() - t < 500, `${nom} uzun matnda sekin ishladi`);
}
--- solution
const royxat = s => /^\s*\d+\s*(?:,\s*\d+\s*)*$/.test(s);
const domen = s => /^[a-z0-9]+(?:-+[a-z0-9]+)*(?:\.[a-z0-9]+(?:-+[a-z0-9]+)*)+$/i.test(s);
const gap = s => /^[a-z]+(?: [a-z]+)*\.?$/i.test(s);

console.log(royxat("1, 22 ,3"), domen("a-b.lodex.uz"), gap("Bu gap."));
--- expected
true true true
--- hints
- Qolip: birinchi(?:ajratgich keyingi)*. Ajratgich majburiy, shunda har takrorning boshi aniq.
- Boshlang'ich kod uzun matnda javob bermay qoladi: avval namunani o'zgartiring, keyin tekshiring.
- domen: bo'lak = [a-z0-9]+(?:-+[a-z0-9]+)*, butuni = bo'lak(?:\.bo'lak)+.
