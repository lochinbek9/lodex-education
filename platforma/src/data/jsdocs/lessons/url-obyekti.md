Manzilni satrlarni qo'shib yasash xatoga olib keladi: bo'shliq, `&`, kirill harfi yoki ortiqcha `/` hammasini buzadi. `URL` klassi uni qismlarga ajratadi va to'g'ri kodlaydi.

## Yaratish

```js run
const u = new URL("https://lodex.uz:8080/kurs/js?bet=2&til=uz#mashq");
console.log(u.protocol, u.host, u.hostname, u.port); // https: lodex.uz:8080 lodex.uz 8080
console.log(u.pathname, u.search, u.hash);           // /kurs/js ?bet=2&til=uz #mashq
console.log(u.origin);                               // https://lodex.uz:8080
```

Nisbiy manzil uchun ikkinchi argument — asos:

```js run
console.log(new URL("dars-2", "https://lodex.uz/kurs/dars-1").href);  // https://lodex.uz/kurs/dars-2
console.log(new URL("dars-2", "https://lodex.uz/kurs/").href);        // https://lodex.uz/kurs/dars-2
console.log(new URL("/dars-2", "https://lodex.uz/kurs/js/").href);    // https://lodex.uz/dars-2
```

Asosdagi oxirgi `/` dan keyingi qism tashlab yuboriladi, brauzer havolalarda ham shunday qiladi.

Noto'g'ri manzil xato beradi, oldindan tekshirish uchun `URL.canParse`:

```js run
console.log(URL.canParse("lodex.uz"), URL.canParse("https://lodex.uz")); // false true
```

`URL` obyektini `fetch`, `location`, `new Request` ga to'g'ridan-to'g'ri berish mumkin.

## searchParams

So'rov parametrlari bilan ishlaydigan qulay obyekt:

```js run
const u = new URL("https://lodex.uz/qidiruv");
u.searchParams.set("q", "o'zbek & rus");
u.searchParams.append("teg", "js");
u.searchParams.append("teg", "web");
console.log(u.href); // https://lodex.uz/qidiruv?q=o%27zbek+%26+rus&teg=js&teg=web

console.log(u.searchParams.get("q"));      // o'zbek & rus
console.log(u.searchParams.getAll("teg")); // [ 'js', 'web' ]
console.log(u.searchParams.get("yoq"));    // null
```

`set`, `append`, `get`, `getAll`, `has`, `delete`, `sort` bor, `for...of` bilan aylanish mumkin. Qiymatlar doim **satr**. `URLSearchParams` alohida ham ishlaydi: `new URLSearchParams({ bet: 2 })`, `new URLSearchParams(location.search)`.

## Kodlash

Manzilda ruxsat etilmagan belgilar `%XX` ko'rinishida yoziladi: har UTF-8 bayt uchun bittadan. `URL` buni o'zi qiladi:

```js run
const u = new URL("https://uz.wikipedia.org/wiki/Ўзбекистон");
console.log(u.pathname.slice(0, 18));      // /wiki/%D0%8E%D0%B7
console.log(decodeURIComponent(u.pathname)); // /wiki/Ўзбекистон
```

Qo'lda yig'ish kerak bo'lsa, har **qismni** `encodeURIComponent` bilan kodlang. `encodeURI` butun manzil uchun: u `&`, `=`, `?`, `/` ga tegmaydi, shuning uchun qiymatga yaramaydi:

```js run
const q = "Rok&Pop";
console.log(encodeURI(q), encodeURIComponent(q)); // Rok&Pop Rok%26Pop
```

`searchParams` bo'shliqni `+` qiladi, `encodeURIComponent` esa `%20`. Ikkalasi ham so'rov qismida to'g'ri.

## Xavfsizlik

Foydalanuvchi bergan manzilni havola qilishdan oldin protokolini tekshiring: `javascript:alert(1)` ham «manzil». Domenni solishtirganda `hostname` ga qarang, satrda `includes` emas: `https://yovuz.com/?lodex.uz` ichida ham `lodex.uz` bor.

## Xulosa

- `new URL(manzil, asos)` — ajratish va yig'ish.
- `searchParams` — parametrlar, kodlash o'zidan.
- Qismni qo'lda kodlash — `encodeURIComponent`.

