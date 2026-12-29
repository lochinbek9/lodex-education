Dastur har doim ham kutilgandek ishlamaydi: server noto'g'ri javob beradi, foydalanuvchi xato ma'lumot kiritadi. Odatda xato skriptni to'xtatadi. `try..catch` uni ushlab, oqilona davom etish imkonini beradi.

## Yozilishi

```js run
try {
  console.log("boshlandi"); // boshlandi
  yoqFunksiya();
  console.log("bu satr ishlamaydi");
} catch (e) {
  console.log("Xato:", e.message); // Xato: yoqFunksiya is not defined
}
console.log("davom etyapmiz"); // davom etyapmiz
```

Xato bo'lmasa, `catch` o'tkazib yuboriladi. Xato bo'lsa, `try` ning qolgani tashlanib, `catch` ga o'tiladi.

Ikki cheklov:

- **sintaksis xatosini** ushlamaydi: bunday skript umuman ishga tushmaydi;
- **keyinroq** ishlaydigan kodni ushlamaydi:

```js run error
try {
  setTimeout(() => { yoqFunksiya(); }, 0);
} catch {
  console.log("bu yerga kelmaydi");
}
```

Taymer ishlaganda `try` allaqachon tugagan. `try..catch` ni callback **ichiga** yozing.

## Xato obyekti

- `name` — turi: `ReferenceError`, `TypeError`, `SyntaxError`, `RangeError`;
- `message` — matni;
- `stack` — chaqiruvlar zanjiri, sozlash uchun (standartda yo'q, lekin hamma joyda bor).

Obyekt kerak bo'lmasa, `catch { ... }` deb yozsa bo'ladi.

## Amaliy misol

```js run
function oqi(json) {
  try {
    return JSON.parse(json);
  } catch (e) {
    console.log("Ma'lumot buzilgan:", e.name); // Ma'lumot buzilgan: SyntaxError
    return null;
  }
}
console.log(oqi("{buzuq")); // null
```

Haqiqiy dasturda bu yerda foydalanuvchiga xabar beriladi, so'rov takrorlanadi yoki xato jurnalga yoziladi.

## throw

JSON to'g'ri, lekin kerakli maydon yo'q. JavaScript uchun bu xato emas, **biz** uchun xato. O'zimiz tashlaymiz:

```js run
function foydalanuvchi(json) {
  const u = JSON.parse(json);
  if (!u.ism) throw new SyntaxError("ism maydoni yo'q");
  return u;
}
try {
  foydalanuvchi('{"yosh": 30}');
} catch (e) {
  console.log(`${e.name}: ${e.message}`); // SyntaxError: ism maydoni yo'q
}
```

Texnik jihatdan istalgan qiymatni tashlash mumkin, lekin har doim `Error` yoki vorisini tashlang: unda `stack` bor.

## Qayta tashlash

`catch` `try` dagi **hamma** xatoni ushlaydi, dasturlash xatosini ham. Quyida o'zgaruvchi nomi xato yozilgan, xabar esa butunlay chalg'itadi:

```js run
try {
  const u = JSON.parse('{"ism": "Aziza"}');
  console.log(uu.ism); // — nomi xato yozilgan
} catch (e) {
  console.log("JSON buzilgan"); // JSON buzilgan — yolg'on
}
```

Qoida: **faqat o'zingiz tushunadigan xatoni ishlang, qolganini qayta tashlang**:

```js run error
try {
  const u = JSON.parse('{"ism": "Aziza"}');
  console.log(uu.ism);
} catch (e) {
  if (!(e instanceof SyntaxError)) throw e;
  console.log("JSON buzilgan");
}
```

Bo'sh `catch {}` esa eng yomoni: xato izsiz yo'qoladi.

## finally

Natija qanday bo'lmasin, bajariladigan qism. Boshlangan ishni yakunlash uchun: yuklanish belgisini yashirish, faylni yopish, o'lchovni tugatish:

```js run
function yukla(ok) {
  console.log("yuklanmoqda"); // yuklanmoqda
  try {
    if (!ok) throw new Error("tarmoq yo'q");
    return "ma'lumot";
  } catch (e) {
    return "xato: " + e.message;
  } finally {
    console.log("belgi yashirildi"); // belgi yashirildi
  }
}
console.log(yukla(true), "|", yukla(false)); // ma'lumot | xato: tarmoq yo'q
```

`finally` `return` dan ham keyin ishlaydi. Uning ichida `return` yozmang: u oldingi natijani ham, xatoni ham yutib yuboradi.

`catch` siz `try..finally` ham bor: xatoni shu yerda ishlamaymiz, lekin o'zimizdan keyin tozalab ketamiz.

## Global ushlash

Hech kim ushlamagan xatolar uchun brauzerda `window.addEventListener("error", ...)` va promise'lar uchun `unhandledrejection` hodisasi bor. Ular dasturni qutqarish uchun emas, xatoni **jurnalga** yuborish uchun ishlatiladi (Sentry va shunga o'xshash xizmatlar).

## Xulosa

- `try` → xato bo'lsa `catch` → har doim `finally`.
- `throw new Error("...")` — o'z xatongiz.
- Notanish xatoni qayta tashlang, uni yutib yubormang.

--- task
`qaytaUrin(f, n)` — `f()` ni chaqiradi va natijasini qaytaradi. Xato chiqsa, yana urinadi, jami ko'pi bilan `n` marta. Hammasi muvaffaqiyatsiz bo'lsa, **oxirgi** xatoni tashlasin. `TypeError` dasturlash xatosi hisoblanadi: uni qayta urinmasdan darhol tashlasin.
--- starter
function qaytaUrin(f, n) {
  return f();
}

let urinish = 0;
const natija = qaytaUrin(() => {
  urinish++;
  if (urinish < 3) throw new Error(`band (${urinish})`);
  return "javob";
}, 5);
console.log(natija, urinish);
--- checks
const sinov = (n, f) => { let k = 0; try { return ["natija", qaytaUrin(() => f(++k), n), k]; } catch (e) { return ["xato", e.message, k]; } };
teng(sinov(5, k => { if (k < 3) throw new Error("band"); return "ok"; }), ["natija", "ok", 3], "Uchinchi urinishda muvaffaqiyat");
teng(sinov(3, k => { throw new Error("xato " + k); }), ["xato", "xato 3", 3], "Hammasi muvaffaqiyatsiz");
teng(sinov(5, k => { throw new TypeError("t" + k); }), ["xato", "t1", 1], "TypeError");
teng(sinov(3, () => undefined), ["natija", undefined, 1], "undefined qaytargan f");
teng(sinov(1, () => { throw new Error("a"); }), ["xato", "a", 1], "n = 1");
--- solution
function qaytaUrin(f, n) {
  for (let i = 1; ; i++) {
    try {
      return f();
    } catch (e) {
      if (e instanceof TypeError || i >= n) throw e;
    }
  }
}

let urinish = 0;
const natija = qaytaUrin(() => {
  urinish++;
  if (urinish < 3) throw new Error(`band (${urinish})`);
  return "javob";
}, 5);
console.log(natija, urinish);
--- expected
javob 3
--- hints
- Sikl ichida try { return f(); } catch (e) { ... }. Muvaffaqiyatda return sikldan ham chiqaradi.
- catch da ikki holatda qayta tashlang: TypeError bo'lsa yoki urinishlar tugagan bo'lsa.
