Bir xil amalni takrorlash kerak bo'lganda **sikl** ishlatiladi: ro'yxatdagi tovarlarni chiqarish, 1 dan 10 gacha sanash, javob to'g'ri bo'lguncha so'rash. Siklning har bir takrori **iteratsiya** deyiladi.

## while

Shart rost ekan, tana bajarilaveradi:

```js run
let i = 0;
while (i < 3) {
  console.log(i); // 0
  i++;
}
```

`i++` yozilmasa, sikl hech qachon tugamaydi. Brauzer bunday sahifani to'xtatishni taklif qiladi, bizning oynamiz esa 10 soniyadan keyin o'zi to'xtatadi.

Shart istalgan ifoda bo'lishi mumkin, u mantiqiy qiymatga aylantiriladi. `while (i)` — `while (i !== 0)` ning qisqa yozuvi:

```js run
let i = 3;
while (i) {
  console.log(i--);
}
console.log("start"); // start
```

## do..while

Avval tanani bajaradi, keyin shartni tekshiradi. Shuning uchun tana kamida **bir marta** ishlaydi:

```js run stdin=5|abc|120
let son;
do {
  son = prompt("100 dan katta son kiriting");
} while (son !== null && !(Number(son) > 100));
console.log("Qabul qilindi:", son); // Qabul qilindi: 120
```

Bu shakl kam uchraydi, asosan «kamida bir marta bajar» ma'nosi muhim bo'lganda.

## for

Eng ko'p ishlatiladigan sikl. Sarlavhasida uch qism bor:

```text
for (boshlanish; shart; qadam) {
  tana
}
```

```js run
for (let i = 0; i < 3; i++) {
  console.log(`${i}-qadam`);
}
```

Bajarilish tartibi:

1. **Boshlanish** — bir marta: `let i = 0`.
2. **Shart** — har iteratsiyadan oldin: `i < 3`. Yolg'on bo'lsa, sikl tugaydi.
3. **Tana**.
4. **Qadam** — tanadan keyin: `i++`. So'ng yana 2-bandga.

Sarlavhada e'lon qilingan `i` faqat sikl ichida ko'rinadi:

```js run
for (let i = 0; i < 2; i++) {}
console.log(typeof i); // undefined
```

Istalgan qismini tushirib qoldirish mumkin, lekin ikkala `;` turishi shart. `for (;;)` — cheksiz sikl.

## Qaysi birini tanlash kerak?

- Takrorlar soni ma'lum — `for`.
- Shart bajarilguncha, soni noma'lum — `while`.
- Massiv elementlari kerak, tartib raqami emas — `for..of`:

```js run
const shaharlar = ["Andijon", "Guliston"];
for (const shahar of shaharlar) {
  console.log(shahar); // Andijon
}
```

## break

Siklni darhol to'xtatadi. Sharti o'rtada bo'ladigan sikl uchun `while (true)` + `break` juftligi mos:

```js run stdin=10|20|30|
let jami = 0;
while (true) {
  const javob = prompt("Son? (bo'sh — tugatish)");
  if (!javob) break;
  jami += Number(javob);
}
console.log("Yig'indi:", jami); // Yig'indi: 60
```

## continue

Joriy iteratsiyaning qolganini tashlab, keyingisiga o'tadi:

```js run
for (let i = 1; i <= 5; i++) {
  if (i % 2 === 0) continue;
  console.log(i); // 1
}
```

U ichma-ichlikni kamaytiradi: keraksiz holatlar boshida tashlab yuboriladi, asosiy kod `if` ichiga kirib ketmaydi.

> `break` va `continue` — ko'rsatmalar, ularni `?` ichida yozib bo'lmaydi: `(i > 5) ? console.log(i) : continue;` sintaksis xatosi.

## Belgi (label)

Ichma-ich sikllarda `break` faqat **eng ichkisini** to'xtatadi. Hammasidan birdan chiqish uchun tashqi siklga nom beriladi:

```js run
const jadval = [[3, 8], [5, 12], [7, 1]];

qidiruv: for (let q = 0; q < jadval.length; q++) {
  for (let u = 0; u < jadval[q].length; u++) {
    if (jadval[q][u] > 10) {
      console.log(`Topildi: ${q}-qator, ${u}-ustun`); // Topildi: 1-qator, 1-ustun
      break qidiruv;
    }
  }
}
```

