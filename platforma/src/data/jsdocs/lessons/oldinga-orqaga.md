Ba'zan namuna faqat ma'lum narsaning **yonida** turganda kerak, lekin o'sha narsaning o'zi natijaga kirmasin. Masalan, «so'm» dan oldingi son. Buning uchun **qarash** (lookaround) bor. U langarlar kabi joyni tekshiradi, belgi «yemaydi».

| Yozuv | Ma'nosi |
| --- | --- |
| `X(?=Y)` | X, agar keyin Y bo'lsa |
| `X(?!Y)` | X, agar keyin Y bo'lmasa |
| `(?<=Y)X` | X, agar oldida Y bo'lsa |
| `(?<!Y)X` | X, agar oldida Y bo'lmasa |

## Oldinga qarash

```js run
const matn = "3 kitob 45000 so'm, yetkazish 12000 so'm";
console.log(matn.match(/\d+(?= so'm)/g)); // [ '45000', '12000' ]
console.log(matn.match(/\b\d+\b(?! so'm)/g)); // [ '3' ]
```

Ikkinchisida `\b` bo'lmasa, `4500` ham «keyin so'm yo'q» shartiga mos kelib qoladi: dvigatel bir raqam orqaga qaytib, shartni bajaradi. Inkor qarashda bu tuzoqni doim o'ylang.

## Orqaga qarash

```js run
const matn = "Narxi $30, soni 5, chegirma $4";
console.log(matn.match(/(?<=\$)\d+/g));    // [ '30', '4' ]
console.log(matn.match(/(?<!\$)\b\d+/g));  // [ '5' ]
```

## Bir joyda bir necha shart

Qarash joydan siljitmaydi, shuning uchun ketma-ket yozilsa, hammasi **bir joyda** tekshiriladi. Parol qoidalari shunday yoziladi:

```js run
const PAROL = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
console.log(PAROL.test("Salom123"), PAROL.test("salom123")); // true false
```

O'qilishi: «boshidan qarasam: qayerdadir raqam bor, qayerdadir kichik harf bor, qayerdadir katta harf bor; jami kamida 8 belgi». Amalda har qoidani alohida tekshirgan yaxshi, chunki foydalanuvchiga aynan nima yetishmayotganini aytish mumkin.

## Minglik ajratgich

```js run
console.log("1234567".replace(/\B(?=(\d{3})+$)/g, " ")); // 1 234 567
```

«Raqamlar orasidagi joy, undan keyin oxirigacha uchtalik guruhlar bo'lsa». Joyga bo'shliq qo'yiladi, hech bir raqam o'chmaydi. Haqiqiy loyihada `toLocaleString("uz")` ishonchliroq.

## Guruhlar

Qarashning o'zi natijaga kirmaydi, lekin ichidagi qavs eslab qolinadi: `/\d+(?=(so'm|dollar))/` da `[1]` — birlik nomi.

## Xulosa

- `(?=)`, `(?!)` — keyingisi, `(?<=)`, `(?<!)` — oldingisi.
- Natijaga kirmaydi va siljitmaydi.
- Inkor qarashda orqaga qaytishni `\b` bilan to'sing.

--- task
`narxlar(matn)` faqat **so'mdagi** summalarni son qilib qaytarsin: son bo'shliq bilan bo'lingan bo'lishi mumkin (`45 000 so'm`), `$` va «dollar» lar kirmasin. `mingliklar(matn)` matndagi **4 va undan ko'p xonali butun** sonlarni uchtadan bo'shliq bilan ajratsin; kasr qismi (`.` dan keyin) ajratilmasin. `yashirKarta(raqam)` 16 raqamli karta raqamining oxirgi 4 tasidan boshqasini `*` qilsin, bo'shliqlar o'rnida qolsin.
--- starter
function narxlar(matn) {

}

function mingliklar(matn) {

}

function yashirKarta(raqam) {

}

console.log(narxlar("Kitob 45 000 so'm, kurs 30 dollar, qalam 3000 so'm"));
console.log(mingliklar("Aholi 37500000, narx 1234.56789, 999"));
console.log(yashirKarta("8600 1234 5678 9012"));
--- checks
teng(narxlar("Kitob 45 000 so'm, kurs 30 dollar, qalam 3000 so'm"), [45000, 3000], "narxlar natijasi");
teng(narxlar("$500, 5 ta"), [], "So'm bo'lmaganda");
teng(mingliklar("Aholi 37500000, narx 1234.56789, 999"), "Aholi 37 500 000, narx 1 234.56789, 999", "mingliklar natijasi");
teng(mingliklar("1000"), "1 000", 'mingliklar("1000")');
teng(yashirKarta("8600 1234 5678 9012"), "**** **** **** 9012", "yashirKarta natijasi");
teng(yashirKarta("8600123456789012"), "************9012", "Bo'shliqsiz karta");
--- solution
function narxlar(matn) {
  const topilgan = matn.match(/\d[\d ]*(?= so'm)/g) ?? [];
  return topilgan.map(s => Number(s.replaceAll(" ", "")));
}

function mingliklar(matn) {
  return matn.replace(/(?<![\d.])\d{4,}/g, son => son.replace(/\B(?=(?:\d{3})+$)/g, " "));
}

function yashirKarta(raqam) {
  return raqam.replace(/\d(?=(?:\s*\d){4})/g, "*");
}

console.log(narxlar("Kitob 45 000 so'm, kurs 30 dollar, qalam 3000 so'm"));
console.log(mingliklar("Aholi 37500000, narx 1234.56789, 999"));
console.log(yashirKarta("8600 1234 5678 9012"));
--- expected
[ 45000, 3000 ]
Aholi 37 500 000, narx 1 234.56789, 999
**** **** **** 9012
--- hints
- \d[\d ]*(?= so'm) — raqam bilan boshlangan va « so'm» dan oldin tugagan ketma-ketlik.
- Avval butun sonni toping (oldida raqam ham, nuqta ham bo'lmasin), keyin replace funksiyasida uchtalikka ajrating.
- Karta: o'zidan keyin yana kamida 4 ta raqam bor raqamni yulduzchaga aylantiring.
