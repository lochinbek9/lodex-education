Boshqa manbadagi (protokol, domen yoki port farq qilsa) serverga so'rov yuborganda, konsolda ko'pincha «blocked by CORS policy» chiqadi. Bu kodingizdagi xato emas: **o'sha server** sizning saytingizga ruxsat bermagan.

## Nega kerak

Foydalanuvchi bankiga kirgan holda yovuz saytni ochdi deylik. Cheklov bo'lmasa, yovuz sayt `fetch("https://bank.uz/hisob")` qilib, foydalanuvchi cookie'lari bilan ma'lumotni o'qib olardi. **CORS** (Cross-Origin Resource Sharing) — server «falon saytga javobimni o'qish mumkin» deb aytadigan tizim.

Muhimi: cheklov **brauzerda**. Server va `curl` da CORS yo'q. Shuning uchun u API'ni himoyalamaydi, foydalanuvchini himoyalaydi.

## Oddiy so'rovlar

Usuli `GET`, `POST` yoki `HEAD`, qo'shimcha sarlavhasiz va `Content-Type` faqat `text/plain`, `multipart/form-data` yoki `application/x-www-form-urlencoded` bo'lsa, so'rov **darhol** ketadi. Bular oddiy HTML forma ham yubora oladigan so'rovlar.

Brauzer o'zi `Origin` sarlavhasini qo'shadi, server javobda ruxsat beradi:

```
GET /kurslar
Origin: https://lodex.uz

200 OK
Access-Control-Allow-Origin: https://lodex.uz
```

`Access-Control-Allow-Origin` da aynan sizning manbangiz yoki `*` bo'lsa, javob o'qiladi. Bo'lmasa — `fetch` rad etiladi. So'rov serverga **yetib borgan** bo'ladi, faqat javobni o'qib bo'lmaydi.

## Oldindan so'rov (preflight)

JSON yuborish, `PUT`, `DELETE`, `Authorization` sarlavhasi — oddiy emas. Brauzer avval ruxsat so'raydi:

```
OPTIONS /kurslar
Origin: https://lodex.uz
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type

204 No Content
Access-Control-Allow-Origin: https://lodex.uz
Access-Control-Allow-Methods: GET, POST, DELETE
Access-Control-Allow-Headers: content-type, authorization
Access-Control-Max-Age: 86400
```

Ruxsat kelsa, asosiy so'rov yuboriladi. `Max-Age` — ruxsatni necha soniya eslab qolish. Kodda hech narsa o'zgarmaydi, hammasini brauzer qiladi. Lekin server `OPTIONS` ga javob berishi va **asosiy javobga ham** `Allow-Origin` ni qo'yishi kerak.

## Sarlavhalarni o'qish

Begona javobda faqat bir nechta sarlavha ko'rinadi (`Content-Type`, `Content-Length`, `Cache-Control` va shu kabilar). Boshqasi uchun server `Access-Control-Expose-Headers: X-Jami` yozadi.

## Cookie bilan

Begona manbaga cookie yuborilmaydi. Kerak bo'lsa:

```js
fetch("https://api.misol.uz/men", { credentials: "include" });
```

Server ham ikki sarlavha beradi: `Access-Control-Allow-Credentials: true` va **aniq** manba. `*` bu holda qabul qilinmaydi.

## Nima qilish kerak

1. Server o'zingizniki — unda ruxsat sarlavhalarini sozlang.
2. Begona API — o'z serveringiz orqali so'rang (proksi). API kalitlari ham shunda sir qoladi.
3. `mode: "no-cors"` — yechim **emas**: xato yo'qoladi, lekin javob ham bo'sh va o'qib bo'lmaydigan bo'ladi.

Brauzer kengaytmasi bilan CORS'ni o'chirish faqat sizning kompyuteringizda «tuzatadi».

## Xulosa

- Ruxsatni server beradi: `Access-Control-Allow-Origin`.
- JSON, `PUT`, `DELETE`, maxsus sarlavhalar oldindan `OPTIONS` so'rovini chaqiradi.
- Cookie uchun ikkala tomon rozi bo'lishi kerak, `*` bilan bo'lmaydi.

