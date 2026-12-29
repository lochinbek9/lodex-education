Bu darslik tilni izchil o'rgatadi, lekin har bir funksiyaning hamma parametrini sanab chiqmaydi. Ish paytida tez-tez **ma'lumotnoma** kerak bo'ladi. Tajribali dasturchi hammasini yodlamaydi, kerakli javobni qayerdan tez topishni biladi.

## Spetsifikatsiya

[ECMA-262](https://tc39.es/ecma262/) — tilning rasmiy va eng aniq tavsifi. U dvigatel yozuvchilar uchun mo'ljallangan, shuning uchun o'qish oson emas. Kundalik ishda kam ochiladi, lekin «nega aynan shunday ishlaydi?» degan bahsda so'nggi so'z shuniki.

Spetsifikatsiya har yili yangilanadi (ES2015, ES2016 va hokazo). Yangi imkoniyatlarni **TC39** qo'mitasi bosqichma-bosqich qabul qiladi:

| Bosqich | Ma'nosi |
| --- | --- |
| 0–1 | G'oya, muhokama boshlangan |
| 2 | Sintaksis loyihasi tayyor, hali o'zgarishi mumkin |
| 3 | Deyarli tugagan, brauzerlar qo'sha boshlaydi |
| 4 | Standartga kirgan |

Amaliy qoida: 3-bosqichgacha bo'lgan imkoniyatni ish loyihasida ishlatmang.

Brauzer imkoniyatlari (sahifa, tarmoq, taymerlar) ECMA-262 da yo'q, chunki ular til qismi emas. Ular alohida standartlarda yozilgan: asosiysi [WHATWG HTML](https://html.spec.whatwg.org/) va [DOM](https://dom.spec.whatwg.org/).

## MDN

[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference) — asosiy qo'llanma. Har bir metod uchun sintaksis, parametrlar, qaytaradigan qiymat, misollar va brauzerlar jadvali bor. Qidiruvda `MDN` so'zini qo'shish kifoya: `mdn array splice`.

MDN sahifasini o'qish tartibi:

1. **Syntax** — qavs ichidagi `?` yoki `[ ]` parametr majburiy emasligini bildiradi.
2. **Return value** — metod yangi qiymat qaytaradimi yoki mavjudini o'zgartiradimi? Ko'p xato shu savolga e'tibor bermaslikdan chiqadi.
3. **Examples** — kodni ko'chirib, konsolda sinab ko'ring.
4. **Browser compatibility** — kerakli brauzerlarda bormi?

Masalan, `slice` va `splice` nomlari o'xshash, lekin MDN'dagi «Return value» va tavsif ularning farqini darhol ko'rsatadi:

```js run
const shaharlar = ["Buxoro", "Xiva", "Nukus"];
console.log(shaharlar.slice(0, 1)); // [ 'Buxoro' ]
console.log(shaharlar.length);      // 3 — slice massivni o'zgartirmadi

console.log(shaharlar.splice(0, 1)); // [ 'Buxoro' ]
console.log(shaharlar.length);       // 2 — splice esa elementni kesib oldi
```

## Moslik jadvallari

JavaScript tez rivojlanadi, brauzerlar esa turli tezlikda yangilanadi:

- [caniuse.com](https://caniuse.com) — imkoniyat qaysi brauzerning qaysi versiyasidan ishlaydi. Masalan, `caniuse.com/#feat=cryptography`.
- [compat-table](https://compat-table.github.io/compat-table/es6/) — til imkoniyatlari bo'yicha dvigatellar jadvali.
- **Baseline** belgisi (MDN sahifalari tepasida) — imkoniyat barcha asosiy brauzerlarda borligini bir qarashda ko'rsatadi.

## Xato xabari bilan qidirish

1. Xabarning **umumiy** qismini oling: `Cannot read properties of undefined`. O'z o'zgaruvchi va fayl nomlaringizni olib tashlang.
2. Muhitni qo'shing: `node`, `react`, `chrome`.
3. Javobning **sanasiga** qarang. 2012-yildagi yechim ko'pincha `var` va jQuery'ga tayanadi, bugun esa tilning o'zida tayyor usul bor.
4. Topilgan kodni ko'chirishdan oldin har bir satrini tushunib oling. Tushunmagan satringiz keyingi xatoning manbai bo'ladi.

## Kutubxona hujjatlari

Paketni tanlashda [npmjs.com](https://www.npmjs.com) sahifasidagi uch narsaga qarang: oxirgi yangilangan sana, haftalik yuklab olishlar soni va ochiq muammolar. Hujjatdagi versiya loyihangizdagi versiya bilan bir xil ekanini ham tekshiring: `package.json` da 4-versiya turib, 6-versiya hujjatini o'qish — keng tarqalgan xato.

## Xulosa

- Tushuntirish uchun darslik, tafsilot uchun MDN, bahs uchun spetsifikatsiya.
- Imkoniyatni ishlatishdan oldin `caniuse` yoki Baseline belgisini tekshiring.
- Metod haqida birinchi savol: u nimani **qaytaradi** va nimani **o'zgartiradi**?
