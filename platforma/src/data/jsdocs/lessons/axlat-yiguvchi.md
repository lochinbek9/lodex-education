Har bir o'zgaruvchi, obyekt va funksiya xotirada joy egallaydi. C tilida dasturchi uni o'zi ajratib, o'zi bo'shatadi. JavaScriptda buni dvigatel bajaradi. Keraksiz bo'lib qolgan qiymatni tozalaydigan mexanizm **axlat yig'uvchi** (garbage collector) deyiladi.

## Yetib borish mumkinmi?

Asosiy tushuncha — **yetib boriladigan** qiymatlar. Quyidagilar har doim kerakli hisoblanadi va **ildiz** deyiladi:

- ayni paytda bajarilayotgan funksiyaning o'zgaruvchi va parametrlari;
- uni chaqirgan funksiyalarning o'zgaruvchilari;
- global o'zgaruvchilar;
- dvigatelning ichki qiymatlari.

Ildizdan havolalar zanjiri orqali yetib borish mumkin bo'lgan hamma narsa saqlanadi. Qolgani o'chiriladi.

```js
let mijoz = { ism: "Aziza" };   // obyektga bitta yo'l bor
mijoz = null;                   // yo'l uzildi, obyekt o'chirilishi mumkin
```

Ikki yo'l bo'lsa, bittasini uzish yetmaydi:

```js run
let mijoz = { ism: "Aziza" };
const admin = mijoz;
mijoz = null;
console.log(admin.ism); // Aziza
```

## Bog'langan obyektlar

Er-xotin bir-biriga ishora qiladi:

```js run
function turmush(er, xotin) {
  er.xotin = xotin;
  xotin.er = er;
  return { ota: er, ona: xotin };
}
let oila = turmush({ ism: "Bobur" }, { ism: "Kamola" });
console.log(oila.ota.xotin.ism); // Kamola
oila = null; // butun guruh ajralib qoldi
```

Oxirgi satrdan keyin ota va ona hali ham **bir-biriga** ishora qilib turibdi. Lekin ildizdan ularga yo'l yo'q, shuning uchun butun guruh o'chiriladi. Muhimi — kimdir ishora qilayotgani emas, **ildizdan yetib borish mumkinligi**.

## Algoritm: belgilash va supurish

1. Yig'uvchi ildizlarni belgilaydi.
2. Ulardan chiqqan havolalar bo'yicha yurib, uchragan har obyektni belgilaydi. Belgilanganiga qayta kirmaydi.
3. Yangi obyekt qolmaguncha davom etadi.
4. Belgisiz qolganlar o'chiriladi.

Dvigatellar buni tezlashtiradi:

- **Avlodlar.** Ko'p obyektlar juda qisqa yashaydi. «Yoshlar» tez-tez, uzoq yashaganlar kamroq tekshiriladi.
- **Bo'laklash.** Ish mayda qismlarga bo'linadi, dastur sezilarli to'xtab qolmaydi.
- **Bo'sh paytda.** Asosiy ishga xalaqit bermaslik uchun protsessor bo'sh paytida bajariladi.

Jarayonni koddan majburlab ishga tushirib ham, to'xtatib ham bo'lmaydi.

## Xotira sizishi

Avtomatik tozalash hamma muammoni yechmaydi. Kerak bo'lmagan, lekin **yetib borish mumkin** bo'lgan qiymatlar qolib ketadi. Bu xotira sizishi (memory leak). Eng ko'p uchraydigan sabablar:

**1. Cheksiz o'sadigan kesh.**

```js run
const kesh = {};
function hisobla(n) {
  return (kesh[n] ??= n * n); // hech qachon tozalanmaydi
}
for (let i = 0; i < 1000; i++) hisobla(i);
console.log(Object.keys(kesh).length); // 1000
```

**2. To'xtatilmagan taymer.** `setInterval` funksiyasi va u ko'radigan hamma o'zgaruvchi `clearInterval` gacha yashaydi.

**3. Olib tashlanmagan hodisa tinglovchisi.** Oyna yopilgan, `window` ga qo'shilgan tinglovchi esa qolgan.

