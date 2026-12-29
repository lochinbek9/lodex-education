`??` — **bo'sh qiymatni almashtirish** operatori (nullish coalescing). U bitta savolga javob beradi: qiymat **berilganmi**?

`a ?? b` natijasi:

- `a` aniqlangan bo'lsa — `a`;
- `a` `null` yoki `undefined` bo'lsa — `b`.

```js run
let foydalanuvchi;
console.log(foydalanuvchi ?? "Mehmon"); // Mehmon
foydalanuvchi = "Sardor";
console.log(foydalanuvchi ?? "Mehmon"); // Sardor
```

Bu yangi imkoniyat emas, qisqa yozuv. Uning uzun shakli:

```js
natija = a !== null && a !== undefined ? a : b;
```

Zanjir qilib, birinchi berilgan qiymatni olish mumkin:

```js run
const taxallus = null, ism = undefined, email = "a@example.uz";
console.log(taxallus ?? ism ?? email ?? "Noma'lum"); // a@example.uz
```

## || dan farqi

Bitta, lekin muhim farq:

- `||` birinchi **rost** qiymatni qaytaradi;
- `??` birinchi **berilgan** qiymatni qaytaradi.

`||` uchun `false`, `0`, `""` ham, `null` va `undefined` ham bir xil. Amalda esa «nol» bilan «kiritilmagan» — butunlay boshqa narsa:

```js run
const ovoz = 0;            // foydalanuvchi ovozni o'chirib qo'ygan
console.log(ovoz || 50);   // 50 — tanlov yo'qoldi
console.log(ovoz ?? 50);   // 0
```

Balandlik, soni, chegirma foizi, qoldiq pul kabi nol bo'lishi mumkin bo'lgan qiymatlarda, `false` bo'lishi mumkin bo'lgan sozlamalarda `??` to'g'ri tanlov. Bo'sh matnni ham «yo'q» deb hisoblash kerak bo'lsa, `||` mos:

| Vaziyat | Operator |
| --- | --- |
| Yo'q bo'lsa, standart o'lcham (0 ruxsat etilgan) | `olcham ?? 100` |
| Ism bo'sh yoki yo'q bo'lsa, «Mehmon» | `ism \|\| "Mehmon"` |
| Bildirishnoma sozlamasi (`false` ruxsat etilgan) | `sozlama ?? true` |

## Qisqa tutashuv

Chap tomon berilgan bo'lsa, o'ng tomon hisoblanmaydi:

```js run
function qimmatHisob() {
  console.log("hisoblandi");
  return 1;
}
console.log(5 ?? qimmatHisob()); // 5 — funksiya chaqirilmadi
```

## Ustuvorlik

`??` ning ustuvorligi `||` bilan bir xil (3), ya'ni `*`, `+` va taqqoslashdan past. Shuning uchun hisob ichida qavs kerak:

```js run
const boy = null, eni = null;
console.log((boy ?? 100) * (eni ?? 50)); // 5000
console.log(boy ?? 100 * eni ?? 50);     // 0 — boy ?? (100 * eni) ?? 50
```

**`??` ni `&&` yoki `||` bilan qavssiz aralashtirib bo'lmaydi**, bu sintaksis xatosi:

```js run error
console.log(1 && 2 ?? 3);
```

Taqiq ataylab qo'yilgan: `||` dan `??` ga o'tishda tartibni adashtirish oson. Qavs bilan hammasi joyida:

```js run
console.log((1 && 2) ?? 3); // 2
```

## ??= operatori

Qiymatni faqat u hali berilmagan bo'lsa yozadi. Sozlamalarni to'ldirishda qulay:

```js run
const sozlama = { ovoz: 0 };
sozlama.ovoz ??= 50;
sozlama.til ??= "uz";
console.log(sozlama); // { ovoz: 0, til: 'uz' }
```

## Xulosa

- `a ?? b` — `a` berilmagan (`null`/`undefined`) bo'lsagina `b`.
- `0`, `""`, `false` ni saqlab qoladi, `||` esa ularni ham almashtiradi.
- `&&` va `||` bilan birga faqat qavs bilan yoziladi.

--- task
O'yin sozlamalari noto'g'ri ishlayapti: o'yinchi ovozni `0` ga tushirsa yoki maslahatlarni o'chirsa (`false`), standart qiymat qaytib qolyapti. `sozla(s)` ni tuzating. Bo'sh yoki berilmagan ism esa avvalgidek `"O'yinchi"` bo'lsin.
--- starter
function sozla(s) {
  return {
    ism: s.ism || "O'yinchi",
    ovoz: s.ovoz || 70,
    maslahat: s.maslahat || true,
  };
}

console.log(sozla({ ism: "", ovoz: 0, maslahat: false }));
--- checks
teng(sozla({ ism: "", ovoz: 0, maslahat: false }), { ism: "O'yinchi", ovoz: 0, maslahat: false }, "Ovoz 0, maslahat o'chiq");
teng(sozla({}), { ism: "O'yinchi", ovoz: 70, maslahat: true }, "Bo'sh sozlama");
teng(sozla({ ism: "Laylo", ovoz: null, maslahat: undefined }), { ism: "Laylo", ovoz: 70, maslahat: true }, "null va undefined");
--- solution
function sozla(s) {
  return {
    ism: s.ism || "O'yinchi",
    ovoz: s.ovoz ?? 70,
    maslahat: s.maslahat ?? true,
  };
}

console.log(sozla({ ism: "", ovoz: 0, maslahat: false }));
--- expected
{ ism: "O'yinchi", ovoz: 0, maslahat: false }
--- hints
- 0 va false — foydalanuvchi tanlagan qiymat. Ularni qaysi operator saqlab qoladi?
- Ism uchun bo'sh satr ham almashishi kerak, u yerda || qolsin.
