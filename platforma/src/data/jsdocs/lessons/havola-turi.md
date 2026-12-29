Metodni nuqta bilan chaqirsangiz, `this` ishlaydi. O'sha metodni avval o'zgaruvchiga olib, keyin chaqirsangiz, `this` yo'qoladi. Bu mavzu shuning **ichki sababini** tushuntiradi. Kundalik ishda kam kerak, lekin g'alati xatolarni tushunishga yordam beradi.

## Muammo

```js run
"use strict";
const user = {
  ism: "Aziza",
  salom() { return this?.ism; },
};
console.log(user.salom()); // Aziza
const f = user.salom;
console.log(f()); // undefined
```

`f` va `user.salom` — **bitta funksiya**. Demak, `this` haqidagi ma'lumot funksiyada emas, chaqirish yozuvida.

## Havola turi

`user.salom()` da ikki amal bor: nuqta xossani oladi, qavslar chaqiradi. Obyekt haqidagi ma'lumot birinchisidan ikkinchisiga qanday yetib boradi?

Nuqta funksiyaning o'zini emas, standartda **Reference** deb atalgan ichki qiymatni qaytaradi. U uch qismdan iborat:

| Qism | `user.salom` uchun |
| --- | --- |
| asos (base) | `user` |
| nom | `"salom"` |
| qat'iy rejimmi | `true` |

Qavslar havolani ko'rsa, `this` ga asosni qo'yadi. `user["salom"]()` ham xuddi shunday.

Boshqa **har qanday amal** (o'zlashtirish, `||`, vergul, `return`) havoladan oddiy qiymatni, ya'ni funksiyaning o'zini ajratib oladi va asos yo'qoladi.

Havola turi — tilning ichki mexanizmi, uni o'zgaruvchiga saqlab yoki `typeof` bilan ko'rib bo'lmaydi.

## Amalda qayerda uchraydi

```js run
"use strict";
const user = { ism: "Aziza", salom() { return this?.ism; }, xayr() { return this?.ism; } };
console.log((user.salom)()); // Aziza — qavs amal emas, havola saqlanadi
console.log((user.salom || user.xayr)()); // undefined
console.log((0, user.salom)()); // undefined
const kech = true;
console.log((kech ? user.xayr : user.salom)()); // undefined
```

Oxirgi holat real kodda uchraydi. To'g'ri yozuvi: `user[kech ? "xayr" : "salom"]()`.

Yig'uvchi chiqargan kodda `(0, modul.funksiya)()` yozuvini ko'rsangiz, bu ataylab: `modul` `this` bo'lib qolmasligi uchun.

`user.salom?.()` esa havolani **saqlaydi**: ixtiyoriy zanjir shunday ishlab chiqilgan.

## Nuqtali vergul tuzog'i

Bu mavzudagi eng mashhur jumboq aslida `this` haqida emas:

```js run error
const user = {
  salom() { console.log("salom"); }
}
(user.salom)()
```

`}` dan keyin nuqtali vergul yo'q, shuning uchun dvigatel `{...}(user.salom)()` deb o'qiydi: obyektni funksiya kabi chaqirmoqchi bo'ladi. Shu paytda `user` hali tayyor ham emas, xato shu haqida.

## Yechimlar

Metodni alohida uzatish kerak bo'lsa, `this` ni o'zingiz bog'laysiz:

- `() => user.salom()` — o'ram;
- `user.salom.bind(user)` — bog'langan nusxa;
- klassda strelkali maydon: `salom = () => { ... }`.

## Xulosa

- `obyekt.metod` chaqirilgunga qadar havola: asos + nom.
- Qavslardan boshqa har amal uni oddiy funksiyaga aylantiradi, `this` yo'qoladi.
- Shart bilan metod tanlashda `obyekt[nom]()` yozing.

--- task
`tugma(user, admin)` funksiyasi `user.salom` yoki `user.boshqar` ni tanlab chaqiradi, lekin ikkalasida ham `this` yo'qolgan. Uni `bind`, `call` va `apply` siz tuzating. `boshqar` metodi yo'q foydalanuvchi uchun `salom` chaqirilsin.
--- starter
"use strict";
function tugma(user, admin) {
  return (admin && user.boshqar || user.salom)();
}

const u = { ism: "Aziza", salom() { return `Salom, ${this?.ism}`; } };
console.log(tugma(u, false));
--- checks
const a = { ism: "Dilnoza", salom() { return `s:${this?.ism}`; }, boshqar() { return `b:${this?.ism}`; } };
teng(tugma(a, true), "b:Dilnoza", "Admin");
teng(tugma(a, false), "s:Dilnoza", "Oddiy foydalanuvchi");
teng(tugma({ ism: "Bobur", salom() { return `s:${this?.ism}`; } }, true), "s:Bobur", "Admin, lekin boshqar metodi yo'q");
tekshir(!/\.(bind|call|apply)\b/.test(kod), "bind, call va apply ishlatmang");
--- solution
"use strict";
function tugma(user, admin) {
  const nom = admin && user.boshqar ? "boshqar" : "salom";
  return user[nom]();
}

const u = { ism: "Aziza", salom() { return `Salom, ${this?.ism}`; } };
console.log(tugma(u, false));
--- expected
Salom, Aziza
--- hints
- Funksiyani emas, uning nomini tanlang.
- user[nom]() da havola saqlanadi va this = user bo'ladi.
