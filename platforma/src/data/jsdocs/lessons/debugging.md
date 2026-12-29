**Debugging** — dasturdagi xatoni topish va tuzatish jarayoni. Ko'p boshlovchi buni `console.log` bilan qiladi. Brauzerdagi qadamma-qadam bajarish vositasi esa ko'pincha tezroq: dasturni istalgan satrda to'xtatib, o'zgaruvchilarni ko'rish mumkin.

Bu mavzu Chrome misolida yozilgan, Edge, Firefox va Safari'da ham shu imkoniyatlar bor.

## Sources bo'limi

`F12` → **Sources**. U uch qismdan iborat:

1. **Fayllar** — sahifaga ulangan HTML, JS, CSS va rasmlar.
2. **Kod** — tanlangan fayl matni.
3. **Kuzatuv paneli** — to'xtash nuqtalari, o'zgaruvchilar, chaqiruvlar.

`Esc` bosilsa, pastda konsol ochiladi. To'xtab turgan paytda u joriy funksiyaning o'zgaruvchilarini ham ko'radi.

## To'xtash nuqtasi

Satr **raqami** ustiga bosilsa, ko'k belgi paydo bo'ladi: bu to'xtash nuqtasi (breakpoint). Dastur shu satrni bajarishdan **oldin** to'xtaydi.

Satr raqamiga o'ng tugma bosib, **shartli** nuqta qo'yish ham mumkin: masalan, `i === 57`. Ming martalik siklda faqat kerakli qadamda to'xtaydi. Xuddi shu menyudagi «Add logpoint» esa kodni o'zgartirmasdan xabar chiqaradi.

Koddan ham to'xtatsa bo'ladi:

```js
function salomlash(ism) {
  const matn = `Salom, ${ism}!`;
  debugger;   // vositalar ochiq bo'lsa, shu yerda to'xtaydi
  return matn;
}
```

Dasturchi vositalari yopiq bo'lsa, `debugger` e'tiborga olinmaydi. Saytga chiqarishdan oldin baribir olib tashlang.

## To'xtaganda nimaga qarash kerak?

- **Scope** — joriy o'zgaruvchilar: `Local` (funksiya ichidagilar) va `Global`.
- **Call Stack** — bu joyga qanday kelindi: qaysi funksiya qaysi birini chaqirgan. Satrni bossangiz, o'sha funksiyaning o'zgaruvchilari ko'rinadi.
- **Watch** — istalgan ifoda, `+` bilan qo'shiladi. Har qadamda qayta hisoblanadi.

Sichqonchani kod ichidagi o'zgaruvchi ustiga olib borsangiz ham qiymati ko'rinadi.

## Qadamlar

| Tugma | Vazifasi |
| --- | --- |
| **Resume** `F8` | Keyingi to'xtash nuqtasigacha davom etish |
| **Step over** `F10` | Keyingi satrga o'tish, funksiya ichiga kirmasdan |
| **Step into** `F11` | Chaqirilayotgan funksiyaning ichiga kirish |
| **Step out** `Shift+F11` | Joriy funksiyani tugatib, chiqish |
| **Step** `F9` | Keyingi buyruq. `Step into` dan farqi: asinxron amalni kutmaydi |

Odatiy tartib: `F10` bilan yurasiz, natijasi shubhali funksiyaga yetganda `F11` bilan kirasiz.

Breakpoints bo'limidagi **«Pause on uncaught exceptions»** yoqilsa, dastur ushlanmagan xato chiqqan joyda o'zi to'xtaydi va o'sha paytdagi hamma o'zgaruvchi ko'rinib turadi.

## Tizimli qidirish

Vosita yordam beradi, lekin tartib muhimroq:

