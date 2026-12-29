JavaScript 1995-yilda veb-sahifalarni «jonlantirish» uchun yaratilgan. Undagi dasturlar **skript** deb ataladi: ularni to'g'ridan-to'g'ri HTML ichiga yozish mumkin, sahifa ochilganda brauzer o'zi ishga tushiradi. Java, C++ yoki Go'dagidek alohida kompilyatsiya bosqichi yo'q.

```js run
const til = "JavaScript";
const yosh = new Date().getFullYear() - 1995;
console.log(`${til} yaratilganiga ${yosh} yil bo'ldi`);
```

Yuqoridagi oyna — haqiqiy muharrir: kodni o'zgartirib, «Ishga tushirish» tugmasini yoki `Ctrl+Enter` (macOS'da `Cmd+Enter`) ni bosing. Butun darslikdagi misollar shunday ishlaydi.

> **Nega nomida Java bor?** Til dastlab LiveScript deb atalgan. O'sha paytda Java juda mashhur edi va nom marketing uchun o'zgartirilgan. Bugun ular mutlaqo mustaqil ikki til. JavaScriptning o'z rasmiy tavsifi — **ECMAScript** bor.

## Dvigatel

JavaScript kodini **dvigatel** (engine) degan dastur bajaradi. U brauzer ichida ham, serverda ham, hatto telefon ilovasida ham bo'lishi mumkin:

| Dvigatel | Qayerda ishlatiladi |
| --- | --- |
| V8 | Chrome, Edge, Opera, Node.js, Deno |
| SpiderMonkey | Firefox |
| JavaScriptCore | Safari, Bun |

Bu nomlarni bilish foydali: «V8 da X imkoniyati bor» degan gapni ko'rsangiz, u Chrome, Edge va Node.js'da ham borligini tushunasiz.

Dvigatelning ishini soddalashtirib uch bosqichga bo'lish mumkin:

1. **O'qish (parsing).** Kod matni tuzilmaga ajratiladi. Sintaksis xatosi shu yerda topiladi, shuning uchun bitta qavs yetishmasa ham dasturning birorta satri bajarilmaydi.
2. **Kompilyatsiya.** Kod avval tez tayyorlanadigan bayt-kodga aylantiriladi.
3. **Optimallash (JIT).** Ko'p takrorlanadigan funksiyalar ishlash paytida kuzatiladi va mashina kodiga aylantiriladi. Dvigatel bunda «bu funksiyaga doim son kelyapti» kabi taxminlarga tayanadi, taxmin buzilsa, sekinroq kodga qaytadi.

Birinchi bosqichni o'zingiz ko'ring. Birinchi satrda xato yo'q, lekin u ham bajarilmaydi:

```js run error
console.log("Bu satr chiqmaydi");
console.log("Qavs yetishmayapti";
```

## Brauzerda nima qila oladi?

JavaScript «xavfsiz» til: u xotira va protsessor bilan bevosita ishlamaydi. Imkoniyatlari qayerda ishlayotganiga bog'liq. Node.js'da fayl o'qiydi, tarmoq so'rovlariga javob beradi. Brauzerda esa sahifa, foydalanuvchi va server bilan ishlaydi:

- sahifaga yangi HTML qo'shadi, mavjudini va uslublarini o'zgartiradi;
- sichqoncha, klaviatura, barmoq harakatlariga javob beradi;
- sahifani yangilamasdan serverga so'rov yuboradi, fayl yuklaydi;
- cookie bilan ishlaydi, foydalanuvchiga savol beradi, xabar ko'rsatadi;
- ma'lumotni brauzerning o'zida saqlaydi.

## Brauzerda nima qila olmaydi?

Cheklovlar foydalanuvchini himoya qiladi. Aks holda istalgan sahifa kompyuteringizdagi ma'lumotni o'qishi mumkin bo'lardi.

**Diskka erkin kira olmaydi.** Fayl bilan ishlash uchun foydalanuvchi uni o'zi tanlashi yoki sahifaga tashlashi kerak. Kamera va mikrofon faqat aniq ruxsat bilan ochiladi.

**Boshqa saytning oynasini ko'ra olmaydi.** Bir xil kelib chiqish siyosati (Same Origin Policy): `https://a.uz` dagi skript `https://bank.uz` ochilgan oynadagi ma'lumotni o'qiy olmaydi. Kelib chiqish protokol, domen va port birligidan iborat, uchtasi ham mos kelishi shart.

**Boshqa domendan javobni erkin o'qiy olmaydi.** Buning uchun u server HTTP sarlavhasida ruxsat berishi kerak (CORS).

Brauzerdan tashqarida, masalan, serverda bu cheklovlar yo'q.

## Uni boshqalardan nima ajratadi?

Uchta narsaning birligi JavaScriptni brauzerda yagona qiladi: HTML va CSS bilan to'liq bog'langan, oddiy ishlar oddiy yoziladi, barcha asosiy brauzerlarda oldindan yoqilgan. Shu bilan birga undan server dasturlari (Node.js), telefon ilovalari (React Native) va kompyuter dasturlari (Electron) ham yoziladi.

## JavaScript «ustiga» qurilgan tillar

Ayrim jamoalarga tilning o'zi yetmaydi. Ular boshqa sintaksisda yozib, brauzerga yuborishdan oldin JavaScriptga aylantiradi (**transpilyatsiya**):

- **TypeScript** — eng keng tarqalgani. Qat'iy turlar qo'shadi: ko'p xato dastur ishga tushmasdan oldin topiladi. Microsoft yaratgan.
- **CoffeeScript** — qisqa va tiniq sintaksis, bugun asosan eski loyihalarda uchraydi.
- **Dart** — o'z dvigateliga ega mustaqil til, Flutter ilovalarida ishlatiladi.
- **Kotlin** — brauzer uchun ham yig'ilishi mumkin.

Qaysi birini tanlasangiz ham, JavaScriptni bilish shart: xatolarni tushunish va dastur aslida nima qilayotganini ko'rish uchun baribir unga qaytiladi.

## Xulosa

- JavaScript brauzer uchun yaratilgan, hozir esa dvigatel bor joyning hammasida ishlaydi.
- Kod avval to'liq o'qiladi, keyin bajariladi: sintaksis xatosi butun faylni to'xtatadi.
- Brauzerdagi cheklovlar foydalanuvchi xavfsizligi uchun qo'yilgan, tilning o'ziga xos kamchiligi emas.