**4. Tasodifiy global o'zgaruvchi.** `"use strict"` siz `natija = ...` global bo'lib qoladi.

Chrome'da tekshirish: Memory bo'limi → Heap snapshot. Amaldan oldin va keyin ikkita rasm olib, solishtirasiz.

## Kuchsiz havolalar

`WeakMap` va `WeakSet` kalit obyektni ushlab **turmaydi**: boshqa yo'l qolmasa, obyekt tozalanadi va yozuvi ham yo'qoladi. Obyektga bog'liq qo'shimcha ma'lumot va kesh uchun qulay, keyingi bo'limda o'tamiz.

## Nima qilish kerak?

Odatda hech narsa. Har o'zgaruvchini `null` qilib chiqish shart emas: funksiya tugashi bilan uning ichki o'zgaruvchilari o'zi yo'qoladi. Faqat **uzoq yashaydigan** joylarga e'tibor bering: global obyektlar, keshlar, taymerlar va tinglovchilar.

## Xulosa

- Tozalash avtomatik, ildizdan yetib bo'lmaydigan qiymatlar o'chiriladi.
- Bir-biriga ishora qilib turgan guruh ham, unga yo'l bo'lmasa, o'chadi.
- Sizish — keraksiz, lekin yetib borish mumkin bo'lgan ma'lumot.

--- task
Kesh cheksiz o'smasligi kerak. `keshYarat(chegara)` ikki metodli obyekt qaytarsin: `yoz(kalit, qiymat)` va `oqi(kalit)`. Yozuvlar soni `chegara` dan oshsa, **eng eski** yozuv o'chirilsin. Mavjud kalitga qayta yozish sonini oshirmaydi va uning navbatdagi o'rnini o'zgartirmaydi. Yo'q kalit uchun `undefined`.
--- starter
function keshYarat(chegara) {
  const malumot = new Map();

  return {
    yoz(kalit, qiymat) {
      malumot.set(kalit, qiymat);
    },
    oqi(kalit) {
      return malumot.get(kalit);
    },
  };
}

const kesh = keshYarat(2);
kesh.yoz("a", 1);
kesh.yoz("b", 2);
kesh.yoz("c", 3);
console.log(kesh.oqi("a"), kesh.oqi("b"), kesh.oqi("c"));
--- checks
const k = keshYarat(2);
k.yoz("a", 1); k.yoz("b", 2);
teng([k.oqi("a"), k.oqi("b")], [1, 2], "Chegaragacha hammasi saqlanadi");
k.yoz("a", 10);
teng([k.oqi("a"), k.oqi("b")], [10, 2], "Qayta yozish hech narsani o'chirmaydi");
k.yoz("c", 3);
teng([k.oqi("a"), k.oqi("b"), k.oqi("c")], [undefined, 2, 3], "Eng eskisi (a) o'chadi");
const k2 = keshYarat(1);
k2.yoz("x", 1); k2.yoz("y", 2); k2.yoz("z", 3);
teng([k2.oqi("x"), k2.oqi("y"), k2.oqi("z")], [undefined, undefined, 3], "Chegara 1");
--- solution
function keshYarat(chegara) {
  const malumot = new Map();

  return {
    yoz(kalit, qiymat) {
      malumot.set(kalit, qiymat);
      if (malumot.size > chegara) {
        const engEski = malumot.keys().next().value;
        malumot.delete(engEski);
      }
    },
    oqi(kalit) {
      return malumot.get(kalit);
    },
  };
}

const kesh = keshYarat(2);
kesh.yoz("a", 1);
kesh.yoz("b", 2);
kesh.yoz("c", 3);
console.log(kesh.oqi("a"), kesh.oqi("b"), kesh.oqi("c"));
--- expected
undefined 2 3
--- hints
- Map kalitlarni qo'shilgan tartibda saqlaydi, demak birinchisi — eng eskisi.
- Yozuvlar soni: malumot.size. Birinchi kalit: malumot.keys().next().value yoki [...malumot.keys()][0].
- Yozuvdan keyin tekshiring: size chegaradan oshsa, malumot.delete(engEski).
