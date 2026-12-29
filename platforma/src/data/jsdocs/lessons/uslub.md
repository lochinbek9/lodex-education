Kod bir marta yoziladi, o'nlab marta o'qiladi. Yaxshi uslub murakkab vazifani odam tushunadigan qilib ifodalaydi. Quyidagilar tilning qonuni emas, keng tarqalgan kelishuvlar.

## Asosiy qoidalar

```js run
function daraja(x, n) {
  let natija = 1;

  for (let i = 0; i < n; i++) {
    natija *= x;
  }

  return natija;
}

const asos = 3;
const korsatkich = 4;

if (korsatkich < 0) {
  console.log("Manfiy daraja qo'llanmaydi");
} else {
  console.log(daraja(asos, korsatkich)); // 81
}
```

Bu yerda ko'rinadigan kelishuvlar:

- funksiya nomi va qavs orasida bo'sh joy yo'q, qavs va `{` orasida bor;
- `{` shu satrda, yangi satrda emas;
- operatorlar atrofida, vergul va `;` dan keyin bo'sh joy;
- chekinish 2 bo'sh joy;
- mantiqiy qismlar orasida bo'sh satr;
- `} else {` orasida yangi satr yo'q.

## Jingalak qavs

Bitta ko'rsatmali `if` uchun uch xil yozuv uchraydi:

```js
if (n < 0) return null;              // qisqa bo'lsa, ma'qul

if (n < 0) {                         // eng ishonchlisi
  return null;
}

if (n < 0)
  return null;                       // yomon: ikkinchi satr qo'shilsa, xato chiqadi
```

## Satr uzunligi

Uzun gorizontal satrni o'qish qiyin. Chegara odatda 80–120 belgi. Uzun matnni shablon satr bilan, shartni qatorlarga bo'lib yozing:

```js run
const foydalanuvchi = { yosh: 20, tasdiqlangan: true, bloklangan: false };

if (
  foydalanuvchi.yosh >= 18 &&
  foydalanuvchi.tasdiqlangan &&
  !foydalanuvchi.bloklangan
) {
  console.log("Ruxsat bor"); // Ruxsat bor
}
```

## Ichma-ichlik

To'rtinchi darajadagi `if` ni miyada ushlab turish qiyin. Ikki usul yordam beradi.

**Siklda `continue`:**

```js
for (const b of buyurtmalar) {
  if (!b.tolangan) continue;
  // ... asosiy kod bir daraja kam surilgan
}
```

**Funksiyada erta `return`.** Chekka holatlar boshida hal bo'ladi, asosiy ish oxirida:

```js run
function chegirma(mijoz) {
  if (!mijoz) return 0;
  if (mijoz.xaridlar < 5) return 0;
  return mijoz.vip ? 15 : 5;
}
console.log(chegirma({ xaridlar: 8, vip: true })); // 15
```

`else` ham ko'p joyda ortiqcha: `return` dan keyin kod baribir davom etmaydi.

## Funksiyalar joylashuvi

Yordamchi funksiyalarni **ishlatilgan joydan keyin** yozish keng tarqalgan. O'quvchi avval **nima** qilinishini, keyin kerak bo'lsa, **qanday** qilinishini ko'radi:

```js run
const buyurtma = { narx: 50000, soni: 2 };
console.log(formatla(jamiSumma(buyurtma))); // 100000 so'm

// ----- yordamchilar -----
function jamiSumma({ narx, soni }) {
  return narx * soni;
}
function formatla(summa) {
  return `${summa} so'm`;
}
```

Bu funksiya e'lonlari oldindan tayyor bo'lgani uchun ishlaydi. Nomlari yaxshi tanlangan bo'lsa, pastki qismni o'qish shart ham bo'lmaydi.

## Uslub qo'llanmalari

Jamoa yozilgan qoidalar to'plamiga kelishib oladi. Mashhurlari: [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html), [Airbnb](https://github.com/airbnb/javascript), [StandardJS](https://standardjs.com/). Yangi loyihada noldan yozish shart emas, tayyorini oling.

## Avtomatlashtirish

Uslub haqida qo'lda bahslashish — vaqt isrofi. Ikki vosita, ikki vazifa:

| Vosita | Vazifasi |
| --- | --- |
| **Prettier** | Ko'rinish: chekinish, qo'shtirnoq, satr uzunligi. Saqlashda o'zi to'g'rilaydi |
| **ESLint** | Mazmun: ishlatilmagan o'zgaruvchi, `==`, tushib qolgan `break` |

O'rnatish:

```text
npm init @eslint/config@latest
npm install --save-dev prettier
npx prettier --write .
npx eslint .
```

ESLint sozlamasi `eslint.config.js` faylida turadi:

```js
import js from "@eslint/js";

export default [
  js.configs.recommended,
  { rules: { eqeqeq: "error", "prefer-const": "warn" } },
];
```

Linter faqat chiroy uchun emas: nomdagi harf xatosi va e'lon qilinmagan o'zgaruvchini dastur ishga tushmasdan oldin ko'rsatadi.

## Xulosa

- Maqsad — tushunarlilik. Qoidalar shunga xizmat qilsa, yaxshi.
- Erta `return` va `continue` ichma-ichlikni kamaytiradi.
- Ko'rinishni Prettier'ga, xatolarni ESLint'ga topshiring.

--- task
Kod ishlaydi, lekin o'qib bo'lmaydi. Uni qayta yozing: natija o'zgarmasin, `else` qolmasin (erta `return` ishlating), har bir ko'rsatma alohida satrda bo'lsin va `==` o'rniga `===` tursin.
--- starter
function tarif(m){let n=0;if(m==null){return 0}else{if(m.yosh<7){return 0}else{if(m.talaba==true){n=1000}else{n=2000}return n}}}
console.log(tarif({yosh:20,talaba:true}))
--- checks
teng(tarif({ yosh: 20, talaba: true }), 1000, "Talaba");
teng(tarif({ yosh: 40, talaba: false }), 2000, "Katta yoshli");
teng(tarif({ yosh: 5, talaba: false }), 0, "Bola");
teng(tarif(null), 0, "tarif(null)");
teng(tarif(undefined), 0, "tarif(undefined)");
tekshir(!/\belse\b/.test(kod), "else qolmasin");
tekshir(!/[^=!]==[^=]/.test(kod.replace(/==\s*null/g, "")), "=== ishlating (== null dan tashqari)");
tekshir(kod.trim().split("\n").length >= 6, "Har bir ko'rsatmani alohida satrga yozing");
--- solution
function tarif(mijoz) {
  if (mijoz == null) return 0;
  if (mijoz.yosh < 7) return 0;

  return mijoz.talaba === true ? 1000 : 2000;
}

console.log(tarif({ yosh: 20, talaba: true }));
--- expected
1000
--- hints
- Birinchi ikki holat 0 qaytaradi, ularni ikkita alohida if bilan boshiga chiqaring.
- mijoz == null shakli null va undefined ni birga tekshiradi, uni qoldirish mumkin. !mijoz ham bo'ladi.
- Oxirgi tanlov qiymat tanlash, unga ? mos.
