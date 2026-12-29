Kvadrat qavs ichida bir nechta belgi yozilsa, «ulardan **istalgan bittasi**» degani: `[aou]`. Bu — to'plam.

## To'plam

```js run
console.log("tok, tik, tek".match(/t[oi]k/g)); // [ 'tok', 'tik' ]
console.log(/^[bd]ars$/.test("dars"), /^[bd]ars$/.test("bdars")); // true false
```

Ichida nechta belgi bo'lmasin, matndan **bitta** belgiga mos keladi.

## Oraliq

Chiziqcha oraliqni bildiradi: `[a-z]`, `[0-9]`, `[0-9A-F]`:

```js run
console.log("Rang #FFAA00".match(/#[0-9A-F]{6}/)[0]); // #FFAA00
console.log("0xAF".match(/x[0-9A-F][0-9A-F]/)[0]);    // xAF
```

Belgi sinflarini ham qo'shish mumkin: `[\w-]` — `\w` yoki chiziqcha, `[\s\d]` — bo'shliq yoki raqam. `\d` ning o'zi — `[0-9]`, `\w` — `[a-zA-Z0-9_]`.

Oraliq Unicode tartibida olinadi. `[а-я]` ga `ё`, `қ`, `ғ`, `ҳ`, `ў` **kirmaydi**: ular alifbodagi o'rnida emas, boshqa joyda turadi. Kirill uchun `\p{Script=Cyrillic}` ishonchli. `[A-z]` ham xato: orasiga `[`, `\`, `^`, `_` kabi belgilar ham tushadi.

## Inkor to'plam

Boshida `^` tursa, «**bulardan boshqa** istalgan belgi»:

```js run
console.log("aziza@misol.uz".match(/[^@]+/g));      // [ 'aziza', 'misol.uz' ]
console.log("matn (izoh) yana".match(/\([^)]*\)/)[0]); // (izoh)
```

Ikkinchi namuna juda foydali: `\(`, keyin yopuvchi qavsdan boshqa belgilar, keyin `\)`. Bu `\(.*\)` ga qaraganda aniqroq va tezroq.

Diqqat: `[^...]` ham bitta belgi **talab qiladi**. `/Java[^S]/` `"Java"` ni topmaydi, chunki keyin belgi yo'q. Yangi qator ham `[^S]` ga mos keladi.

## Ekranlash

Qavs ichida ko'p maxsus belgi oddiyga aylanadi: `[.+()]` — nuqta, plyus, qavslar. Maxsus bo'lib qoladiganlari:

- `]` — ekranlash shart: `\]`;
- `\` — `\\`;
- `^` — faqat eng boshida maxsus;
- `-` — orada oraliq bildiradi. Oddiy chiziqchani chetga qo'ying: `[+*-]`.

```js run
console.log("8 - 2 * 3".match(/[-+*/]/g)); // [ '-', '*' ]
```

## Uzun belgilar

Emoji to'plamda `u` bayrog'isiz ikkiga bo'linib ketadi. `/[😀😎]/u` deb yozing.

## Xulosa

- `[abc]` — bittasi, `[a-z]` — oraliq, `[^abc]` — bulardan boshqasi.
- To'plam doim **bitta** belgi.
- Chiziqchani chetga qo'ying, `[а-я]` ga o'zbek harflari kirmaydi.

--- task
`kuchi(parol)` parolda uchraydigan belgi turlari sonini qaytarsin (0–4): lotin kichik harfi, lotin katta harfi, raqam, `!@#$%^&*-_+=[]` belgilaridan biri. `slug(matn)` sarlavhadan manzil yasasin: kichik harflar, `'`, `’`, `ʻ` o'chadi, lotin harfi va raqamdan boshqa har qanday ketma-ketlik **bitta** `-` ga aylanadi, chetlarida `-` qolmaydi.
--- starter
function kuchi(parol) {

}

function slug(matn) {

}

console.log(kuchi("Salom-123"), kuchi("salom"));
console.log(slug("  O'zbek tili: 5-sinf (2026)! "));
--- checks
for (const [p, n] of [["salom", 1], ["Salom", 2], ["Salom-123", 4], ["12]", 2], ["", 0], ["салом", 0], ["a^", 2], ["a.b", 1]]) teng(kuchi(p), n, `kuchi(${JSON.stringify(p)})`);
teng(slug("  O'zbek tili: 5-sinf (2026)! "), "ozbek-tili-5-sinf-2026", "slug natijasi");
teng(slug("Ma’no — bogʻ"), "mano-bog", 'slug("Ma’no — bogʻ")');
teng(slug("!!!"), "", 'slug("!!!")');
--- solution
function kuchi(parol) {
  const turlar = [/[a-z]/, /[A-Z]/, /[0-9]/, /[!@#$%^&*_+=[\]-]/];
  return turlar.filter(t => t.test(parol)).length;
}

function slug(matn) {
  return matn
    .toLowerCase()
    .replace(/['’ʻ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

console.log(kuchi("Salom-123"), kuchi("salom"));
console.log(slug("  O'zbek tili: 5-sinf (2026)! "));
--- expected
4 1
ozbek-tili-5-sinf-2026
--- hints
- Har tur uchun alohida namuna yozib, massivda test bilan sanang.
- To'plamda ] ni ekranlang, - ni oxiriga qo'ying, ^ boshida turmasin.
- [^a-z0-9]+ — harf va raqamdan boshqalarning ketma-ketligi. Tutuq belgisini undan oldin o'chiring.
