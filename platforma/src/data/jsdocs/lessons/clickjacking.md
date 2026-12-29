**Clickjacking** — foydalanuvchini o'zi bilmagan holda begona saytdagi tugmani bosishga majburlash. Hujumchi sizning saytingizni **ko'rinmas** iframe qilib, o'z sahifasidagi jozibali tugma ustiga qo'yadi. Foydalanuvchi «Yutuqni olish»ni bosdim deb o'ylaydi, aslida saytingizdagi «Obuna bo'lish» yoki «O'chirish» tugmasini bosadi. U saytingizga kirgan bo'lsa, amal uning nomidan bajariladi.

## Qanday ko'rinadi

Quyida ikkala qatlam ko'rinib turishi uchun iframe yarim shaffof. Haqiqiy hujumda `opacity: 0` bo'ladi:

```html run height=130
<style>
  .qatlam { position: relative; height: 90px; }
  .qatlam iframe { position: absolute; left: 0; top: 0; width: 260px; height: 80px; border: 0; opacity: 0.5; z-index: 1; }
  .qatlam .yem { position: absolute; left: 12px; top: 14px; padding: 6px 10px; }
</style>
<div class="qatlam">
  <button class="yem">Yutuqni olish</button>
  <iframe srcdoc="<button style='margin:6px 4px;padding:6px 10px;background:#fecaca' onclick='this.textContent=&quot;Bu tugma bosildi&quot;'>Hisobni o'chirish</button>"></iframe>
</div>
<script>
  const ustki = document.elementFromPoint(60, 40);
  console.log(ustki.tagName); // IFRAME
</script>
```

«Yutuqni olish» ni bosib ko'ring: bosish ustki qatlamga tushadi.

Klaviatura bilan bunday hujum qilish qiyin: foydalanuvchi yozgan harflar maydonda ko'rinmayotganini sezadi. Shu sababli hujum aynan bosishga mo'ljallangan.

## Himoya: sahifani iframe'ga qo'ymaslik

Asosiy himoya — **server sarlavhasi**. Brauzer uni ko'rib, sahifani iframe ichida ochmaydi.

Zamonaviy usul:

```
Content-Security-Policy: frame-ancestors 'none'
Content-Security-Policy: frame-ancestors 'self' https://hamkor.uz
```

`'none'` — hech kimga, `'self'` — faqat o'z saytimizga, manzillar — ro'yxatdagilarga.

Eski usul: `X-Frame-Options: DENY` yoki `SAMEORIGIN`. Ikkalasi bo'lsa, brauzer `frame-ancestors` ga qaraydi. Bu sarlavhalar `<meta>` tegida **ishlamaydi**, faqat server yuborishi kerak.

## Cookie himoyasi

Kirish cookie'siga `SameSite=Lax` yoki `Strict` berilsa, begona sayt iframe'ida u **yuborilmaydi**: iframe ichida foydalanuvchi tizimga kirmagan holatda ko'rinadi va bosilgan tugma zarar bermaydi. Bu haqda «Cookie» mavzusida.

## Eskirgan himoya: framebusting

Avvallari JavaScript bilan himoyalanishgan:

```js
if (top !== window) top.location = window.location; // ishonchsiz
```

Buni oson aylanib o'tiladi: hujumchi iframe'ga `sandbox` qo'ysa, sahifa `top` ni o'zgartira olmaydi. Qo'shimcha qatlam sifatida sahifani yashirib turish usuli bor: sukut bo'yicha ustini to'siq yopadi va faqat `top === window` bo'lsa olinadi. Lekin bu server sarlavhasining o'rnini bosmaydi.

## Muhim amallar

Hisobni o'chirish, pul o'tkazish kabi amallarda qo'shimcha tasdiq (parol, matn yozish) so'rang. Bir bosishda bajariladigan qaytarib bo'lmas amal — clickjacking'siz ham yomon.

## Xulosa

- Hujum ko'rinmas iframe va aldamchi tugmaga qurilgan.
- Himoya serverda: `frame-ancestors`, zaxira sifatida `X-Frame-Options`.
- `SameSite` cookie ikkinchi qatlam.

