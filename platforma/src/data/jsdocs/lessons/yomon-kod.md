Bu mavzu hazil ohangida, lekin har bandi haqiqiy loyihalardan olingan. Kodingizni hech kim tushunmasin va sizdan boshqa hech kim o'zgartira olmasin desangiz, quyidagi «maslahatlar»ga amal qiling. Aks holda ularni **ogohlantirish** deb o'qing.

## «Qisqalik — iste'dod belgisi»

Kodni iloji boricha qisqa yozing. Ayniqsa, `?` ni ichma-ich ishlating:

```js run
let i = -3, l = 10;
i = i ? i < 0 ? Math.max(0, l + i) : i : 0;
console.log(i); // 7
```

O'quvchi bir satrda bir soat o'tirsin. Aslida bu «manfiy indeksni oxiridan sana» degani:

```js run
function boshlanishIndeksi(i, uzunlik) {
  if (!i) return 0;
  if (i > 0) return i;
  return Math.max(0, uzunlik + i);
}
console.log(boshlanishIndeksi(-3, 10)); // 7
```

## «Bir harfli nomlar»

`a`, `b`, `c` — matn qidiruvida topilmaydi, topilsa ham ma'nosi yo'q. Istisno: hamma `i` ni sikl hisoblagichi deb biladi. Demak, uni boshqa narsa uchun ishlating. Sikl tanasi ikki ekranga cho'zilsa, yanada yaxshi.

## «Qisqartiring»

`royxat` → `ryt`, `foydalanuvchi` → `fydl`. Haqiqiy usta `fydl` nimaligini sezib oladi. Yoki sezmaydi.

## «Mavhum nomlar»

Hamma narsani `data`, `value`, `item`, `obj` deb atang. Ular har doim to'g'ri: har qanday o'zgaruvchi ma'lumot-da. Tur nomi ham yaraydi: `str`, `num`. O'quvchi turini bilib oladi, **ma'nosini** esa yo'q. Yetmay qolsa, raqam qo'shing: `data1`, `item2`.

## «O'xshash nomlar»

`date` va `data` yonma-yon tursin. Kodni tez ko'zdan kechirgan odam farqini sezmaydi.

## «Har safar boshqa so'z»

Ekranga chiqaradigan funksiyalar: `showXabar`, `renderIsm`, `displayNarx`, `chiqarSana`. Ular orasida farq bor deb o'ylashsin. Teskarisi ham ishlaydi: ikkita **har xil** ish qiladigan funksiyani bir xil fe'l bilan boshlang.

## «Nomlarni qayta ishlating»

Yangi o'zgaruvchi ochmang, borini almashtiring. Parametrni ham:

```js
function ishla(elem) {
  // ... 20 satr
  elem = nusxa(elem);   // endi bu boshqa narsa
  // ... yana 20 satr, o'quvchi hali ham asl elementni o'zgartiryapman deb o'ylaydi
}
```

## «Tashqi nomni to'sib qo'ying»

```js run
const foydalanuvchi = "Aziza";
function chiqar() {
  const foydalanuvchi = "Bobur"; // tashqisini to'sdi
  // ... uzun kod ...
  console.log(foydalanuvchi); // Bobur
}
chiqar();
```

Funksiya oxirini tahrirlayotgan odam ichki e'lonni ko'rmaydi va tashqi qiymat bilan ishlayapman deb o'ylaydi.

## «Yashirin ta'sir»

`tekshir...`, `is...` deb nomlangan funksiya jimgina biror narsani **o'zgartirsin**. Yana: `emailniTekshir()` `true`/`false` emas, xato matni bo'lgan obyekt qaytarsin. `if (emailniTekshir(x))` yozgan odam har doim rost olishidan hayratda qoladi.

## «Kuchli funksiya»

Nomida va'da qilinganidan ko'proq ish qilsin. `emailniTekshir(email)` ham tekshirsin, ham oynada xabar ko'rsatsin, ham formani yuborsin. Endi uni qayta ishlatib bo'lmaydi.

## Teskarisini qiling

Endi jiddiy. Ro'yxatni teskari o'qisangiz, toza kod qoidalari chiqadi:

1. Qisqalik emas, **tushunarlilik**.
2. Nom ma'noni aytsin, bitta tushuncha — bitta so'z.
3. O'zgaruvchi bitta maqsadga xizmat qilsin.
4. Tekshiradigan funksiya hech narsani o'zgartirmasin.
5. Funksiya faqat nomida aytilgan ishni qilsin.

Eslab qoling: yarim yildan keyin kodingizni o'qiydigan notanish odam — ko'pincha o'zingiz.

--- task
«Ninja» kodni tuzating. `f(d, x)` talabalar ro'yxatidan o'tish balidan **past** bo'lmaganlarning ismlarini qaytaradi, lekin yo'l-yo'lakay asl ro'yxatni ham buzadi. `otganlar(talabalar, chegara)` deb qayta yozing: natija o'sha, asl massiv va obyektlar **o'zgarmasin**, bir harfli nomlar qolmasin.
--- starter
function f(d, x) {
  let r = [];
  for (let i = 0; i < d.length; i++) {
    let a = d[i];
    a.b = a.b >= x ? 1 : 0;
    a.b ? r.push(a.ism) : 0;
  }
  return r;
}

const talabalar = [{ ism: "Ali", b: 80 }, { ism: "Olim", b: 40 }];
console.log(f(talabalar, 55));
--- checks
const royxat = [{ ism: "Ali", b: 80 }, { ism: "Olim", b: 40 }, { ism: "Zuhra", b: 55 }];
teng(otganlar(royxat, 55), ["Ali", "Zuhra"], "otganlar(royxat, 55)");
teng(royxat, [{ ism: "Ali", b: 80 }, { ism: "Olim", b: 40 }, { ism: "Zuhra", b: 55 }], "Asl ro'yxat");
teng(otganlar([], 55), [], "Bo'sh ro'yxat");
tekshir(!/\b(let|const)\s+[a-hj-z]\b/.test(kod), "Bir harfli nom qolmasin");
--- solution
function otganlar(talabalar, chegara) {
  return talabalar
    .filter(talaba => talaba.b >= chegara)
    .map(talaba => talaba.ism);
}

const talabalar = [{ ism: "Ali", b: 80 }, { ism: "Olim", b: 40 }];
console.log(otganlar(talabalar, 55));
--- expected
[ 'Ali' ]
--- hints
- Taqqoslash natijasini obyektga yozish shart emas, uni to'g'ridan-to'g'ri shartda ishlating.
- filter tanlaydi, map ismga aylantiradi. Ikkalasi ham yangi massiv qaytaradi.
