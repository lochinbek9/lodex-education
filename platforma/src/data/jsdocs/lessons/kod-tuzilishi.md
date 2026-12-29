Har qanday dastur ko'rsatmalar (statements) ketma-ketligidan iborat. Ularni qanday ajratish va izohlashni o'rganamiz.

## Ko'rsatmalar

Ko'rsatma — bitta amalni bajaradigan sintaktik tuzilma. Ular odatda alohida satrda va nuqtali vergul bilan yoziladi:

```js run
console.log("Birinchi");
console.log("Ikkinchi");
console.log("Bir satrda"); console.log("ikkitasi ham mumkin");
```

## Nuqtali vergul

Ko'p hollarda satr oxirida nuqtali vergulni tushirib qoldirsa bo'ladi. JavaScript yangi satrni «ko'rinmas» nuqtali vergul deb tushunadi. Bu mexanizm **avtomatik nuqtali vergul qo'yish** (ASI) deyiladi:

```js run
console.log("vergulsiz")
console.log("ham ishlaydi")
```

Lekin yangi satr **har doim ham** ko'rsatma oxiri emas. Ifoda tugamagan bo'lsa, davomi keyingi satrdan olinadi:

```js run
console.log(3 +
1
+ 2); // — natija 6: satr "+" bilan tugagani uchun vergul qo'yilmadi
```

Xavfli holat — keyingi satr `(`, `[`, `` ` ``, `+`, `-` yoki `/` bilan boshlanganda. JavaScript uni oldingi satrning davomi deb o'qiydi:

```js run error
console.log("Salom")

[1, 2].forEach(n => console.log(n))
```

Bu yerda dvigatel `console.log("Salom")[1, 2].forEach(...)` ni ko'radi: `console.log` qaytargan `undefined` dan xossa o'qishga urinadi va xato beradi. Birinchi satrga `;` qo'yilsa, hammasi joyida ishlaydi.

Teskari holat ham bor: `return` dan keyin yangi satr boshlansa, vergul **kutilmaganda qo'yiladi**:

```js run
function yigindi() {
  return
    2 + 3;
}
console.log(yigindi()); // undefined
```

**Tavsiya:** nuqtali vergulni har doim qo'ying. Vergulsiz yozadigan jamoalar ham bor, lekin ular buni linter nazoratida qiladi.

## Qiymat, ifoda va ko'rsatma

Bu uch tushunchani ajratish keyingi mavzularda kerak bo'ladi:

- **Ifoda** (expression) qiymat beradi: `2 + 3`, `narx * soni`, `f(5)`. Uni boshqa ifoda ichiga qo'yish mumkin.
- **Ko'rsatma** (statement) amal bajaradi, lekin qiymat bermaydi: `if`, `for`, `let` e'loni. Uni `console.log( ... )` ichiga qo'yib bo'lmaydi.

```js run
let x = 5;
console.log(x > 3 ? "katta" : "kichik"); // katta — bu ifoda, qiymati bor
if (x > 3) console.log("katta");         // katta — bu esa ko'rsatma
```

## Izohlar

Vaqt o'tib dastur murakkablashadi, unga **nima uchun** shunday qilinganini tushuntiradigan izohlar qo'shiladi. Dvigatel ularni o'tkazib yuboradi.

```js run
// Bir satrli izoh
console.log("Salom"); // — izoh satr oxirida ham turadi

/* Ko'p satrli
   izoh */
console.log(/* hatto ifoda ichida */ "Dunyo");
```

Kodning bir qismini vaqtincha o'chirish uchun ham izoh ishlatiladi. Muharrirda satrlarni belgilab `Ctrl+/` bosiladi.

> Ko'p satrli izohlar bir-birining **ichiga kirmaydi**: `/* a /* b */ c */` da izoh birinchi `*/` da tugaydi va `c */` sintaksis xatosi beradi.

Saytga chiqarishdan oldin kod siqiladi (minify) va izohlar olib tashlanadi. Demak, ular sahifani sekinlashtirmaydi, yozishdan tortinmang.

## Bloklar

Jingalak qavs bir nechta ko'rsatmani bitta **blok**ka birlashtiradi. `if`, `for` va funksiyalar tanasi — bloklar. Blokdan keyin nuqtali vergul qo'yilmaydi:

```js run
{
  const xabar = "blok ichida";
  console.log(xabar); // blok ichida
}
console.log(typeof xabar); // undefined — xabar blokdan tashqarida ko'rinmaydi
```

## Xulosa

- Ko'rsatmalar `;` bilan ajratiladi. Yangi satr har doim ham uning o'rnini bosmaydi.
- `(` yoki `[` bilan boshlangan satr va `return` dan keyingi yangi satr — vergulsiz kodning eng mashhur tuzoqlari.
- `//` — bir satrli, `/* */` — ko'p satrli izoh.

--- task
Dastur nuqtali vergul yo'qligi sababli ishlamayapti. Kodning ma'nosini o'zgartirmasdan tuzating: avval `Hisob boshlandi`, keyin `1`, `2`, `3` va oxirida `Tugadi: 6` chiqsin.
--- starter
let jami = 0
console.log("Hisob boshlandi")

[1, 2, 3].forEach(n => {
  console.log(n)
  jami += n
})

console.log("Tugadi: " + jami)
--- checks
teng(chiqish.split("\n"), ["Hisob boshlandi", "1", "2", "3", "Tugadi: 6"], "Chiqqan satrlar");
tekshir(/\[1, 2, 3\]\s*\.forEach/.test(kod), "Massivni forEach bilan aylanish qolsin");
--- solution
let jami = 0;
console.log("Hisob boshlandi");

[1, 2, 3].forEach(n => {
  console.log(n);
  jami += n;
});

console.log("Tugadi: " + jami);
--- expected
Hisob boshlandi
1
2
3
Tugadi: 6
--- hints
- Xato qaysi satrlar «yopishib qolgani» uchun chiqyapti? Kvadrat qavs bilan boshlangan satrdan oldingisiga qarang.
- "Hisob boshlandi" chiqarilgan satr oxiriga nuqtali vergul qo'ying.

--- task
`manzil()` funksiyasi `undefined` qaytaryapti. Uni tuzating: funksiya `Toshkent, Navoiy ko'chasi` matnini qaytarsin. Matn ikki qismdan `+` bilan yig'ilishicha qolsin.
--- starter
function manzil() {
  return
    "Toshkent, " +
    "Navoiy ko'chasi";
}

console.log(manzil());
--- checks
teng(manzil(), "Toshkent, Navoiy ko'chasi", "manzil() natijasi");
tekshir(/"\s*\+/.test(kod), "Matn ikki qismdan yig'ilsin");
--- solution
function manzil() {
  return "Toshkent, " +
    "Navoiy ko'chasi";
}

console.log(manzil());
--- expected
Toshkent, Navoiy ko'chasi
--- hints
- return dan keyin yangi satr boshlansa, JavaScript u yerga nuqtali vergul qo'yadi.
- Qaytariladigan ifoda return bilan bir satrda boshlanishi kerak. Yoki uni qavsga oling: return ( ... ).
