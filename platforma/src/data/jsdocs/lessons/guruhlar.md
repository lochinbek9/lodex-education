Qavslar ikki ish qiladi: namuna qismini **birlashtiradi** (miqdor hammasiga tegishli bo'ladi) va topilgan bo'lakni **alohida eslab qoladi**.

## Birlashtirish

```js run
console.log("Haha hahaha!".match(/(ha)+/gi));  // [ 'Haha', 'hahaha' ]
console.log("mail.lodex.uz".match(/(\w+\.)+\w+/)[0]); // mail.lodex.uz
```

## Bo'laklarni olish

`g` siz `match` natijasida `[0]` — butun moslik, `[1]` dan boshlab qavslar:

```js run
const m = "Sana: 2026-12-29".match(/(\d{4})-(\d{2})-(\d{2})/);
console.log(m[0], m[1], m[3]); // 2026-12-29 2026 29

const [, yil, oy] = m;
console.log(yil, oy); // 2026 12
```

Qavslar **ochilish tartibida** raqamlanadi, ichma-ichlari ham:

```js run
const [, teg, nom, qolgani] = `<span class="x">`.match(/<(([a-z]+)\s*([^>]*))>/);
console.log(teg);     // span class="x"
console.log(nom);     // span
console.log(qolgani); // class="x"
```

Ixtiyoriy guruh qatnashmasa, uning o'rni bor, qiymati `undefined`:

```js run
const m = "ac".match(/a(z)?(c)/);
console.log(m.length, m[1], m[2]); // 3 undefined c
```

## Nomli guruhlar

Raqamlarni sanash noqulay va namuna o'zgarsa buziladi. `(?<nom>...)` bilan nom beriladi:

```js run
const SANA = /(?<yil>\d{4})-(?<oy>\d{2})-(?<kun>\d{2})/;
const { yil, oy, kun } = "2026-12-29".match(SANA).groups;
console.log(`${kun}.${oy}.${yil}`); // 29.12.2026
```

Almashtirishda — `$<nom>` yoki raqam bilan `$1`:

```js run
console.log("2026-12-29".replace(/(?<y>\d+)-(?<o>\d+)-(?<k>\d+)/, "$<k>.$<o>.$<y>")); // 29.12.2026
console.log("Aziza Karimova".replace(/(\w+) (\w+)/, "$2, $1")); // Karimova, Aziza
```

## Hammasi guruhlari bilan: matchAll

`match` `g` bilan guruhlarni **tashlab yuboradi**. Har moslik tafsiloti kerak bo'lsa — `matchAll`:

```js run
const matn = "a=1, b=22";
console.log(matn.match(/(\w)=(\d+)/g)); // [ 'a=1', 'b=22' ]

for (const [, kalit, qiymat] of matn.matchAll(/(\w)=(\d+)/g)) {
  console.log(kalit, Number(qiymat)); // b 22
}
```

- `g` bayrog'i **shart**, bo'lmasa `TypeError`.
- Massiv emas, iterator qaytaradi: `[...matn.matchAll(...)]`.
- Topilmasa ham `null` emas, bo'sh iterator.

## Eslab qolmaydigan guruh

Faqat birlashtirish kerak bo'lsa, `(?:...)`. Natijada ortiqcha o'rin egallamaydi:

```js run
console.log("Aziza xonim".match(/(?:Aziza|Bobur) (\w+)/)[1]); // xonim
```

## Takrorlangan guruh

Guruhga miqdor qo'yilsa, unda faqat **oxirgi** takror saqlanadi: `"1.2.3".match(/(?:(\d)\.?)+/)[1]` — `"3"`. Hammasi kerak bo'lsa, `matchAll` yoki `split`.

## Xulosa

- `(...)` — eslab qoladi, `(?:...)` — faqat birlashtiradi, `(?<nom>...)` — nom beradi.
- Hamma mosliklar guruhlari bilan — `matchAll` va `g`.
- Qatnashmagan guruh — `undefined`.

--- task
`jurnal(matn)` server jurnalini o'qisin. Har qator: `[2026-12-29 14:05:09] XATO to'lov: karta rad etildi` — vaqt, daraja (katta harflar), bo'lim (ixtiyoriy, `:` gacha), xabar. Obyektlar massivi qaytsin: `{ sana, vaqt, daraja, bolim, xabar }`; bo'lim bo'lmasa `null`. Mos kelmagan qatorlar tashlansin. `ism(matn)` `"Karimova Aziza"` ni `"A. Karimova"` ga aylantirsin (ismlar istalgan alifboda, `o'` ham bo'lishi mumkin).
--- starter
const matn = `[2026-12-29 14:05:09] XATO to'lov: karta rad etildi
bu qator jurnaldan emas
[2026-12-29 14:06:00] MALUMOT server ishga tushdi`;

function jurnal(matn) {

}

function ism(matn) {

}

console.log(jurnal(matn));
console.log(ism("Karimova Aziza"));
--- checks
teng(jurnal(matn), [
  { sana: "2026-12-29", vaqt: "14:05:09", daraja: "XATO", bolim: "to'lov", xabar: "karta rad etildi" },
  { sana: "2026-12-29", vaqt: "14:06:00", daraja: "MALUMOT", bolim: null, xabar: "server ishga tushdi" },
], "jurnal(matn)");
teng(jurnal("[2026-01-02 03:04:05] OGOH baza: soat 10:30 da: to'ldi")[0]?.xabar, "soat 10:30 da: to'ldi", "Xabar ichida yana : bo'lganda");
teng(jurnal(""), [], "Bo'sh jurnal");
teng(ism("Karimova Aziza"), "A. Karimova", 'ism("Karimova Aziza")');
teng(ism("To'rayev Ўткир"), "Ў. To'rayev", "ism: tutuq belgisi va kirill");
--- solution
const matn = `[2026-12-29 14:05:09] XATO to'lov: karta rad etildi
bu qator jurnaldan emas
[2026-12-29 14:06:00] MALUMOT server ishga tushdi`;

function jurnal(matn) {
  const QATOR = /^\[(?<sana>[\d-]+) (?<vaqt>[\d:]+)\] (?<daraja>[A-Z]+) (?:(?<bolim>[^\s:]+): )?(?<xabar>.+)$/gm;
  return [...matn.matchAll(QATOR)].map(({ groups }) => ({ ...groups, bolim: groups.bolim ?? null }));
}

function ism(matn) {
  return matn.replace(/^(\S+)\s+(\p{L})\S*$/u, "$2. $1");
}

console.log(jurnal(matn));
console.log(ism("Karimova Aziza"));
--- expected
[
  {
    sana: '2026-12-29',
    vaqt: '14:05:09',
    daraja: 'XATO',
    bolim: "to'lov",
    xabar: 'karta rad etildi'
  },
  {
    sana: '2026-12-29',
    vaqt: '14:06:00',
    daraja: 'MALUMOT',
    bolim: null,
    xabar: 'server ishga tushdi'
  }
]
A. Karimova
--- hints
- Nomli guruhlar natijani tayyor obyekt qiladi: match.groups.
- Ixtiyoriy bo'lim: (?:(?<bolim>[^\s:]+): )? — bo'sh joysiz so'z, ikki nuqta va bo'shliq.
- Ism uchun \w emas, \S ishlating, birinchi harfni (\p{L}) bilan oling.