--- task
Brauzer qarorini takrorlang: `ochiladimi(sarlavhalar, sayt, ota)` sahifani `ota` manbasidagi iframe'da ochish mumkinmi, shuni qaytarsin. `sarlavhalar` — kalitlari **istalgan registrda** yozilgan obyekt, `sayt` va `ota` — manbalar (`"https://a.uz"`). Qoidalar: `Content-Security-Policy` da `frame-ancestors` bo'lsa, faqat o'sha hal qiladi (`'none'`, `'self'`, aniq manbalar, `https://*.a.uz` ko'rinishidagi quyi domenlar; bir nechta bo'lsa birortasi mos kelsa yetadi). Bo'lmasa `X-Frame-Options`: `DENY` yoki `SAMEORIGIN`. Ikkalasi yo'q bo'lsa — mumkin.
--- starter
function ochiladimi(sarlavhalar, sayt, ota) {

}

const sayt = "https://bank.uz";
console.log(ochiladimi({}, sayt, "https://yovuz.uz"));
console.log(ochiladimi({ "X-Frame-Options": "DENY" }, sayt, sayt));
console.log(ochiladimi({ "Content-Security-Policy": "default-src 'self'; frame-ancestors 'self' https://*.hamkor.uz" }, sayt, "https://a.hamkor.uz"));
--- checks
const S = "https://bank.uz", Y = "https://yovuz.uz", H = "https://a.hamkor.uz";
const csp = x => ({ "content-security-policy": x });
for (const [h, ota, j, nima] of [
  [{}, Y, true, "sarlavhasiz"],
  [{ "X-Frame-Options": "DENY" }, S, false, "DENY, o'z sayti"],
  [{ "x-frame-options": "sameorigin" }, S, true, "sameorigin, o'z sayti"],
  [{ "X-FRAME-OPTIONS": "SAMEORIGIN" }, Y, false, "SAMEORIGIN, begona"],
  [csp("frame-ancestors 'none'"), S, false, "'none'"],
  [csp("default-src 'self'; frame-ancestors 'self'"), S, true, "'self', o'z sayti"],
  [csp("frame-ancestors 'self'"), Y, false, "'self', begona"],
  [csp("frame-ancestors 'self' https://*.hamkor.uz"), H, true, "quyi domen"],
  [csp("frame-ancestors https://*.hamkor.uz"), "https://hamkor.uz", false, "yulduzcha asosiy domenga mos emas"],
  [csp("frame-ancestors https://*.hamkor.uz"), "https://yovuzhamkor.uz", false, "o'xshash domen"],
  [csp("frame-ancestors https://a.hamkor.uz"), H, true, "aniq manba"],
  [{ ...csp("frame-ancestors https://a.hamkor.uz"), "X-Frame-Options": "DENY" }, H, true, "CSP X-Frame-Options dan ustun"],
  [{ ...csp("default-src 'self'"), "X-Frame-Options": "DENY" }, H, false, "CSP da frame-ancestors yo'q"],
]) teng(ochiladimi(h, S, ota), j, nima);
--- solution
function ochiladimi(sarlavhalar, sayt, ota) {
  const h = Object.fromEntries(Object.entries(sarlavhalar).map(([k, v]) => [k.toLowerCase(), v]));

  const qoida = (h["content-security-policy"] ?? "")
    .split(";")
    .map(x => x.trim().split(/\s+/))
    .find(([nom]) => nom === "frame-ancestors");

  if (qoida) {
    return qoida.slice(1).some(manba => {
      if (manba === "'self'") return ota === sayt;
      if (!manba.includes("://*.")) return manba === ota;
      const [protokol, domen] = manba.split("*");
      return ota.startsWith(protokol) && ota.endsWith(domen);
    });
  }

  const eski = h["x-frame-options"]?.toUpperCase();
  if (eski === "DENY") return false;
  if (eski === "SAMEORIGIN") return ota === sayt;
  return true;
}

const sayt = "https://bank.uz";
console.log(ochiladimi({}, sayt, "https://yovuz.uz"));
console.log(ochiladimi({ "X-Frame-Options": "DENY" }, sayt, sayt));
console.log(ochiladimi({ "Content-Security-Policy": "default-src 'self'; frame-ancestors 'self' https://*.hamkor.uz" }, sayt, "https://a.hamkor.uz"));
--- expected
true
false
true
--- hints
- Avval hamma kalitni kichik harfga keltirib, yangi obyekt yasang.
- CSP ni ; bo'yicha, har qismini bo'shliq bo'yicha bo'ling va frame-ancestors bilan boshlanganini toping.
- "https://*.hamkor.uz".split("*") → ["https://", ".hamkor.uz"]: boshi va oxirini tekshiring. Oxirida nuqta borligi yovuzhamkor.uz ni to'sadi.
