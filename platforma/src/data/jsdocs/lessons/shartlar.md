Dastur vaziyatga qarab har xil ish qilishi kerak. Buning uchun `if` ko'rsatmasi va shartli operator `?` bor.

## if

`if (...)` qavs ichidagi shartni hisoblaydi va natija rost bo'lsa, blokni bajaradi:

```js run
const harorat = 38.2;

if (harorat > 37.5) {
  console.log("Harorat baland");
  console.log("Shifokorga murojaat qiling");
}
```

Bitta ko'rsatma uchun jingalak qavs shart emas, lekin **har doim qo'ying**. Aks holda keyinchalik ikkinchi satr qo'shilganda u shartga kirmay qoladi:

```js run
const royxatdan = false;

if (royxatdan)
  console.log("Xush kelibsiz");
  console.log("Shaxsiy sahifangiz"); // — bu satr shartga qaramay har doim chiqadi
```

## Shart mantiqiy qiymatga aylanadi

`0`, `""`, `null`, `undefined`, `NaN` — yolg'on, qolganlari rost. Shuning uchun satr yoki songa taqqoslashsiz ham shart yozish mumkin:

```js run
const ism = "";
if (ism) {
  console.log(`Salom, ${ism}`);
} else {
  console.log("Ism kiritilmagan"); // Ism kiritilmagan
}
```

Son bilan ehtiyot bo'ling. `if (qoldiq)` qoldiq `0` bo'lganda bajarilmaydi. «Kiritilmagan» bilan «nol» ni ajratish kerak bo'lsa, `qoldiq === undefined` deb aniq yozing.

## else va else if

Bir nechta variantni `else if` zanjiri bilan tekshiramiz. **Birinchi mos kelgan** blok bajariladi, qolganlari ko'rilmaydi:

```js run
const ball = 74;

if (ball >= 86) {
  console.log("a'lo");
} else if (ball >= 71) {
  console.log("yaxshi"); // yaxshi
} else if (ball >= 56) {
  console.log("qoniqarli");
} else {
  console.log("qayta topshirish");
}
```

Tartib muhim: agar `ball >= 56` birinchi tursa, 74 ball ham «qoniqarli» bo'lib qoladi. Ikkinchi shartda `ball < 86` ni qayta yozish shart emas, chunki u yerga faqat 86 dan kichik ball yetib keladi.

## Shartli operator ?

Ba'zan shartga qarab o'zgaruvchiga qiymat berish kerak bo'ladi. Uzun yozuvi:

```js run
const yosh = 20;
let ruxsat;
if (yosh >= 18) {
  ruxsat = true;
} else {
  ruxsat = false;
}
console.log(ruxsat); // true
```

Qisqasi — `shart ? rostBolsa : yolgonBolsa`. U uchta operandli yagona operator, shuning uchun «ternar» ham deyiladi:

```js run
const yosh = 20;
const chipta = yosh < 7 ? "bepul" : "10 000 so'm";
console.log(chipta); // 10 000 so'm
```

`?` — ifoda, ya'ni qiymat beradi. Shuning uchun natijani `const` ga yozish va shablon satr ichida ishlatish mumkin. Yuqoridagi `ruxsat` uchun esa u ham ortiqcha: `const ruxsat = yosh >= 18;` yetadi, taqqoslashning o'zi `true` yoki `false` beradi.

### Bir nechta ?

Ketma-ket yozib, birinchi mos variantni olish mumkin:

```js run
const yosh = 16;
const murojaat =
  yosh < 3 ? "chaqaloq" :
  yosh < 18 ? "o'smir" :
  yosh < 60 ? "katta" :
  "keksa";
console.log(murojaat); // o'smir
```

Ikki-uch variantgacha bu qulay, undan ko'pida `if` yoki [switch](/javascript/switch) tushunarliroq.

### ? ni if o'rnida ishlatmang

```js
kompaniya === "Netscape" ? alert("To'g'ri!") : alert("Noto'g'ri");   // yomon
```

`?` ning vazifasi — **qiymat tanlash**. Har xil **amal** bajarish uchun `if` yozing: ko'z kodni tik yo'nalishda yaxshi o'qiydi, bloklar uzun gorizontal satrdan tushunarliroq.

## Erta qaytish

Ichma-ich `if` lar tez chigallashadi. Noto'g'ri holatlarni boshida chiqarib yuborsangiz, asosiy mantiq bitta darajada qoladi:

```js run
function yetkazish(buyurtma) {
  if (!buyurtma) return "buyurtma yo'q";
  if (buyurtma.summa < 50000) return "summa kam";
  if (!buyurtma.manzil) return "manzil kiritilmagan";
  return `${buyurtma.manzil} ga yetkaziladi`;
}
console.log(yetkazish({ summa: 90000, manzil: "Chilonzor" })); // Chilonzor ga yetkaziladi
console.log(yetkazish({ summa: 10000 })); // summa kam
```

## Xulosa

- `if` ichidagi shart mantiqiy qiymatga aylantiriladi.
- `else if` zanjirida birinchi mos blok bajariladi, tartibni o'ylab tuzing.
- `?` — qiymat tanlash uchun, `if` — amal tanlash uchun.

--- task
`belgi(son)` funksiyasini yozing: musbat son uchun `1`, manfiy uchun `-1`, nol uchun `0` qaytarsin.
--- starter
function belgi(son) {

}

console.log(belgi(15), belgi(-3), belgi(0));
--- checks
teng(belgi(15), 1, "belgi(15)");
teng(belgi(-3), -1, "belgi(-3)");
teng(belgi(0), 0, "belgi(0)");
teng(belgi(0.001), 1, "belgi(0.001)");
tekshir(!/Math\.sign/.test(kod), "Math.sign ishlatmasdan, shart bilan yozing");
--- solution
function belgi(son) {
  if (son > 0) return 1;
  if (son < 0) return -1;
  return 0;
}

console.log(belgi(15), belgi(-3), belgi(0));
--- expected
1 -1 0
--- hints
- Uch holat bor, ikkita if va oxirida oddiy return yetadi.

--- task
Taksi narxini hisoblang: `taksi(km, kechasimi)`.

- Birinchi 2 km (yoki undan kam) — 8000 so'm.
- 2 km dan ortiq har km uchun 1500 so'm qo'shiladi.
- Kechasi (`kechasimi` — `true`) umumiy narx 20% qimmat.
- `km` nol yoki manfiy bo'lsa, `0` qaytaring.
--- starter
function taksi(km, kechasimi) {
  return 8000;
}

console.log(taksi(10, false));
--- checks
teng(taksi(1, false), 8000, "taksi(1, false)");
teng(taksi(2, false), 8000, "taksi(2, false)");
teng(taksi(10, false), 20000, "taksi(10, false)");
teng(taksi(10, true), 24000, "taksi(10, true)");
teng(taksi(1, true), 9600, "taksi(1, true)");
teng(taksi(0, true), 0, "taksi(0, true)");
teng(taksi(-5, false), 0, "taksi(-5, false)");
--- solution
function taksi(km, kechasimi) {
  if (km <= 0) return 0;
  let narx = 8000;
  if (km > 2) narx += (km - 2) * 1500;
  return kechasimi ? (narx * 120) / 100 : narx;
}

console.log(taksi(10, false));
--- expected
20000
--- hints
- Avval noto'g'ri masofani chiqarib yuboring: if (km <= 0) return 0;
- 10 km uchun: 8000 + (10 - 2) * 1500.
- 20% ni 1.2 ga ko'paytirib ham olsa bo'ladi, lekin kasr xatosi chiqishi mumkin. narx * 120 / 100 aniqroq.
