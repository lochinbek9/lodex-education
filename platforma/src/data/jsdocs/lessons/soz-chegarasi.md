`\b` — **so'z chegarasi**. U ham langarlar kabi belgiga emas, joyga mos keladi: bir tomonida `\w`, ikkinchi tomonida `\w` **bo'lmagan** joy. Matn boshi va oxiri ham, agar yonida `\w` tursa.

## Butun so'z

```js run
console.log("Java va JavaScript".match(/\bJava\b/g).length); // 1
console.log("Java va JavaScript".match(/Java/g).length);     // 2
console.log("pen, open, pencil".match(/\bpen/g).length);     // 2 — pen, pencil
```

`JavaScript` da `Java` dan keyin `S` keladi: ikkala tomoni ham `\w`, demak chegara yo'q.

Raqamlar bilan ham ishlaydi:

```js run
console.log("1 23 456 78".match(/\b\d\d\b/g));    // [ '23', '78' ]
console.log("12,34;567 89".match(/\b\d\d\b/g));   // [ '12', '34', '89' ]
```

`\B` — aksi, chegara **bo'lmagan** joy.

## O'zbekchada tuzoq

`\b` ta'rifi `\w` ga tayanadi, u esa faqat lotin harfi, raqam va `_`. Natijada:

```js run
console.log(/\bona\b/.test("ona'lik"));   // true — tutuq belgisi chegara bo'lib chiqdi
console.log(/\bмактаб\b/.test("мактаб")); // false — kirillda umuman ishlamaydi
```

`u` bayrog'i ham buni o'zgartirmaydi. O'z chegaramizni oldinga va orqaga qarash bilan yozamiz (bular haqida alohida mavzu bor):

```js run
const butunSoz = soz => new RegExp(`(?<![\\p{L}\\p{N}'’ʻ])${soz}(?![\\p{L}\\p{N}'’ʻ])`, "giu");

console.log("Ona, onalar, ona'lik, ona!".match(butunSoz("ona"))); // [ 'Ona', 'ona' ]
console.log("мактаб, мактабда".match(butunSoz("мактаб")).length); // 1
```

`(?<!...)` — «oldida bu yo'q», `(?!...)` — «keyin bu yo'q». `new RegExp` satrida teskari chiziq ikkita yoziladi, sababi keyingi mavzuda.

## \b qayerda yetadi

Inglizcha matn, dastur kodi, identifikatorlar, raqamlar. O'zbekcha yoki ruscha matnda so'z qidirayotgan bo'lsangiz, yuqoridagi yo'lni tanlang.

## Xulosa

- `\b` — `\w` va `\w` emas orasidagi joy.
- Kirill va tutuq belgisi bilan to'g'ri ishlamaydi.
- Harflar uchun `(?<![\p{L}])...(?![\p{L}])` va `u`.

--- task
`almashtir(kod, eski, yangi)` dastur kodidagi o'zgaruvchi nomini **butun nom** bo'lgan joylarda almashtirsin (`son` o'zgarsa, `sonlar` va `jami_son` tegilmasin). Nuqtadan keyin turgan xossa nomi (`x.son`) ham o'zgarmasin. `uchraydi(matn, soz)` esa o'zbekcha yoki ruscha **butun** so'z matnda necha marta borligini qaytarsin, katta-kichik harfsiz, tutuq belgisi (`'`, `’`, `ʻ`) so'zning ichi hisoblansin.
--- starter
function almashtir(kod, eski, yangi) {

}

function uchraydi(matn, soz) {

}

console.log(almashtir("son = son + x.son; sonlar.push(son)", "son", "n"));
console.log(uchraydi("Ona, onalar, ona'lik, ona!", "ona"));
--- checks
teng(almashtir("son = son + x.son; sonlar.push(son)", "son", "n"), "n = n + x.son; sonlar.push(n)", "almashtir natijasi");
teng(almashtir("jami_son + son2 - son", "son", "n"), "jami_son + son2 - n", "Qo'shimchali nomlar");
teng(uchraydi("Ona, onalar, ona'lik, ona!", "ona"), 2, 'uchraydi(..., "ona")');
teng(uchraydi("Мактаб яқин. мактабда, мактаб", "мактаб"), 2, "Kirillcha so'z");
teng(uchraydi("maʼno va ma’no", "ma"), 0, `uchraydi("maʼno va ma’no", "ma")`);
teng(uchraydi("", "a"), 0, "Bo'sh matn");
--- solution
function almashtir(kod, eski, yangi) {
  return kod.replace(new RegExp(`(?<!\\.)\\b${eski}\\b`, "g"), yangi);
}

function uchraydi(matn, soz) {
  const ich = "[\\p{L}\\p{N}'’ʻʼ]";
  const namuna = new RegExp(`(?<!${ich})${soz}(?!${ich})`, "giu");
  return (matn.match(namuna) ?? []).length;
}

console.log(almashtir("son = son + x.son; sonlar.push(son)", "son", "n"));
console.log(uchraydi("Ona, onalar, ona'lik, ona!", "ona"));
--- expected
n = n + x.son; sonlar.push(n)
2
--- hints
- Kodda \b yetarli: nomlar \w dan iborat. Satr ichida uni "\\b" deb yozing.
- Nuqtadan keyin bo'lmasin: (?<!\\.) ni boshiga qo'ying.
- Matn uchun \b o'rniga (?<![\\p{L}...]) va (?![\\p{L}...]) ishlating, bayroqlarga u qo'shing.