1. **Qaytaring.** Xato qaysi aniq qiymatlarda chiqadi? Uni har safar takrorlay olmasangiz, tuzatganingizni ham isbotlay olmaysiz.
2. **Kichraytiring.** Keraksiz kod va ma'lumotni olib tashlab, xato qoladigan eng kichik misolni toping.
3. **Ikkiga bo'ling.** Ma'lumot o'rtada to'g'rimi? To'g'ri bo'lsa, xato keyingi yarmida.
4. **Faraz ayting va tekshiring.** «Bu yerda `narx` satr bo'lib kelyapti» — endi shuni tekshiring. Tasodifiy o'zgartirishlar vaqt oladi.
5. **Sababini tushuntiring.** Kod «nimagadir ishlab ketdi» bo'lsa, xato hali topilmagan.

Misol. Yig'indi noto'g'ri:

```js run
function jamiHisobla(royxat) {
  let jami = 0;
  for (const x of royxat) {
    console.log("turi:", typeof x.narx, "jami:", jami);
    jami += x.narx;
  }
  return jami;
}
console.log(jamiHisobla([{ narx: 500 }, { narx: "700" }, { narx: 300 }])); // 500700300
```

Oraliq xabarlar farazni tasdiqladi: ikkinchi element satr, shundan keyin `+` ulay boshlagan. To'g'ri yechim — funksiya ichida emas, ma'lumot **kelgan joyda** songa aylantirish.

## Node.js'da

`node --inspect-brk fayl.js` buyrug'idan keyin Chrome'da `chrome://inspect` ochiladi. VS Code'da esa satr raqami yoniga bosib, `F5` yetarli.

## Xulosa

- To'xtash nuqtasi, `debugger` yoki xato — dasturni to'xtatishning uch yo'li.
- To'xtagach: Scope — qiymatlar, Call Stack — yo'l, Watch — ifodalar.
- Avval xatoni barqaror takrorlang, keyin faraz bilan toraytiring.

--- task
Funksiya eng qimmat mahsulot nomini topishi kerak, lekin ayrim ro'yxatlarda noto'g'ri javob beradi. Quyidagi ro'yxatda xato **ko'rinmaydi**. Boshqa ma'lumotlar bilan sinab, sababini toping va tuzating. Xatolar bittadan ko'p.
--- starter
function engQimmat(royxat) {
  let nomi = "";
  let eng = 10;
  for (let i = 1; i < royxat.length; i++) {
    if (royxat[i].narx > eng) {
      eng = royxat[i].narx;
      nomi = royxat[i].nomi;
    }
  }
  return nomi;
}

console.log(engQimmat([{ nomi: "a", narx: 20 }, { nomi: "b", narx: 50 }, { nomi: "c", narx: 30 }]));
--- checks
teng(engQimmat([{ nomi: "a", narx: 20 }, { nomi: "b", narx: 50 }, { nomi: "c", narx: 30 }]), "b", "O'rtadagisi eng qimmat");
teng(engQimmat([{ nomi: "a", narx: 90 }, { nomi: "b", narx: 50 }]), "a", "Birinchisi eng qimmat");
teng(engQimmat([{ nomi: "a", narx: 3 }, { nomi: "b", narx: 7 }]), "b", "Hamma narx 10 dan kichik");
teng(engQimmat([{ nomi: "a", narx: 0 }]), "a", "Bitta bepul mahsulot");
teng(engQimmat([]), "", "Bo'sh ro'yxat");
--- solution
function engQimmat(royxat) {
  let nomi = "";
  let eng = -Infinity;
  for (let i = 0; i < royxat.length; i++) {
    if (royxat[i].narx > eng) {
      eng = royxat[i].narx;
      nomi = royxat[i].nomi;
    }
  }
  return nomi;
}

console.log(engQimmat([{ nomi: "a", narx: 20 }, { nomi: "b", narx: 50 }, { nomi: "c", narx: 30 }]));
--- expected
b
--- hints
- Eng qimmat mahsulot birinchi turgan ro'yxatni sinab ko'ring. Sikl qayerdan boshlanyapti?
- Hamma narx 10 dan kichik bo'lsa-chi? eng ning boshlang'ich qiymatiga qarang.
- Har qanday sondan kichik qiymat: -Infinity.
