JavaScript satrlari 16 bitli birliklardan tuzilgan, emoji kabi belgilar esa **ikkita** birlikni egallaydi. Regex sukut bo'yicha birliklar bilan ishlaydi va bunday belgini yarmidan bo'lib yuboradi. `u` bayrog'i uni to'g'rilaydi va istalgan alifbo bilan ishlash imkonini beradi.

## Muammo

```js run
console.log("😀".length);            // 2
console.log("😀".match(/./g).length);  // 2 — yarimta belgilar
console.log("😀".match(/./gu).length); // 1
console.log(/^.$/.test("😀"), /^.$/u.test("😀")); // false true
```

`u` bilan namunadagi xato ham aniq ko'rinadi: noma'lum ekranlash (`\g` kabi) jim qolmasdan `SyntaxError` beradi.

## Unicode xossalari: \p{...}

Har belgining Unicode'da turkumi bor. `\p{L}` — **istalgan alifbo harfi**, faqat `u` (yoki `v`) bilan ishlaydi:

```js run
const matn = "Salom мир ñ 你好 5";
console.log(matn.match(/\p{L}+/gu)); // [ 'Salom', 'мир', 'ñ', '你好' ]
```

| Yozuv | Nima |
| --- | --- |
| `\p{L}` | Harf |
| `\p{Lu}`, `\p{Ll}` | Katta harf, kichik harf |
| `\p{N}` | Son belgisi, `\p{Nd}` — raqam |
| `\p{P}` | Tinish belgisi |
| `\p{Sc}` | Valyuta belgisi: `$`, `€`, `₽` |
| `\p{Script=Cyrillic}` | Kirill yozuvi |
| `\p{Emoji_Presentation}` | Emoji ko'rinishidagi belgi |

`\P{...}` (katta P) — aksi.

## O'zbekcha so'zlar

O'zbek lotinida `o'`, `g'` va tutuq belgisi so'zning ichida keladi. Amalda bu belgi kamida to'rt xil yoziladi: `'` (oddiy), `'` va `'` (egri qo'shtirnoq), `ʻ` va `ʼ` (to'g'ri Unicode belgilari). So'zni butun olish uchun hammasini hisobga olamiz:

```js run
const SOZ = /\p{L}+(?:['‘’ʻʼ]\p{L}+)*/gu;
console.log("O'qituvchi ma’no va bog‘ haqida".match(SOZ)); // [ "O'qituvchi", 'ma’no', 'va', 'bog', 'haqida' ]
```

Diqqat: `bog‘` ning oxirgi belgisi tushib qoldi, chunki namuna belgidan keyin harf kutadi. Oxirida ham kelishini qabul qilsak, iqtibos yopilishi (`'bog'`) bilan chalkashadi. Bunda bitta to'g'ri javob yo'q, vazifaga qarab tanlanadi. Matnni avval bitta belgiga keltirish (`replace(/[‘’ʻʼ]/g, "'")`) qidiruvni ancha soddalashtiradi.

## Alifboni aniqlash

```js run
const kirill = s => /\p{Script=Cyrillic}/u.test(s);
const lotin = s => /\p{Script=Latin}/u.test(s);
console.log(kirill("Тошкент"), lotin("Тошкент")); // true false
```

Bir so'zda ikkala yozuv aralash bo'lsa, bu ko'pincha xato yoki firibgarlik: kirill `а` va lotin `a` bir xil ko'rinadi.

## Xulosa

- Harflar bilan ishlaganda `u` bayrog'ini qo'ying.
- `\p{L}` — istalgan alifbo harfi, `\w` o'rniga.
- Tutuq belgisining bir necha yozilishini hisobga oling.

--- task
`bosharf(matn)` har so'zning birinchi harfini katta qilsin, istalgan alifboda: `"o'zbek tili ва рус"` → `"O'zbek Tili Ва Рус"`. Tutuq belgisidan (`'`, `’`, `ʻ`) keyingi harf katta bo'lmasin. `aralash(matn)` esa ichida **bir so'zda** ham kirill, ham lotin harfi bor so'zlar massivini qaytarsin.
--- starter
function bosharf(matn) {

}

function aralash(matn) {

}

console.log(bosharf("o'zbek tili ва рус"));
console.log(aralash("Bu sаyt to'g'ri, а bu Тошкент")); // "sаyt" dagi а — kirill
--- checks
teng(bosharf("o'zbek tili ва рус"), "O'zbek Tili Ва Рус", "bosharf natijasi");
teng(bosharf("ma’no bogʻ-rogʻ 5ta"), "Ma’no Bogʻ-Rogʻ 5ta", 'bosharf("ma’no bogʻ-rogʻ 5ta")');
teng(bosharf(""), "", "Bo'sh satr");
teng(aralash("Bu s\u0430yt to'g'ri, \u0430 bu Тошкент"), ["s\u0430yt"], "aralash natijasi");
teng(aralash("hammasi toza"), [], "Aralash so'z bo'lmaganda");
--- solution
function bosharf(matn) {
  return matn.replace(/[\p{L}\p{N}'’ʻ]+/gu, soz => soz[0].toUpperCase() + soz.slice(1));
}

function aralash(matn) {
  const sozlar = matn.match(/\p{L}+/gu) ?? [];
  return sozlar.filter(s => /\p{Script=Cyrillic}/u.test(s) && /\p{Script=Latin}/u.test(s));
}

console.log(bosharf("o'zbek tili ва рус"));
console.log(aralash("Bu sаyt to'g'ri, а bu Тошкент")); // "sаyt" dagi а — kirill
--- expected
O'zbek Tili Ва Рус
[ 'sаyt' ]
--- hints
- So'zni harf, raqam va tutuq belgilarining ketma-ketligi deb oling: [\p{L}\p{N}'’ʻ]+ va u bayrog'i.
- replace ning ikkinchi argumenti funksiya bo'lishi mumkin: topilgan so'zni oladi, yangisini qaytaradi.
- Ikki alifboni bitta namuna bilan emas, ikki test bilan tekshirish oson.