`continue belgi` ham bor: tashqi siklning keyingi iteratsiyasiga o'tadi. Amalda ko'pincha bunday kodni alohida funksiyaga chiqarib, `return` bilan tugatish tushunarliroq.

## Keng tarqalgan xatolar

**Bittaga adashish.** `i <= royxat.length` oxirida `undefined` beradi, chunki oxirgi element raqami `length - 1`:

```js run
const r = ["a", "b"];
for (let i = 0; i <= r.length; i++) {
  console.log(r[i]);
}
```

**Kasr qadam.** `0.1` lar yig'indisi aniq `1` bo'lmaydi, `!==` sharti hech qachon bajarilmasligi mumkin. Butun son bilan sanab, ichida bo'ling:

```js run
for (let i = 0; i <= 3; i++) {
  console.log(i / 10); // 0.3
}
```

**Aylanayotgan massivni o'zgartirish.** Sikl ichida element o'chirilsa, qolganlari suriladi va bittasi o'tkazib yuboriladi. Yangi massiv yig'ish xavfsizroq.

## Xulosa

- `while` — avval shart, `do..while` — avval tana, `for` — sanoqli sikl.
- `break` siklni, `continue` iteratsiyani tugatadi.
- Belgi bilan tashqi siklni boshqarish mumkin.

--- task
`tublar(n)` funksiyasi 2 dan `n` gacha (n ham kiradi) **tub** sonlar massivini qaytarsin. Tub son faqat 1 ga va o'ziga qoldiqsiz bo'linadi.
--- starter
function tublar(n) {
  const natija = [];

  return natija;
}

console.log(tublar(20));
--- checks
teng(tublar(20), [2, 3, 5, 7, 11, 13, 17, 19], "tublar(20)");
teng(tublar(2), [2], "tublar(2)");
teng(tublar(1), [], "tublar(1)");
teng(tublar(1000).length, 168, "tublar(1000) uzunligi");
--- solution
function tublar(n) {
  const natija = [];

  keyingi: for (let i = 2; i <= n; i++) {
    for (let j = 2; j * j <= i; j++) {
      if (i % j === 0) continue keyingi;
    }
    natija.push(i);
  }

  return natija;
}

console.log(tublar(20));
--- expected
[ 2, 3, 5, 7, 11, 13, 17, 19 ]
--- hints
- Tashqi sikl sonlarni, ichki sikl bo'luvchilarni aylanadi.
- Bo'luvchi topilsa, son tub emas: tashqi siklning keyingi soniga o'ting (belgi bilan continue yoki alohida o'zgaruvchi).
- Bo'luvchini sonning ildizigacha qidirish yetadi: j * j <= i.

--- task
FizzBuzz — suhbatlarda ko'p beriladigan masala. 1 dan 15 gacha sonlarni har birini alohida satrda chiqaring. 3 ga bo'linsa — `Fizz`, 5 ga bo'linsa — `Buzz`, ikkalasiga bo'linsa — `FizzBuzz`, aks holda sonning o'zi.
--- starter
for (let i = 1; i <= 15; i++) {
  console.log(i);
}
--- checks
const kutilgan = Array.from({ length: 15 }, (_, k) => { const i = k + 1; return i % 15 === 0 ? "FizzBuzz" : i % 5 === 0 ? "Buzz" : i % 3 === 0 ? "Fizz" : String(i); });
const satrlar = chiqish.split("\n");
teng(satrlar.length, 15, "Satrlar soni");
kutilgan.forEach((k, i) => teng(satrlar[i], k, `${i + 1}-satr`));
--- solution
for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 5 === 0) console.log("Buzz");
  else if (i % 3 === 0) console.log("Fizz");
  else console.log(i);
}
--- expected
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
--- hints
- Ikkalasiga bo'linish shartini birinchi tekshiring, aks holda 15 «Fizz» bo'lib qoladi.
- 3 ga ham, 5 ga ham bo'linadigan son 15 ga bo'linadi.
