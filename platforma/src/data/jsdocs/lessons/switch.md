Bitta qiymatni ko'p variant bilan solishtirish kerak bo'lsa, `if..else if` zanjiri o'rnida `switch` yozish mumkin.

## Tuzilishi

```js run
const amal = "pauza";

switch (amal) {
  case "ijro":
    console.log("Musiqa boshlandi");
    break;
  case "pauza":
    console.log("To'xtab turibdi"); // To'xtab turibdi
    break;
  default:
    console.log("Noma'lum buyruq");
}
```

`amal` avval birinchi `case` bilan, keyin ikkinchisi bilan solishtiriladi. Moslik topilsa, o'sha joydan boshlab `break` gacha bajariladi. Hech biri mos kelmasa, `default` ishlaydi (u bo'lmasligi ham mumkin).

## break unutilsa

Moslik topilgach, `switch` keyingi `case` larni **tekshirmasdan** bajarib ketaveradi:

```js run
const daraja = 2;
switch (daraja) {
  case 1:
    console.log("bir");
  case 2:
    console.log("ikki"); // ikki
  case 3:
    console.log("uch");  // uch
  default:
    console.log("boshqa"); // boshqa
}
```

Xato chiqmaydi, faqat natija noto'g'ri. Bu `switch` dagi eng ko'p uchraydigan xato. Linterlarda uni ushlaydigan qoida bor: `no-fallthrough`.

Funksiya ichida `break` o'rniga `return` yozish qulay: undan keyin kod davom etmaydi.

```js run
function kunNomi(n) {
  switch (n) {
    case 1: return "dushanba";
    case 2: return "seshanba";
    default: return "noma'lum";
  }
}
console.log(kunNomi(2)); // seshanba
```

## Guruhlash

Bir xil ish qiladigan variantlar ketma-ket yoziladi. Bu «o'tib ketish» xossasidan ongli foydalanish:

```js run
const oy = 4;
let kunlar;
switch (oy) {
  case 4:
  case 6:
  case 9:
  case 11:
    kunlar = 30;
    break;
  case 2:
    kunlar = 28;
    break;
  default:
    kunlar = 31;
}
console.log(kunlar); // 30
```

## Solishtirish qat'iy: ===

`switch` turlarni aylantirmaydi. `prompt` yoki formadan kelgan satr sonli `case` ga mos kelmaydi:

```js run
const javob = "3"; // formadan satr keldi
switch (javob) {
  case 3:
    console.log("uch");
    break;
  default:
    console.log("mos kelmadi"); // mos kelmadi
}
```

`switch (Number(javob))` yozilsa, ishlaydi.

## case ichida e'lon

Butun `switch` tanasi — bitta blok. Shuning uchun ikki `case` da bir xil nomli `const` xato beradi. Jingalak qavs har biriga alohida blok ochadi:

```js run
const shakl = { turi: "doira", r: 2 };
switch (shakl.turi) {
  case "doira": {
    const yuza = Math.PI * shakl.r ** 2;
    console.log(yuza.toFixed(2)); // 12.57
    break;
  }
  case "kvadrat": {
    const yuza = shakl.a ** 2;
    console.log(yuza);
    break;
  }
}
```

## switch (true)

`case` da ham ifoda bo'lishi mumkin. Oraliqlarni tekshirish uchun shunday yozuv uchraydi:

```js run
const ball = 74;
switch (true) {
  case ball >= 86: console.log("a'lo"); break;
  case ball >= 71: console.log("yaxshi"); break; // — shu ishlaydi
  default: console.log("yetarli emas");
}
```

U ishlaydi, lekin oraliqlar uchun oddiy `if..else if` odatiyroq.

## Obyekt bilan almashtirish

Agar har variant shunchaki **qiymat** bersa, `switch` o'rniga obyekt yozish qisqaroq va uni alohida faylga chiqarish mumkin:

```js run
const HOLAT = {
  yangi: "Qabul qilindi",
  yolda: "Yetkazilmoqda",
  yopildi: "Topshirildi",
};
const holat = "yolda";
console.log(HOLAT[holat] ?? "Noma'lum holat"); // Yetkazilmoqda
```

`switch` esa variantlar har xil **amal** bajarganda o'z o'rnida.

## Xulosa

- Moslikdan keyin `break` yoki `return` bo'lmasa, pastdagi `case` lar ham bajariladi.
- Solishtirish `===` bilan: turlar mos kelishi shart.
- Faqat qiymat tanlansa, obyekt-lug'at soddaroq.

--- task
`if` larni `switch` ga o'giring. `tugma(kod)` funksiyasi avvalgidek ishlasin, unda `if` qolmasin.
--- starter
function tugma(kod) {
  if (kod === "ArrowUp" || kod === "w") {
    return "yuqoriga";
  } else if (kod === "ArrowDown" || kod === "s") {
    return "pastga";
  } else if (kod === "Space") {
    return "sakrash";
  } else {
    return "hech narsa";
  }
}

console.log(tugma("w"), tugma("Space"), tugma("x"));
--- checks
teng(tugma("ArrowUp"), "yuqoriga", 'tugma("ArrowUp")');
teng(tugma("w"), "yuqoriga", 'tugma("w")');
teng(tugma("ArrowDown"), "pastga", 'tugma("ArrowDown")');
teng(tugma("s"), "pastga", 'tugma("s")');
teng(tugma("Space"), "sakrash", 'tugma("Space")');
teng(tugma("x"), "hech narsa", 'tugma("x")');
tekshir(/\bswitch\s*\(/.test(kod) && !/\bif\s*\(/.test(kod), "switch ishlating, if qolmasin");
--- solution
function tugma(kod) {
  switch (kod) {
    case "ArrowUp":
    case "w":
      return "yuqoriga";
    case "ArrowDown":
    case "s":
      return "pastga";
    case "Space":
      return "sakrash";
    default:
      return "hech narsa";
  }
}

console.log(tugma("w"), tugma("Space"), tugma("x"));
--- expected
yuqoriga sakrash hech narsa
--- hints
- || bilan bog'langan ikki variant ketma-ket ikki case bo'ladi.
- return ishlatilsa, break kerak emas.
