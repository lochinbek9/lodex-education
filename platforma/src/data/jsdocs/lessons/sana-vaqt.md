Sana va vaqt uchun `Date` obyekti bor. Uning ichida bitta son yashaydi: 1970-yil 1-yanvar, UTC yarim tunidan beri o'tgan **millisekundlar** (timestamp).

## Yaratish

```js run
console.log(new Date(0).toISOString()); // 1970-01-01T00:00:00.000Z
const d = new Date(2026, 8, 1, 9, 30); // yil, OY, kun, soat, daqiqa — mahalliy vaqt
console.log(d.getMonth(), d.getDate(), d.getHours()); // 8 1 9
```

**Oylar 0 dan sanaladi:** 0 — yanvar, 8 — sentyabr, 11 — dekabr. Kunlar esa 1 dan. Bu `Date` dagi eng ko'p xato manbai.

`new Date()` — hozirgi payt. Satrdan ham yaratsa bo'ladi, lekin nozik farqi bor:

- `new Date("2026-09-01")` — **UTC** yarim tuni. Toshkentda bu ertalabki 5:00, Nyu-Yorkda esa hali oldingi kun;
- `new Date("2026-09-01T00:00")` — **mahalliy** yarim tun.

Boshqa ko'rinishdagi satrlar (`"01.09.2026"`) har brauzerda har xil o'qiladi, ularni o'zingiz bo'laklab, `new Date(y, o - 1, k)` ga bering.

## Qismlarini o'qish

```js run
const d = new Date(2026, 0, 31);
console.log(d.getFullYear()); // 2026
console.log(d.getDay());      // 6 — hafta kuni, 0 — yakshanba, 6 — shanba
const kunlar = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];
console.log(kunlar[d.getDay()]); // shanba
```

`getYear` eskirgan, ikki xonali son beradi. Har metodning UTC juftligi bor: `getUTCHours()` va boshqalar.

## Avtomatik tuzatish

Oraliqdan chiqqan qiymat o'zi keyingi birlikka o'tadi. Sana hisoblarining eng foydali xossasi shu:

```js run
console.log(new Date(2026, 0, 32).getMonth()); // 1 — 32-yanvar aslida 1-fevral
const d = new Date(2028, 1, 28);
d.setDate(d.getDate() + 2);
console.log(d.getDate(), d.getMonth() + 1); // 1 3 — 2028 kabisa yili, 29-fevral bor
console.log(new Date(2026, 2, 0).getDate()); // 28 — martning 0-kuni, fevralning oxirgisi
```

`set...` metodlari obyektni **joyida** o'zgartiradi. Asl sanani saqlash uchun avval nusxa oling: `new Date(d)`.

Oy qo'shishda ehtiyot bo'ling: 31-yanvarga bir oy qo'shilsa, 31-fevral bo'lib, 3-martga o'tib ketadi:

```js run
const d = new Date(2026, 0, 31);
d.setMonth(1);
console.log(d.getMonth() + 1, d.getDate()); // 3 3
```

## Ayirma

Sanalar ayirilsa, millisekund chiqadi:

```js run
const KUN = 24 * 60 * 60 * 1000;
const boshi = new Date(2026, 0, 1), oxiri = new Date(2026, 2, 1);
console.log(Math.round((oxiri - boshi) / KUN)); // 59
```

`Math.round` bejiz emas: yozgi vaqtga o'tadigan mamlakatlarda bir sutka 23 yoki 25 soat bo'lishi mumkin.

## Vaqtni o'lchash

`Date.now()` hozirgi timestampni obyekt yaratmay beradi:

```js run
const boshi = Date.now();
let s = 0;
for (let i = 0; i < 1e6; i++) s += i;
console.log(Date.now() - boshi < 5000); // true
```

Aniq o'lchov uchun `performance.now()` yaxshiroq: u mikrosekundli va kompyuter soati o'zgartirilsa ham buzilmaydi. Bitta o'lchov ishonchsiz, dvigatel kodni yo'l-yo'lakay optimallaydi: bir necha marta takrorlang.

## Ko'rsatish

`toISOString()` — xalqaro shakl, serverga yuborishga mos. Odamlar uchun esa `Intl`:

```js run
const d = new Date(2026, 8, 1);
console.log(new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(d)); // September 1, 2026
const ikki = n => String(n).padStart(2, "0");
console.log(`${ikki(d.getDate())}.${ikki(d.getMonth() + 1)}.${d.getFullYear()}`); // 01.09.2026
```

`"uz-UZ"` bilan ham ishlaydi, lekin brauzerlarda ko'rinishi biroz farq qiladi.

## Vaqt mintaqasi

