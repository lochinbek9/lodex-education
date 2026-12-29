`eval(satr)` satrni JavaScript kodi sifatida bajaradi. Uni tanish kerak, chunki eski kodda uchraydi va xavfsizlik suhbatlarida so'raladi. Yangi kodda deyarli hech qachon kerak emas.

## Qanday ishlaydi

```js run
const kod = "2 + 3 * 4";
console.log(eval(kod)); // 14
console.log(eval("let a = 5; a * 2")); // 10
```

Natija — oxirgi ifodaning qiymati.

`eval` chaqirilgan joydagi o'zgaruvchilarni **ko'radi** va o'zgartira oladi:

```js run
function f() {
  let x = 1;
  eval("x = x + 10");
  return x;
}
console.log(f()); // 11
```

Qat'iy rejimda (`"use strict"`, modul, klass) `eval` ichida e'lon qilingan o'zgaruvchi tashqariga chiqmaydi:

```js run
function g() {
  "use strict";
  eval("var y = 5");
  return typeof y;
}
console.log(g()); // undefined
```

## Nega undan qochiladi?

**Xavfsizlik.** Satrda foydalanuvchi matni bo'lsa, u sizning sahifangizda istagan kodini bajaradi: sessiyani o'g'irlaydi, forma yuboradi. Bu — kod kiritish hujumi. «Tekshirib o'tkazaman» degan himoyalar odatda aylanib o'tiladi.

**Siqish buziladi.** Yig'uvchi lokal nomlarni qisqartiradi (`foydalanuvchi` → `a`). `eval` ularni nomi bilan o'qishi mumkinligi uchun bunday funksiyada qisqartirish to'xtatiladi.

**Tezlik.** Dvigatel kodni oldindan optimallashtira olmaydi.

**Xavfsizlik siyosati.** Ko'p saytlar CSP sarlavhasi bilan `eval` ni butunlay taqiqlaydi, unda u `EvalError` beradi.

## O'rniga nima?

| Maqsad | To'g'ri yo'l |
| --- | --- |
| Nomi o'zgaruvchida turgan xossa | `obyekt[nom]` |
| Matndagi ma'lumot | `JSON.parse(matn)` |
| Nomi bo'yicha amal tanlash | Funksiyalar jadvali |
| Haqiqatan kod bajarish | `new Function(...)` yoki alohida worker |

```js run
const amallar = { "+": (a, b) => a + b, "*": (a, b) => a * b };
const hisobla = (a, belgi, b) => {
  if (!Object.hasOwn(amallar, belgi)) throw new Error(`Noma'lum amal: ${belgi}`);
  return amallar[belgi](a, b);
};
console.log(hisobla(6, "*", 7)); // 42
```

`Object.hasOwn` muhim: usiz `"constructor"` kabi nom prototipdagi funksiyani topib berardi.

## Global eval

`window.eval(kod)` yoki `(0, eval)(kod)` lokal o'zgaruvchilarni **ko'rmaydi**, kod global sohada bajariladi:

```js run
function h() {
  const maxfiy = 1;
  return (0, eval)("typeof maxfiy");
}
console.log(h()); // undefined
```

`eval` majburan kerak bo'lsa, shu ko'rinishi yoki `new Function` ma'qul: ular hech bo'lmasa atrofdagi o'zgaruvchilarga tegmaydi. Lekin bu xavfsizlik chegarasi **emas**: kod baribir butun sahifaga ega. Bu saytdagi kod oynalari ham dasturingizni alohida ajratilgan muhitda bajaradi.

## Xulosa

- `eval` satrni joriy sohada kod qilib bajaradi.
- Foydalanuvchi matni bilan hech qachon ishlatmang.
- Deyarli har doim o'rnini `obyekt[nom]`, `JSON.parse` yoki funksiyalar jadvali bosadi.

--- task
Kalkulyatorda `hisobla(ifoda)` `eval` bilan yozilgan. Uni `eval` va `new Function` siz qayta yozing: butun va o'nlik sonlar, `+ - * /`, qavslar, bo'shliqlar va manfiy son (`-3`, `2 * -4`) ishlasin, amallar tartibi to'g'ri bo'lsin. Boshqa har qanday belgi yoki tugallanmagan ifoda uchun `SyntaxError` tashlang.
--- starter
function hisobla(ifoda) {
  return eval(ifoda);
}

console.log(hisobla("2 + 3 * (4 - 1)"));
--- checks
teng(hisobla("2 + 3 * 4"), 14, 'hisobla("2 + 3 * 4")');
teng(hisobla("(2+3)*4 - 10/4"), 17.5, 'hisobla("(2+3)*4 - 10/4")');
teng(hisobla("10 - 4 - 3"), 3, 'hisobla("10 - 4 - 3")');
teng(hisobla("2 * -4 + -(1 + 1)"), -10, 'hisobla("2 * -4 + -(1 + 1)")');
teng(hisobla("0.5 * 8 / 2 / 2"), 1, 'hisobla("0.5 * 8 / 2 / 2")');
const sinov = s => { try { return hisobla(s); } catch (e) { return e.name; } };
for (const s of ["2 +", "(1 + 2", "1 2", "console.log(1)", "", "1..2", "2 ** 3"]) teng(sinov(s), "SyntaxError", `hisobla(${JSON.stringify(s)})`);
tekshir(!/\beval\s*\(|new\s+Function|\bFunction\s*\(/.test(kod), "eval va new Function ishlatmang");
--- solution
function hisobla(ifoda) {
  const belgilar = ifoda.match(/\d+(?:\.\d+)?|\S/g) ?? [];
  let i = 0;
  const xato = () => new SyntaxError(`Noto'g'ri ifoda: ${ifoda}`);

  function yigindi() {
    let q = kopaytma();
    while (belgilar[i] === "+" || belgilar[i] === "-") {
      q = belgilar[i++] === "+" ? q + kopaytma() : q - kopaytma();
    }
    return q;
  }

  function kopaytma() {
    let q = birlik();
    while (belgilar[i] === "*" || belgilar[i] === "/") {
      q = belgilar[i++] === "*" ? q * birlik() : q / birlik();
    }
    return q;
  }

  function birlik() {
    const b = belgilar[i++];
    if (b === "-") return -birlik();
    if (b === "(") {
      const q = yigindi();
      if (belgilar[i++] !== ")") throw xato();
      return q;
    }
    if (b === undefined || !/^\d/.test(b)) throw xato();
    return Number(b);
  }

  const natija = yigindi();
  if (i !== belgilar.length) throw xato();
  return natija;
}

console.log(hisobla("2 + 3 * (4 - 1)"));
--- expected
11
--- hints
- Avval matnni bo'laklarga ajrating: ifoda.match(/\d+(?:\.\d+)?|\S/g).
- Uch funksiya: yigindi (+ -) kopaytma ni, kopaytma (* /) birlik ni chaqiradi. Tartib shundan o'zi chiqadi.
- birlik: son, qavs ichidagi yigindi yoki minus va yana birlik.
- Oxirida hamma bo'lak ishlatilganini tekshiring.