--- task
`manzil(asos, yol, parametrlar)` manzil satrini qaytarsin: `null` va `undefined` parametrlar tashlansin, massiv bo'lsa har elementi alohida qo'shilsin, bor parametrlar almashsin. `tashqimi(havola, sahifa)` — `havola` (nisbiy bo'lishi mumkin) `sahifa` ga nisbatan boshqa **manbagami**; `http`/`https` bo'lmagan yoki buzuq havola uchun `null`. `tozala(url)` — `utm_` bilan boshlangan va `fbclid` parametrlarni olib tashlasin, qolgani tartibi bilan qolsin.
--- starter
function manzil(asos, yol, parametrlar = {}) {

}

function tashqimi(havola, sahifa) {

}

function tozala(url) {

}

console.log(manzil("https://lodex.uz/kurs/", "js?bet=1", { bet: 2, teg: ["a", "b"], q: null }));
console.log(tashqimi("/blog", "https://lodex.uz/kurs"), tashqimi("javascript:alert(1)", "https://lodex.uz"));
console.log(tozala("https://lodex.uz/?utm_source=tg&bet=2&fbclid=x"));
--- checks
teng(manzil("https://lodex.uz/kurs/", "js?bet=1", { bet: 2, teg: ["a", "b"], q: null }), "https://lodex.uz/kurs/js?bet=2&teg=a&teg=b", "manzil: almashtirish va massiv");
teng(manzil("https://a.uz", "/x", { q: "a&b=c", n: 0, u: undefined, b: false }), "https://a.uz/x?q=a%26b%3Dc&n=0&b=false", "manzil: kodlash, 0 va false");
teng(manzil("https://a.uz", "/x"), "https://a.uz/x", "manzil: parametrsiz");
teng(manzil("https://a.uz", "/x?teg=z", { teg: ["a"] }), "https://a.uz/x?teg=a", "manzil: massiv borini almashtiradi");
const S = "https://lodex.uz/kurs/js";
for (const [h, j] of [["/blog", false], ["dars-2", false], ["https://lodex.uz/", false], ["http://lodex.uz/", true], ["//b.uz/x", true], ["https://b.uz/?lodex.uz", true], ["javascript:alert(1)", null], ["mailto:a@b.uz", null], ["https://", null]]) teng(tashqimi(h, S), j, `tashqimi(${JSON.stringify(h)})`);
teng(tozala("https://lodex.uz/?utm_source=tg&bet=2&utm_medium=x&fbclid=x&a=1"), "https://lodex.uz/?bet=2&a=1", "tozala natijasi");
teng(tozala("https://lodex.uz/a?utm_a=1&utm_b=2#x"), "https://lodex.uz/a#x", "Hammasi tashlanganda");
--- solution
function manzil(asos, yol, parametrlar = {}) {
  const u = new URL(yol, asos);
  for (const [kalit, qiymat] of Object.entries(parametrlar)) {
    if (qiymat === null || qiymat === undefined) continue;
    u.searchParams.delete(kalit);
    for (const q of [qiymat].flat()) u.searchParams.append(kalit, q);
  }
  return u.href;
}

function tashqimi(havola, sahifa) {
  if (!URL.canParse(havola, sahifa)) return null;
  const u = new URL(havola, sahifa);
  if (!["http:", "https:"].includes(u.protocol)) return null;
  return u.origin !== new URL(sahifa).origin;
}

function tozala(url) {
  const u = new URL(url);
  for (const kalit of [...u.searchParams.keys()]) {
    if (kalit.startsWith("utm_") || kalit === "fbclid") u.searchParams.delete(kalit);
  }
  return u.href;
}

console.log(manzil("https://lodex.uz/kurs/", "js?bet=1", { bet: 2, teg: ["a", "b"], q: null }));
console.log(tashqimi("/blog", "https://lodex.uz/kurs"), tashqimi("javascript:alert(1)", "https://lodex.uz"));
console.log(tozala("https://lodex.uz/?utm_source=tg&bet=2&fbclid=x"));
--- expected
https://lodex.uz/kurs/js?bet=2&teg=a&teg=b
false null
https://lodex.uz/?bet=2
--- hints
- [qiymat].flat() bitta qiymatni ham, massivni ham bir xil aylanishga imkon beradi.
- URL.canParse(havola, sahifa) buzuq havolani oldindan aniqlaydi. protocol oxirida ikki nuqta bor: "https:".
- Aylanayotganda o'chirmang: avval kalitlarni [...u.searchParams.keys()] bilan nusxalang.
