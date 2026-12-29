**Regulyar ifoda** (regex) — matn namunasi: «uchta raqam, keyin chiziqcha» yoki «@ belgisi bor so'z». Telefon raqamini tekshirish, jurnaldan sanalarni ajratish, matndagi hamma havolani topish shu bilan bir qatorda yoziladi.

## Yaratish

```js run
const a = /javob/;               // odatdagi yozuv
const b = new RegExp("javob");   // namuna o'zgaruvchidan yig'ilganda
console.log(a.test("to'g'ri javob"), b.test("savol")); // true false

const soz = "olma";
console.log(new RegExp(soz + "zor").test("olmazor bog'i")); // true
```

`/.../` orasiga o'zgaruvchi qo'yib bo'lmaydi, `new RegExp` shuning uchun kerak.

## Bayroqlar

Namunadan keyin qidirish usulini o'zgartiradigan harflar yoziladi:

| Bayroq | Ma'nosi |
| --- | --- |
| `i` | Katta-kichik harf farqlanmaydi |
| `g` | Hammasi qidiriladi, birinchisi emas |
| `m` | `^` va `$` har qator uchun ishlaydi |
| `s` | Nuqta yangi qatorni ham oladi |
| `u` | To'liq Unicode qo'llab-quvvatlanadi |
| `v` | `u` ning yangi, kengaytirilgan turi |
| `y` | Qidiruv faqat aniq joydan |
| `d` | Topilgan guruhlar o'rni ham beriladi |

## Uch asosiy metod

**`regexp.test(satr)`** — bormi, yo'qmi:

```js run
console.log(/salom/i.test("Assalomu alaykum. SALOM!")); // true
```

**`satr.match(regexp)`** — topilganlarni beradi. `g` bor-yo'qligiga qarab natija butunlay boshqacha:

```js run
const matn = "Olma, olma, OLMA";
console.log(matn.match(/olma/gi)); // [ 'Olma', 'olma', 'OLMA' ]

const bitta = matn.match(/olma/);
console.log(bitta[0], bitta.index); // olma 6

console.log(matn.match(/anor/g)); // null
```

- `g` bilan — topilganlar massivi, tafsilotsiz;
- `g` siz — faqat birinchisi, `index` va guruhlari bilan;
- topilmasa — bo'sh massiv emas, **`null`**. Shuning uchun `matn.match(/anor/g) ?? []` deb yozish qulay.

**`satr.replace(regexp, yangi)`** — almashtirish, yangi satr qaytaradi:

```js run
console.log("2026/12/29".replace(/\//g, "."));      // 2026.12.29
console.log("2026/12/29".replace(/\//, "."));       // 2026.12/29
console.log("narx: 100".replace(/100/, "$& so'm")); // narx: 100 so'm
```

Yangi matndagi maxsus belgilar: `$&` — topilgan qismning o'zi, `$1` — birinchi guruh, `$$` — oddiy dollar belgisi.

## Qachon regex kerak emas

Oddiy qism-satr uchun `includes`, `startsWith`, `replaceAll("a", "b")` tushunarliroq. HTML'ni regex bilan tahlil qilmang, buning uchun `DOMParser` bor.

## Xulosa

- `/namuna/bayroqlar` yoki o'zgaruvchidan `new RegExp`.
- `test` — bormi, `match` — nima topildi, `replace` — almashtirish.
- `match` topa olmasa `null` qaytaradi.

--- task
Uchta funksiya yozing. `sana(matn, soz)` — so'z matnda necha marta uchrashini (katta-kichik harfsiz) qaytaradi, uchramasa `0`. `yashir(matn, sozlar)` — massivdagi har so'zning hamma uchrashini `***` ga almashtiradi (katta-kichik harfsiz). `belgila(matn, soz)` — har topilganini `[...]` ichiga oladi, asl yozilishini saqlab. So'zlar faqat harflardan iborat.
--- starter
function sana(matn, soz) {

}

function yashir(matn, sozlar) {

}

function belgila(matn, soz) {

}

console.log(sana("Olma, olma, OLMA", "olma"));
console.log(yashir("Ahmoq va TENTAK gap", ["ahmoq", "tentak"]));
console.log(belgila("JavaScript va javascript", "javascript"));
--- checks
teng(sana("Olma, olma, OLMA", "olma"), 3, 'sana("Olma, olma, OLMA", "olma")');
teng(sana("Olma", "anor"), 0, 'sana("Olma", "anor")');
teng(yashir("Ahmoq va TENTAK gap, ahmoq", ["ahmoq", "tentak"]), "*** va *** gap, ***", "yashir natijasi");
teng(yashir("Toza gap", []), "Toza gap", "Bo'sh ro'yxat bilan yashir");
teng(belgila("JavaScript va javascript", "javascript"), "[JavaScript] va [javascript]", "belgila natijasi");
--- solution
const namuna = soz => new RegExp(soz, "gi");

function sana(matn, soz) {
  return (matn.match(namuna(soz)) ?? []).length;
}

function yashir(matn, sozlar) {
  return sozlar.reduce((natija, soz) => natija.replace(namuna(soz), "***"), matn);
}

function belgila(matn, soz) {
  return matn.replace(namuna(soz), "[$&]");
}

console.log(sana("Olma, olma, OLMA", "olma"));
console.log(yashir("Ahmoq va TENTAK gap", ["ahmoq", "tentak"]));
console.log(belgila("JavaScript va javascript", "javascript"));
--- expected
3
*** va *** gap
[JavaScript] va [javascript]
--- hints
- So'z o'zgaruvchida, shuning uchun new RegExp(soz, "gi") kerak.
- match topa olmasa null qaytaradi: ?? [] bilan bo'sh massivga almashtiring.
- replace da "$&" topilgan matnning o'zini bildiradi.