`Date` mintaqani saqlamaydi, faqat timestampni. Ko'rsatishda kompyuter mintaqasi olinadi. Amaliy qoida: serverda va bazada UTC (ISO satr yoki timestamp) saqlang, mahalliy vaqtga faqat **ko'rsatishda** o'tkazing.

Yangi `Temporal` API bu noqulayliklarning ko'pini hal qiladi: sana, vaqt va mintaqa alohida turlarda. U standartga kirgan, brauzerlarda bosqichma-bosqich paydo bo'lmoqda.

## Xulosa

- Oylar 0 dan, `getDay()` da yakshanba — 0.
- Oshib ketgan kun va oylar o'zi tuzatiladi.
- Faqat sanali satr UTC, vaqtli satr mahalliy deb o'qiladi.

--- task
`oyMalumoti(yil, oy)` — `oy` odatdagidek 1 dan 12 gacha. `{ kunlar, birinchiKun }` qaytarsin: oydagi kunlar soni va birinchi sanasi qaysi hafta kuniga to'g'ri kelishi, **dushanba — 1, yakshanba — 7**.
--- starter
function oyMalumoti(yil, oy) {

}

console.log(oyMalumoti(2026, 2));
--- checks
teng(oyMalumoti(2026, 2), { kunlar: 28, birinchiKun: 7 }, "2026-yil fevral");
teng(oyMalumoti(2028, 2), { kunlar: 29, birinchiKun: 2 }, "2028-yil fevral");
teng(oyMalumoti(2026, 12), { kunlar: 31, birinchiKun: 2 }, "2026-yil dekabr");
teng(oyMalumoti(2026, 6), { kunlar: 30, birinchiKun: 1 }, "2026-yil iyun");
--- solution
function oyMalumoti(yil, oy) {
  return {
    kunlar: new Date(yil, oy, 0).getDate(),
    birinchiKun: new Date(yil, oy - 1, 1).getDay() || 7,
  };
}

console.log(oyMalumoti(2026, 2));
--- expected
{ kunlar: 28, birinchiKun: 7 }
--- hints
- Keyingi oyning 0-kuni — shu oyning oxirgi kuni. Oylar 0 dan sanalgani uchun new Date(yil, oy, 0) aynan shu.
- getDay() yakshanba uchun 0 beradi, uni 7 ga almashtiring.

--- task
`qachon(sana, hozir)` — `sana` dan `hozir` gacha qancha o'tganini matn qilib qaytarsin:
1 soniyadan kam — `hozirgina`; 1 daqiqadan kam — `N soniya oldin`; 1 soatdan kam — `N daqiqa oldin`; aks holda `kk.oo.yyyy ss:dd`. N — butun qismi.
--- starter
function qachon(sana, hozir) {

}

const h = new Date(2026, 4, 9, 14, 5);
console.log(qachon(new Date(h - 30 * 1000), h));
--- checks
const h0 = new Date(2026, 4, 9, 14, 5);
teng(qachon(new Date(h0 - 500), h0), "hozirgina", "0.5 soniya oldin");
teng(qachon(new Date(h0 - 30 * 1000), h0), "30 soniya oldin", "30 soniya oldin");
teng(qachon(new Date(h0 - 90 * 1000), h0), "1 daqiqa oldin", "90 soniya oldin");
teng(qachon(new Date(h0 - 59 * 60000), h0), "59 daqiqa oldin", "59 daqiqa oldin");
teng(qachon(new Date(2026, 4, 9, 8, 3), h0), "09.05.2026 08:03", "6 soat oldin");
teng(qachon(new Date(2025, 11, 31, 23, 59), h0), "31.12.2025 23:59", "O'tgan yil");
--- solution
function qachon(sana, hozir) {
  const soniya = Math.floor((hozir - sana) / 1000);
  if (soniya < 1) return "hozirgina";
  if (soniya < 60) return `${soniya} soniya oldin`;
  if (soniya < 3600) return `${Math.floor(soniya / 60)} daqiqa oldin`;

  const ikki = n => String(n).padStart(2, "0");
  const kun = [ikki(sana.getDate()), ikki(sana.getMonth() + 1), sana.getFullYear()].join(".");
  return `${kun} ${ikki(sana.getHours())}:${ikki(sana.getMinutes())}`;
}

const h = new Date(2026, 4, 9, 14, 5);
console.log(qachon(new Date(h - 30 * 1000), h));
--- expected
30 soniya oldin
--- hints
- Ikki sana ayirmasi millisekundda, 1000 ga bo'lib, butun qismini oling.
- Ikki xonali ko'rinish: String(n).padStart(2, "0"). Oyga 1 qo'shishni unutmang.
