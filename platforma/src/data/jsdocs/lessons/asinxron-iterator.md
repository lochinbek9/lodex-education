Ma'lumot ba'zan bo'lak-bo'lak keladi: sahifalangan ro'yxat, katta fayl, chat xabarlari. Asinxron iterator shunday oqimni oddiy sikl bilan aylanish imkonini beradi.

## Asinxron iterator

Oddiysidan uch farqi bor:

| | Oddiy | Asinxron |
| --- | --- | --- |
| Metod | `Symbol.iterator` | `Symbol.asyncIterator` |
| `next()` natijasi | `{ value, done }` | shuning **promise'i** |
| Sikl | `for..of` | `for await..of` |

```js run
const oraliq = {
  dan: 1,
  gacha: 3,
  [Symbol.asyncIterator]() {
    let i = this.dan;
    const oxiri = this.gacha;
    return {
      async next() {
        await new Promise(r => setTimeout(r, 20));
        return i <= oxiri ? { value: i++, done: false } : { value: undefined, done: true };
      },
    };
  },
};
(async () => {
  for await (const x of oraliq) console.log(x); // 3
})();
```

`for await` — `await` ning bir turi, u ham faqat `async` funksiya yoki modulda ishlaydi. `...` va `Array.from` asinxron iteratorni qabul qilmaydi.

## Asinxron generator

Yuqoridagini ancha qisqa yozish mumkin: `async function*`, ichida `await` ham, `yield` ham bor:

```js run
async function* sanoq(dan, gacha) {
  for (let i = dan; i <= gacha; i++) {
    await new Promise(r => setTimeout(r, 20));
    yield i;
  }
}
(async () => {
  for await (const x of sanoq(5, 7)) console.log(x); // 7
})();
```

Obyektga ulash uchun: `async *[Symbol.asyncIterator]() { ... }`.

## Amaliy misol: sahifalash

Serverlar uzun ro'yxatni sahifalab beradi: 100 tadan element va keyingi sahifa manzili. Foydalanuvchi kod buni bilishi shart emas:

```js run
const server = { 1: { royxat: ["a", "b"], keyingi: 2 }, 2: { royxat: ["c"], keyingi: null } };
let sorov = 0;
const yukla = async sahifa => { sorov++; return server[sahifa]; };

async function* hammasi() {
  let sahifa = 1;
  while (sahifa) {
    const { royxat, keyingi } = await yukla(sahifa);
    yield* royxat;
    sahifa = keyingi;
  }
}
(async () => {
  for await (const x of hammasi()) {
    console.log(x, "so'rovlar:", sorov); // c so'rovlar: 2
  }
})();
```

Birinchi ikki element uchun bitta so'rov ketdi. `break` bilan erta chiqilsa, keyingi sahifalar umuman yuklanmaydi.

## Xato va yakun

Generator ichidagi xato `for await` turgan joyda tashlanadi, atrofida `try..catch` ishlaydi. `break` da esa generatorning `finally` bloki bajariladi, ulanishni shu yerda yopasiz:

```js run
async function* oqim() {
  try {
    yield "1"; yield "2";
  } finally {
    console.log("ulanish yopildi"); // ulanish yopildi
  }
}
(async () => {
  for await (const x of oqim()) { console.log(x); break; } // 1
})();
```

## Qayerda uchraydi?

- Node.js'da oqimlar (`for await (const bolak of fs.createReadStream(...))`).
- Brauzerda `response.body` — javobni kelishi bilan o'qish. Safari'da bu keyinroq qo'shilgan, eski brauzerda `getReader()` ishlatiladi.
- AI javoblarini so'zma-so'z chiqarish.

`for await` elementlarni **navbat bilan** kutadi. Oldindan ma'lum promise'lar ro'yxati uchun u emas, `Promise.all` mos.

## Xulosa

- `Symbol.asyncIterator`, `next()` promise qaytaradi, `for await..of`.
- `async function*` — eng qisqa yozilishi.
- Bo'lak-bo'lak kelayotgan ma'lumot uchun.

--- task
`toplam(manba, n)` asinxron generatorini yozing: asinxron manbadan elementlarni olib, `n` tadan massiv qilib bersin, oxirgisi qisqa bo'lishi mumkin. Manba o'rtada xato bersa, yig'ilib qolgan elementlar avval berilsin, keyin xato tashlansin.
--- starter
async function* toplam(manba, n) {

}

async function* sonlar(k) {
  for (let i = 1; i <= k; i++) yield i;
}

(async () => {
  for await (const guruh of toplam(sonlar(5), 2)) console.log(guruh);
})();
--- checks
async function* m(k, xatoda) { for (let i = 1; i <= k; i++) { await null; yield i; } if (xatoda) throw new Error("uzildi"); }
const yig = async g => { const r = []; try { for await (const x of g) r.push(x); } catch (e) { r.push(e.message); } return r; };
teng(await yig(toplam(m(5), 2)), [[1, 2], [3, 4], [5]], "5 element, 2 tadan");
teng(await yig(toplam(m(4), 2)), [[1, 2], [3, 4]], "Teng bo'linsa, oxirida bo'sh massiv bo'lmasin");
teng(await yig(toplam(m(0), 3)), [], "Bo'sh manba");
teng(await yig(toplam(m(3, true), 2)), [[1, 2], [3], "uzildi"], "Manba xatosi");
let ol = 0; async function* s() { for (;;) { ol++; yield ol; } }
for await (const x of toplam(s(), 3)) break;
teng(ol, 3, "Birinchi guruh uchun so'ralgan elementlar soni");
--- solution
async function* toplam(manba, n) {
  let guruh = [];
  try {
    for await (const x of manba) {
      guruh.push(x);
      if (guruh.length === n) {
        const tayyor = guruh;
        guruh = [];
        yield tayyor;
      }
    }
  } catch (e) {
    if (guruh.length) yield guruh;
    throw e;
  }
  if (guruh.length) yield guruh;
}

async function* sonlar(k) {
  for (let i = 1; i <= k; i++) yield i;
}

(async () => {
  for await (const guruh of toplam(sonlar(5), 2)) console.log(guruh);
})();
--- expected
[ 1, 2 ]
[ 3, 4 ]
[ 5 ]
--- hints
- for await ichida massivga yig'ing, n taga yetganda yield qilib, yangisini boshlang.
- Xato uchun butun siklni try..catch ga oling: catch da qolganini yield qiling, keyin throw e.