--- task
Brauzer mantig'ini yozing. `oldindanmi({ usul, sarlavhalar })` — preflight kerakmi. Kerak emas: usul `GET`, `POST`, `HEAD` va sarlavhalar faqat `accept`, `accept-language`, `content-language`, `content-type` (qiymati uch oddiy turdan biri, `; charset=...` qo'shilishi mumkin). Usul va nomlar istalgan registrda. `oqiladimi(manba, sozlama, javob)` — javobni o'qish mumkinmi: `javob` — kichik harfli sarlavhalar obyekti, `sozlama.credentials === "include"` bo'lsa, aniq manba va `access-control-allow-credentials: "true"` kerak.
--- starter
function oldindanmi({ usul = "GET", sarlavhalar = {} }) {

}

function oqiladimi(manba, sozlama, javob) {

}

console.log(oldindanmi({ usul: "POST", sarlavhalar: { "Content-Type": "application/json" } }));
console.log(oqiladimi("https://lodex.uz", {}, { "access-control-allow-origin": "*" }));
--- checks
for (const [s, j] of [
  [{}, false], [{ usul: "post" }, false], [{ usul: "DELETE" }, true],
  [{ usul: "POST", sarlavhalar: { "Content-Type": "application/json" } }, true],
  [{ usul: "POST", sarlavhalar: { "content-type": "text/plain; charset=utf-8" } }, false],
  [{ usul: "POST", sarlavhalar: { "Content-Type": "Multipart/Form-Data; boundary=x" } }, false],
  [{ sarlavhalar: { Authorization: "Bearer x" } }, true], [{ sarlavhalar: { "Accept-Language": "uz" } }, false],
]) teng(oldindanmi(s), j, `oldindanmi(${JSON.stringify(s)})`);
const M = "https://lodex.uz", K = { credentials: "include" }, A = "access-control-allow-origin", C = "access-control-allow-credentials";
for (const [s, h, j, nima] of [
  [{}, {}, false, "ruxsat yo'q"], [{}, { [A]: "*" }, true, "yulduzcha"], [{}, { [A]: M }, true, "aniq manba"], [{}, { [A]: "https://a.uz" }, false, "boshqa manba"],
  [K, { [A]: "*", [C]: "true" }, false, "cookie va yulduzcha"], [K, { [A]: M }, false, "cookie, ruxsatsiz"], [K, { [A]: M, [C]: "true" }, true, "cookie, ikkala ruxsat"],
]) teng(oqiladimi(M, s, h), j, `oqiladimi: ${nima}`);
--- solution
function oldindanmi({ usul = "GET", sarlavhalar = {} }) {
  if (!["GET", "POST", "HEAD"].includes(usul.toUpperCase())) return true;
  const oddiyNomlar = ["accept", "accept-language", "content-language", "content-type"];
  const oddiyTurlar = ["text/plain", "multipart/form-data", "application/x-www-form-urlencoded"];

  return Object.entries(sarlavhalar).some(([nom, qiymat]) => {
    const n = nom.toLowerCase();
    if (!oddiyNomlar.includes(n)) return true;
    return n === "content-type" && !oddiyTurlar.includes(qiymat.split(";")[0].trim().toLowerCase());
  });
}

function oqiladimi(manba, sozlama, javob) {
  const ruxsat = javob["access-control-allow-origin"];
  if (sozlama.credentials === "include") {
    return ruxsat === manba && javob["access-control-allow-credentials"] === "true";
  }
  return ruxsat === "*" || ruxsat === manba;
}

console.log(oldindanmi({ usul: "POST", sarlavhalar: { "Content-Type": "application/json" } }));
console.log(oqiladimi("https://lodex.uz", {}, { "access-control-allow-origin": "*" }));
--- expected
true
true
--- hints
- Birorta «oddiy bo'lmagan» narsa bo'lsa yetadi: some qulay.
- Content-Type dan ; gacha bo'lgan qismini olib, kichik harfga keltiring.
- Cookie bilan so'rovda yulduzcha qabul qilinmaydi, faqat aniq manba.
