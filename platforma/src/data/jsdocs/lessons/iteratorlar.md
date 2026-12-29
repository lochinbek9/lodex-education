`for..of` massivni ham, satrni ham, `Map` ni ham aylanadi. Ularning umumiy tomoni — **aylanib chiqiladigan** (iterable) ekani. O'z obyektingizni ham shunday qilsa bo'ladi.

## for..of ichida nima bo'ladi?

1. `for..of` obyektning `Symbol.iterator` metodini chaqiradi.
2. U **iterator** qaytaradi: `next()` metodi bor obyekt.
3. Har qadamda `next()` chaqiriladi. Natija — `{ done, value }`.
4. `done: true` kelganda sikl tugaydi.

```js run
const oraliq = {
  dan: 1,
  gacha: 3,
  [Symbol.iterator]() {
    let joriy = this.dan;
    const oxiri = this.gacha;
    return {
      next() {
        return joriy <= oxiri
          ? { done: false, value: joriy++ }
          : { done: true, value: undefined };
      },
    };
  },
};
for (const son of oraliq) console.log(son); // 3
console.log([...oraliq], Math.max(...oraliq)); // [ 1, 2, 3 ] 3
```

Obyektning o'zi va uni aylanadigan iterator **alohida** turibdi. Shuning uchun bitta `oraliq` ustida ikki sikl bir vaqtda ishlay oladi, har birining o'z `joriy` qiymati bor.

Sikl qiymatlarni bittalab so'raydi, demak cheksiz ketma-ketlik ham mumkin, uni `break` bilan to'xtatasiz:

```js run
const juftlar = {
  [Symbol.iterator]() {
    let n = 0;
    return { next: () => ({ done: false, value: (n += 2) }) };
  },
};
for (const j of juftlar) {
  if (j > 6) break;
  console.log(j); // 6
}
```

`break` bo'lmasa yoki `[...juftlar]` yozilsa, dastur to'xtamaydi. Bunday iteratorlarni qisqaroq yozadigan generatorlar alohida mavzuda keladi.

## Satr ham iterable

```js run
for (const b of "a😀") console.log(b); // 😀 — juftlik buzilmadi
```

Iteratorni qo'lda chaqirish ham mumkin, bu aylanishni bo'lib-bo'lib bajarish imkonini beradi:

```js run
const it = "AB"[Symbol.iterator]();
console.log(it.next()); // { value: 'A', done: false }
console.log(it.next().value, it.next().done); // B true
```

## Iterable va massivsimon

Ikki o'xshash, lekin har xil tushuncha:

- **iterable** — `Symbol.iterator` metodi bor;
- **massivsimon** (array-like) — `0, 1, 2...` indekslari va `length` i bor.

Satr — ikkalasi ham. Yuqoridagi `oraliq` faqat iterable. Quyidagi esa faqat massivsimon:

```js run error
const massivsimon = { 0: "salom", 1: "dunyo", length: 2 };
for (const x of massivsimon) console.log(x);
```

Ikkalasida ham `push`, `map` kabi metodlar yo'q.

## Array.from

Istalganidan haqiqiy massiv yasaydi:

```js run
const massivsimon = { 0: "salom", 1: "dunyo", length: 2 };
console.log(Array.from(massivsimon).at(-1)); // dunyo
console.log(Array.from("abc"));              // [ 'a', 'b', 'c' ]
console.log(Array.from([1, 2, 3], x => x ** 2)); // [ 1, 4, 9 ] — ikkinchi argument map kabi
```

`[...x]` faqat iterable bilan, `Array.from` ikkalasi bilan ishlaydi. Brauzerda `document.querySelectorAll` natijasini massivga aylantirishda shu qo'l keladi.

## Qayerda ishlatiladi?

Iterable obyektni quyidagilar qabul qiladi: `for..of`, `[...x]`, `f(...x)`, destrukturizatsiya, `new Map(x)`, `new Set(x)`, `Promise.all(x)`, `Array.from(x)`. Klassingizga bitta metod qo'shsangiz, bularning hammasi ishlaydi:

```js run
class Pleylist {
  #qoshiqlar = [];
  qosh(nomi) { this.#qoshiqlar.push(nomi); return this; }
  [Symbol.iterator]() { return this.#qoshiqlar[Symbol.iterator](); }
}
const p = new Pleylist().qosh("Bahor").qosh("Yomg'ir");
const [birinchi] = p;
console.log(birinchi, [...p].length); // Bahor 2
```

Ichki massiv yashirin qoldi, tashqaridan esa uni bemalol aylanish mumkin.

## Xulosa

- Iterable obyektda `[Symbol.iterator]()` bor, u `next()` li iterator qaytaradi.
- `next()` natijasi: `{ done, value }`.
- `Array.from` iterable va massivsimonni massivga aylantiradi.

--- task
`sahifalar(royxat, hajm)` funksiyasi **iterable** obyekt qaytarsin: `for..of` har qadamda ro'yxatning navbatdagi `hajm` ta elementini massiv qilib bersin. Oxirgi bo'lak qisqa bo'lishi mumkin. Obyektni bir necha marta aylanish mumkin bo'lsin. `function*` ishlatmay, `next()` ni o'zingiz yozing.
--- starter
function sahifalar(royxat, hajm) {
  return {
    [Symbol.iterator]() {

    },
  };
}

for (const sahifa of sahifalar([1, 2, 3, 4, 5], 2)) {
  console.log(sahifa);
}
--- checks
teng([...sahifalar([1, 2, 3, 4, 5], 2)], [[1, 2], [3, 4], [5]], "5 element, 2 tadan");
teng([...sahifalar([1, 2], 5)], [[1, 2]], "Bitta sahifa");
teng([...sahifalar([], 3)], [], "Bo'sh ro'yxat");
const s = sahifalar(["a", "b", "c"], 1);
teng([[...s].length, [...s].length], [3, 3], "Ikki marta aylanish");
tekshir(!/function\s*\*|\*\s*\[Symbol/.test(kod), "Generator ishlatmang");
--- solution
function sahifalar(royxat, hajm) {
  return {
    [Symbol.iterator]() {
      let i = 0;
      return {
        next() {
          if (i >= royxat.length) return { done: true, value: undefined };
          const value = royxat.slice(i, i + hajm);
          i += hajm;
          return { done: false, value };
        },
      };
    },
  };
}

for (const sahifa of sahifalar([1, 2, 3, 4, 5], 2)) {
  console.log(sahifa);
}
--- expected
[ 1, 2 ]
[ 3, 4 ]
[ 5 ]
--- hints
- Joriy o'rinni [Symbol.iterator] metodi ichida e'lon qiling, shunda har aylanish noldan boshlanadi.
- next() da: tugagan bo'lsa { done: true }, aks holda slice(i, i + hajm) va i ni oshirish.
