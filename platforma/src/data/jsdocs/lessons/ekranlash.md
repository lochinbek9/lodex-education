Regexda ba'zi belgilarning maxsus vazifasi bor: `[ ] { } ( ) \ ^ $ . | ? * +`. Ularni oddiy belgi sifatida qidirish uchun oldiga teskari chiziq qo'yiladi — bu **ekranlash**.

## Teskari chiziq

```js run
console.log("5.1-bob".match(/\d\.\d/)[0]);  // 5.1
console.log(/\d.\d/.test("511"));           // true — ekranlanmagan nuqta har belgiga mos
console.log("f(x) = 2".match(/f\(x\)/)[0]); // f(x)
console.log("1\\2".match(/\\/).index);      // 1
```

Chiziq `/` maxsus emas, lekin `/.../` yozuvida namunani tugatib qo'yadi, shuning uchun `\/`. `new RegExp("/")` da ekranlash shart emas.

## new RegExp tuzog'i

Satrning o'zida ham teskari chiziq maxsus belgi. `"\d"` yozilsa, JavaScript avval satrni o'qiydi va `\d` dan faqat `d` qoladi:

```js run
console.log("\d\.\d");                             // d.d
console.log(new RegExp("\d\.\d").test("5.1"));     // false
console.log(new RegExp("\\d\\.\\d").test("5.1"));  // true
console.log(new RegExp(String.raw`\d\.\d`).test("5.1")); // true
```

Ikki yo'l: chiziqni ikkilantirish yoki `String.raw`. Ikkinchisi uzun namunalarda o'qishga osonroq.

## Foydalanuvchi matnini qidirish

Qidiruv maydoniga yozilgan matn namunaga qo'shilsa, undagi maxsus belgilar ishlab ketadi: `c++` deb yozilsa, `SyntaxError`, nuqta yozilsa hamma belgi topiladi. Shuning uchun oldin ekranlash kerak:

```js run
function ekranla(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

console.log(ekranla("c++ (1.0)")); // c\+\+ \(1\.0\)
console.log("C++ va C#".match(new RegExp(ekranla("c++"), "i"))[0]); // C++
```

`"\\$&"` — teskari chiziq va topilgan belgining o'zi.

Yangi brauzerlarda tayyor `RegExp.escape(satr)` bor. Eskilarida yo'q, shuning uchun bu kichik funksiya hali ham kerak bo'ladi.

## Xavf

Ekranlash faqat xatoning oldini olmaydi. Foydalanuvchi yozgan namuna serveringizda ishlasa, u ataylab og'ir namuna yuborib, serverni qotirib qo'yishi mumkin («Halokatli qaytish» mavzusi). Foydalanuvchidan regex emas, matn qabul qiling.

## Xulosa

- Maxsus belgini qidirish: `\.`, `\(`, `\\`.
- `new RegExp` satrida chiziq ikkita yoki `String.raw`.
- O'zgaruvchidagi matnni doim ekranlang.

--- task
`ekranla(satr)` va unga tayanib ikki funksiya yozing. `ajrat(matn, ajratgichlar)` — matnni berilgan ajratgichlarning **istalgani** bo'yicha bo'lsin (masalan `["||", "+", "."]`), bo'laklar chetidagi bo'shliqlarsiz, bo'shlari tashlansin; uzunroq ajratgich ustun bo'lsin (`"|"` va `"||"` birga berilganda). `belgila(matn, qidiruv)` — topilganini `<mark>...</mark>` ga o'rasin (katta-kichik harfsiz, asl yozuvi bilan); bo'sh qidiruvda matn o'zgarmasin.
--- starter
function ekranla(satr) {

}

function ajrat(matn, ajratgichlar) {

}

function belgila(matn, qidiruv) {

}

console.log(ekranla("narx: $5.00 (chegirma)"));
console.log(ajrat("a || b+c . d", ["||", "+", "."]));
console.log(belgila("C++ tili, c++ kursi", "c++"));
--- checks
teng(new RegExp(ekranla("a.b*c+d?e^f$g{h}i(j)k|l[m]n\\o")).test("a.b*c+d?e^f$g{h}i(j)k|l[m]n\\o"), true, "Ekranlangan matn o'zini topishi");
teng(new RegExp("^" + ekranla("a.b") + "$").test("axb"), false, 'ekranla("a.b") "axb" ga mos kelmasin');
teng(ajrat("a || b+c . d", ["||", "+", "."]), ["a", "b", "c", "d"], "ajrat natijasi");
teng(ajrat("a||b|c||", ["|", "||"]), ["a", "b", "c"], "Uzun ajratgich ustun");
teng(ajrat("1-2", ["|"]), ["1-2"], "Ajratgich uchramaganda");
teng(belgila("C++ tili, c++ kursi", "c++"), "<mark>C++</mark> tili, <mark>c++</mark> kursi", "belgila natijasi");
teng(belgila("salom", ""), "salom", "Bo'sh qidiruv");
teng(belgila("5.0 va 510", "5.0"), "<mark>5.0</mark> va 510", "Nuqta faqat nuqtaga mos kelsin");
--- solution
function ekranla(satr) {
  return satr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function ajrat(matn, ajratgichlar) {
  const namuna = ajratgichlar
    .toSorted((a, b) => b.length - a.length)
    .map(ekranla)
    .join("|");
  return matn.split(new RegExp(namuna)).map(x => x.trim()).filter(Boolean);
}

function belgila(matn, qidiruv) {
  if (!qidiruv) return matn;
  return matn.replace(new RegExp(ekranla(qidiruv), "gi"), "<mark>$&</mark>");
}

console.log(ekranla("narx: $5.00 (chegirma)"));
console.log(ajrat("a || b+c . d", ["||", "+", "."]));
console.log(belgila("C++ tili, c++ kursi", "c++"));
--- expected
narx: \$5\.00 \(chegirma\)
[ 'a', 'b', 'c', 'd' ]
<mark>C++</mark> tili, <mark>c++</mark> kursi
--- hints
- Maxsus belgilar to'plami: [.*+?^${}()|[\]\\]. Almashtirish: "\\$&".
- Ajratgichlarni ekranlab, | bilan birlashtiring. | chapdan o'ngga sinaydi, shuning uchun uzunlarini oldinga qo'ying.
- Bo'sh namuna har joyda «topiladi», bo'sh qidiruvni alohida qaytaring.
